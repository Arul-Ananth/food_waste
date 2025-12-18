// src/services/userService.js
const API_URL = '/api/users';

export const getUserById = async (id) => {
    const res = await fetch(`${API_URL}/${id}`);
    return res.json();
};

export const getAllUsers = async () => {
    const res = await fetch(API_URL);
    return res.json();
};
