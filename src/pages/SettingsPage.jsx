import { motion } from "framer-motion";
import { LayoutGrid, List, ArrowUpAZ, Building2, Check } from "lucide-react";

const Row = ({ label, desc, children }) => (
  <div className="settings-row">
    <div className="settings-row-text">
      <p className="settings-row-label">{label}</p>
      {desc && <p className="settings-row-desc">{desc}</p>}
    </div>
    <div className="settings-row-ctrl">{children}</div>
  </div>
);

const SegmentBtn = ({ active, onClick, children }) => (
  <motion.button
    className={`seg-btn ${active ? "seg-btn--active" : ""}`}
    onClick={onClick}
    whileTap={{ scale: 0.93 }}
  >
    {children}
  </motion.button>
);

const RadioRow = ({ label, desc, selected, onSelect, icon: Icon }) => (
  <button className={`settings-radio-row ${selected ? "settings-radio-row--active" : ""}`} onClick={onSelect}>
    <div className="settings-radio-icon">
      <Icon size={16} />
    </div>
    <div className="settings-radio-text">
      <p className="settings-radio-label">{label}</p>
      {desc && <p className="settings-radio-desc">{desc}</p>}
    </div>
    <div className={`settings-radio-check ${selected ? "settings-radio-check--on" : ""}`}>
      {selected && <Check size={12} strokeWidth={3} />}
    </div>
  </button>
);

const SettingsPage = ({ view, setView, sort, setSort }) => {
  const totalContacts = 105; // static count

  return (
    <div className="tab-screen">
      <div className="tab-header">
        <h2 className="tab-title">Settings</h2>
      </div>

      <div className="settings-scroll">

        {/* App info banner */}
        <div className="settings-banner">
          <div className="settings-banner-icon">📱</div>
          <div>
            <p className="settings-banner-title">Contacts</p>
            <p className="settings-banner-sub">{totalContacts} contacts · Read-only</p>
          </div>
        </div>

        {/* Display section */}
        <div className="settings-section">
          <p className="settings-section-title">Display</p>

          <Row label="Default view" desc="Choose how contacts appear on the main screen">
            <div className="seg-group">
              <SegmentBtn active={view === "grid"} onClick={() => setView("grid")}>
                <LayoutGrid size={14} />
                <span>Grid</span>
              </SegmentBtn>
              <SegmentBtn active={view === "list"} onClick={() => setView("list")}>
                <List size={14} />
                <span>List</span>
              </SegmentBtn>
            </div>
          </Row>
        </div>

        {/* Sort section */}
        <div className="settings-section">
          <p className="settings-section-title">Sorting</p>

          <RadioRow
            label="Sort by name"
            desc="Alphabetical A → Z"
            icon={ArrowUpAZ}
            selected={sort === "name"}
            onSelect={() => setSort("name")}
          />
          <RadioRow
            label="Sort by department"
            desc="Group contacts by team"
            icon={Building2}
            selected={sort === "dept"}
            onSelect={() => setSort("dept")}
          />
        </div>

        {/* About section */}
        <div className="settings-section">
          <p className="settings-section-title">About</p>

          <div className="settings-about-card">
            <div className="settings-about-row">
              <span className="settings-about-key">Version</span>
              <span className="settings-about-val">1.0.0</span>
            </div>
            <div className="settings-about-divider" />
            <div className="settings-about-row">
              <span className="settings-about-key">Data</span>
              <span className="settings-about-val">Static · No sync</span>
            </div>
            <div className="settings-about-divider" />
            <div className="settings-about-row">
              <span className="settings-about-key">Privacy</span>
              <span className="settings-about-val">All data on-device</span>
            </div>
          </div>
        </div>

        <div style={{ height: 32 }} />
      </div>
    </div>
  );
};

export default SettingsPage;
