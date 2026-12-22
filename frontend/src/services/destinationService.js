import API from './api';

// Get all destinations
export const getDestinations = async () => {
    const response = await API.get('/destinations');
    return response.data;
};

// Get destination by ID
export const getDestinationById = async (id) => {
    const response = await API.get(`/destinations/${id}`);
    return response.data;
};

// Add destination (Admin)
export const addDestination = async (destinationData) => {
    const response = await API.post('/destinations', destinationData);
    return response.data;
};

// Update destination (Admin)
export const updateDestination = async (id, destinationData) => {
    const response = await API.put(`/destinations/${id}`, destinationData);
    return response.data;
};

// Delete destination (Admin)
export const deleteDestination = async (id) => {
    const response = await API.delete(`/destinations/${id}`);
    return response.data;
};