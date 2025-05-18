import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import React, {useState} from "react";
import DropdownMenu from "../DropdownMenu/DropdownMenu";
import Logo from "../../assets/Logo/BOT-1.png";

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

        {/* Navigation Links for desktop */}
        <nav className="hidden md:flex space-x-8 text-gray-400 text-sm" aria-label="Main navigation">
            <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-white">Home</Link>
            <Link to="/features" onClick={() => setIsOpen(false)} className="hover:text-white">Features</Link>
            <Link to="/pricing" onClick={() => setIsOpen(false)} className="hover:text-white">Pricing</Link>
            <Link to="/docs" onClick={() => setIsOpen(false)} className="hover:text-white">Docs</Link>
            <Link to="/support" onClick={() => setIsOpen(false)} className="hover:text-white">Support</Link>

        </nav>

        {/* Login/Dropdown */}
        <div className="flex space-x-2 items-center">
          {!user ? (
            <button
              onClick={onLoginClick}
              className="border border-white rounded-full px-4 py-1.5 text-gray-400 text-sm tracking-widest hover:text-white transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white] cursor-pointer"
              aria-label="Log in"
              type="button"
            >
              Log in
            </button>
          ) : (
            <DropdownMenu userName={user.name} onLogout={onLogout} />
          )}

          {/* Mobile Menu Toggel */}

          <button 
          onClick={toggleMenu}
          className="md:hidden ml-2"
          aria-label="Toggel menu"
          >
            {isOpen ? <X className='text-white' /> : <Menu className='text-white' />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#111111] border-t border-gray-800 text-white px-6 py-4 space-y-4 z-20">
          <nav className="flex flex-col space-y-4 text-gray-300 text-sm tracking-wide">
            <Link to="/features" onClick={() => setIsOpen(false)} className="hover:text-white">Features</Link>
            <Link to="/pricing" onClick={() => setIsOpen(false)} className="hover:text-white">Pricing</Link>
            <Link to="/docs" onClick={() => setIsOpen(false)} className="hover:text-white">Docs</Link>
            <Link to="/footer" onClick={() => setIsOpen(false)} className="hover:text-white">Support</Link>
          </nav>

          

          {user ? (
            <div className="pt-4 border-t border-gray-700">
              <p className="text-sm text-white mb-2">Hi, {user.name}</p>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onLogout();
                }}
                className="border border-white rounded-full px-4 py-1.5 text-gray-400 text-sm tracking-widest hover:text-white transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white] cursor-pointer"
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
                className="border border-white rounded-full px-4 py-1.5 text-gray-400 text-sm tracking-widest hover:text-white transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white] cursor-pointer"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setIsModalOpen(true);
                  setActiveTab("signup");
                  setIsOpen(false);
                }}
                className="border border-white rounded-full px-4 py-1.5 text-gray-400 text-sm tracking-widest hover:text-white transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white] cursor-pointer"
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

export default Navbar;

