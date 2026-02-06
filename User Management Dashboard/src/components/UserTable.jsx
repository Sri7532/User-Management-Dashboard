//displays user data in table format
function UserTable({ users }) {
    return (
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Last Login</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.lastLogin}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  
  export default UserTable;