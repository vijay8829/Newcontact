import ContactGridCard from "./ContactGridCard";

const ContactGrid = ({ grouped, onSelect }) => {
  const letters = Object.keys(grouped).sort();

  return (
    <div className="contact-grid-view">
      {letters.map((letter) => (
        <div key={letter} className="grid-section">
          {/* Section letter */}
          <div className="grid-letter-header">
            <span>{letter}</span>
            <div className="grid-letter-line" />
          </div>

          {/* 3-column grid */}
          <div className="contact-grid">
            {grouped[letter].map((contact) => (
              <ContactGridCard
                key={contact.id}
                contact={contact}
                onSelect={onSelect}
              />
            ))}
          </div>
        </div>
      ))}
      <div style={{ height: 40 }} />
    </div>
  );
};

export default ContactGrid;
