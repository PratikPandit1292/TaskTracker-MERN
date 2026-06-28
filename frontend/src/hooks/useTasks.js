import { useState, useEffect, useCallback } from 'react';
import { api } from '../utils/api';
import toast from 'react-hot-toast';

export function useTasks(filters) {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, todo: 0, inProgress: 0, done: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getTasks(filters);
      setTasks(data.tasks);
      setStats(data.stats);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const createTask = async (taskData) => {
    const toastId = toast.loading('Creating task...');
    try {
      const created = await api.createTask(taskData);
      setTasks(prev => [created, ...prev]);
      setStats(prev => ({
        ...prev,
        total: prev.total + 1,
        [created.status === 'todo' ? 'todo' : created.status === 'in-progress' ? 'inProgress' : 'done']:
          (prev[created.status === 'todo' ? 'todo' : created.status === 'in-progress' ? 'inProgress' : 'done'] || 0) + 1
      }));
      toast.success('Task created!', { id: toastId });
      return created;
    } catch (err) {
      toast.error(err.message, { id: toastId });
      throw err;
    }
  };

  const updateTask = async (id, taskData) => {
    const toastId = toast.loading('Saving...');
    try {
      const updated = await api.updateTask(id, taskData);
      setTasks(prev => prev.map(t => t._id === id ? updated : t));
      toast.success('Task updated!', { id: toastId });
      return updated;
    } catch (err) {
      toast.error(err.message, { id: toastId });
      throw err;
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const updated = await api.updateStatus(id, status);
      setTasks(prev => prev.map(t => t._id === id ? updated : t));
      toast.success(`Moved to ${status}`);
      fetchTasks(); // refresh stats
    } catch (err) {
      toast.error(err.message);
    }
  };

  const deleteTask = async (id) => {
    const toastId = toast.loading('Deleting...');
    try {
      await api.deleteTask(id);
      setTasks(prev => prev.filter(t => t._id !== id));
      toast.success('Task deleted', { id: toastId });
      fetchTasks(); // refresh stats
    } catch (err) {
      toast.error(err.message, { id: toastId });
    }
  };

  return { tasks, stats, loading, error, createTask, updateTask, updateStatus, deleteTask, refetch: fetchTasks };
}
