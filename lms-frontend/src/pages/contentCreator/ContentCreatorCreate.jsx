import { useState } from 'react';
import './ContentCreatorPages.css';

const ContentCreatorCreate = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [type, setType] = useState('article');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle content creation
    console.log('Creating content:', { title, description, content, type });
    alert('Content created successfully!');
  };

  return (
    <div className="page-container">
      <h1>Create Content</h1>
      <div className="page-content">
        <form onSubmit={handleSubmit} className="content-form">
          <div className="form-group">
            <label>Content Type</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="article">Article</option>
              <option value="video">Video</option>
              <option value="tutorial">Tutorial</option>
              <option value="quiz">Quiz</option>
            </select>
          </div>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter content title"
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter content description"
              rows="3"
              required
            />
          </div>
          <div className="form-group">
            <label>Content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter your content here..."
              rows="10"
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary">Publish</button>
            <button type="button" className="btn-secondary">Save as Draft</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContentCreatorCreate;
