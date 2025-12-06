'use client';

import { useEffect, useRef } from 'react';

export function useSSE(url: string, onMessage: (event: MessageEvent) => void) {
  const eventSourceRef = useRef<EventSource | null>(null);
  
  useEffect(() => {
    const eventSource = new EventSource(url);
    eventSourceRef.current = eventSource;
    
    eventSource.onmessage = onMessage;
    
    eventSource.onerror = (error) => {
      console.error('SSE Error:', error);
      eventSource.close();
      
      // Reconnect after 3 seconds
      setTimeout(() => {
        if (eventSourceRef.current === eventSource) {
          eventSourceRef.current = new EventSource(url);
          eventSourceRef.current.onmessage = onMessage;
        }
      }, 3000);
    };
    
    return () => {
      eventSource.close();
      eventSourceRef.current = null;
    };
  }, [url, onMessage]);
}
