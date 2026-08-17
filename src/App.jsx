import { useState } from 'react';
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import CarDetailModal from './components/CarDetailModal.jsx';
import HomePage from './pages/HomePage.jsx';
import FleetPage from './pages/FleetPage.jsx';
import VisionPage from './pages/VisionPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import MyInquiriesPage from './pages/MyInquiriesPage.jsx';

function AppShell() {
  const navigate = useNavigate();
  const [selectedCar, setSelectedCar] = useState(null);

  const handleSelectCar = (car) => setSelectedCar(car);
  const handleCloseModal = () => setSelectedCar(null);

  const handleInquireFromModal = (car) => {
    setSelectedCar(null);
    navigate('/contact', { state: { car } });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInquireWithEmail = (email) => {
    navigate('/contact', { state: { email } });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white text-brandBlack selection:bg-gold selection:text-white">
      <Navbar />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onInquireWithEmail={handleInquireWithEmail} />} />
          <Route path="/fleet" element={<FleetPage onSelectCar={handleSelectCar} />} />
          <Route path="/vision" element={<VisionPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route
            path="/my-inquiries"
            element={
              <ProtectedRoute>
                <MyInquiriesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>

      <Footer />

      {/* Car Detail Specification Modal */}
      {selectedCar && (
        <CarDetailModal
          car={selectedCar}
          onClose={handleCloseModal}
          onInquire={handleInquireFromModal}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </BrowserRouter>
  );
}
