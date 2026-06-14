"use client";

import { useCallback, useEffect, useState } from "react";
import type { Appointment } from "@/types/database";

export function useAppointments(businessId?: string) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(!!businessId);

  const refresh = useCallback(async () => {
    if (!businessId) return;
    try {
      const res = await fetch(`/api/appointments?business_id=${businessId}`);
      const data = await res.json();
      setAppointments(data.appointments || []);
    } finally {
      setLoading(false);
    }
  }, [businessId]);

  useEffect(() => {
    if (!businessId) {
      return;
    }

    let ignore = false;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/appointments?business_id=${businessId}`);
        const data = await res.json();
        if (!ignore) {
          setAppointments(data.appointments || []);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    load();
    return () => { ignore = true; };
  }, [businessId]);

  return { appointments, loading, refresh };
}
