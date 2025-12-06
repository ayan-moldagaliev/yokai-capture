import { NextRequest } from 'next/server';
import { ThreatLevel } from '@/entities/spirit';

const threatLevels: ThreatLevel[] = ['Low', 'Medium', 'High', 'Critical'];

export async function GET(request: NextRequest) {
  const encoder = new TextEncoder();
  
  const stream = new ReadableStream({
    start(controller) {
      const sendEvent = () => {
        // Only update active spirits
        const activeSpirits = global.spiritsStore?.filter(
          (s) => s.status === 'Active'
        );
        
        if (!activeSpirits || activeSpirits.length === 0) return;
        
        // Pick random spirit
        const randomIndex = Math.floor(Math.random() * activeSpirits.length);
        const spirit = activeSpirits[randomIndex];
        
        // Pick random new threat level (different from current)
        let newThreatLevel: ThreatLevel;
        do {
          newThreatLevel =
            threatLevels[Math.floor(Math.random() * threatLevels.length)];
        } while (newThreatLevel === spirit.threatLevel);
        
        // Update in store
        const storeIndex = global.spiritsStore!.findIndex(
          (s) => s.id === spirit.id
        );
        if (storeIndex !== -1) {
          global.spiritsStore![storeIndex].threatLevel = newThreatLevel;
        }
        
        const message = {
          type: 'threat_update',
          spiritId: spirit.id,
          newThreatLevel,
        };
        
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(message)}\n\n`)
        );
      };
      
      // Send updates every 5 seconds
      const interval = setInterval(sendEvent, 5000);
      
      // Clean up on close
      request.signal.addEventListener('abort', () => {
        clearInterval(interval);
        controller.close();
      });
    },
  });
  
  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
