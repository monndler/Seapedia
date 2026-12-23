import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { driverService } from "../services/driverService";
import { Delivery } from "../types/driverTypes";

export const useAvailableJobs = () => {
  const [jobs, setJobs] = useState<Delivery[] | null>(null);
  const knownIds = useRef<Set<string> | null>(null);

  useEffect(() => {
    const check = async () => {
      if (document.hidden) return;
      try {
        const data = await driverService.getAvailableJobs();
        if (knownIds.current && data.some((j) => !knownIds.current!.has(j.id))) {
          toast.info("Ada job baru!");
        }
        knownIds.current = new Set(data.map((j) => j.id));
        setJobs(data);
      } catch {
        // diam saja, dicoba lagi 10 detik kemudian
      }
    };
    check();
    const timer = setInterval(check, 10000);
    return () => clearInterval(timer);
  }, []);

  return jobs;
};