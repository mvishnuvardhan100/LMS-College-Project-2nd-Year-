import './AdminPages.css';

const AdminCourses = () => {
  return (
    <div className="page-container">
      <h1>Course Management</h1>
      <div className="page-content">
        <div className="action-bar">
          <button className="btn-primary">Create Course</button>
          <input type="text" placeholder="Search courses..." className="search-input" />
        </div>
        <div className="courses-grid">
          <div className="course-card">
            <h3>React Fundamentals</h3>
            <p>Learn the basics of React</p>
            <div className="course-meta">
              <span>Instructor: Jane Smith</span>
              <span>Students: 45</span>
            </div>
            <div className="course-actions">
              <button className="btn-sm">Edit</button>
              <button className="btn-sm btn-danger">Delete</button>
            </div>
          </div>
          <div className="course-card">
            <h3>Node.js Advanced</h3>
            <p>Advanced Node.js concepts</p>
            <div className="course-meta">
              <span>Instructor: Bob Johnson</span>
              <span>Students: 32</span>
            </div>
            <div className="course-actions">
              <button className="btn-sm">Edit</button>
              <button className="btn-sm btn-danger">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCourses;
