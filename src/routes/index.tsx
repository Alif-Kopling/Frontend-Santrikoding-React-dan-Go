
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Routes, Route, Navigate } from "react-router";
import Home from "../views/home/index.tsx";
import Register from "../views/auth/register.tsx";
import Login from "../views/auth/login.tsx";

export default function AppRoutes() {

    const auth = useContext(AuthContext);

    const isAuthenticated = auth?.isAuthenticated ?? false;

    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={
                isAuthenticated ? <Navigate to="/admin/dashboard" replace /> : <Register />
            } />
            <Route path="/login" element={
                isAuthenticated ? <Navigate to="/admin/dashboard" replace /> : <Login />
            } />
        </Routes>
    );
}
