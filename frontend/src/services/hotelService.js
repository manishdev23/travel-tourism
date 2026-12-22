import API from './api';

// Get all hotels
export const getHotels = async () => {
    const response = await API.get('/hotels');
    return response.data;
};

// Get hotel by ID
export const getHotelById = async (id) => {
    const response = await API.get(`/hotels/${id}`);
    return response.data;
};

// Add hotel (Admin)
export const addHotel = async (hotelData) => {
    const response = await API.post('/hotels', hotelData);
    return response.data;
};

// Update hotel (Admin)
export const updateHotel = async (id, hotelData) => {
    const response = await API.put(`/hotels/${id}`, hotelData);
    return response.data;
};

// Delete hotel (Admin)
export const deleteHotel = async (id) => {
    const response = await API.delete(`/hotels/${id}`);
    return response.data;
};