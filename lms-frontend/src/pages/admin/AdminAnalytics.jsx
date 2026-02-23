import './AdminPages.css';

const AdminAnalytics = () => {
  return (
    <div className="page-container">
      <h1>Analytics Dashboard</h1>
      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>User Growth</h3>
          <p>Chart showing user growth over time</p>
        </div>
        <div className="analytics-card">
          <h3>Course Completion Rate</h3>
          <p>Chart showing course completion statistics</p>
        </div>
        <div className="analytics-card">
          <h3>Revenue Overview</h3>
          <p>Chart showing revenue trends</p>
        </div>
        <div className="analytics-card">
          <h3>Popular Courses</h3>
          <ul>
            <li>React Fundamentals - 145 enrollments</li>
            <li>Node.js Advanced - 98 enrollments</li>
            <li>Python Basics - 87 enrollments</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
