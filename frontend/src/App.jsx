import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { useState, useEffect } from 'react';

import Navbar from './components/Navbar/Navbar';
// import { useAuth } from './Hooks/useAuth'; // Adjust the path based on your project structure
import Modal from './components/Auth/Modal';
import Hero from './components/Hero/Hero';
import Features from './components/Features/Features';
import bgVideo from './assets/HeroBg/heroBg.mp4';
import Process from './components/Process/Process';
import Footer from './components/Footer/Footer';
import LoginRedirect from './components/Auth/LoginRedirect';
import Profile from './Pages/Myprofile';
import Setting from './Pages/Setting';
import AdminPanel from "./Pages/AdminPanel";
import Docs from './Pages/Docs';
import Pricing from './Pages/Pricing';
import Support from './Pages/Support';
import PrivateAdminRoute from '../src/Routes/PrivateAdminRoute';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Caught error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return <h1 className="text-red-500 text-center mt-10">Something went wrong.</h1>;
    }

    return this.props.children;
  }
}


const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("login");

  // const {users} = useAuth();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      setUser({ token });
    }
  }, []);

  const handleLoginClick = () => {
    setActiveTab("login");
    setShowLogin(true);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setShowLogin(false);
    setIsModalOpen(false);
  };
  const handleLoginSuccess = (userData) => {
    localStorage.setItem('authToken', userData.token);
    setUser(userData);
    setShowLogin(false);
    setIsModalOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem("user");
    setUser(null);

    navigate("/");
  };

  return (
    <div className=''>
      <div className='h-screen relative'>
        {/* Background Video */}
        <video
          autoPlay
          muted
          playsInline
          className="fixed inset-0 w-full h-full object-cover z-[-1]"
          style={{
            opacity: 0.3,
            objectFit: 'cover',
            objectPosition: 'center'
          }}
        >
          <source src={bgVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Components */}
        <ErrorBoundary>

          <Navbar
            user={user}
            onLoginClick={() => {
              handleLoginClick();
              setIsModalOpen(true);
              setActiveTab("login");
            }}
            onLogout={handleLogout}
            setIsModalOpen={setIsModalOpen}
            setActiveTab={setActiveTab}
          />
          {/* <Modal show={showLogin} onClose={handleCloseModal} onLoginSuccess={handleLoginSuccess} /> */}
          {isModalOpen && (
            <Modal
              show={showLogin}
              activeTab={activeTab}
              setIsModalOpen={setIsModalOpen}
              onClose={() => {
                handleCloseModal();
                setIsModalOpen(false)
              }}
              onLoginSuccess={handleLoginSuccess}
            />
          )}
          <Routes>
            <Route path='/' element={<Hero />} />
            <Route
              path="/admin"
              element={
                <PrivateAdminRoute>
                  <AdminPanel />
                </PrivateAdminRoute>
              }
            />
            <Route path="/login" element={<LoginRedirect onLoginTrigger={handleLoginClick} />} />
            <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
            <Route path="/setting" element={<Setting user={user} setUser={setUser} />} />
            <Route path="/docs" element={<Docs/>} />
            <Route path="/pricing" element={<Pricing/>} />
            <Route path="/support" element={<Support/>} />
          </Routes>
          <Features />
          <Process />
          <Footer />


        </ErrorBoundary>
      </div>
    </div>
  );
};

export default App;

