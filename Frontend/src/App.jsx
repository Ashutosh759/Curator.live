import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SocketProvider } from './context/SocketContext';
import { AuthProvider } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';
import MainLayout from './layouts/MainLayout';

// Pages
import LandingPage from './pages/LandingPage';
import MapPage from './pages/MapPage';
import ExhibitPage from './pages/ExhibitPage';
import SettingsPage from './pages/SettingsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import FeedPage from './pages/FeedPage';
import ChatPage from './pages/ChatPage';

function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <LocationProvider>
          <Router>
            <MainLayout>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/map" element={<MapPage />} />
                <Route path="/exhibit/:id" element={<ExhibitPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/feed" element={<FeedPage />} />
                <Route path="/chat" element={<ChatPage />} />
              </Routes>
            </MainLayout>
          </Router>
        </LocationProvider>
      </SocketProvider>
    </AuthProvider>
  );
}

export default App;
