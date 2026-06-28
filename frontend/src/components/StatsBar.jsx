import styles from './StatsBar.module.css';

export default function StatsBar({ stats }) {
  const pct = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0;

  return (
    <div className={styles.bar}>
      <div className={styles.stat}>
        <span className={styles.value}>{stats.total}</span>
        <span className={styles.label}>Total</span>
      </div>
      <div className={`${styles.stat} ${styles.todo}`}>
        <span className={styles.value}>{stats.todo}</span>
        <span className={styles.label}>To Do</span>
      </div>
      <div className={`${styles.stat} ${styles.inprogress}`}>
        <span className={styles.value}>{stats.inProgress}</span>
        <span className={styles.label}>In Progress</span>
      </div>
      <div className={`${styles.stat} ${styles.done}`}>
        <span className={styles.value}>{stats.done}</span>
        <span className={styles.label}>Done</span>
      </div>
      <div className={styles.progress}>
        <div className={styles.progressLabel}>
          <span>Completion</span>
          <span className={styles.pct}>{pct}%</span>
        </div>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}
