import './ContentCreatorPages.css';

const ContentCreatorDashboard = () => {
  return (
    <div className="page-container">
      <h1>Content Creator Dashboard</h1>
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Content</h3>
          <p className="stat-number">24</p>
        </div>
        <div className="stat-card">
          <h3>Published</h3>
          <p className="stat-number">18</p>
        </div>
        <div className="stat-card">
          <h3>Draft</h3>
          <p className="stat-number">6</p>
        </div>
        <div className="stat-card">
          <h3>Total Views</h3>
          <p className="stat-number">1,234</p>
        </div>
      </div>
      <div className="recent-content">
        <h2>Recent Content</h2>
        <div className="content-list">
          <div className="content-item">
            <h3>React Hooks Tutorial</h3>
            <p>Status: Published</p>
            <span className="views">Views: 234</span>
            <button className="btn-primary">Edit</button>
          </div>
          <div className="content-item">
            <h3>JavaScript ES6 Features</h3>
            <p>Status: Draft</p>
            <span className="views">Views: 0</span>
            <button className="btn-primary">Edit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentCreatorDashboard;
