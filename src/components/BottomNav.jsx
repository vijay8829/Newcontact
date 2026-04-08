import { motion } from "framer-motion";
import { Users, Star, Layers, Settings } from "lucide-react";

const tabs = [
  { id: "contacts",    label: "Contacts",    Icon: Users },
  { id: "favorites",   label: "Favorites",   Icon: Star },
  { id: "collections", label: "Collections", Icon: Layers },
  { id: "settings",    label: "Settings",    Icon: Settings },
];

const BottomNav = ({ active, onChange }) => (
  <nav className="bottom-nav">
    {tabs.map(({ id, label, Icon }) => {
      const isActive = active === id;
      return (
        <button
          key={id}
          className={`nav-tab ${isActive ? "nav-tab--active" : ""}`}
          onClick={() => onChange(id)}
        >
          {isActive && (
            <motion.div
              layoutId="nav-pill"
              className="nav-pill"
              transition={{ type: "spring", stiffness: 420, damping: 36 }}
            />
          )}
          <motion.div
            className="nav-icon-wrap"
            animate={{ y: isActive ? -2 : 0, scale: isActive ? 1.12 : 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
          >
            <Icon
              size={20}
              strokeWidth={isActive ? 2.2 : 1.8}
              className={isActive ? "nav-icon-active" : "nav-icon"}
              fill={isActive && id === "favorites" ? "currentColor" : "none"}
            />
          </motion.div>
          <span className={`nav-label ${isActive ? "nav-label-active" : ""}`}>
            {label}
          </span>
        </button>
      );
    })}
  </nav>
);

export default BottomNav;
