'use client';

import { useState } from 'react';
import { Spirit } from '@/entities/spirit';
import { useCaptureSpirit } from '@/features/capture-spirit';
import { Notification } from '@/shared/ui';
import styles from './CaptureButton.module.scss';

interface CaptureButtonProps {
  spirit: Spirit;
}

export function CaptureButton({ spirit }: CaptureButtonProps) {
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  
  const { mutate, isPending } = useCaptureSpirit();
  
  const handleCapture = () => {
    mutate(spirit.id, {
      onSuccess: () => {
        setNotification({
          type: 'success',
          message: `${spirit.name} has been captured!`,
        });
      },
      onError: (error) => {
        setNotification({
          type: 'error',
          message: `Failed to capture ${spirit.name}: ${error.message}`,
        });
      },
    });
  };
  
  const isCaptured = spirit.status === 'Captured';
  
  return (
    <>
      <button
        className={`${styles.button} ${isCaptured ? styles.captured : ''}`}
        onClick={handleCapture}
        disabled={isPending || isCaptured}
      >
        {isPending ? (
          <span className={styles.loading}>Capturing...</span>
        ) : isCaptured ? (
          '✓ Captured'
        ) : (
          '🎯 Capture'
        )}
      </button>
      
      {notification && (
        <Notification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}
    </>
  );
}
