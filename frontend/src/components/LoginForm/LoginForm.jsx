// import React, { useState } from "react";
// import { Menu, X } from 'lucide-react';
// import { FcGoogle } from "react-icons/fc";
// import axios from "axios";
// import Logo from '../../assets/Logo/BOT-1.png'
// // import { useUser } from "../UserContext/UserContext";

// function LoginForm({ switchToSignup, onClose }) {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState('');


//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post('http://localhost:8000/api/users/login', { email, password });
//       console.log('Login successul:', res.data);
//       // Save token to localStorage or handle it as needed
//       localStorage.setItem('token', res.data.token);
//       localStorage.setItem('user', JSON.stringify(res.data));
//       // setUser(response.data);
//       setMessage('You are logged in successfully!');

//       setTimeout(() => {
//         onClose();
//       }, 1000); // Close modal after 1 second

//     } catch (error) {
//       console.error('Login failed:', error.response?.data || error.message);
//       // setMessage('Login failed. Please check your credentials.');
//       setMessage(error.response?.data || 'An error occurred. Please try again.');
//     }
//   };

//   return (
//     <div>
//       <h2 className="text-3xl font-semibold mb-6">Log in</h2>
//       <form className="space-y-6" onSubmit={handleLogin}>
//         <div>
//           <label
//             htmlFor="email"
//             className="block mb-2 text-sm font-medium"
//           >
//             Email
//           </label>
//           <input
//             id="email"
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             className="w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
//             placeholder="Enter your email"
//           />
//         </div>
//         <div>
//           <label
//             htmlFor="login-password"
//             className="block mb-2 text-sm font-medium"
//           >
//             Password
//           </label>
//           <input
//             id="login-password"
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             className="w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
//             placeholder="Enter your password"
//           />
//         </div>
//         <button
//           type="submit"
//           className="w-full bg-white text-black font-semibold py-3 rounded-md hover:bg-gray-200 transition"
//         >
//           Login
//         </button>
//         {message && <p className="mt-2 text-sm">{message}</p>}
//       </form>

//       {/* <div className="mt-6 text-center text-gray-400 text-sm">
//         <a href="#">or login with Google</a>
//       </div> */}

//       <p className="text-center text-gray-500 text-sm my-3">or login with</p>
//       <div className="flex gap-4 justify-center">
//         <FcGoogle className="text-2xl grayscale hover:grayscale-0 transition-200 cursor-pointer " />
//       </div>

//       <div className="mt-6 text-center text-gray-400 text-sm">
//         No Account?{" "}
//         <button
//           onClick={switchToSignup}
//           className="text-white hover:underline font-semibold"
//           type="button"
//         >
//           Create Signup here
//         </button>
//       </div>
//     </div>
//   );
// }

// function SignupForm({ switchToLogin }) {
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');

//   const handleSignup = async (e) => {
//     e.preventDefault();

//     if (password !== confirmPassword) return alert('Passwords do not match');

//     try {
//       const res = await axios.post('http://localhost:8000/api/users/register', {
//         name: username,
//         email,
//         password
//       });
//       console.log('Signup successful:', res.data);
//     } catch (error) {
//       console.error('Signup failed:', error.response?.data?.message || error.message);
//     }

//   };

//   return (
//     <div>
//       <h2 className="text-3xl font-semibold mb-6">Sign up</h2>
//       <form className="space-y-6" onSubmit={handleSignup}>
//         <div>
//           <label
//             htmlFor="signup-username"
//             className="block mb-2 text-sm font-medium"
//           >
//             Username
//           </label>
//           <input
//             id="signup-username"
//             type="text"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             required
//             className="w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
//             placeholder="Enter your username"
//           />
//         </div>
//         <div>
//           <label
//             htmlFor="signup-email"
//             className="block mb-2 text-sm font-medium"
//           >
//             Email
//           </label>
//           <input
//             id="signup-email"
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             className="w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
//             placeholder="Enter your email"
//           />
//         </div>
//         <div>
//           <label
//             htmlFor="signup-password"
//             className="block mb-2 text-sm font-medium"
//           >
//             Password
//           </label>
//           <input
//             id="signup-password"
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             className="w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
//             placeholder="Enter your password"
//           />
//         </div>
//         <div>
//           <label
//             htmlFor="signup-confirm-password"
//             className="block mb-2 text-sm font-medium"
//           >
//             Confirm Password
//           </label>
//           <input
//             id="signup-confirm-password"
//             type="password"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             required
//             className="w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
//             placeholder="Confirm your password"
//           />
//         </div>
//         <button
//           type="submit"
//           className="w-full bg-white text-black font-semibold py-3 rounded-md hover:bg-gray-200 transition"
//         >
//           Submit
//         </button>
//       </form>

