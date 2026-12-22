import API from './api';

// Register user
export const registerUser = async (userData) => {
    const response = await API.post('/auth/register', userData);
    return response.data;
};

// Login user
export const loginUser = async (loginData) => {
    const response = await API.post('/auth/login', loginData);
    return response.data;
};

// Get logged-in user profile
export const getUserProfile = async () => {
    const response = await API.get('/auth/profile');
    return response.data;
};

// Logout user
export const logoutUser = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};