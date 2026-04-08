import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, MessageSquare, Mail, Hash, Star, Copy } from "lucide-react";
import { colorFor, getInitials } from "./avatarUtils";

/* ── helpers ── */
const clean = (n) => n.replace(/\s/g, "");

const copyToClipboard = (text) => {
  navigator.clipboard?.writeText(text).catch(() => {});
};

/* ── WhatsApp icon ── */
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

/* ── Slack icon ── */
const SlackIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M5.042 15.165a2.528 2.528 0 01-2.52 2.523A2.528 2.528 0 010 15.165a2.527 2.527 0 012.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 012.521-2.52 2.527 2.527 0 012.521 2.52v6.313A2.528 2.528 0 018.834 24a2.528 2.528 0 01-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 01-2.521-2.52A2.528 2.528 0 018.834 0a2.528 2.528 0 012.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 012.521 2.521 2.528 2.528 0 01-2.521 2.521H2.522A2.528 2.528 0 010 8.834a2.528 2.528 0 012.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 012.522-2.521A2.528 2.528 0 0124 8.834a2.528 2.528 0 01-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 01-2.523 2.521 2.527 2.527 0 01-2.52-2.521V2.522A2.527 2.527 0 0115.165 0a2.528 2.528 0 012.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 012.523 2.522A2.528 2.528 0 0115.165 24a2.527 2.527 0 01-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 01-2.52-2.523 2.526 2.526 0 012.52-2.52h6.313A2.527 2.527 0 0124 15.165a2.528 2.528 0 01-2.522 2.523h-6.313z" />
  </svg>
);

