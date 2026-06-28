import styles from './FilterBar.module.css';

export default function FilterBar({ filters, onChange }) {
  const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value });

  return (
    <div className={styles.bar}>
      <div className={styles.mobileSearch}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.search || ''}
          onChange={set('search')}
          className={styles.searchInput}
        />
        {filters.search && (
          <button className={styles.clear} onClick={() => onChange({ ...filters, search: '' })}>✕</button>
        )}
      </div>

      <div className={styles.selects}>
        <select value={filters.status || 'all'} onChange={set('status')} className={styles.select}>
          <option value="all">All Status</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select value={filters.priority || 'all'} onChange={set('priority')} className={styles.select}>
          <option value="all">All Priority</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <select value={filters.sort || 'createdAt'} onChange={set('sort')} className={styles.select}>
          <option value="createdAt">Newest</option>
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority</option>
          <option value="title">Title A-Z</option>
        </select>
      </div>
    </div>
  );
}

