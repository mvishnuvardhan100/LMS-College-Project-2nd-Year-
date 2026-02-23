import './AdminPages.css';

const AdminUsers = () => {
  return (
    <div className="page-container">
      <h1>User Management</h1>
      <div className="page-content">
        <div className="action-bar">
          <button className="btn-primary">Add New User</button>
          <input type="text" placeholder="Search users..." className="search-input" />
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>John Doe</td>
              <td>john@example.com</td>
              <td>Student</td>
              <td>Active</td>
              <td>
                <button className="btn-sm">Edit</button>
                <button className="btn-sm btn-danger">Delete</button>
              </td>
            </tr>
            <tr>
              <td>2</td>
              <td>Jane Smith</td>
              <td>jane@example.com</td>
              <td>Instructor</td>
              <td>Active</td>
              <td>
                <button className="btn-sm">Edit</button>
                <button className="btn-sm btn-danger">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