//       <div className="mt-6 text-center text-gray-400 text-sm">
//         Already have an account?{" "}
//         <button
//           onClick={switchToLogin}
//           className="text-white hover:underline font-semibold"
//           type="button"
//         >
//           Log in
//         </button>
//       </div>
//     </div>
//   );
// }

// function Modal({ onClose }) {
//   const [isLogin, setIsLogin] = useState(true);

//   const switchToSignup = () => setIsLogin(false);
//   const switchToLogin = () => setIsLogin(true);

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center">
//       {/* Overlay */}
//       <div
//         className="fixed inset-0 bg-black/50"
//         onClick={onClose}
//         aria-hidden="true"
//       ></div>

//       {/* Modal Card */}
//       <div
//         tabIndex={-1}
//         className="relative bg-black rounded-lg max-w-md w-full mx-4 p-8 z-10 border border-transparent hover:border-white hover:shadow-white hover:shadow-lg transition-shadow duration-300 outline-none"
//         role="dialog"
//         aria-modal="true"
//       >
//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           aria-label="Close modal"
//           className=" absolute top-4 right-4 text-white hover:text-gray-300 text-2xl font-bold"
//           type="button"
//         >
//           &times;
//         </button>

//         {isLogin ? (
//           <LoginForm switchToSignup={switchToSignup} onClose={onClose} />
//         ) : (
//           <SignupForm switchToLogin={switchToLogin} />
//         )}
//       </div>
//     </div>
//   );
// }


// function Navbar({ onLoginClick }) {

//   const [isOpen, setIsOpen] = useState(false);

//   const toggleMenu = () => setIsOpen(!isOpen);

//   return (
//     <div className='fixed top-0 right-0 w-full z-50 bg-black/10 backdrop-blur-sm py-4'>
//       <header className='flex items-center justify-between px-6 py-4 max-w-[90rem] mx-auto'>
//         {/* Logo */}
//         <div className='flex items-center space-x-4 ml-30'>
//           <img
//             src={Logo}
//             alt="Content Bot logo"
//             className='w-15 h-12'
//           />
//         </div>

//         {/* Nav Links for Desktop */}
//         <nav className='hidden md:flex space-x-8 text-gray-400 text-sm tracking-widest'>
//           <a href="#" className='hover:text-white transition'>Features</a>
//           <a href="#" className='hover:text-white transition'>Pricing</a>
//           <a href="#" className='hover:text-white transition'>Docs</a>
//           <a href="#" className='hover:text-white transition'>Support</a>
//         </nav>

//         {/* Action Buttons (Always visible) */}
//         <div className='flex space-x-2'>
//           <button className=' border border-white rounded-full px-4 py-1.5 text-gray-400 text-sm tracking-widest  hover:text-white  transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white] cursor-pointer'
//             onClick={onLoginClick}
//           >
//             Log in
//           </button>


//           {/* Mobile Menu Toggle */}
//           <button onClick={toggleMenu} className='md:hidden'>
//             {isOpen ? <X className='text-white' /> : <Menu className='text-white' />}
//           </button>
//         </div>
//       </header>

