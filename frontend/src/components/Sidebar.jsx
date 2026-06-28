import {
  LayoutDashboard,
  ClipboardList,
  Star,
  CalendarDays,
  Settings,
  CheckCircle2,
  X
} from "lucide-react";
import styles from "./Sidebar.module.css";
import { useAuth } from "../context/AuthContext";

const menuItems = [
  {
    id: "dashboard",
    icon: <LayoutDashboard size={20} />,
    title: "Dashboard",
  },
  {
    id: "all",
    icon: <ClipboardList size={20} />,
    title: "All Tasks",
  },
  {
    id: "important",
    icon: <Star size={20} />,
    title: "Important",
  },
  {
    id: "calendar",
    icon: <CalendarDays size={20} />,
    title: "Calendar",
  },
  {
    id: "settings",
    icon: <Settings size={20} />,
    title: "Settings",
  },
];

export default function Sidebar({ activeTab, setActiveTab, tasks = [], isOpen, setIsOpen }) {
  // Calculate dynamic today's goal stats
  const { user } = useAuth();
  const total = tasks.length;
  const done = tasks.filter(t => t.status === 'done').length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    if (isOpen) setIsOpen(false); // Close mobile drawer when clicked
  };

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isOpen && <div className={styles.overlay} onClick={() => setIsOpen(false)} />}

      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <div>
          {/* Logo & Mobile Close */}
          <div className={styles.logoSection}>
            <div className={styles.logo}>
              <CheckCircle2 size={24} color="#fff" />
            </div>

            <div style={{ flex: 1 }}>
              <h2 className={styles.title}>TaskTracker</h2>
              <span className={styles.subtitle}>Productivity Hub</span>
            </div>

            <button 
              className={styles.closeBtn} 
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* Menu */}
          <nav className={styles.menu}>
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`${styles.menuItem} ${
                  activeTab === item.id ? styles.active : ""
                }`}
              >
                {item.icon}
                <span>{item.title}</span>
              </button>
            ))}
          </nav>
        </div>

        <div>
          {/* Progress Card */}
          <div className={styles.progressCard}>
            <h4>Today's Goal</h4>
            <p>{total > 0 ? `Complete all ${total} tasks` : "No tasks added yet"}</p>

            <div className={styles.progressBar}>
              <div className={styles.progress} style={{ width: `${pct}%` }}></div>
            </div>

            <span>{pct}% Completed</span>
          </div>

          {/* Profile */}
          {/* Profile */}
<div className={styles.profile}>
  <div className={styles.avatar}>
    {user?.name?.charAt(0).toUpperCase()}
  </div>

  <div>
    <h4>{user?.name}</h4>
    <p>Logged In</p>
  </div>
</div>
        </div>
      </aside>
    </>
  );
}