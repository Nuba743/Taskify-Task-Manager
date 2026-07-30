import { useState } from "react";

function SearchBar({ getTasks }) {

  const [search, setSearch] = useState("");

  const handleSearch = () => {
    getTasks(search);
  };

  return (
    <div className="search-container">

      <input
        type="text"
        placeholder="Search Task..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={handleSearch}>
        Search
      </button>

      <button
        onClick={() => {
          setSearch("");
          getTasks("");
        }}
      >
        Reset
      </button>

    </div>
  );
}

export default SearchBar;