import { useState, useEffect } from 'react';
import styles from './TaskForm.module.css';

const EMPTY = { title: '', description: '', status: 'todo', priority: 'medium', dueDate: '', tags: '' };

export default function TaskForm({ task, onSubmit, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'todo',
        priority: task.priority || 'medium',
        dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
        tags: (task.tags || []).join(', ')
      });
    }
  }, [task]);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    else if (form.title.trim().length < 2) e.title = 'Title must be at least 2 characters';
    else if (form.title.trim().length > 100) e.title = 'Title must be under 100 characters';
    if (form.description.length > 500) e.description = 'Description must be under 500 characters';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
        dueDate: form.dueDate || null
      };
      await onSubmit(payload);
      onClose();
    } catch { /* toast handles it */ }
    finally { setSubmitting(false); }
  };

  const set = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
  };

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} role="dialog" aria-modal="true">
        <div className={styles.header}>
          <h2 className={styles.title}>{task ? 'Edit Task' : 'New Task'}</h2>
          <button className={styles.close} onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className={styles.field}>
            <label htmlFor="title">Title <span className={styles.req}>*</span></label>
            <input
              id="title"
              type="text"
              value={form.title}
              onChange={set('title')}
              placeholder="What needs to be done?"
              className={errors.title ? styles.inputError : styles.input}
              maxLength={100}
            />
            {errors.title && <span className={styles.error}>{errors.title}</span>}
            <span className={styles.counter}>{form.title.length}/100</span>
          </div>

          <div className={styles.field}>
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={form.description}
              onChange={set('description')}
              placeholder="Add details (optional)"
              className={errors.description ? styles.inputError : styles.input}
              rows={3}
              maxLength={500}
            />
            {errors.description && <span className={styles.error}>{errors.description}</span>}
            <span className={styles.counter}>{form.description.length}/500</span>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="status">Status</label>
              <select id="status" value={form.status} onChange={set('status')} className={styles.select}>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="priority">Priority</label>
              <select id="priority" value={form.priority} onChange={set('priority')} className={styles.select}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="dueDate">Due Date</label>
            <input
              id="dueDate"
              type="date"
              value={form.dueDate}
              onChange={set('dueDate')}
              className={styles.input}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="tags">Tags <span className={styles.hint}>(comma-separated)</span></label>
            <input
              id="tags"
              type="text"
              value={form.tags}
              onChange={set('tags')}
              placeholder="design, frontend, bug..."
              className={styles.input}
            />
          </div>

          <div className={styles.actions}>
            <button type="button" onClick={onClose} className={styles.btnSecondary}>Cancel</button>
            <button type="submit" className={styles.btnPrimary} disabled={submitting}>
              {submitting ? 'Saving...' : task ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
