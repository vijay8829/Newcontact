import { motion } from "framer-motion";
import { Phone, ChevronRight } from "lucide-react";
import { colorFor, getInitials } from "./avatarUtils";

const ContactCard = ({ contact, onSelect }) => {
  const color = colorFor(contact.id);
  const defaultPhone = contact.phones.find((p) => p.isDefault) || contact.phones[0];

  const handleCall = (e) => {
    e.stopPropagation();
    window.location.href = `tel:${defaultPhone.number.replace(/\s/g, "")}`;
  };

  return (
    <motion.div
      className="contact-row"
      onClick={() => onSelect(contact)}
      whileTap={{ backgroundColor: "rgba(99,102,241,0.10)" }}
      transition={{ duration: 0.1 }}
    >
      {/* Avatar */}
      <div
        className="contact-avatar"
        style={{ backgroundColor: color, boxShadow: `0 0 0 2px ${color}44` }}
      >
        {contact.image ? (
          <img src={contact.image} alt={contact.name} className="avatar-img" />
        ) : (
          <span className="avatar-initials">{getInitials(contact.name)}</span>
        )}
      </div>

      {/* Info */}
      <div className="contact-info">
        <div className="contact-name-row">
          <p className="contact-name">{contact.name}</p>
          {contact.favorite && <span className="inline-fav-dot" style={{ background: color }} />}
        </div>
        <p className="contact-meta">{contact.role} · {contact.department}</p>
        <p className="contact-phone">{defaultPhone.number}</p>
      </div>

      {/* Actions */}
      <div className="row-actions">
        <button className="quick-call-btn" onClick={handleCall} title="Call">
          <Phone size={14} />
        </button>
        <ChevronRight size={14} className="row-chevron" />
      </div>
    </motion.div>
  );
};

export default ContactCard;
