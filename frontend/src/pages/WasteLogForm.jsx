// src/pages/WasteLogForm.jsx
import React, { useState } from 'react';
import {
    Container,
    TextField,
    Select,
    MenuItem,
    Button,
    Typography,
    Box,
    InputLabel,
    FormControl,
    Alert,
    Snackbar,
} from '@mui/material';
import wasteService from '../services/wasteService';
import Navbar from '../components/Navbar';

const WasteLogForm = () => {
    const [waste, setWaste] = useState({
        type: '',
        description: '',
        weight: '',
        date: '',
    });

    const [alert, setAlert] = useState({ open: false, message: '', severity: 'success' });

    const handleChange = (e) => {
        setWaste({ ...waste, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            setAlert({ open: true, message: 'User not logged in!', severity: 'error' });
            return;
        }

        if (!waste.type || !waste.weight || !waste.date) {
            setAlert({ open: true, message: 'Please fill in all required fields.', severity: 'warning' });
            return;
        }

        try {
            await wasteService.addWaste({ ...waste, user: { id: userId } });
            setAlert({ open: true, message: 'Waste entry submitted!', severity: 'success' });
            setWaste({ type: '', description: '', weight: '', date: '' });
        } catch (error) {
            setAlert({ open: true, message: 'Failed to log waste entry.', severity: 'error' });
        }
    };

    return (
        <>

            <Container maxWidth="sm" sx={{ mt: 4 }}>
                <Typography variant="h5" gutterBottom>
                    Log Your Waste
                </Typography>
                <Box sx={{ mt: 2 }}>
                    <FormControl fullWidth sx={{ mb: 2 }}>
                        <InputLabel>Type</InputLabel>
                        <Select
                            name="type"
                            value={waste.type}
                            label="Type"
                            onChange={handleChange}
                            required
                        >
                            <MenuItem value="recyclable">Recyclable</MenuItem>
                            <MenuItem value="compostable">Compostable</MenuItem>
                            <MenuItem value="landfill">Landfill</MenuItem>
                        </Select>
                    </FormControl>
                    <TextField
                        name="description"
                        label="Description"
                        fullWidth
                        margin="normal"
                        value={waste.description}
                        onChange={handleChange}
                    />
                    <TextField
                        name="weight"
                        label="Weight (kg)"
                        type="number"
                        fullWidth
                        margin="normal"
                        value={waste.weight}
                        onChange={handleChange}
                        required
                    />
                    <TextField
                        name="date"
                        label="Date"
                        type="date"
                        fullWidth
                        margin="normal"
                        InputLabelProps={{ shrink: true }}
                        value={waste.date}
                        onChange={handleChange}
                        required
                    />
                    <Button
                        fullWidth
                        variant="contained"
                        sx={{ mt: 2 }}
                        onClick={handleSubmit}
                    >
                        Submit
                    </Button>
                </Box>
            </Container>

            {/* Snackbar Notification */}
            <Snackbar
                open={alert.open}
                autoHideDuration={3000}
                onClose={() => setAlert({ ...alert, open: false })}
            >
                <Alert
                    severity={alert.severity}
                    sx={{ width: '100%' }}
                    onClose={() => setAlert({ ...alert, open: false })}
                >
                    {alert.message}
                </Alert>
            </Snackbar>
        </>
    );
};

export default WasteLogForm;
