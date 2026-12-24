"use client";

import { createDoctor, getAvailableDoctors, getDoctors, updateDoctor } from "../lib/actions/doctors";
import type { ActionResult } from "../lib/actions/doctors";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// Turn a returned { ok: false, error } into a thrown error so React Query's onError runs.
function unwrap<T>(result: ActionResult<T>): T {
  if (!result.ok) throw new Error(result.error);
  return result.data;
}

export function useGetDoctors() {
  const result = useQuery({
    queryKey: ["getDoctors"],
    queryFn: getDoctors,
  });

  return result;
}

export function useCreateDoctor() {
  const queryClient = useQueryClient();

  const result = useMutation({
    mutationFn: async (input: Parameters<typeof createDoctor>[0]) =>
      unwrap(await createDoctor(input)),
    onSuccess: () => {
      // invalidate related queries to refresh the data
      queryClient.invalidateQueries({ queryKey: ["getDoctors"] });
      queryClient.invalidateQueries({ queryKey: ["getAvailableDoctors"] });
      toast.success("Doctor added");
    },
    onError: (error) => toast.error(error.message),
  });

  return result;
}

export function useUpdateDoctor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: Parameters<typeof updateDoctor>[0]) =>
      unwrap(await updateDoctor(input)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getDoctors"] });
      queryClient.invalidateQueries({ queryKey: ["getAvailableDoctors"] });
      toast.success("Doctor updated");
    },
    onError: (error) => toast.error(error.message),
  });
}

// get available doctors for appointments
export function useAvailableDoctors() {
  const result = useQuery({
    queryKey: ["getAvailableDoctors"],
    queryFn: getAvailableDoctors,
  });

  return result;
}
