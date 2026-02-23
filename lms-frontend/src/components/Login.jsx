import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Mock authentication - in real app, this would be an API call
    const mockUsers = {
      admin: { id: 1, name: 'Admin User', email: 'admin@lms.com', role: 'admin' },
      instructor: { id: 2, name: 'Instructor User', email: 'instructor@lms.com', role: 'instructor' },
      student: { id: 3, name: 'Student User', email: 'student@lms.com', role: 'student' },
      contentCreator: { id: 4, name: 'Content Creator', email: 'creator@lms.com', role: 'contentCreator' },
    };

    // Simple mock validation
    if (email && password) {
      const user = mockUsers[role];
      if (user) {
        login(user);
        // Navigate based on role
        const roleRoutes = {
          admin: '/admin/dashboard',
          instructor: '/instructor/dashboard',
          student: '/student/dashboard',
          contentCreator: '/content-creator/dashboard',
        };
        navigate(roleRoutes[role] || '/');
      } else {
        setError('Invalid credentials');
      }
    } else {
      setError('Please fill in all fields');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>LMS Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
              <option value="admin">Admin</option>
              <option value="contentCreator">Content Creator</option>
            </select>
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
        <p className="login-hint">
          Select a role and enter any email/password to login (mock authentication)
        </p>
      </div>
    </div>
  );
};

export default Login;
