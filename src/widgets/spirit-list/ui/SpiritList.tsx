'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Spirit, SpiritsArraySchema, SpiritCard, SSEMessageSchema } from '@/entities/spirit';
import { useSSE } from '@/shared/lib';
import { useCallback } from 'react';
import styles from './SpiritList.module.scss';

async function fetchSpirits(): Promise<Spirit[]> {
  const response = await fetch('/api/spirits');
  const data = await response.json();
  return SpiritsArraySchema.parse(data);
}

export function SpiritList() {
  const queryClient = useQueryClient();
  
  const { data: spirits, isLoading, error } = useQuery({
    queryKey: ['spirits'],
    queryFn: fetchSpirits,
  });
  
  const handleSSEMessage = useCallback((event: MessageEvent) => {
    try {
      const data = JSON.parse(event.data);
      const message = SSEMessageSchema.parse(data);
      
      if (message.type === 'threat_update') {
        queryClient.setQueryData<Spirit[]>(['spirits'], (old) => {
          if (!old) return old;
          return old.map((spirit) =>
            spirit.id === message.spiritId
              ? { ...spirit, threatLevel: message.newThreatLevel }
              : spirit
          );
        });
      }
    } catch (e) {
      console.error('Invalid SSE message:', e);
    }
  }, [queryClient]);
  
  useSSE('/api/sse', handleSSEMessage);
  
  if (isLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
        <p>Scanning for spiritual anomalies...</p>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className={styles.error}>
        <p>⚠️ Error loading spirit data</p>
        <p className={styles.errorMessage}>{error.message}</p>
      </div>
    );
  }
  
  if (!spirits || spirits.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No spiritual anomalies detected</p>
      </div>
    );
  }
  
  return (
    <div className={styles.grid}>
      {spirits.map((spirit) => (
        <SpiritCard key={spirit.id} spirit={spirit} />
      ))}
    </div>
  );
}
