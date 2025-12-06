'use client';

import { useEffect } from 'react';
import styles from './Notification.module.scss';

interface NotificationProps {
  type: 'success' | 'error';
  message: string;
  onClose: () => void;
  duration?: number;
}

export function Notification({ 
  type, 
  message, 
  onClose, 
  duration = 4000 
}: NotificationProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);
  
  return (
    <div className={`${styles.notification} ${styles[type]}`}>
      <span className={styles.icon}>
        {type === 'success' ? '✓' : '✕'}
      </span>
      <span className={styles.message}>{message}</span>
      <button className={styles.close} onClick={onClose}>
        ×
      </button>
    </div>
  );
}
