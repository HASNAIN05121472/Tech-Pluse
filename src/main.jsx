import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./firebase.js";
import AuthProvider from "./context/AuthProvider.jsx";
import Navbar from "./components/layouts/Navbar.jsx";
import Footer from "./components/layouts/Footer.jsx";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <AuthProvider>
      <div className="bg-gray-50 text-gray-800 flex flex-col min-h-screen">
        <Navbar />
        <App />
        <Footer />
      </div>
    </AuthProvider>
  </BrowserRouter>
);
