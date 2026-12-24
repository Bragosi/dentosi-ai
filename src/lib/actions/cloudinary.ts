"use server";

import { createHash } from "crypto";
import { requireAdmin } from "../admin";

const DOCTOR_IMAGE_FOLDER = "dentosi/doctors";

/**
 * Returns a short-lived signature that lets the admin's browser upload one image
 * straight to Cloudinary. The API secret never leaves the server.
 * https://cloudinary.com/documentation/authentication_signatures
 */
export async function getDoctorImageUploadSignature() {
  await requireAdmin();

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary is not configured");
  }

  const timestamp = Math.round(Date.now() / 1000);
  const paramsToSign = { folder: DOCTOR_IMAGE_FOLDER, timestamp };

  // Cloudinary signs the params sorted by key, joined as key=value&..., + secret
  const toSign = Object.entries(paramsToSign)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("&");

  const signature = createHash("sha1").update(toSign + apiSecret).digest("hex");

  return { cloudName, apiKey, timestamp, signature, folder: DOCTOR_IMAGE_FOLDER };
}
