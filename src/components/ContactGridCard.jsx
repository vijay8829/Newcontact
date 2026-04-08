import { Phone } from "lucide-react";
import { colorFor, getInitials } from "./avatarUtils";

/* Pure CSS hover — zero JS state, zero framer-motion for hover.
   The parent .grid-card:hover selector drives everything in CSS. */

const ContactGridCard = ({ contact, onSelect }) => {
  const color = colorFor(contact.id);
  const defaultPhone = contact.phones.find((p) => p.isDefault) || contact.phones[0];

  const handleCall = (e) => {
    e.stopPropagation();
    window.location.href = `tel:${defaultPhone.number.replace(/\s/g, "")}`;
  };

  return (
    <button
      className="grid-card"
      onClick={() => onSelect(contact)}
      style={{ "--card-color": color }}
    >
      <div className="grid-avatar-wrap">
        {/* Avatar ring — border & glow driven by CSS :hover */}
        <div className="grid-avatar-circle">
          {contact.image ? (
            <img src={contact.image} alt={contact.name} className="avatar-img" />
          ) : (
            <span className="avatar-initials" style={{ background: color }}>
              {getInitials(contact.name)}
            </span>
          )}
        </div>

        {/* Call button — hidden by default, revealed by CSS .grid-card:hover */}
        <button
          className="grid-call-btn"
          onClick={handleCall}
          title={`Call ${contact.name}`}
          tabIndex={-1}
        >
          <Phone size={12} />
        </button>

        {contact.favorite && (
          <div className="grid-fav-dot" style={{ background: color }} />
        )}
      </div>

      <p className="grid-name">{contact.name}</p>
      <p className="grid-role">{contact.role}</p>
    </button>
  );
};

export default ContactGridCard;
