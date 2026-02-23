import './InstructorPages.css';

const InstructorDashboard = () => {
  return (
    <div className="page-container">
      <h1>Instructor Dashboard</h1>
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>My Courses</h3>
          <p className="stat-number">12</p>
        </div>
        <div className="stat-card">
          <h3>Total Students</h3>
          <p className="stat-number">345</p>
        </div>
        <div className="stat-card">
          <h3>Pending Assignments</h3>
          <p className="stat-number">23</p>
        </div>
      </div>
      <div className="recent-courses">
        <h2>My Recent Courses</h2>
        <div className="courses-list">
          <div className="course-item">
            <h3>React Fundamentals</h3>
            <p>45 students enrolled</p>
            <button className="btn-primary">View Course</button>
          </div>
          <div className="course-item">
            <h3>Advanced JavaScript</h3>
            <p>32 students enrolled</p>
            <button className="btn-primary">View Course</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
