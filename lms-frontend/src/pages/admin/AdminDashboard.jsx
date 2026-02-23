import './AdminPages.css';

const AdminDashboard = () => {
  return (
    <div className="page-container">
      <h1>Admin Dashboard</h1>
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Total Users</h3>
          <p className="stat-number">1,234</p>
        </div>
        <div className="dashboard-card">
          <h3>Total Courses</h3>
          <p className="stat-number">456</p>
        </div>
        <div className="dashboard-card">
          <h3>Active Instructors</h3>
          <p className="stat-number">89</p>
        </div>
        <div className="dashboard-card">
          <h3>Active Students</h3>
          <p className="stat-number">1,145</p>
        </div>
      </div>
      <div className="recent-activity">
        <h2>Recent Activity</h2>
        <ul>
          <li>New user registered - John Doe</li>
          <li>Course "React Fundamentals" created</li>
          <li>Instructor "Jane Smith" assigned to course</li>
        </ul>
      </div>
    </div>
  );
};

export default AdminDashboard;
