"use server";

import { Gender, type Doctor } from "@/src/generated/prisma/client";
import { prisma } from "../prisma";
import { generateAvatar } from "../utils";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "../admin";

// Server actions return errors as values: Next.js hides thrown error messages in
// production, so returning them is the only way the admin sees *why* it failed.
export type ActionResult<T> = { ok: true; data: T } | { ok: false; error: string };

// Errors whose message is safe and useful to show the admin.
class UserFacingError extends Error {}

/** Prisma's unique-constraint violation (e.g. duplicate email). */
function isUniqueConstraintError(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "P2002";
}

// Only accept images that were uploaded to our own Cloudinary account.
function isOwnCloudinaryImage(url: string) {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  return !!cloudName && url.startsWith(`https://res.cloudinary.com/${cloudName}/image/upload/`);
}

export async function getDoctors() {
  try {
    const doctors = await prisma.doctor.findMany({
      include: {
        _count: { select: { appointments: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return doctors.map((doctor) => ({
      ...doctor,
      appointmentCount: doctor._count.appointments,
    }));
  } catch (error) {
    console.log("Error fetching doctors:", error);
    throw new Error("Failed to fetch doctors");
  }
}

interface CreateDoctorInput {
  name: string;
  email: string;
  phone: string;
  specialty: string;
  gender: Gender;
  isActive: boolean;
  imageUrl?: string; // Cloudinary URL of an uploaded profile photo
}

export async function createDoctor(input: CreateDoctorInput): Promise<ActionResult<Doctor>> {
  try {
    await requireAdmin();
  } catch {
    return { ok: false, error: "You are not authorized to add doctors" };
  }

  try {
    if (!input.name || !input.email) {
      return { ok: false, error: "Name and email are required" };
    }

    const { imageUrl, ...rest } = input;

    const doctor = await prisma.doctor.create({
      data: {
        ...rest,
        // use the uploaded photo, or fall back to a generated avatar
        imageUrl:
          imageUrl && isOwnCloudinaryImage(imageUrl)
            ? imageUrl
            : generateAvatar(input.name, input.gender),
      },
    });

    revalidatePath("/admin");

    return { ok: true, data: doctor };
  } catch (error) {
    console.error("Error creating doctor:", error);

    // handle unique constraint violation (email already exists)
    if (isUniqueConstraintError(error)) {
      return { ok: false, error: "A doctor with this email already exists" };
    }

    return { ok: false, error: "Failed to create doctor. Please try again." };
  }
}

interface UpdateDoctorInput extends Partial<CreateDoctorInput> {
  id: string;
}

export async function updateDoctor(input: UpdateDoctorInput): Promise<ActionResult<Doctor>> {
  try {
    await requireAdmin();
  } catch {
    return { ok: false, error: "You are not authorized to edit doctors" };
  }

  try {
    // validate
    if (!input.name || !input.email) throw new UserFacingError("Name and email are required");

    const currentDoctor = await prisma.doctor.findUnique({
      where: { id: input.id },
      select: { email: true },
    });

    if (!currentDoctor) throw new UserFacingError("Doctor not found");

    // if email is changing, check if the new email already exists
    if (input.email !== currentDoctor.email) {
      const existingDoctor = await prisma.doctor.findUnique({
        where: { email: input.email },
      });

      if (existingDoctor) {
        throw new UserFacingError("A doctor with this email already exists");
      }
    }

    const doctor = await prisma.doctor.update({
      where: { id: input.id },
      // ...input is going to trigger the unique constraint violation for email
      data: {
        name: input.name,
        email: input.email,
        phone: input.phone,
        specialty: input.specialty,
        gender: input.gender,
        isActive: input.isActive,
        // only change the photo when a new Cloudinary upload was provided
        ...(input.imageUrl && isOwnCloudinaryImage(input.imageUrl)
          ? { imageUrl: input.imageUrl }
          : {}),
      },
    });

    revalidatePath("/admin");

    return { ok: true, data: doctor };
  } catch (error) {
    console.error("Error updating doctor:", error);

    if (error instanceof UserFacingError) return { ok: false, error: error.message };
    if (isUniqueConstraintError(error)) {
      return { ok: false, error: "A doctor with this email already exists" };
    }

    return { ok: false, error: "Failed to update doctor. Please try again." };
  }
}

export async function getAvailableDoctors() {
  try {
    const doctors = await prisma.doctor.findMany({
      where: { isActive: true },
      include: {
        _count: {
          select: { appointments: true },
        },
      },
      orderBy: { name: "asc" },
    });

    return doctors.map((doctor) => ({
      ...doctor,
      appointmentCount: doctor._count.appointments,
    }));
  } catch (error) {
    console.error("Error fetching available doctors:", error);
    throw new Error("Failed to fetch available doctors");
  }
}