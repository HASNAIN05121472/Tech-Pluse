import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./components/pages/Home";
import Workspace from "./components/pages/Workspace";
import About from "./components/pages/About";
import Contact from "./components/pages/Contact";
import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import ResetPassword from "./components/pages/ResetPassword";
import Account from "./components/pages/Account";
import ProtectedRoute from "./components/routes/ProtectedRoute";
import "./App.css";

const PAGE_TITLES = {
  "/": "TechPulse | Home - Next-Gen Frontend Solutions",
  "/workspace": "TechPulse | Workspace - Resource Manager",
  "/about": "TechPulse | About - Our Mission & Team",
  "/contact": "TechPulse | Contact Us - Get in Touch",
  "/login": "TechPulse | Sign In - Account Access",
  "/register": "TechPulse | Sign Up - Create Account",
  "/reset-password": "TechPulse | Reset Password",
  "/account": "TechPulse | My Account - Settings",
};

const App = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = PAGE_TITLES[location.pathname] || PAGE_TITLES["/"];
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Protected routes (accessible only after Sign In / Sign Up) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/workspace" element={<Workspace />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/account" element={<Account />} />
        </Route>

        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
};

export default App;
