"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { RealtimeEvent } from "@/lib/data-store";

export interface LiveStats {
  totalRegistrations: number;
  checkedInCount: number;
  totalVolunteers: number;
  totalAlumni: number;
  totalMemories: number;
}

export function useRealtime(onEvent?: (event: RealtimeEvent) => void) {
  const [isConnected, setIsConnected] = useState(false);
  const [stats, setStats] = useState<LiveStats>({
    totalRegistrations: 0,
    checkedInCount: 0,
    totalVolunteers: 0,
    totalAlumni: 0,
    totalMemories: 0,
  });
  const [lastEvent, setLastEvent] = useState<RealtimeEvent | null>(null);
  const onEventRef = useRef(onEvent);
  onEventRef.current = onEvent;

  // Initial fetch as fallback
  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/live");
      if (res.ok) {
        const data = await res.json();
        if (data?.stats) {
          setStats({
            totalRegistrations: data.stats.totalRegistrations || 0,
            checkedInCount: data.stats.checkedInCount || 0,
            totalVolunteers: data.stats.totalVolunteers || 0,
            totalAlumni: data.stats.totalAlumni || 0,
            totalMemories: data.stats.totalMemories || 0,
          });
        }
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    fetchStats();

    let eventSource: EventSource | null = null;
    let reconnectTimeout: NodeJS.Timeout | null = null;
    let retryCount = 0;

    const connect = () => {
      try {
        eventSource = new EventSource("/api/realtime/stream");

        eventSource.onopen = () => {
          setIsConnected(true);
          retryCount = 0;
        };

        eventSource.onmessage = (e) => {
          try {
            const data: RealtimeEvent = JSON.parse(e.data);
            setLastEvent(data);

            if (data.stats) {
              setStats(data.stats);
            }

            if (onEventRef.current) {
              onEventRef.current(data);
            }
          } catch {
            // ping or parse error
          }
        };

        eventSource.onerror = () => {
          setIsConnected(false);
          eventSource?.close();

          // Exponential backoff reconnect
          const delay = Math.min(1000 * Math.pow(1.5, retryCount), 10000);
          retryCount++;
          reconnectTimeout = setTimeout(connect, delay);
        };
      } catch {
        setIsConnected(false);
      }
    };

    connect();

    return () => {
      if (eventSource) eventSource.close();
      if (reconnectTimeout) clearTimeout(reconnectTimeout);
    };
  }, [fetchStats]);

  return {
    isConnected,
    stats,
    lastEvent,
    refetchStats: fetchStats,
  };
}
