import { Search, X } from "lucide-react";

const SearchBar = ({ search, setSearch }) => (
  <div className="search-bar">
    <Search className="search-icon" size={15} />
    <input
      type="text"
      placeholder="Search name, role, department…"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search-input"
      autoComplete="off"
      spellCheck={false}
    />
    {search && (
      <button className="search-clear" onClick={() => setSearch("")}>
        <X size={13} />
      </button>
    )}
  </div>
);

export default SearchBar;
