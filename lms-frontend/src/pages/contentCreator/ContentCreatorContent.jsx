import './ContentCreatorPages.css';

const ContentCreatorContent = () => {
  return (
    <div className="page-container">
      <h1>My Content</h1>
      <div className="page-content">
        <div className="action-bar">
          <button className="btn-primary">Create New Content</button>
          <select className="filter-select">
            <option>All Content</option>
            <option>Published</option>
            <option>Draft</option>
          </select>
        </div>
        <div className="content-grid">
          <div className="content-card">
            <h3>React Hooks Tutorial</h3>
            <p>Comprehensive guide to React Hooks</p>
            <div className="content-meta">
              <span className="status-badge published">Published</span>
              <span>Views: 234</span>
              <span>Created: Dec 15, 2024</span>
            </div>
            <div className="content-actions">
              <button className="btn-sm">Edit</button>
              <button className="btn-sm">View</button>
              <button className="btn-sm btn-danger">Delete</button>
            </div>
          </div>
          <div className="content-card">
            <h3>JavaScript ES6 Features</h3>
            <p>Learn modern JavaScript features</p>
            <div className="content-meta">
              <span className="status-badge draft">Draft</span>
              <span>Views: 0</span>
              <span>Created: Dec 20, 2024</span>
            </div>
            <div className="content-actions">
              <button className="btn-sm">Edit</button>
              <button className="btn-sm">Publish</button>
              <button className="btn-sm btn-danger">Delete</button>
            </div>
          </div>
          <div className="content-card">
            <h3>Node.js Best Practices</h3>
            <p>Best practices for Node.js development</p>
            <div className="content-meta">
              <span className="status-badge published">Published</span>
              <span>Views: 156</span>
              <span>Created: Dec 10, 2024</span>
            </div>
            <div className="content-actions">
              <button className="btn-sm">Edit</button>
              <button className="btn-sm">View</button>
              <button className="btn-sm btn-danger">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentCreatorContent;
