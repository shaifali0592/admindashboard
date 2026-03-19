// src/components/Sidebar.tsx
import "./Sidebar.css";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar = ({ isOpen = true, onClose }: SidebarProps) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose} />
      )}

      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Mobile Close Button */}
        <button className="sidebar-close" onClick={onClose}>
          ×
        </button>

        <div className="sidebar-header">
          <h3>Admin Panel</h3>
        </div>
        <nav className="sidebar-nav">
          <a href="/dashboard" className="nav-item active">
            <span className="nav-icon">📊</span>
            <span>Dashboard</span>
          </a>
          <a href="/dashboard" className="nav-item">
            <span className="nav-icon">👥</span>
            <span>Users</span>
          </a>
          <a href="/dashboard" className="nav-item">
            <span className="nav-icon">📈</span>
            <span>Analytics</span>
          </a>
          <a href="/dashboard" className="nav-item">
            <span className="nav-icon">⚙️</span>
            <span>Settings</span>
          </a>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;