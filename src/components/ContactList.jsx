import { useRef } from "react";
import ContactCard from "./ContactCard";

const ContactList = ({ grouped, onSelect }) => {
  const letters = Object.keys(grouped).sort();
  const sectionRefs = useRef({});

  const scrollTo = (letter) => {
    sectionRefs.current[letter]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="contact-list-view">
      {/* Main list */}
      <div className="contact-list">
        {letters.map((letter) => (
          <div
            key={letter}
            className="letter-section"
            ref={(el) => (sectionRefs.current[letter] = el)}
          >
            <div className="letter-header">
              <span>{letter}</span>
            </div>
            <div className="letter-group">
              {grouped[letter].map((contact, idx) => (
                <div key={contact.id}>
                  <ContactCard contact={contact} onSelect={onSelect} />
                  {idx < grouped[letter].length - 1 && (
                    <div className="row-divider" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div style={{ height: 40 }} />
      </div>

      {/* A–Z fast scroll sidebar */}
      <div className="alpha-sidebar">
        {letters.map((letter) => (
          <button
            key={letter}
            className="alpha-btn"
            onClick={() => scrollTo(letter)}
          >
            {letter}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ContactList;
