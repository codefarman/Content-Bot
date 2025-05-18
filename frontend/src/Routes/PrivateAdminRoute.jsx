import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateAdminRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user'));

  if (!user || !user.token || !user.isAdmin) {
    return <Navigate to="/" />;
  }

  return children;
};

export default PrivateAdminRoute;
