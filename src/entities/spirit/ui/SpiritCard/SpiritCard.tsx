import { Spirit } from '../../model/types';
import { CaptureButton } from '@/features/capture-spirit';
import styles from './SpiritCard.module.scss';

interface SpiritCardProps {
  spirit: Spirit;
}

export function SpiritCard({ spirit }: SpiritCardProps) {
  const threatClass = styles[`threat${spirit.threatLevel}`];
  
  return (
    <article className={`${styles.card} ${threatClass}`}>
      <div className={styles.header}>
        <h3 className={styles.name}>{spirit.name}</h3>
        <span className={`${styles.threatBadge} ${threatClass}`}>
          {spirit.threatLevel}
        </span>
      </div>
      
      <div className={styles.info}>
        <div className={styles.infoRow}>
          <span className={styles.label}>📍 Location:</span>
          <span className={styles.value}>{spirit.location}</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.label}>⚡ Status:</span>
          <span className={`${styles.status} ${styles[spirit.status.toLowerCase()]}`}>
            {spirit.status}
          </span>
        </div>
      </div>
      
      <div className={styles.actions}>
        <CaptureButton spirit={spirit} />
      </div>
    </article>
  );
}
