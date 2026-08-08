import { useState } from "react";
import { Search, Loader2 } from "lucide-react";
import "./TopBar.css";

export default function TopBar({ unit, onUnitChange, onSearch, searchLoading, searchError }) {
  const [query, setQuery] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  }

  return (
    <div className="topbar-wrap">
      <div className="topbar">
        <div className="topbar-spacer" />
        <form className="search-pill" onSubmit={handleSubmit}>
          {searchLoading ? (
            <Loader2 size={16} className="search-icon spin" />
          ) : (
            <Search size={16} className="search-icon" />
          )}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a place..."
            aria-label="Search for a place"
          />
        </form>
        <div className="unit-toggle" role="group" aria-label="Temperature unit">
          <button
            type="button"
            className={unit === "C" ? "unit-active" : ""}
            onClick={() => onUnitChange("C")}
          >
            °C
          </button>
          <button
            type="button"
            className={unit === "F" ? "unit-active" : ""}
            onClick={() => onUnitChange("F")}
          >
            °F
          </button>
        </div>
      </div>
      {searchError && <div className="search-error">{searchError}</div>}
      <div className="topbar-divider" />
    </div>
  );
}
