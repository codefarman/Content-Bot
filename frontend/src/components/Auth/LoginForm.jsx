import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import axios from "axios";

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
      const popup = window.open(googleLoginUrl, "GoogleLogin", `width=${width},height=${height},left=${left},top=${top}`);
      const receiveMessage = (event) => {
        if (event.origin !== "http://localhost:8000") return;
        const { token, user } = event.data || {};
        if (token && user) {
          localStorage.setItem("authToken", token);
          localStorage.setItem("user", JSON.stringify(user));
          onLoginSuccess(user);
          onClose();
          setGoogleLoading(false);
          window.removeEventListener("message", receiveMessage);
          if (popup) popup.close();
        }
      };
      window.addEventListener("message", receiveMessage);
    } catch {
      setMessage("Google login failed. Please try again.");
      setGoogleLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/api/users/login", { email, password });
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
          title="Login with Google"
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

export default LoginForm; 