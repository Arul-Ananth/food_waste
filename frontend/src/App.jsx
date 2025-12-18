// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminView from './pages/AdminView';
import WasteLogForm from './pages/WasteLogForm';


function App() {
    return (

        <Router>
            <Navbar />
            <Routes>

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/admin" element={<AdminView />} />
                <Route path="/waste-log" element={<WasteLogForm />} />
            </Routes>
        </Router>
    );
}

export default App;
