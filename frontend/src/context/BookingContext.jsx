import React, {
    createContext,
    useContext,
    useState
} from 'react';

const BookingContext = createContext();

export function BookingProvider({ children }) {

    const [bookings, setBookings] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('bookings')) || [];
        } catch {
            return [];
        }
    });

    // Save bookings
    const saveBookings = (updatedBookings) => {
        setBookings(updatedBookings);

        localStorage.setItem(
            'bookings',
            JSON.stringify(updatedBookings)
        );
    };

    // Add new booking
    const addBooking = (bookingData) => {

        const newBooking = {
            id: Date.now(),
            ...bookingData,
            status: 'Pending',
            createdAt: new Date().toISOString()
        };

        saveBookings([...bookings, newBooking]);
    };

    // Cancel booking
    const cancelBooking = (bookingId) => {

        const updatedBookings = bookings.map((booking) =>
            booking.id === bookingId
                ? { ...booking, status: 'Cancelled' }
                : booking
        );

        saveBookings(updatedBookings);
    };

    // Delete booking
    const deleteBooking = (bookingId) => {

        const updatedBookings = bookings.filter(
            (booking) => booking.id !== bookingId
        );

        saveBookings(updatedBookings);
    };

    return (
        <BookingContext.Provider value={{
            bookings,
            addBooking,
            cancelBooking,
            deleteBooking
        }}>
            {children}
        </BookingContext.Provider>
    );
}

// Custom hook
export function useBookings() {
    return useContext(BookingContext);
}

export default BookingContext;