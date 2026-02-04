import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { AdminRoute } from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Shop from './pages/Shop';
import Experience from './pages/Experience';
import Temple from './pages/Temple';
import Food from './pages/Food';
import Stay from './pages/Stay';
import Login from './pages/Login';
import EventManager from './pages/admin/EventManager';
import DebugAuth from './pages/DebugAuth';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <div className="flex flex-col min-h-screen bg-shadow">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/stay" element={<Stay />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/temple" element={<Temple />} />
                <Route path="/food" element={<Food />} />
                <Route path="/login" element={<Login />} />
                <Route path="/debug" element={<DebugAuth />} />
                <Route
                  path="/admin/events"
                  element={
                    <AdminRoute>
                      <EventManager />
                    </AdminRoute>
                  }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;