import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import Navbar from './components/Layout/Navbar.jsx';
import Footer from './components/Layout/Footer.jsx';
import ProtectedRoute from './components/Layout/ProtectedRoute.jsx';
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import ErrorBoundary from './components/Common/ErrorBoundary.jsx';

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
            {/* Navigation Header */}
            <Navbar />

            {/* Core Page Container */}
            <main className="flex-1 flex flex-col w-full">
              <Routes>
                {/* Public Landing View */}
                <Route path="/" element={<LandingPage />} />

                {/* Authentication Screen */}
                <Route path="/login" element={<LoginPage />} />

                {/* Secured Dashboard Area */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />

                {/* Catch-all 404 handler */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>

            {/* Required Task Footer */}
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
