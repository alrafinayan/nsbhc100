import { dataStore, RealtimeEvent } from "@/lib/data-store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      // 1. Send initial connected event with current live statistics
      try {
        const stats = await dataStore.getStats();
        const initialPayload: RealtimeEvent = {
          type: "CONNECTED",
          timestamp: new Date().toISOString(),
          stats: {
            totalRegistrations: stats.totalRegistrations,
            checkedInCount: stats.checkedInCount,
            totalVolunteers: stats.totalVolunteers,
            totalAlumni: stats.totalAlumni,
            totalMemories: stats.totalMemories,
          },
          payload: {
            message: "Connected to NSH 100 Realtime Stream",
            activityLogs: stats.activityLogs,
          },
        };
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(initialPayload)}\n\n`)
        );
      } catch (err) {
        console.error("Error sending initial realtime payload:", err);
      }

      // 2. Subscribe to store changes
      const unsubscribe = dataStore.subscribe((event) => {
        try {
          if (event) {
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify(event)}\n\n`)
            );
          }
        } catch {
          // Stream closed or error
        }
      });

      // 3. Keep-alive heartbeat every 15s to prevent connection drops across proxies/mobile
      const keepAliveInterval = setInterval(() => {
        try {
          controller.enqueue(
            encoder.encode(
              `: ping ${Date.now()}\n\n`
            )
          );
        } catch {
          clearInterval(keepAliveInterval);
          unsubscribe();
        }
      }, 15000);

      // 4. Teardown on stream close
      return () => {
        clearInterval(keepAliveInterval);
        unsubscribe();
      };
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
