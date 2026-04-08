import { motion } from "framer-motion";
import { ArrowLeft, Phone, Mail, Hash, Copy, Star, ChevronRight } from "lucide-react";
import { colorFor, getInitials } from "../components/avatarUtils";

/* ── icons ── */
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const SlackIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M5.042 15.165a2.528 2.528 0 01-2.52 2.523A2.528 2.528 0 010 15.165a2.527 2.527 0 012.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 012.521-2.52 2.527 2.527 0 012.521 2.52v6.313A2.528 2.528 0 018.834 24a2.528 2.528 0 01-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 01-2.521-2.52A2.528 2.528 0 018.834 0a2.528 2.528 0 012.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 012.521 2.521 2.528 2.528 0 01-2.521 2.521H2.522A2.528 2.528 0 010 8.834a2.528 2.528 0 012.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 012.522-2.521A2.528 2.528 0 0124 8.834a2.528 2.528 0 01-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 01-2.523 2.521 2.527 2.527 0 01-2.52-2.521V2.522A2.527 2.527 0 0115.165 0a2.528 2.528 0 012.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 012.523 2.522A2.528 2.528 0 0115.165 24a2.527 2.527 0 01-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 01-2.52-2.523 2.526 2.526 0 012.52-2.52h6.313A2.527 2.527 0 0124 15.165a2.528 2.528 0 01-2.522 2.523h-6.313z" />
  </svg>
);

const clean = (n) => n.replace(/\s/g, "");
const copy  = (t) => navigator.clipboard?.writeText(t).catch(() => {});

/* ── action button ── */
const ActionBtn = ({ icon, label, href, bg, onClick }) => {
  const inner = (
    <motion.div
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.88 }}
      className="cd-action-btn"
    >
      <div className="cd-action-icon" style={{ background: bg }}>{icon}</div>
      <span className="cd-action-label">{label}</span>
    </motion.div>
  );
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>{inner}</a>;
  return <button onClick={onClick} className="cd-action-raw">{inner}</button>;
};

/* ── info row ── */
const InfoRow = ({ icon, iconBg, primary, secondary, badge, href, onCopy }) => {
  const content = (
    <div className="cd-info-row">
      <div className="cd-info-icon-wrap" style={{ background: iconBg }}>{icon}</div>
      <div className="cd-info-text">
        <span className="cd-info-primary">{primary}</span>
        <span className="cd-info-secondary">{secondary}</span>
      </div>
      {badge && <span className="cd-badge" style={{ color: badge.color, borderColor: badge.color + "44", background: badge.color + "12" }}>{badge.label}</span>}
      {onCopy && (
        <button className="cd-copy-btn" onClick={(e) => { e.preventDefault(); e.stopPropagation(); copy(primary); }}>
          <Copy size={12} />
        </button>
      )}
      {href && <ChevronRight size={14} className="cd-row-chevron" />}
    </div>
  );
  if (href) return <a href={href} className="cd-info-link">{content}</a>;
  return <div className="cd-info-static">{content}</div>;
};

/* ══════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════ */
const ContactDetail = ({ contact, onBack }) => {
  const color  = colorFor(contact.id);
  const defPh  = contact.phones.find((p) => p.isDefault) || contact.phones[0];

  return (
    <motion.div
      className="cd-screen"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 380, damping: 38 }}
    >
      {/* ── Hero ── */}
      <div
        className="cd-hero"
        style={{ background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${color}22 0%, transparent 75%)` }}
      >
        {/* Back button */}
        <motion.button
          className="cd-back-btn"
          onClick={onBack}
          whileHover={{ x: -2 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft size={18} />
          <span>Back</span>
        </motion.button>

        {/* Avatar */}
        <motion.div
          className="cd-avatar-wrap"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 22, delay: 0.06 }}
        >
          <div
            className="cd-avatar-ring"
            style={{ boxShadow: `0 0 0 3px ${color}55, 0 8px 32px ${color}33`, borderColor: color }}
          >
            {contact.image
              ? <img src={contact.image} alt={contact.name} className="cd-avatar-img" />
              : <span className="cd-avatar-initials" style={{ background: color }}>{getInitials(contact.name)}</span>
            }
          </div>
          {contact.favorite && (
            <div className="cd-fav-badge" style={{ background: color }}>
              <Star size={9} fill="white" color="white" />
            </div>
          )}
        </motion.div>

        {/* Identity */}
        <motion.div
          className="cd-identity"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h1 className="cd-name">{contact.name}</h1>
          <p className="cd-role">{contact.role}</p>
          <div className="cd-dept-row">
            <span className="cd-dept-chip" style={{ color, borderColor: color + "44", background: color + "14" }}>
              {contact.department}
            </span>
          </div>
        </motion.div>
      </div>

      {/* ── Scrollable body ── */}
      <div className="cd-body">
        {/* Quick action row */}
        <motion.div
          className="cd-actions"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14 }}
        >
          <ActionBtn icon={<Phone size={20} />}  label="Call"      href={`tel:${clean(defPh.number)}`}            bg="#16a34a" />
          {contact.whatsapp && <ActionBtn icon={<WhatsAppIcon />} label="WhatsApp" href={`https://wa.me/${contact.whatsapp}`} bg="#22c55e" />}
          {contact.slack    && <ActionBtn icon={<SlackIcon />}    label="Slack"    href={`slack://user?team=T0&id=${contact.slack}`} bg="#4a154b" />}
          {contact.email    && <ActionBtn icon={<Mail size={20} />} label="Email"  href={`mailto:${contact.email}`}     bg="#d97706" />}
        </motion.div>

        {/* Phone numbers */}
        <motion.div className="cd-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>
          <p className="cd-card-label">Phone</p>
          {contact.phones.map((ph, i) => (
            <InfoRow
              key={i}
              icon={<Phone size={14} color="#22c55e" />}
              iconBg="#22c55e14"
              primary={ph.number}
              secondary={ph.label}
              href={`tel:${clean(ph.number)}`}
              badge={ph.isDefault ? { label: "default", color } : null}
              onCopy
            />
          ))}
        </motion.div>

        {/* Email */}
        {contact.email && (
          <motion.div className="cd-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}>
            <p className="cd-card-label">Email</p>
            <InfoRow
              icon={<Mail size={14} color="#d97706" />}
              iconBg="#d9770614"
              primary={contact.email}
              secondary="Work"
              href={`mailto:${contact.email}`}
              onCopy
            />
          </motion.div>
        )}

        {/* Slack */}
        {contact.slack && (
          <motion.div className="cd-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <p className="cd-card-label">Slack</p>
            <InfoRow
              icon={<Hash size={14} color="#9b59b6" />}
              iconBg="#9b59b614"
              primary={`@${contact.slack}`}
              secondary="Slack handle"
              onCopy
            />
          </motion.div>
        )}

        {/* WhatsApp */}
        {contact.whatsapp && (
          <motion.div className="cd-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}>
            <p className="cd-card-label">WhatsApp</p>
            <InfoRow
              icon={<WhatsAppIcon />}
              iconBg="#25d36614"
              primary={`+${contact.whatsapp}`}
              secondary="WhatsApp"
              href={`https://wa.me/${contact.whatsapp}`}
              onCopy
            />
          </motion.div>
        )}

        <div style={{ height: 40 }} />
      </div>
    </motion.div>
  );
};

export default ContactDetail;
