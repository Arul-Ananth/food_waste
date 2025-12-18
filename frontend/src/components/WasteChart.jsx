// src/components/WasteChart.jsx
import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const WasteChart = ({ logs }) => {
    // Safe fallback if logs is undefined or not an array
    const safeLogs = Array.isArray(logs) ? logs : [];

    const grouped = { recyclable: 0, compostable: 0, landfill: 0 };

    safeLogs.forEach(log => {
        if (grouped[log.type] !== undefined && typeof log.weight === 'number') {
            grouped[log.type] += log.weight;
        }
    });

    const data = {
        labels: ['Recyclable', 'Compostable', 'Landfill'],
        datasets: [
            {
                label: 'Waste (kg)',
                data: [grouped.recyclable, grouped.compostable, grouped.landfill],
                backgroundColor: ['#4caf50', '#ff9800', '#f44336']
            }
        ]
    };

    return <Bar data={data} />;
};

export default WasteChart;
