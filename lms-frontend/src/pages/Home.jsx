import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { isAuthenticated, userRole } = useAuth();

  if (isAuthenticated) {
    // Redirect to role-specific dashboard
    const roleRoutes = {
      admin: '/admin/dashboard',
      instructor: '/instructor/dashboard',
      student: '/student/dashboard',
      contentCreator: '/content-creator/dashboard',
    };
    const redirectPath = roleRoutes[userRole] || '/login';
    window.location.href = redirectPath;
    return null;
  }

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Welcome to LMS</h1>
        <p>Your comprehensive Learning Management System</p>
        <div className="cta-buttons">
          <Link to="/login" className="btn-primary">
            Login
          </Link>
        </div>
      </div>
      <div className="features-section">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>For Students</h3>
            <p>Access courses, submit assignments, and track your progress</p>
          </div>
          <div className="feature-card">
            <h3>For Instructors</h3>
            <p>Create courses, manage students, and grade assignments</p>
          </div>
          <div className="feature-card">
            <h3>For Admins</h3>
            <p>Manage users, courses, and system analytics</p>
          </div>
          <div className="feature-card">
            <h3>For Content Creators</h3>
            <p>Create and publish educational content</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
