import React from "react";

const Footer = () => (
  <footer className="bg-background-light dark:bg-background-dark border-t border-gray-200/50 dark:border-gray-800/50 py-8">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-gray-500 dark:text-gray-400 text-sm">
      <p>© 2025 Ticket Web App</p>
      <div className="flex gap-6">
        <a href="#">About Us</a>
        <a href="#">Contact</a>
        <a href="#">Privacy Policy</a>
      </div>
    </div>
  </footer>
);

export default Footer;
