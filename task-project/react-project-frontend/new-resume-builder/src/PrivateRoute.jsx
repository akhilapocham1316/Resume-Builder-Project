import React from 'react'
import { Outlet } from 'react-router-dom';
import LoginPage from './components/LoginPage';

const PrivateRoute = () => {

    const isLogged = localStorage.getItem("isLoggedIn");

  return (
    <div>
        {isLogged ? <Outlet /> : <LoginPage />}
    </div>
  )
}

export default PrivateRoute