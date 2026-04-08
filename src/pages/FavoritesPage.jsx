import { motion } from "framer-motion";
import { Star } from "lucide-react";
import contactsData from "../data/contacts";
import { colorFor, getInitials } from "../components/avatarUtils";

const FavCard = ({ contact, onSelect, index }) => {
  const color = colorFor(contact.id);
  return (
    <motion.button
      className="fav-page-card"
      onClick={() => onSelect(contact)}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, type: "spring", stiffness: 320, damping: 26 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.94 }}
    >
      {/* Glow background */}
      <div className="fav-page-glow" style={{ background: color }} />

      <div className="fav-page-avatar-wrap">
        <div
          className="fav-page-avatar"
          style={{ boxShadow: `0 0 0 2.5px ${color}66, 0 4px 16px ${color}33` }}
        >
          {contact.image
            ? <img src={contact.image} alt={contact.name} className="avatar-img" />
            : <span className="fav-page-initials" style={{ background: color }}>{getInitials(contact.name)}</span>
          }
        </div>
        <div className="fav-page-star" style={{ background: color }}>
          <Star size={8} fill="white" color="white" />
        </div>
      </div>

      <div className="fav-page-info">
        <p className="fav-page-name">{contact.name}</p>
        <p className="fav-page-role">{contact.role}</p>
        <p className="fav-page-dept" style={{ color }}>{contact.department}</p>
      </div>
    </motion.button>
  );
};

const FavoritesPage = ({ contacts, onSelect }) => {
  const favorites = (contacts || []).slice();

  return (
    <div className="tab-screen">
      <div className="tab-header">
        <h2 className="tab-title">Favorites</h2>
        <span className="tab-count">{favorites.length}</span>
      </div>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon-wrap">⭐</div>
          <p className="empty-text">No favorites yet</p>
        </div>
      ) : (
        <div className="fav-page-scroll">
          <div className="fav-page-grid">
            {favorites.map((c, i) => (
              <FavCard key={c.id} contact={c} onSelect={onSelect} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
