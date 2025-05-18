import React, { useState } from "react";
import axios from "axios";

function SignupForm({ switchToLogin }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    // Input validation
    if (!username || !email || !password || !confirmPassword) {
      setMessage("All fields are required.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }
    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true); // Set loading state
    setMessage(""); // Clear previous messages

    try {
      const res = await axios.post("http://localhost:8000/api/users/register", {
        name: username,
        email,
        password,
      });
      console.log("Response:", res.data); // Example usage of 'res'
      setMessage("Account created successfully!");
      setTimeout(() => {
        setMessage("");
        switchToLogin(); // Switch to login form
      }, 1000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Signup failed. Please try again."
      );
    } finally {
      setLoading(false); // Reset loading state
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-semibold mb-6">Sign up</h2>
      <form className="space-y-6" onSubmit={handleSignup}>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          className="input w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="input w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="input w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
          required
        />
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm Password"
          className="input w-full px-4 py-3 rounded-md bg-black border border-white text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
          required
        />
        <button
          type="submit"
          className="btn w-full bg-white text-black font-semibold py-3 rounded-md hover:bg-gray-200 transition"
          disabled={loading}
        >
          {loading ? "Signing up..." : "Signup"}
        </button>
        {message && <p className="mt-2 text-sm text-center text-red-500">{message}</p>}
      </form>
      <div className="mt-6 text-center text-sm">
        Already have an account?{" "}
        <button
          onClick={switchToLogin}
          className="text-white underline hover:text-gray-300"
          type="button"
        >
          Log in
        </button>
      </div>
    </div>
  );
}

export default SignupForm;

