import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProtectedRoute({ children, isAuthenticated }) {
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  return isAuthenticated ? children : null;
}
