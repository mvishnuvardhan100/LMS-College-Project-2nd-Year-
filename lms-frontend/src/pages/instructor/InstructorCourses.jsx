import './InstructorPages.css';

const InstructorCourses = () => {
  return (
    <div className="page-container">
      <h1>My Courses</h1>
      <div className="page-content">
        <div className="action-bar">
          <button className="btn-primary">Create New Course</button>
        </div>
        <div className="courses-grid">
          <div className="course-card">
            <h3>React Fundamentals</h3>
            <p>Learn the basics of React and build modern web applications</p>
            <div className="course-stats">
              <span>45 Students</span>
              <span>12 Lessons</span>
              <span>Active</span>
            </div>
            <div className="course-actions">
              <button className="btn-sm">Edit</button>
              <button className="btn-sm">View Details</button>
            </div>
          </div>
          <div className="course-card">
            <h3>Advanced JavaScript</h3>
            <p>Master advanced JavaScript concepts and patterns</p>
            <div className="course-stats">
              <span>32 Students</span>
              <span>15 Lessons</span>
              <span>Active</span>
            </div>
            <div className="course-actions">
              <button className="btn-sm">Edit</button>
              <button className="btn-sm">View Details</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorCourses;
