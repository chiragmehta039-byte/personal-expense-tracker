function SearchBar({
  searchTerm,
  setSearchTerm
}) {
  return (
    <input
      type="text"
      placeholder="Search Expenses..."
      value={searchTerm}
      onChange={(e) =>
        setSearchTerm(e.target.value)
      }
      className="search-bar"
    />
  );
}

export default SearchBar;