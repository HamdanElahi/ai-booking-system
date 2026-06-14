"use client";

import { useCallback, useEffect, useState } from "react";
import type { Business } from "@/types/database";

export function useBusiness() {
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/businesses");
      const data = await res.json();
      setBusiness(data.businesses?.[0] || null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let ignore = false;
    
    async function load() {
      try {
        const res = await fetch("/api/businesses");
        const data = await res.json();
        if (!ignore) {
          setBusiness(data.businesses?.[0] || null);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    load();
    return () => { ignore = true; };
  }, []);

  return { business, loading, refresh };
}
