import {
  LayoutGrid,
  Map,
  Radar,
  TrendingUp,
  Settings,
  HelpCircle,
} from "lucide-react";
import "./Sidebar.css";

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { key: "maps", label: "Maps", icon: Map },
  { key: "radar", label: "Radar", icon: Radar },
  { key: "analytics", label: "Analytics", icon: TrendingUp },
];

const BOTTOM_ITEMS = [
  { key: "settings", label: "Settings", icon: Settings },
  { key: "support", label: "Support", icon: HelpCircle },
];

export default function Sidebar({ active, onSelect }) {
  return (
    <aside className="sidebar divider-right">
      <div className="sidebar-header">
        <div className="sidebar-logo">Atmosphere</div>
        <div className="sidebar-subtext">Elite Member</div>
      </div>
      <div className="sidebar-divider" />
      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
          const isActive = active === key;
          return (
            <button
              key={key}
              className={`nav-item ${isActive ? "nav-item-active" : ""}`}
              onClick={() => onSelect(key)}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && <span className="nav-item-indicator" />}
              <Icon size={18} strokeWidth={2} className="nav-item-icon" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
      <div className="sidebar-bottom">
        {BOTTOM_ITEMS.map(({ key, label, icon: Icon }) => (
          <button key={key} className="nav-item">
            <Icon size={18} strokeWidth={2} className="nav-item-icon" />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
