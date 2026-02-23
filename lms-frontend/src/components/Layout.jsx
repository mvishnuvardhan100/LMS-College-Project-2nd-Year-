import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

const Layout = () => {
  const { user, logout, userRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRoleRoutes = () => {
    switch (userRole) {
      case 'admin':
        return [
          { path: '/admin/dashboard', label: 'Dashboard' },
          { path: '/admin/users', label: 'Users' },
          { path: '/admin/courses', label: 'Courses' },
          { path: '/admin/analytics', label: 'Analytics' },
        ];
      case 'instructor':
        return [
          { path: '/instructor/dashboard', label: 'Dashboard' },
          { path: '/instructor/courses', label: 'My Courses' },
          { path: '/instructor/students', label: 'Students' },
          { path: '/instructor/assignments', label: 'Assignments' },
        ];
      case 'student':
        return [
          { path: '/student/dashboard', label: 'Dashboard' },
          { path: '/student/courses', label: 'My Courses' },
          { path: '/student/assignments', label: 'Assignments' },
          { path: '/student/grades', label: 'Grades' },
        ];
      case 'contentCreator':
        return [
          { path: '/content-creator/dashboard', label: 'Dashboard' },
          { path: '/content-creator/content', label: 'My Content' },
          { path: '/content-creator/create', label: 'Create Content' },
        ];
      default:
        return [];
    }
  };

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/">LMS</Link>
        </div>
        <div className="navbar-menu">
          {getRoleRoutes().map((route) => (
            <Link key={route.path} to={route.path} className="nav-link">
              {route.label}
            </Link>
          ))}
        </div>
        <div className="navbar-user">
          <span className="user-info">
            {user?.name} ({userRole})
          </span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
