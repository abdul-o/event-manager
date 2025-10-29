import React, { useState } from "react";
import Toast from "../components/Toast";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation simulation
    if (formData.email === "" || formData.password === "") {
      setToast({
        type: "error",
        message: "Login Failed",
        description: "Please fill in all fields.",
      });
      return;
    }

    // Simulated success
    setToast({
      type: "success",
      message: "Login Successful",
      description: "Redirecting to your dashboard...",
    });

    setTimeout(() => navigate("/dashboard"), 2000);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background-light dark:bg-background-dark font-display text-text-light dark:text-text-dark">
      <div className="w-full max-w-lg bg-white dark:bg-slate-800 shadow-lg rounded-xl p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Welcome to the Ticket Web App</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Login or create an account to continue
          </p>
        </div>

        <div className="mt-8 flex border-b border-gray-200 dark:border-gray-700">
          <button
            className="flex-1 border-b-2 border-primary py-4 font-semibold text-primary"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="flex-1 border-b-2 border-transparent py-4 font-semibold text-gray-500 hover:text-primary dark:text-gray-400"
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-text-light dark:text-text-dark"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="form-input mt-1 block w-full rounded-lg border-gray-300 bg-background-light px-4 py-3 shadow-sm focus:border-primary focus:ring-primary dark:border-gray-600 dark:bg-background-dark dark:text-text-dark"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-text-light dark:text-text-dark"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="form-input mt-1 block w-full rounded-lg border-gray-300 bg-background-light px-4 py-3 shadow-sm focus:border-primary focus:ring-primary dark:border-gray-600 dark:bg-background-dark dark:text-text-dark"
            />
          </div>

          <div className="text-sm text-right">
            <a href="#" className="font-medium text-primary hover:text-primary/80">
              Forgot Password?
            </a>
          </div>


          <button
        onClick={() => navigate("/login")}
        className="mt-4 bg-primary text-white px-4 py-2 rounded"
      >
        Login
      </button>

          {/* <button
            type="submit"
            className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white shadow-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background-dark"
          >
            Login
          </button> */}
        </form>
      </div>

      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          description={toast.description}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default Login;
