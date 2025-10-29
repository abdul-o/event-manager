import React, { useState } from "react";
import Toast from "../components/Toast";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      setToast({
        type: "error",
        message: "Signup Failed",
        description: "Please fill in all fields.",
      });
      return;
    }

    setToast({
      type: "success",
      message: "Account Created",
      description: "Redirecting to login...",
    });

    setTimeout(() => navigate("/login"), 2000);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background-light dark:bg-background-dark font-display text-text-light dark:text-text-dark">
      <div className="w-full max-w-lg bg-white dark:bg-slate-800 shadow-lg rounded-xl p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Create Your Account</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Sign up to get started
          </p>
        </div>

        <div className="mt-8 flex border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => navigate("/login")}
            className="flex-1 border-b-2 border-transparent py-4 font-semibold text-gray-500 hover:text-primary dark:text-gray-400"
          >
            Login
          </button>
          <button
            className="flex-1 border-b-2 border-primary py-4 font-semibold text-primary"
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-text-light dark:text-text-dark"
            >
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
              className="form-input mt-1 block w-full rounded-lg border-gray-300 bg-background-light px-4 py-3 shadow-sm focus:border-primary focus:ring-primary dark:border-gray-600 dark:bg-background-dark dark:text-text-dark"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-text-light dark:text-text-dark"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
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
              id="password"
              name="password"
              type="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
              className="form-input mt-1 block w-full rounded-lg border-gray-300 bg-background-light px-4 py-3 shadow-sm focus:border-primary focus:ring-primary dark:border-gray-600 dark:bg-background-dark dark:text-text-dark"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white shadow-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background-dark"
          >
            Sign Up
          </button>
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

export default Signup;
