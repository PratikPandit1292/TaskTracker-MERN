import { Calendar, Edit3, Trash2, Play, Check, RotateCcw } from 'lucide-react';
import styles from './TaskCard.module.css';

const PRIORITY_LABEL = { high: '🔴 High', medium: '🟡 Medium', low: '🟢 Low' };
const STATUS_LABEL = { 'todo': 'To Do', 'in-progress': 'In Progress', 'done': 'Done' };
const NEXT_STATUS = { 'todo': 'in-progress', 'in-progress': 'done', 'done': 'todo' };

const ACTION_ICON = {
  'todo': <Play size={13} style={{ marginRight: '4px' }} />,
  'in-progress': <Check size={13} style={{ marginRight: '4px' }} />,
  'done': <RotateCcw size={13} style={{ marginRight: '4px' }} />
};

const ACTION_LABEL = {
  'todo': 'Start',
  'in-progress': 'Complete',
  'done': 'Reopen'
};

function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  const now = new Date();
  const diff = Math.ceil((d - now) / (1000 * 60 * 60 * 24));
  const str = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  if (diff < 0) return { str, overdue: true };
  if (diff === 0) return { str: 'Today', soon: true };
  if (diff === 1) return { str: 'Tomorrow', soon: true };
  return { str };
}

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const due = task.dueDate ? formatDate(task.dueDate) : null;

  return (
    <div className={`${styles.card} ${styles[task.status.replace('-', '')]} animate-in`}>
      <div className={styles.top}>
        <span className={`${styles.priorityBadge} ${styles[`priority_${task.priority}`]}`}>
          {PRIORITY_LABEL[task.priority]}
        </span>
        <span className={`${styles.statusDot} ${styles[`status_${task.status.replace('-','')}`]}`}>
          {STATUS_LABEL[task.status]}
        </span>
      </div>

      <h3 className={`${styles.title} ${task.status === 'done' ? styles.done : ''}`}>
        {task.title}
      </h3>

      {task.description && (
        <p className={styles.description}>{task.description}</p>
      )}

      {task.tags?.length > 0 && (
        <div className={styles.tags}>
          {task.tags.map(tag => (
            <span key={tag} className={styles.tag}>#{tag}</span>
          ))}
        </div>
      )}

      <div className={styles.footer}>
        <div className={styles.meta}>
          {due && (
            <span className={`${styles.due} ${due.overdue ? styles.overdue : due.soon ? styles.soon : ''}`}>
              <Calendar size={12} style={{ marginRight: '4px', verticalAlign: 'text-bottom' }} />
              {due.str}
            </span>
          )}
          <span className={styles.created}>
            {new Date(task.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
          </span>
        </div>

        <div className={styles.actions}>
          <button
            className={`${styles.actionBtn} ${styles[task.status === 'done' ? 'reopen' : task.status === 'in-progress' ? 'complete' : 'start']}`}
            onClick={() => onStatusChange(task._id, NEXT_STATUS[task.status])}
            title={`Mark as ${NEXT_STATUS[task.status]}`}
          >
            {ACTION_ICON[task.status]}
            <span>{ACTION_LABEL[task.status]}</span>
          </button>
          <button
            className={`${styles.actionBtn} ${styles.edit}`}
            onClick={() => onEdit(task)}
            title="Edit task"
            aria-label="Edit task"
          >
            <Edit3 size={13} />
          </button>
          <button
            className={`${styles.actionBtn} ${styles.delete}`}
            onClick={() => {
              if (window.confirm(`Delete "${task.title}"?`)) onDelete(task._id);
            }}
            title="Delete task"
            aria-label="Delete task"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

