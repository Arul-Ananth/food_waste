import React, { useState, useEffect } from 'react';
import axios from 'axios';
import WasteChart from '../components/WasteChart';

const AdminDashboard = () => {
    const [logs, setLogs] = useState([]);
    const [range, setRange] = useState('7');

    const fetchLogs = async () => {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - parseInt(range));
        const format = (d) => d.toISOString().split('T')[0];

        const res = await axios.get(`/api/waste/all/range?startDate=${format(start)}&endDate=${format(end)}`);
        setLogs(res.data);
    };

    useEffect(() => {
        fetchLogs();
    }, [range]);

    return (
        <div>
            <h2>Admin Waste Overview</h2>
            <select value={range} onChange={(e) => setRange(e.target.value)}>
                <option value="7">Last 7 Days</option>
                <option value="30">Last 30 Days</option>
                <option value="365">Last 365 Days</option>
            </select>
            <WasteChart logs={logs} />
        </div>
    );
};

export default AdminDashboard;
