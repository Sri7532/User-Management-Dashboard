// componet to handle searching ,flitering and sorting
function Filters({ search, onSearch, role, setRole, sortOrder, setSortOrder }) {
    return (
      <div className="filters" style={{ marginBottom: "10px" }}>
        <input
          placeholder="Search name or email"
          value={search}
          onChange={onSearch}
        />
  
        <select onChange={(e) => setRole(e.target.value)}>
          <option>All</option>
          <option>Admin</option>
          <option>User</option>
        </select>
  
        <button onClick={() =>
          setSortOrder(sortOrder === "asc" ? "desc" : "asc")
        }>
          Sort by Last Login
        </button>
      </div>
    );
  }
  
  export default Filters;