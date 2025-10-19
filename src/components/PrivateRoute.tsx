import { Navigate } from 'react-router-dom';
import { ReactNode } from 'react';

interface PrivateRouteProps {
  children: ReactNode;
}

const PrivateRoute = ({ children }: PrivateRouteProps) => {
  const isAuthenticated = true; // Replace with your auth logic (e.g., check a state or context)
  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default PrivateRoute;