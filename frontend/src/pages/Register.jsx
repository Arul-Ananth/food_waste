// src/pages/Register.jsx
import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Container } from '@mui/material';
import authService from '../services/authService';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [form, setForm] = useState({ name: '', email: '', password: '', address: '', location: '', phone: '' });
    const navigate = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async () => {
        const success = await authService.register(form);
        if (success) navigate('/login');
    };

    return (
        <Container maxWidth="sm">
            <Box sx={{ mt: 8, p: 4, border: '1px solid #ccc', borderRadius: 2 }}>
                <Typography variant="h5" gutterBottom>Register</Typography>
                {["name", "email", "password", "address", "location", "phone"].map(field => (
                    <TextField
                        key={field}
                        fullWidth
                        label={field.charAt(0).toUpperCase() + field.slice(1)}
                        name={field}
                        type={field === "password" ? "password" : "text"}
                        margin="normal"
                        onChange={handleChange}
                    />
                ))}
                <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={handleSubmit}>Register</Button>
            </Box>
        </Container>
    );
};

export default Register;
