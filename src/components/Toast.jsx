import React from "react";

const Toast = ({ type = "success", message, description, onClose }) => {
  const colors = {
    success: "bg-success",
    error: "bg-error",
  };

  const icons = {
    success: "check_circle",
    error: "error",
  };

  return (
    <div
      className={`fixed top-5 right-5 w-full max-w-xs rounded-lg p-4 text-white shadow-lg z-50 ${colors[type]}`}
    >
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <span className="material-symbols-outlined">{icons[type]}</span>
        </div>
        <div className="ml-3 w-0 flex-1 pt-0.5">
          <p className="text-sm font-semibold">{message}</p>
          <p className="mt-1 text-sm">{description}</p>
        </div>
        <div className="ml-4 flex flex-shrink-0">
          <button
            onClick={onClose}
            className="inline-flex rounded-md text-white hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-white"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toast;