//       {/* Mobile Nav Menu */}
//       {isOpen && (
//         <div className='md:hidden bg-black/90 text-white p-6 space-y-4'>
//           <nav className='flex flex-col space-y-4 text-gray-300 text-sm tracking-wide'>
//             <a href="#" className='hover:text-white'>Features</a>
//             <a href="#" className='hover:text-white'>Pricing</a>
//             <a href="#" className='hover:text-white'>Docs</a>
//             <a href="#" className='hover:text-white'>Support</a>
//           </nav>
//         </div>
//       )}
//     </div>
//   );
// };




// function App() {
//   const [showModal, setShowModal] = useState(false);
//   // const [showLogin, setShowLogin] = useState(false);

//   return (
//     <>
//       <Navbar onLoginClick={() => setShowModal(true)} />
//       {/* <Navbar onLoginClick={() => setShowLogin(true)} /> */}
//       {showModal && <Modal onClose={() => setShowModal(false)} />}
//       {/* {showLogin && <Modal onClose={() => setShowLogin(false)} />} */}
//     </>
//   );
// }

// export default App;





import React, { useState, useRef, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import axios from "axios";
import Logo from "../../assets/Logo/BOT-1.png";
import "@fortawesome/fontawesome-free/css/all.min.css";

// Hook to detect clicks outside a component
function useClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) return;
      handler(event);
    };
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
}

