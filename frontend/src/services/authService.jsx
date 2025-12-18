// authService.js
const API_URL = 'http://localhost:8080/api/users'; // or your actual backend URL


export const login = async ({ email, password }) => {
    const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
        throw new Error('Invalid credentials');
    }

    return await response.json();
};

export const register = async (userData) => {
    const res = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
    });

    if (!res.ok) {
        const message = await res.text();
        throw new Error(`Registration failed: ${message}`);
    }

    // Try parsing JSON only if response has content
    const text = await res.text();
    return text ? JSON.parse(text) : {};
};



export default {
    register,
    login
}