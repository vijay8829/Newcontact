import { colorFor, getInitials } from "./avatarUtils";

const RecentRow = ({ contacts, onSelect }) => {
  return (
    <div className="recent-section">
      <p className="recent-label">Recently Viewed</p>
      <div className="recent-scroll">
        {contacts.map((c) => (
          <button key={c.id} className="recent-item" onClick={() => onSelect(c)}>
            <div
              className="recent-avatar"
              style={{ backgroundColor: colorFor(c.id) }}
            >
              {c.image ? (
                <img src={c.image} alt={c.name} className="avatar-img" />
              ) : (
                <span className="avatar-initials-sm">{getInitials(c.name)}</span>
              )}
            </div>
            <span className="recent-name">{c.name.split(" ")[0]}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecentRow;
