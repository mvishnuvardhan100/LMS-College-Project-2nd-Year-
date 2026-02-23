import './InstructorPages.css';

const InstructorAssignments = () => {
  return (
    <div className="page-container">
      <h1>Assignments</h1>
      <div className="page-content">
        <div className="action-bar">
          <button className="btn-primary">Create Assignment</button>
        </div>
        <div className="assignments-list">
          <div className="assignment-card">
            <h3>React Project - Todo App</h3>
            <p>Course: React Fundamentals</p>
            <div className="assignment-meta">
              <span>Due: Dec 25, 2024</span>
              <span>Submissions: 23/45</span>
            </div>
            <div className="assignment-actions">
              <button className="btn-sm">View Submissions</button>
              <button className="btn-sm">Edit</button>
            </div>
          </div>
          <div className="assignment-card">
            <h3>JavaScript Algorithms</h3>
            <p>Course: Advanced JavaScript</p>
            <div className="assignment-meta">
              <span>Due: Dec 30, 2024</span>
              <span>Submissions: 18/32</span>
            </div>
            <div className="assignment-actions">
              <button className="btn-sm">View Submissions</button>
              <button className="btn-sm">Edit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorAssignments;
