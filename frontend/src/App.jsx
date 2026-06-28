import { useState, useCallback, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { useTasks } from './hooks/useTasks';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import StatsBar from './components/StatsBar';
import styles from './App.module.css';
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import { useAuth } from "./context/AuthContext";
import Login from "./components/Login";
import Register from "./components/Register";

export default function App() {
  const { user } = useAuth();
  const [showRegister, setShowRegister] = useState(false);
  const [filters, setFilters] = useState({ status: 'all', priority: 'all', sort: 'createdAt', search: '' });
  const [modal, setModal] = useState(null); // null | 'create' | { task }
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  // Sync theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Handle active sidebar tab queries
  useEffect(() => {
    if (activeTab === 'important') {
      setFilters(prev => ({ ...prev, priority: 'high', status: 'all' }));
    } else if (activeTab === 'calendar') {
      setFilters(prev => ({ ...prev, sort: 'dueDate', priority: 'all', status: 'all' }));
    } else if (activeTab === 'dashboard' || activeTab === 'all') {
      setFilters(prev => ({ ...prev, priority: 'all', status: 'all', sort: 'createdAt' }));
    }
  }, [activeTab]);

  const { tasks, stats, loading, error, createTask, updateTask, updateStatus, deleteTask } = useTasks(filters);

  const handleSubmit = useCallback(async (data) => {
    if (modal?.task) await updateTask(modal.task._id, data);
    else await createTask(data);
  }, [modal, createTask, updateTask]);

  // Filter tasks client-side for custom tabs if needed (like "active" tab)
  const displayedTasks = tasks.filter(task => {
    if (activeTab === 'active' && task.status === 'done') return false;
    return true;
  });

  if (!user) {
  return showRegister ? (
    <Register
      onSwitch={() => setShowRegister(false)}
    />
  ) : (
    <Login
      onSwitch={() => setShowRegister(true)}
    />
  );
}
  return (
    <div className={styles.dashboard}>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            fontSize: '0.875rem'
          }
        }}
      />

      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        tasks={tasks}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      <div className={styles.content}>
        <Navbar
          onNewTask={() => setModal("create")}
          search={filters.search}
          onSearchChange={(val) => setFilters(prev => ({ ...prev, search: val }))}
          theme={theme}
          onThemeToggle={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
          setSidebarOpen={setSidebarOpen}
        />

        <main className={styles.main}>
          {activeTab === 'settings' ? (
            <div style={{
              background: 'var(--bg-card)',
              border: '1.5px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: '2rem',
              animation: 'fadeIn 0.3s ease',
              boxShadow: 'var(--shadow)'
            }}>
              <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '1.5rem', fontWeight: 700 }}>⚙️ System Settings & Data Storage</h2>
              
              <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
                <div style={{ background: 'var(--bg-elevated)', padding: '1.25rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                  <h3 style={{ color: 'var(--accent)', marginBottom: '0.75rem', fontSize: '1rem', fontWeight: 600 }}>🗄️ Database Storage</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Your tasks, labels, priorities, and dates are stored in a <strong>MongoDB Database</strong>.
                  </p>
                  <div style={{ marginTop: '0.75rem', fontFamily: 'monospace', fontSize: '0.8rem', background: 'var(--bg-card)', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', wordBreak: 'break-all', color: 'var(--text-primary)' }}>
                    Connection: mongodb://localhost:27017/tasktracker
                  </div>
                </div>

                <div style={{ background: 'var(--bg-elevated)', padding: '1.25rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                  <h3 style={{ color: 'var(--accent)', marginBottom: '0.75rem', fontSize: '1rem', fontWeight: 600 }}>🌐 API Server Connection</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    The frontend communicates with an Express.js backend running locally.
                  </p>
                  <div style={{ marginTop: '0.75rem', fontFamily: 'monospace', fontSize: '0.8rem', background: 'var(--bg-card)', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}>
                    Endpoint: http://localhost:5000/api/tasks
                  </div>
                </div>

                <div style={{ background: 'var(--bg-elevated)', padding: '1.25rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                  <h3 style={{ color: 'var(--accent)', marginBottom: '0.75rem', fontSize: '1rem', fontWeight: 600 }}>🛠️ Environment Variables</h3>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <tbody>
                      <tr>
                        <td style={{ padding: '4px 0', fontWeight: 'bold' }}>PORT:</td>
                        <td style={{ padding: '4px 0', fontFamily: 'monospace', color: 'var(--text-primary)' }}>5000</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '4px 0', fontWeight: 'bold' }}>CLIENT_URL:</td>
                        <td style={{ padding: '4px 0', fontFamily: 'monospace', color: 'var(--text-primary)' }}>http://localhost:5173</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                <h4 style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Database Collections Info</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  MongoDB manages a single collection named <code>tasks</code> with automatic timestamping. Indeces are configured on fields (<code>status</code>, <code>priority</code>, and <code>createdAt</code>) to optimize query latency under high volumes.
                </p>
              </div>
            </div>
          ) : (
            <>
              <StatsBar stats={stats} />

              <div className={styles.toolbar}>
                <FilterBar filters={filters} onChange={setFilters} />
              </div>

              {loading && (
                <div className={styles.center}>
                  <div className={styles.spinner} />
                  <p className={styles.loadingText}>Loading tasks...</p>
                </div>
              )}

              {error && !loading && (
                <div className={styles.error}>
                  <span>⚠️ {error}</span>
                  <button onClick={() => window.location.reload()}>Retry</button>
                </div>
              )}

              {!loading && !error && displayedTasks.length === 0 && (
                <div className={styles.empty}>
                  <div className={styles.emptyIcon}>📋</div>
                  <h3>No tasks found</h3>
                  <p>
                    {filters.search || filters.status !== 'all' || filters.priority !== 'all'
                      ? 'Try adjusting your filters'
                      : 'Create your first task to get started'}
                  </p>
                  {!filters.search && filters.status === 'all' && filters.priority === 'all' && (
                    <button className={styles.emptyBtn} onClick={() => setModal('create')}>
                      + Create Task
                    </button>
                  )}
                </div>
              )}

              {!loading && displayedTasks.length > 0 && (
                <div className={styles.grid}>
                  {displayedTasks.map(task => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      onEdit={(t) => setModal({ task: t })}
                      onDelete={deleteTask}
                      onStatusChange={updateStatus}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {modal && (
        <TaskForm
          task={modal?.task}
          onSubmit={handleSubmit}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

