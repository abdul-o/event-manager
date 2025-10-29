import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {

  const navigate = useNavigate();
  return (
    
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-b-gray-200/50 dark:border-b-gray-800/50 px-4 sm:px-10 py-3 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
      <div className="flex items-center gap-4 text-primary">
        <div className="size-8">
          {/* App Logo SVG */}
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path d="M13.8261 30.5736C16.7203..." fill="currentColor"></path>
          </svg>
        </div>
        <h2 className="text-lg font-bold text-text-light dark:text-text-dark">
          Ticket Web App
        </h2>
      </div>
      <div className="flex items-center gap-4">
        <nav className="hidden md:flex gap-6">
          <a href="#" className="text-sm font-medium hover:text-primary">
            Features
          </a>
          <a href="#" className="text-sm font-medium hover:text-primary">
            Pricing
          </a>
          <a href="#" className="text-sm font-medium hover:text-primary">
            Support
          </a>
        </nav>
        <div className="flex gap-2">
           <button
            onClick={() => navigate("/login")}
            className="h-10 px-4 rounded-full border border-primary text-primary font-bold hover:bg-primary/10 transition" 
          >
            Login
          </button> 


           {/* <button
        onClick={() => navigate("/login")}
        className="mt-4 bg-primary text-white px-4 py-2 rounded"
      >
        Login
      </button> */}
          <button
            onClick={() => alert("Navigate to Signup")}
            className="h-10 px-4 rounded-full bg-[#F5A623] text-white font-bold hover:bg-opacity-90 transition"
          >
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
