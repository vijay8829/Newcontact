import { motion, AnimatePresence } from "framer-motion";
import { Phone, PhoneIncoming, PhoneMissed, Trash2 } from "lucide-react";
import { colorFor, getInitials } from "../components/avatarUtils";

const callTypes = [
  { type: "outgoing", Icon: Phone,         color: "#22c55e", label: "Outgoing" },
  { type: "incoming", Icon: PhoneIncoming,  color: "#3b82f6", label: "Incoming" },
  { type: "missed",   Icon: PhoneMissed,    color: "#ef4444", label: "Missed"   },
];
const pickType = (id) => callTypes[id % callTypes.length];

const timeAgo = (minutesAgo) => {
  if (minutesAgo < 60)   return `${minutesAgo}m ago`;
  if (minutesAgo < 1440) return `${Math.floor(minutesAgo / 60)}h ago`;
  return `${Math.floor(minutesAgo / 1440)}d ago`;
};

const RecentRow = ({ contact, onSelect, index }) => {
  const color = colorFor(contact.id);
  const { Icon, color: callColor } = pickType(contact.id);
  const defPh = contact.phones.find((p) => p.isDefault) || contact.phones[0];
  const ago = timeAgo(((contact.id * 37) % 180) + 3);

  return (
    <motion.div
      className="recent-call-row"
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, type: "spring", stiffness: 320, damping: 28 }}
      onClick={() => onSelect(contact)}
    >
      {/* Avatar */}
      <div className="recent-call-avatar" style={{ backgroundColor: color }}>
        {contact.image
          ? <img src={contact.image} alt={contact.name} className="avatar-img" />
          : <span className="avatar-initials-sm">{getInitials(contact.name)}</span>
        }
      </div>

      {/* Info */}
      <div className="recent-call-info">
        <div className="recent-call-top">
          <span className="recent-call-name">{contact.name}</span>
          <span className="recent-call-time">{ago}</span>
        </div>
        <div className="recent-call-meta">
          <Icon size={12} color={callColor} strokeWidth={2.2} />
          <span className="recent-call-number" style={{ color: callColor }}>{defPh.number}</span>
        </div>
      </div>

      {/* Call now button */}
      <a
        href={`tel:${defPh.number.replace(/\s/g, "")}`}
        className="recent-call-btn"
        onClick={(e) => e.stopPropagation()}
      >
        <Phone size={15} />
      </a>
    </motion.div>
  );
};

const RecentsPage = ({ recents, onSelect, onClear }) => {
  const display = recents.length > 0 ? recents : [];

  return (
    <div className="tab-screen">
      <div className="tab-header">
        <h2 className="tab-title">Recents</h2>
        {display.length > 0 && (
          <button className="clear-recents-btn" onClick={onClear}>
            <Trash2 size={14} />
            Clear
          </button>
        )}
      </div>

      {display.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon-wrap">📞</div>
          <p className="empty-text">No recent calls</p>
          <p className="empty-sub">Open contacts to start calling</p>
        </div>
      ) : (
        <div className="recent-call-list">
          <AnimatePresence>
            {display.map((c, i) => (
              <RecentRow key={c.id} contact={c} onSelect={onSelect} index={i} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default RecentsPage;