// Dropdown menu for logged-in users
function DropdownMenu({ userName, onLogout }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useClickOutside(dropdownRef, () => setOpen(false));

  const toggleOpen = () => setOpen((o) => !o);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleOpen}
        aria-haspopup="true"
        aria-expanded={open}
        className="text-gray-400 border border-gray-400 rounded-full px-4 py-1 text-sm hover:text-white hover:border-white transition flex items-center focus:outline-none focus:ring-2 focus:ring-gray-500"
        type="button"
      >
        {userName}
        <svg
          className={`ml-2 h-4 w-4 transition-transform duration-200 ${
            open ? "rotate-180" : "rotate-0"
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      {open && (
        <ul
          className="absolute right-0 mt-2 w-40 bg-black border border-gray-700 rounded-md shadow-lg text-sm text-gray-400 z-50"
          role="menu"
          aria-label="User menu"
        >
          <li>
            <a
              href="#profile"
              className="block px-4 py-2 hover:bg-gray-700 hover:text-white focus:bg-gray-700 focus:text-white"
              role="menuitem"
              tabIndex="0"
              onClick={() => setOpen(false)}
            >
              My Profile
            </a>
          </li>
          <li>
            <a
              href="#recent-posts"
              className="block px-4 py-2 hover:bg-gray-700 hover:text-white focus:bg-gray-700 focus:text-white"
              role="menuitem"
              tabIndex="0"
              onClick={() => setOpen(false)}
            >
              Recent Posts
            </a>
          </li>
          <li>
            <button
              onClick={() => {
                onLogout();
                setOpen(false);
              }}
              className="w-full text-left px-4 py-2 hover:bg-gray-700 hover:text-white focus:bg-gray-700 focus:text-white"
              role="menuitem"
            >
              Logout
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}

// Login form component
function LoginForm({ switchToSignup, onLoginSuccess, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    try {
      const width = 500;
      const height = 600;
      const left = window.screenX + (window.innerWidth - width) / 2;
      const top = window.screenY + (window.innerHeight - height) / 2;

      const googleLoginUrl = "http://localhost:8000/api/auth/google";

      const popup = window.open(
        googleLoginUrl,
        "GoogleLogin",
        `width=${width},height=${height},left=${left},top=${top}`
      );

      const receiveMessage = (event) => {
        if (event.origin !== "http://localhost:8000") return ;

        const { token, user } = event.data || {};


        if (token && user) {
          localStorage.setItem("token", token);
          localStorage.setItem("user", JSON.stringify(user));
          onLoginSuccess(user);
          setMessage("Logged in with Google successfully!");
          onClose();
          setGoogleLoading(false);
          window.removeEventListener("message", receiveMessage);
          if (popup) popup.close();
        }
      };
      window.addEventListener("message", receiveMessage);
    } catch (error) {
      setMessage(`Google login failed. Please try again., ${error.message}`);
      setGoogleLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/api/users/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user || res.data));
      setMessage("You are logged in successfully!");
      onLoginSuccess(res.data.user || res.data);
       onClose();
    } catch (error) {
      setMessage(error.response?.data || "An error occurred. Please try again.");
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-semibold mb-6">Log in</h2>
      <form className="space-y-6" onSubmit={handleLogin}>
        <div>
          <label htmlFor="email" className="block mb-2 text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
            placeholder="Enter your email"
          />
        </div>
        <div>
          <label htmlFor="login-password" className="block mb-2 text-sm font-medium">
            Password
          </label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
            placeholder="Enter your password"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-white text-black font-semibold py-3 rounded-md hover:bg-gray-200 transition"
          disabled={googleLoading}
        >
          Login
        </button>
        {message && <p className="mt-2 text-sm">{message}</p>}
      </form>

      <p className="text-center text-gray-500 text-sm my-3">or login with</p>
      <div className="flex gap-4 justify-center">        
        <button
          onClick={handleGoogleLogin}
          disabled={googleLoading}
          aria-label="Login with Google"
          className="p-2 rounded-full hover:shadow-lg transition"
          title = "Login with Google"
          type="submit"
        >
          <FcGoogle className="text-2xl grayscale hover:grayscale-0 transition-200 cursor-pointer" />
        </button>
      </div>

      <div className="mt-6 text-center text-gray-400 text-sm">
        No Account?{" "}
        <button
          onClick={switchToSignup}
          className="text-white hover:underline font-semibold"
          type="button"
        >
          Create Signup here
        </button>
      </div>
    </div>
  );
}

// Signup form component
function SignupForm({ switchToLogin }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) return alert("Passwords do not match");

    try {
      const res = await axios.post("http://localhost:8000/api/users/register", {
        name: username,
        email,
        password,
      });
      setMessage("Account created successfully! Redirecting to login...");
      console.log("Signup successful:", res.data);
      setTimeout(() => {
        setMessage("");
        switchToLogin(); // switch to loginn after successfull signup
      }, 1000)
    } catch (error) {
      console.error("Signup failed:", error.response?.data?.message || error.message);
      setMessage(error.response?.data?.message || "Signup failed. Please try again.")
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-semibold mb-6">Sign up</h2>
      <form className="space-y-6" onSubmit={handleSignup}>
        <div>
          <label htmlFor="signup-username" className="block mb-2 text-sm font-medium">
            Username
          </label>
          <input
            id="signup-username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
            placeholder="Enter your username"
          />
        </div>
        <div>
          <label htmlFor="signup-email" className="block mb-2 text-sm font-medium">
            Email
          </label>
          <input
            id="signup-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
            placeholder="Enter your email"
          />
        </div>
        <div>
          <label htmlFor="signup-password" className="block mb-2 text-sm font-medium">
            Password
          </label>
          <input
            id="signup-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
            placeholder="Enter your password"
          />
        </div>
        <div>
          <label htmlFor="signup-confirm-password" className="block mb-2 text-sm font-medium">
            Confirm Password
          </label>
          <input
            id="signup-confirm-password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
            placeholder="Confirm your password"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-white text-black font-semibold py-3 rounded-md hover:bg-gray-200 transition"
        >
          Signup
        </button>
        {message && <p className="mt-2 text-sm text-center">{message}</p>}
      </form>

      <div className="mt-6 text-center text-gray-400 text-sm">
        Already have an account?{" "}
        <button
          onClick={switchToLogin}
          className="text-white hover:underline font-semibold"
          type="button"
        >
          Log in
        </button>
      </div>
    </div>
  );
}

// Modal component
function Modal({ onClose, onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);

  const switchToSignup = () => setIsLogin(false);
  const switchToLogin = () => setIsLogin(true);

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
          <LoginForm switchToSignup={switchToSignup} onClose={onClose} onLoginSuccess={onLoginSuccess} />
        ) : (
          <SignupForm switchToLogin={switchToLogin} />
        )}
      </div>
    </div>
  );
}

// Navbar component

import { Link } from "react-router-dom";

function Navbar({ user, onLoginClick, onLogout, setIsModalOpen, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="fixed top-0 right-0 w-full z-50 bg-black/10 backdrop-blur-sm py-4">
      <header className="flex items-center justify-between px-6 py-4 max-w-[90rem] mx-auto">
        {/* Logo */}
        <div className="flex items-center space-x-4 ml-30">
          <img src={Logo} alt="Content Bot logo" className="w-15 h-12" />
        </div>

        {/* Nav Links for Desktop */}
        <nav className="hidden md:flex space-x-8 text-gray-400 text-sm tracking-widest">
          <a href="#" className="hover:text-white transition">Features</a>
          <a href="#" className="hover:text-white transition">Pricing</a>
          <a href="#" className="hover:text-white transition">Docs</a>
          <a href="#" className="hover:text-white transition">Support</a>
        </nav>

        {/* Action Buttons (Desktop) */}
        <div className="flex space-x-2 items-center">
          {!user ? (
            <button
              className="border border-white rounded-full px-4 py-1.5 text-gray-400 text-sm tracking-widest hover:text-white transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white] cursor-pointer"
              onClick={onLoginClick}
              type="button"
            >
              Log in
            </button>
          ) : (
            <DropdownMenu userName={user.name} onLogout={onLogout} />
          )}

          {/* Mobile Menu Toggle */}
          <button onClick={toggleMenu} className="md:hidden ml-2" aria-label="Toggle menu">
            {isOpen ? <X className="text-white" /> : <Menu className="text-white" />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#111111] border-t border-gray-800 text-white px-6 py-4 space-y-4 z-20">
          <nav className="flex flex-col space-y-4 text-gray-300 text-sm tracking-wide">
            <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-white">Home</Link>
            <Link to="/features" onClick={() => setIsOpen(false)} className="hover:text-white">Features</Link>
            <Link to="/tools" onClick={() => setIsOpen(false)} className="hover:text-white">Tools</Link>
            <Link to="/pricing" onClick={() => setIsOpen(false)} className="hover:text-white">Pricing</Link>
          </nav>

          {user ? (
            <div className="pt-4 border-t border-gray-700">
              <p className="text-sm text-white mb-2">Hi, {user.name}</p>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onLogout();
                }}
                className="w-full text-left text-red-500 hover:text-red-400"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="pt-4 border-t border-gray-700 flex flex-col gap-2">
              <button
                onClick={() => {
                  setIsModalOpen(true);
                  setActiveTab("login");
                  setIsOpen(false);
                }}
                className="text-white border border-white rounded px-3 py-1 hover:bg-white hover:text-black transition"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setIsModalOpen(true);
                  setActiveTab("signup");
                  setIsOpen(false);
                }}
                className="text-black bg-white rounded px-3 py-1 hover:bg-gray-200 transition"
              >
                Signup
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}


// Main App component
function App() {
  const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      // If parsing fails, clear corrupted data and return null
      localStorage.removeItem("user");
      return null;
    }
  });

  useEffect(() => {
    console.log("User state changed:", user)
  }, [user]);

  const handleLoginClick = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    console.log("User logged out");
  };

  return (
    <>
      <Navbar user={user} onLoginClick={handleLoginClick} onLogout={handleLogout} />
      {showModal && <Modal onClose={handleCloseModal} onLoginSuccess={handleLoginSuccess} />}
    </>
  );
}

export default App;




// ### Explanation of the fix for your issue:

// - In your original login handler, you logged the response but **did not update React state** with the user info.
// - Now, after a successful login, the user data (assumed to be in `res.data.user` or fallback to `res.data`) is:
//   - Saved to `localStorage` for persistence.
//   - Passed to the `onLoginSuccess` callback prop.
// - The `App` component receives this user data in `handleLoginSuccess` and updates its `user` state.
// - The `Navbar` uses this `user` state to conditionally render the username and dropdown instead of the "Log in" button.
// - On app start, the user state is initialized from `localStorage` so the UI stays logged in after refresh.
// - Logout clears localStorage and resets user state, reverting UI to show "Log in".

// This way, your UI will reflect the logged-in user immediately after login, not just log to console.