/* ── Action button ── */
const ActionBtn = ({ icon, label, href, color }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="action-btn-wrap">
    <motion.div
      className="action-icon"
      style={{ background: color }}
      whileHover={{ scale: 1.1, filter: "brightness(1.2)" }}
      whileTap={{ scale: 0.88 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
    >
      {icon}
    </motion.div>
    <span className="action-label">{label}</span>
  </a>
);

/* ── Main component ── */
const ProfileModal = ({ contact, onClose }) => {
  useEffect(() => {
    if (!contact) return;
    const fn = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [contact, onClose]);

  if (!contact && typeof document !== "undefined") return null;

  const color = contact ? colorFor(contact.id) : "#6366f1";
  const defaultPhone = contact?.phones.find((p) => p.isDefault) || contact?.phones[0];

  return (
    <AnimatePresence>
      {contact && (
        <>
          {/* Backdrop */}
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            className="modal-sheet"
            initial={{ y: "100%", borderRadius: "24px 24px 0 0" }}
            animate={{ y: 0, borderRadius: "24px 24px 0 0" }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
          >
            {/* Drag handle */}
            <div className="drag-handle" />

            {/* ── Hero header ── */}
            <div className="modal-hero" style={{
              background: `radial-gradient(ellipse at 50% 0%, ${color}28 0%, transparent 70%)`
            }}>
              {/* Close */}
              <motion.button
                className="modal-close"
                onClick={onClose}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={16} />
              </motion.button>

              {/* Avatar */}
              <motion.div
                className="modal-avatar-wrap"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 24, delay: 0.06 }}
              >
                <div
                  className="modal-avatar-ring"
                  style={{
                    boxShadow: `0 0 0 3px ${color}66, 0 0 24px ${color}44`,
                    border: `2.5px solid ${color}`,
                  }}
                >
                  {contact.image ? (
                    <img src={contact.image} alt={contact.name} className="modal-avatar-img" />
                  ) : (
                    <span className="modal-avatar-initials" style={{ background: color }}>
                      {getInitials(contact.name)}
                    </span>
                  )}
                </div>
                {contact.favorite && (
                  <div className="modal-fav-badge" style={{ background: color }}>
                    <Star size={9} fill="white" color="white" />
                  </div>
                )}
              </motion.div>

              {/* Name + role */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="modal-name">{contact.name}</h2>
                <p className="modal-role">{contact.role}</p>
                <span className="modal-dept-badge" style={{ color, borderColor: `${color}44`, background: `${color}12` }}>
                  {contact.department}
                </span>
              </motion.div>
            </div>

            {/* ── Action buttons ── */}
            <motion.div
              className="action-row"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 }}
            >
              <ActionBtn
                icon={<Phone size={20} />}
                label="Call"
                href={`tel:${clean(defaultPhone.number)}`}
                color="#22c55e"
              />
              <ActionBtn
                icon={<MessageSquare size={20} />}
                label="Message"
                href={`sms:${clean(defaultPhone.number)}`}
                color="#3b82f6"
              />
              {contact.whatsapp && (
                <ActionBtn
                  icon={<WhatsAppIcon />}
                  label="WhatsApp"
                  href={`https://wa.me/${contact.whatsapp}`}
                  color="#25d366"
                />
              )}
              {contact.slack && (
                <ActionBtn
                  icon={<SlackIcon />}
                  label="Slack"
                  href={`slack://user?team=T00000000&id=${contact.slack}`}
                  color="#4a154b"
                />
              )}
              {contact.email && (
                <ActionBtn
                  icon={<Mail size={20} />}
                  label="Email"
                  href={`mailto:${contact.email}`}
                  color="#f59e0b"
                />
              )}
            </motion.div>

            {/* ── Divider ── */}
            <div className="modal-divider" />

            {/* ── Phone numbers ── */}
            <motion.div
              className="modal-section"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
            >
              <p className="section-label">Phone</p>
              {contact.phones.map((phone, i) => (
                <div key={i} className="phone-row">
                  <a href={`tel:${clean(phone.number)}`} className="phone-row-inner">
                    <div className="phone-icon-wrap" style={{ background: "#22c55e18" }}>
                      <Phone size={14} color="#22c55e" />
                    </div>
                    <div className="phone-row-text">
                      <span className="phone-number">{phone.number}</span>
                      <span className="phone-label-tag">{phone.label}</span>
                    </div>
                    {phone.isDefault && (
                      <span className="default-badge" style={{ color, borderColor: `${color}44`, background: `${color}12` }}>
                        default
                      </span>
                    )}
                  </a>
                  <button
                    className="copy-btn"
                    onClick={() => copyToClipboard(phone.number)}
                    title="Copy number"
                  >
                    <Copy size={12} />
                  </button>
                </div>
              ))}
            </motion.div>

            {/* ── Email ── */}
            {contact.email && (
              <motion.div
                className="modal-section"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22 }}
              >
                <p className="section-label">Email</p>
                <div className="phone-row">
                  <a href={`mailto:${contact.email}`} className="phone-row-inner">
                    <div className="phone-icon-wrap" style={{ background: "#f59e0b18" }}>
                      <Mail size={14} color="#f59e0b" />
                    </div>
                    <div className="phone-row-text">
                      <span className="phone-number">{contact.email}</span>
                      <span className="phone-label-tag">Work</span>
                    </div>
                  </a>
                  <button className="copy-btn" onClick={() => copyToClipboard(contact.email)} title="Copy email">
                    <Copy size={12} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ── Slack ── */}
            {contact.slack && (
              <motion.div
                className="modal-section"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <p className="section-label">Slack</p>
                <div className="phone-row">
                  <div className="phone-row-inner">
                    <div className="phone-icon-wrap" style={{ background: "#4a154b28" }}>
                      <Hash size={14} color="#9b59b6" />
                    </div>
                    <div className="phone-row-text">
                      <span className="phone-number">@{contact.slack}</span>
                      <span className="phone-label-tag">Slack handle</span>
                    </div>
                  </div>
                  <button className="copy-btn" onClick={() => copyToClipboard(`@${contact.slack}`)} title="Copy handle">
                    <Copy size={12} />
                  </button>
                </div>
              </motion.div>
            )}

            <div style={{ height: 36 }} />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProfileModal;
