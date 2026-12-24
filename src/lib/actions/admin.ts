"use server";

import { currentUser } from "@clerk/nextjs/server";
import { isAdminUser } from "../admin";

/** Lets client components (e.g. the navbar) know whether to show admin links. */
export async function getIsAdmin() {
  return isAdminUser(await currentUser());
}
