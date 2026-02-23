import './StudentPages.css';

const StudentAssignments = () => {
  return (
    <div className="page-container">
      <h1>My Assignments</h1>
      <div className="page-content">
        <div className="assignments-list">
          <div className="assignment-card">
            <div className="assignment-header">
              <h3>React Project - Todo App</h3>
              <span className="status-badge pending">Pending</span>
            </div>
            <p>Course: React Fundamentals</p>
            <p className="due-date">Due: Dec 25, 2024</p>
            <div className="assignment-actions">
              <button className="btn-primary">Submit Assignment</button>
              <button className="btn-secondary">View Details</button>
            </div>
          </div>
          <div className="assignment-card">
            <div className="assignment-header">
              <h3>JavaScript Algorithms</h3>
              <span className="status-badge submitted">Submitted</span>
            </div>
            <p>Course: Advanced JavaScript</p>
            <p className="due-date">Due: Dec 20, 2024</p>
            <div className="assignment-actions">
              <button className="btn-secondary">View Submission</button>
            </div>
          </div>
          <div className="assignment-card">
            <div className="assignment-header">
              <h3>Node.js API Project</h3>
              <span className="status-badge pending">Pending</span>
            </div>
            <p>Course: Node.js Basics</p>
            <p className="due-date">Due: Jan 5, 2025</p>
            <div className="assignment-actions">
              <button className="btn-primary">Submit Assignment</button>
              <button className="btn-secondary">View Details</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentAssignments;
