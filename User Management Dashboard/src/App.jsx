import "./simple.css"; //import css file
import { useEffect, useState, useMemo, useCallback } from "react";
import usersData from "./data/users.json";
import UserTable from "./components/UserTable";
import Filters from "./components/Filters";
import Pagination from "./components/Pagination";

function App() {

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All");
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);

  const usersPerPage = 10;

  useEffect(() => {
    setUsers(usersData);
  }, []);
  
  //useMemo is used
  //Filtering and sorting 
  const filteredUsers = useMemo(() => {
    return users
      .filter(u =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
      )
      .filter(u => role === "All" || u.role === role)
      .sort((a, b) =>
        sortOrder === "asc"
          ? new Date(a.lastLogin) - new Date(b.lastLogin)
          : new Date(b.lastLogin) - new Date(a.lastLogin)
      );
  }, [users, search, role, sortOrder]);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
    setPage(1);
  }, []);
 
  //pagination logic
  const start = (page - 1) * usersPerPage;
  const currentUsers = filteredUsers.slice(start, start + usersPerPage);

  return (
    <div style={{ padding: "20px" }} classname="filters">
      <h2>User Management Dashboard</h2>

      <Filters
        search={search}
        onSearch={handleSearch}
        role={role}
        setRole={setRole}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      <UserTable users={currentUsers} />

      <Pagination
        total={filteredUsers.length}
        page={page}
        perPage={usersPerPage}
        setPage={setPage}
      />
    </div>
  );
}

export default App;