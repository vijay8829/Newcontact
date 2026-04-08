import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Users } from "lucide-react";
import { colorFor, getInitials } from "../components/avatarUtils";

/* Colour palette for department tiles — cycles through accent shades */
const DEPT_COLORS = [
  "#7c3aed", "#6d28d9", "#8b5cf6", "#5b21b6",
  "#4f46e5", "#6366f1", "#3730a3", "#818cf8",
  "#2563eb", "#3b82f6", "#1d4ed8", "#60a5fa",
  "#0891b2", "#06b6d4", "#0e7490", "#22d3ee",
];

const deptColor = (name) => {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return DEPT_COLORS[h % DEPT_COLORS.length];
};

/* ── Department tile ── */
const DeptTile = ({ name, count, onSelect, index }) => {
  const col = deptColor(name);
  return (
    <motion.button
      className="coll-tile"
      onClick={() => onSelect(name)}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.04, type: "spring", stiffness: 340, damping: 28 }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.93 }}
      style={{ "--tile-color": col }}
    >
      <div className="coll-tile-icon" style={{ background: col + "28", color: col }}>
        <Users size={20} />
      </div>
      <p className="coll-tile-name">{name}</p>
      <p className="coll-tile-count">{count} people</p>
      <div className="coll-tile-bar" style={{ background: col }} />
    </motion.button>
  );
};

/* ── Contact row inside a department ── */
const DeptContactRow = ({ contact, onSelect, index }) => {
  const color = colorFor(contact.id);
  return (
    <motion.button
      className="coll-contact-row"
      onClick={() => onSelect(contact)}
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.03, type: "spring", stiffness: 340, damping: 28 }}
      whileTap={{ scale: 0.97 }}
    >
      <div className="coll-avatar" style={{ background: color }}>
        {contact.image
          ? <img src={contact.image} alt={contact.name} className="avatar-img" />
          : <span className="coll-avatar-init">{getInitials(contact.name)}</span>
        }
      </div>
      <div className="coll-row-info">
        <p className="coll-row-name">{contact.name}</p>
        <p className="coll-row-role">{contact.role}</p>
      </div>
      <div className="coll-row-phone">
        {contact.phones[0]?.number}
      </div>
    </motion.button>
  );
};

/* ══════════════════════════════════════════════════
   MAIN
══════════════════════════════════════════════════ */
const CollectionsPage = ({ contacts, activeDept, setActiveDept, onSelect }) => {
  const deptMap = useMemo(() => {
    return contacts.reduce((acc, c) => {
      if (!acc[c.department]) acc[c.department] = [];
      acc[c.department].push(c);
      return acc;
    }, {});
  }, [contacts]);

  const deptList = useMemo(() =>
    Object.entries(deptMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, list]) => ({ name, count: list.length })),
    [deptMap]
  );

  const deptContacts = useMemo(() =>
    activeDept
      ? [...(deptMap[activeDept] || [])].sort((a, b) => a.name.localeCompare(b.name))
      : [],
    [activeDept, deptMap]
  );

  return (
    <div className="tab-screen">
      <AnimatePresence mode="wait">
        {activeDept ? (
          /* ── Dept drill-down view ── */
          <motion.div
            key={activeDept}
            className="coll-dept-view"
            initial={{ x: 44, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 44, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 36 }}
          >
            <div className="coll-dept-header">
              <motion.button
                className="coll-back-btn"
                onClick={() => setActiveDept(null)}
                whileHover={{ x: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <ArrowLeft size={16} />
                <span>Collections</span>
              </motion.button>
              <div className="coll-dept-title-wrap">
                <h2 className="coll-dept-title">{activeDept}</h2>
                <span className="coll-dept-count">{deptContacts.length}</span>
              </div>
            </div>

            <div className="coll-dept-list">
              {deptContacts.map((c, i) => (
                <DeptContactRow key={c.id} contact={c} onSelect={onSelect} index={i} />
              ))}
            </div>
          </motion.div>
        ) : (
          /* ── Collections grid ── */
          <motion.div
            key="grid"
            className="coll-grid-view"
            initial={{ x: -44, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -44, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 36 }}
          >
            <div className="tab-header">
              <h2 className="tab-title">Collections</h2>
              <span className="tab-count">{deptList.length}</span>
            </div>

            <div className="coll-scroll">
              <div className="coll-grid">
                {deptList.map(({ name, count }, i) => (
                  <DeptTile key={name} name={name} count={count} onSelect={setActiveDept} index={i} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CollectionsPage;
