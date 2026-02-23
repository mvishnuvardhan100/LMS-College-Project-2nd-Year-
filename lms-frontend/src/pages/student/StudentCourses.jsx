import './StudentPages.css';

const StudentCourses = () => {
  return (
    <div className="page-container">
      <h1>My Courses</h1>
      <div className="page-content">
        <div className="action-bar">
          <button className="btn-primary">Browse Courses</button>
        </div>
        <div className="courses-grid">
          <div className="course-card">
            <h3>React Fundamentals</h3>
            <p>Learn the basics of React and build modern web applications</p>
            <div className="course-progress">
              <span>Progress: 75%</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '75%' }}></div>
              </div>
            </div>
            <div className="course-actions">
              <button className="btn-primary">Continue</button>
              <button className="btn-secondary">View Details</button>
            </div>
          </div>
          <div className="course-card">
            <h3>Advanced JavaScript</h3>
            <p>Master advanced JavaScript concepts and patterns</p>
            <div className="course-progress">
              <span>Progress: 90%</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '90%' }}></div>
              </div>
            </div>
            <div className="course-actions">
              <button className="btn-primary">Continue</button>
              <button className="btn-secondary">View Details</button>
            </div>
          </div>
          <div className="course-card">
            <h3>Node.js Basics</h3>
            <p>Introduction to Node.js and server-side development</p>
            <div className="course-progress">
              <span>Progress: 45%</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '45%' }}></div>
              </div>
            </div>
            <div className="course-actions">
              <button className="btn-primary">Continue</button>
              <button className="btn-secondary">View Details</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentCourses;
