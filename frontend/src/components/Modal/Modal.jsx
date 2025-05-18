import React, { useState } from 'react';
import LoginForm from '../LoginForm/LoginForm';
import SignupForm from '../SignupForm/SignupForm';

const Modal = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
      <div className="bg-black border border-white rounded-lg p-8 w-full max-w-md">
        <button onClick={onClose} className="absolute top-4 right-6 text-white text-2xl">
          ×
          </button>
        {isLogin ? (
          <LoginForm switchToSignup={() => setIsLogin(false)} onClose={onClose} />
        ) : (
          <SignupForm switchToLogin={() => setIsLogin(true)} />
        )}
      </div>
    </div>
  );
};

export default Modal;