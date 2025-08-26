import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Verifica tanto user como token para mayor seguridad
  const token = localStorage.getItem('token');
  if (!user || !token) {
    return <Navigate to="/sign-in" replace />;
  }

  return children;
};

export default PrivateRoute;