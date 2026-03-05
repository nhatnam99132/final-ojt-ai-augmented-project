// src/components/common/Header.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { logout } from '../../features/auth/authSlice';
import { setVehicleList, setSelectedVehicle } from '../../features/vehicle/vehicleSlice';

const Header: React.FC = () => {
    const navigate = useNavigate();

    const dispatch = useAppDispatch();
    const auth = useAppSelector((state) => state.auth.auth);

    const handleLogout = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(logout());
        dispatch(setVehicleList([])); // Clear the vehicle list
        dispatch(setSelectedVehicle(undefined)); // Clear selected vehicle
        console.log("Log out")
        navigate(`/`);
    };



return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <Link className="navbar-brand" to="/">My mock project</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/admin/vehicles">Manage vehicles</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/vehicles">Vehicles</Link>
            </li>
          </ul>
          {auth && (
            <div className="navbar-text">
              Welcome, {auth.username}!
              <button onClick={handleLogout} className="btn btn-danger ml-2">Logout</button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
