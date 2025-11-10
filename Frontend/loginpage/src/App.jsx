import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./pages/Register"; 
import VerifyOtp from "./pages/VerifyOtp";
import Login from "./pages/Login";
import ForgotPassword from './pages/ForgotPassword';
import VerifyForgotOtp from './pages/VerifyForgorOtp';
import ResetPassword from './pages/ResetPassword';

import Home from './pages/Home';
import ProtectedRoute from './components/ProtectedRoute';

function App() {

  return (
    <BrowserRouter>
    <Routes>
        
        <Route path="/" element={<ProtectedRoute><Home /> </ProtectedRoute>} />
        
        <Route path="/register" element={<Register />} />
        <Route path="/verifyotp" element={<VerifyOtp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        <Route path="/verifyforgototp" element={<VerifyForgotOtp />} />
        <Route path="/resetpassword" element={<ResetPassword />} />
    </Routes>
    </BrowserRouter>
  )




}

export default App