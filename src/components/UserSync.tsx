"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect } from "react";
import { syncUser } from "../lib/actions/users";


export default function UserSync() {
  const { isSignedIn, isLoaded } = useUser();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      syncUser()
        .then((user) => {
          console.log("Database sync result:", user);
        })
        .catch((error) => {
          console.error("User synchronization failed:", error);
        });
    }
  }, [isLoaded, isSignedIn]);

  return null;
}