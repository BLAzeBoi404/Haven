import React from 'react';
import { Outlet } from 'react-router-dom';
import '../styles/components.css';

const AuthLayout = () => {
  return (
    <div className="layout-auth">
      <div className="layout-auth-panel animate-fade">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;