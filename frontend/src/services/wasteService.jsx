// src/services/wasteService.js
const API_URL = 'http://localhost:8080/api/waste';

const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
};

const getRange = (period) => {
    const end = new Date();
    const start = new Date();
    if (period === 'weekly') start.setDate(end.getDate() - 7);
    else if (period === 'monthly') start.setMonth(end.getMonth() - 1);
    else if (period === 'yearly') start.setFullYear(end.getFullYear() - 1);

    return {
        startDate: formatDate(start),
        endDate: formatDate(end),
    };
};




export const logWaste = async (entry) => {
    const res = await fetch(`${API_URL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry)
    });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`Failed to log waste: ${text}`);
    }

    return res.json();
};



export const getUserWasteLogs = async (userId, startDate, endDate) => {
    const res = await fetch(`${API_URL}/user/${userId}/range?startDate=${startDate}&endDate=${endDate}`);
    return res.json();
};

export const getAllWasteLogs = async (startDate, endDate) => {
    const res = await fetch(`${API_URL}/all/range?startDate=${startDate}&endDate=${endDate}`);
    return res.json();
};
export const getAnalytics = async (userId, period, isAdmin = false) => {
    const { startDate, endDate } = getRange(period);
    return isAdmin
        ? getAllWasteLogs(startDate, endDate)
        : getUserWasteLogs(userId, startDate, endDate);
};

export const addWaste = async (waste) => {
    const response = await fetch(`${API_URL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(waste),
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(`Failed to add waste: ${text}`);
    }
    return await response.json();
};

// Add default export combining all methods
export default {
    logWaste,
    getUserWasteLogs,
    getAllWasteLogs,
    getAnalytics,
    addWaste
}