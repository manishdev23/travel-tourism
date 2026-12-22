import API from './api';

// Create new booking
export const createBooking = async (bookingData) => {
    const response = await API.post('/bookings', bookingData);
    return response.data;
};

// Get logged-in user's bookings
export const getMyBookings = async () => {
    const response = await API.get('/bookings/my-bookings');
    return response.data;
};

// Get booking by ID
export const getBookingById = async (id) => {
    const response = await API.get(`/bookings/${id}`);
    return response.data;
};

// Cancel booking
export const cancelBooking = async (id) => {
    const response = await API.put(`/bookings/${id}/cancel`);
    return response.data;
};

// Get all bookings (Admin)
export const getAllBookings = async () => {
    const response = await API.get('/bookings');
    return response.data;
};