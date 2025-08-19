import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (<div>Loading...</div>); // O un spinner de carga
  }

  return user ? children : <Navigate to="/sign-in" />;
};

export default PrivateRoute;