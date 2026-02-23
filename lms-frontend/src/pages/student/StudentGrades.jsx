import './StudentPages.css';

const StudentGrades = () => {
  return (
    <div className="page-container">
      <h1>My Grades</h1>
      <div className="page-content">
        <div className="grades-summary">
          <div className="summary-card">
            <h3>Overall GPA</h3>
            <p className="gpa">3.75</p>
          </div>
          <div className="summary-card">
            <h3>Total Courses</h3>
            <p className="stat-number">5</p>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Course</th>
              <th>Assignment</th>
              <th>Grade</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>React Fundamentals</td>
              <td>React Project - Todo App</td>
              <td>A</td>
              <td>Graded</td>
            </tr>
            <tr>
              <td>Advanced JavaScript</td>
              <td>JavaScript Algorithms</td>
              <td>A-</td>
              <td>Graded</td>
            </tr>
            <tr>
              <td>Node.js Basics</td>
              <td>Node.js API Project</td>
              <td>-</td>
              <td>Pending</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentGrades;
