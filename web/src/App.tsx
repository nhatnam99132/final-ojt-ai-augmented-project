// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Route, Routes  } from 'react-router-dom';
import HomePage from './features/home/HomePage';
import VehiclePage from './features/vehicle/VehiclePage';
import NotFoundPage from './pages/NotFoundPage';
import MainLayout from './components/layout/MainLayout';
import './assets/styles/App.css'
import VehicleDetailPage from './features/vehicle/VehicleDetailPage';

const App: React.FC = () => {

  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin/vehicles" element={<VehiclePage />} />
          <Route path="admin/vehicle-detail/:id" element={<VehicleDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MainLayout>
    </Router>
  );
};

export default App;
