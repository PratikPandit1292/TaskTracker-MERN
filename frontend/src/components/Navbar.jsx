import { Bell, Search, Sun, Moon, Menu } from "lucide-react";
import styles from "./Navbar.module.css";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ onNewTask, search, onSearchChange, theme, onThemeToggle, setSidebarOpen }) {
  const { user, logout } = useAuth();
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className={styles.navbar}>
      <div className={styles.left}>
        <button 
          className={styles.menuBtn} 
          onClick={() => setSidebarOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>

        <div>
          <h2 className={styles.heading}>
  👋 Welcome Back{user ? `, ${user.name}` : ""}
</h2>
          <p className={styles.date}>{today}</p>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.searchBox}>
          <Search size={18} className={styles.searchIcon} />
          <input 
            placeholder="Search tasks..." 
            value={search || ''} 
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <button className={styles.iconBtn} aria-label="Notifications">
          <Bell size={20} />
        </button>

        <button 
          className={styles.iconBtn} 
          onClick={onThemeToggle}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div style={{ display: "flex", gap: "10px" }}>
  <button
    className={styles.newBtn}
    onClick={onNewTask}
  >
    + New Task
  </button>

  <button
    className={styles.iconBtn}
    onClick={() => {
      logout();
      window.location.reload();
    }}
  >
    Logout
  </button>
</div>
      </div>
    </header>
  );
}
