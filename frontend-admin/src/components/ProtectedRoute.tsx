import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  // 1. Check the Redux state
  const { isAdminAuthenticated } = useSelector((state: RootState) => state.adminAuth);
  
  // 2. ALSO check for the token directly in localStorage
  const adminToken = localStorage.getItem('adminAccessToken');

  // Only redirect if BOTH the Redux state is false AND the token is missing
  if (!isAdminAuthenticated && !adminToken) {
    return <Navigate to="/admin/login" replace />;
  }

  // If either one is present, show the page content
  return <>{children}</>;
};

export default ProtectedRoute;