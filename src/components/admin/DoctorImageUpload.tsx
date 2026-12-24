"use client";

import { useRef, useState } from "react";
import { CameraIcon, Loader2Icon, UserIcon, XIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { getDoctorImageUploadSignature } from "@/src/lib/actions/cloudinary";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

// Square, face-centred crop, auto format/quality — consistent avatars everywhere.
const PROFILE_TRANSFORMATION = "c_fill,g_face,w_400,h_400,q_auto,f_auto";

interface DoctorImageUploadProps {
  /** Current image (an existing doctor's photo); shown until a new one is chosen. */
  currentImageUrl?: string;
  /** Called with the uploaded Cloudinary URL, or undefined when cleared. */
  onChange: (imageUrl: string | undefined) => void;
  /** Lets the parent disable its Save button while an upload is in progress. */
  onUploadingChange?: (uploading: boolean) => void;
}

async function uploadToCloudinary(file: File) {
  const { cloudName, apiKey, timestamp, signature, folder } =
    await getDoctorImageUploadSignature();

  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", apiKey);
  formData.append("timestamp", String(timestamp));
  formData.append("signature", signature);
  formData.append("folder", folder);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data?.error?.message ?? "Upload failed");

  return (data.secure_url as string).replace("/upload/", `/upload/${PROFILE_TRANSFORMATION}/`);
}

export default function DoctorImageUpload({
  currentImageUrl,
  onChange,
  onUploadingChange,
}: DoctorImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(currentImageUrl);
  const [hasNewImage, setHasNewImage] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const setUploading = (value: boolean) => {
    setIsUploading(value);
    onUploadingChange?.(value);
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = ""; // allow re-selecting the same file
    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      toast.error("Please choose a JPG, PNG or WebP image");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      toast.error("Image must be smaller than 5 MB");
      return;
    }

    // show the local file immediately while it uploads
    const localPreview = URL.createObjectURL(file);
    setPreviewUrl(localPreview);
    setUploading(true);

    try {
      const imageUrl = await uploadToCloudinary(file);
      setPreviewUrl(imageUrl);
      setHasNewImage(true);
      onChange(imageUrl);
    } catch (error) {
      console.error("Doctor image upload failed:", error);
      toast.error("Couldn't upload the photo. Please try again.");
      setPreviewUrl(currentImageUrl);
      setHasNewImage(false);
      onChange(undefined);
    } finally {
      URL.revokeObjectURL(localPreview);
      setUploading(false);
    }
  };

  const handleRemove = () => {
    setPreviewUrl(currentImageUrl);
    setHasNewImage(false);
    onChange(undefined);
  };

  return (
    <div className="flex items-center gap-4">
      <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-muted ring-2 ring-border">
        {previewUrl ? (
          // plain <img>: previews include local blob: URLs, which next/image can't load
          <img src={previewUrl} alt="Doctor photo" className="size-full object-cover" />
        ) : (
          <UserIcon className="absolute inset-0 m-auto size-8 text-muted-foreground" />
        )}
        {isUploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/60">
            <Loader2Icon className="size-6 animate-spin text-primary" />
          </div>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isUploading}
            onClick={() => inputRef.current?.click()}
          >
            <CameraIcon className="mr-2 size-4" />
            {isUploading ? "Uploading..." : previewUrl ? "Change photo" : "Upload photo"}
          </Button>
          {hasNewImage && !isUploading && (
            <Button type="button" variant="ghost" size="sm" onClick={handleRemove}>
              <XIcon className="mr-1 size-4" />
              Remove
            </Button>
          )}
        </div>
        <p className="text-xs text-muted-foreground">
          JPG, PNG or WebP, up to 5 MB.
          {!currentImageUrl && " If left empty, an avatar is generated."}
        </p>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(",")}
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}
