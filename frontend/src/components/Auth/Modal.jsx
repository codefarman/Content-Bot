import React, { useEffect, useState } from "react";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

function Modal({ show, onClose, onLoginSuccess, activeTab }) {
  const [isLogin, setIsLogin] = useState(activeTab === 'login');

  useEffect(() => {
    setIsLogin(activeTab === 'login');
  }, [activeTab]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50" onClick={onClose} aria-hidden="true"></div>

      {/* Modal Card */}
      <div
        tabIndex={-1}
        className="relative bg-black rounded-lg max-w-md w-full mx-4 p-8 z-10 border border-transparent hover:border-white hover:shadow-white hover:shadow-lg transition-shadow duration-300 outline-none"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-white hover:text-gray-300 text-2xl font-bold"
          type="button"
        >
          &times;
        </button>
        {isLogin ? (
          <LoginForm switchToSignup={() => setIsLogin(false)} onClose={onClose} onLoginSuccess={onLoginSuccess} />
        ) : (
          <SignupForm switchToLogin={() => setIsLogin(true)} />
        )}
      </div>
    </div>
  );
}

export default Modal;
