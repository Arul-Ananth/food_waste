import React, { useEffect, useState } from 'react';

import wasteService from '../services/wasteService';
import WasteChart from '../components/WasteChart';

const AdminView = () => {
    const [period, setPeriod] = useState('weekly');
    const [data, setData] = useState([]);

    useEffect(() => {
        wasteService.getAnalytics(period, true).then(setData);
    }, [period]);

    return (
        <div>
            <h2>Admin Dashboard</h2>
            <label>Select Period: </label>
            <select value={period} onChange={(e) => setPeriod(e.target.value)}>
                <option value="weekly">Last 7 Days</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
            </select>
            <WasteChart data={data} />
        </div>
    );
};

export default AdminView;
