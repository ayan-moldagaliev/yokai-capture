import { SpiritList } from "@/widgets/spirit-list";
import styles from './page.module.scss';

export default function MonitoringPage() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>👻 Yokai Monitoring Dashboard</h1>
        <p className={styles.subtitle}>Tokyo Spirit Anomaly Tracking System</p>
      </header>
      <SpiritList />
    </main>
  );
}
