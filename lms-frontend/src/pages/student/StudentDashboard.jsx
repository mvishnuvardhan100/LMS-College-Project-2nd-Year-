import './StudentPages.css';

const StudentDashboard = () => {
  return (
    <div className="page-container">
      <h1>Student Dashboard</h1>
      <div className="dashboard-overview">
        <div className="overview-card">
          <h3>Enrolled Courses</h3>
          <p className="stat-number">5</p>
        </div>
        <div className="overview-card">
          <h3>Completed Courses</h3>
          <p className="stat-number">2</p>
        </div>
        <div className="overview-card">
          <h3>Pending Assignments</h3>
          <p className="stat-number">3</p>
        </div>
        <div className="overview-card">
          <h3>Average Grade</h3>
          <p className="stat-number">A-</p>
        </div>
      </div>
      <div className="my-courses-preview">
        <h2>My Courses</h2>
        <div className="courses-grid">
          <div className="course-card">
            <h3>React Fundamentals</h3>
            <p>Progress: 75%</p>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '75%' }}></div>
            </div>
            <button className="btn-primary">Continue Learning</button>
          </div>
          <div className="course-card">
            <h3>Advanced JavaScript</h3>
            <p>Progress: 90%</p>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '90%' }}></div>
            </div>
            <button className="btn-primary">Continue Learning</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
