import './InstructorPages.css';

const InstructorStudents = () => {
  return (
    <div className="page-container">
      <h1>My Students</h1>
      <div className="page-content">
        <div className="action-bar">
          <input type="text" placeholder="Search students..." className="search-input" />
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Progress</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>John Doe</td>
              <td>john@example.com</td>
              <td>React Fundamentals</td>
              <td>75%</td>
              <td>
                <button className="btn-sm">View Profile</button>
              </td>
            </tr>
            <tr>
              <td>Jane Smith</td>
              <td>jane@example.com</td>
              <td>Advanced JavaScript</td>
              <td>90%</td>
              <td>
                <button className="btn-sm">View Profile</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InstructorStudents;
