import React from "react";
import { useNavigate } from "react-router-dom";
import boatLogo from "../assets/boat-logo.png";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-50">
      <img src={boatLogo} alt="BoatIQ Logo" className="w-24 mb-4" />
      <h1 className="text-3xl font-bold text-blue-700 mb-6">BOATIQ</h1>
      <button
        onClick={() => navigate("/dashboard")}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Enter App
      </button>
    </div>
  );
}
