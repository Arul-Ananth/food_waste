import React, { useState } from 'react';
import axios from 'axios';

const WasteEntry = ({ user }) => {
    const [entry, setEntry] = useState({
        date: '',
        type: 'recyclable',
        description: '',
        weight: ''
    });

    const handleChange = (e) => {
        setEntry({ ...entry, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        const payload = {
            ...entry,
            user: { id: user.id }
        };
        await axios.post('/api/waste', payload);
        alert('Waste logged successfully!');
    };

    return (
        <div>
            <h2>Log Waste Entry</h2>
            <input type="date" name="date" onChange={handleChange} />
            <select name="type" onChange={handleChange}>
                <option value="recyclable">Recyclable</option>
                <option value="compostable">Compostable</option>
                <option value="landfill">Landfill</option>
            </select>
            <input type="text" name="description" placeholder="Description" onChange={handleChange} />
            <input type="number" name="weight" placeholder="Weight (kg)" onChange={handleChange} />
            <button onClick={handleSubmit}>Submit</button>
        </div>
    );
};

export default WasteEntry;
