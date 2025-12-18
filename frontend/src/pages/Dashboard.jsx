import React, { useEffect, useState } from 'react';
import { Container, Typography, MenuItem, Select, FormControl, InputLabel, Box, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import wasteService from '../services/wasteService';
import WasteChart from '../components/WasteChart';

const Dashboard = () => {
    const [range, setRange] = useState('weekly');
    const [chartData, setChartData] = useState([]);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            navigate('/');
            return;
        }

        const fetchData = async () => {
            try {
                setError(null);
                const data = await wasteService.getAnalytics(userId, range);
                setChartData(data);
            } catch (err) {
                setError(err.message || 'Failed to fetch waste data');
                console.error('Error fetching waste data:', err);
            }
        };

        fetchData();
    }, [range, navigate]);

    if (error) {
        return (
            <Container sx={{ mt: 4 }}>
                <Alert severity="error">{error}</Alert>
            </Container>
        );
    }

    return (
        <Container sx={{ mt: 4 }}>
            <Typography variant="h5" gutterBottom>
                Waste Summary - {range.charAt(0).toUpperCase() + range.slice(1)}
            </Typography>
            <FormControl sx={{ minWidth: 150, mb: 2 }}>
                <InputLabel>Range</InputLabel>
                <Select 
                    value={range} 
                    onChange={e => setRange(e.target.value)} 
                    label="Range" 
                    variant="filled"
                >
                    <MenuItem value="weekly">Weekly</MenuItem>
                    <MenuItem value="monthly">Monthly</MenuItem>
                    <MenuItem value="yearly">Yearly</MenuItem>
                </Select>
            </FormControl>
            {chartData.length > 0 ? (
                <WasteChart logs={chartData} />
            ) : (
                <Typography>No waste data available for the selected period.</Typography>
            )}
        </Container>
    );
};

export default Dashboard;