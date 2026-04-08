import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutGrid, List } from "lucide-react";
import staticContacts from "./data/contacts";
import { colorFor, getInitials } from "./components/avatarUtils";
import BottomNav       from "./components/BottomNav";
import SearchBar       from "./components/SearchBar";
import FilterChips     from "./components/FilterChips";
import ContactGrid     from "./components/ContactGrid";
import ContactList     from "./components/ContactList";
import ContactDetail   from "./pages/ContactDetail";
import FavoritesPage   from "./pages/FavoritesPage";
import CollectionsPage from "./pages/CollectionsPage";
import SettingsPage    from "./pages/SettingsPage";
import { Star } from "lucide-react";

const TAB_ORDER = ["contacts", "favorites", "collections", "settings"];

export default function App() {
  const [tab,     setTab]     = useState("contacts");
  const [prevTab, setPrevTab] = useState("contacts");
  const [detail,  setDetail]  = useState(null);
  const [view,    setView]    = useState("grid");   // "grid" | "list"
  const [sort,    setSort]    = useState("name");   // "name" | "dept"
  const [search,  setSearch]  = useState("");
  const [filter,  setFilter]  = useState("All");
  const [showFavs,setShowFavs]= useState(true);
  // For collections: drill-down into a department
  const [collDept,setCollDept]= useState(null);

  const changeTab = useCallback((next) => {
    setPrevTab(tab); setTab(next); setDetail(null); setCollDept(null);
  }, [tab]);

  const openContact = useCallback((contact) => {
    setDetail(contact);
  }, []);

  const dir = TAB_ORDER.indexOf(tab) >= TAB_ORDER.indexOf(prevTab) ? 1 : -1;

  const departments = useMemo(() => {
    const d = [...new Set(staticContacts.map((c) => c.department))].sort();
    return ["All", ...d];
  }, []);

  const favorites = useMemo(
    () => staticContacts.filter((c) => c.favorite).sort((a, b) => a.name.localeCompare(b.name)),
    []
  );

  const filtered = useMemo(() => {
    let res = staticContacts;
    if (filter !== "All") res = res.filter((c) => c.department === filter);
    const q = search.toLowerCase().trim();
    if (q) res = res.filter((c) =>
      c.name.toLowerCase().includes(q) ||
      c.phones.some((p) => p.number.replace(/\s/g, "").includes(q)) ||
      c.department.toLowerCase().includes(q) ||
      (c.role || "").toLowerCase().includes(q)
    );
    return res;
  }, [search, filter]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) =>
      sort === "dept"
        ? a.department.localeCompare(b.department) || a.name.localeCompare(b.name)
        : a.name.localeCompare(b.name)
    );
  }, [filtered, sort]);

  const grouped = useMemo(() => {
    return sorted.reduce((acc, c) => {
      const key = sort === "dept" ? c.department : c.name[0].toUpperCase();
      if (!acc[key]) acc[key] = [];
      acc[key].push(c);
      return acc;
    }, {});
  }, [sorted, sort]);

  const isSearching = search.trim().length > 0 || filter !== "All";
  const totalCount  = staticContacts.length;

  return (
    <div className="app-shell">
      <div className="status-bar" />

      <div className="app-body">
        <AnimatePresence mode="wait">
          {detail ? (
            <ContactDetail key="detail" contact={detail} onBack={() => setDetail(null)} />
          ) : (
            <motion.div
              key={tab}
              className="tab-page"
              custom={dir}
              variants={{
                enter:  (d) => ({ x: d > 0 ? 44 : -44, opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit:   (d) => ({ x: d > 0 ? -44 : 44, opacity: 0 }),
              }}
              initial="enter" animate="center" exit="exit"
              transition={{ type: "spring", stiffness: 400, damping: 38 }}
            >
              {tab === "contacts" && (
                <ContactsTab
                  view={view} setView={setView}
                  search={search} setSearch={setSearch}
                  filter={filter} setFilter={setFilter}
                  departments={departments} favorites={favorites}
                  grouped={grouped} isSearching={isSearching}
                  showFavs={showFavs} setShowFavs={setShowFavs}
                  totalCount={totalCount}
                  onSelect={openContact}
                />
              )}
              {tab === "favorites" && (
                <FavoritesPage contacts={favorites} onSelect={openContact} />
              )}
              {tab === "collections" && (
                <CollectionsPage
                  contacts={staticContacts}
                  activeDept={collDept}
                  setActiveDept={setCollDept}
                  onSelect={openContact}
                />
              )}
              {tab === "settings" && (
                <SettingsPage view={view} setView={setView} sort={sort} setSort={setSort} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BottomNav active={tab} onChange={changeTab} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   CONTACTS TAB
═══════════════════════════════════════════════════ */
function ContactsTab({
  view, setView, search, setSearch, filter, setFilter,
  departments, favorites, grouped, isSearching,
  showFavs, setShowFavs, totalCount, onSelect,
}) {
  return (
    <div className="contacts-tab">
      <header className="app-header">
        <div className="header-left">
          <h1 className="app-title">Contacts</h1>
          <span className="contact-count">{totalCount}</span>
        </div>
        <div className="header-right">
          <button
            className={`toggle-btn ${view === "grid" ? "active" : ""}`}
            onClick={() => setView("grid")} title="Grid view"
          ><LayoutGrid size={15} /></button>
          <button
            className={`toggle-btn ${view === "list" ? "active" : ""}`}
            onClick={() => setView("list")} title="List view"
          ><List size={15} /></button>
        </div>
      </header>

      <div className="search-wrapper">
        <SearchBar search={search} setSearch={setSearch} />
      </div>

      <FilterChips options={departments} selected={filter} onChange={setFilter} />

      <div className="list-scroll">
        {favorites.length > 0 && view === "grid" && !isSearching && (
          <div className="section-block">
            <div className="section-header-row">
              <div className="section-header-left">
                <Star size={12} className="section-star-icon" />
                <span className="section-header-label">Favourites</span>
              </div>
              <button className="section-toggle" onClick={() => setShowFavs((v) => !v)}>
                {showFavs ? "Hide" : "Show"}
              </button>
            </div>
            <AnimatePresence>
              {showFavs && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="favs-grid">
                    {favorites.map((c) => <FavChip key={c.id} contact={c} onSelect={onSelect} />)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {Object.keys(grouped).length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon-wrap">🔍</div>
            <p className="empty-text">No contacts found</p>
            <p className="empty-sub">Try a different name or department</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {view === "grid" ? (
              <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.14 }}>
                <ContactGrid grouped={grouped} onSelect={onSelect} />
              </motion.div>
            ) : (
              <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.14 }}>
                <ContactList grouped={grouped} onSelect={onSelect} />
              </motion.div>
            )}
          </AnimatePresence>
        )}

        <div style={{ height: 16 }} />
      </div>
    </div>
  );
}

/* ── Favourite strip chip ── */
function FavChip({ contact, onSelect }) {
  const color = colorFor(contact.id);
  return (
    <button className="fav-card" onClick={() => onSelect(contact)}>
      <div className="fav-avatar" style={{ backgroundColor: color }}>
        {contact.image
          ? <img src={contact.image} alt={contact.name} className="avatar-img" />
          : <span className="avatar-initials-sm">{getInitials(contact.name)}</span>
        }
      </div>
      <span className="fav-name">{contact.name.split(" ")[0]}</span>
    </button>
  );
}
