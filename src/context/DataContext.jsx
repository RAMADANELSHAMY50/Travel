import React, { createContext, useContext, useState, useEffect } from 'react';
import { toursData as initialTours } from '../services/toursData';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
    const [tours, setTours] = useState(() => {
        const saved = localStorage.getItem('travel_tours');
        return saved ? JSON.parse(saved) : initialTours;
    });

    const [bookings, setBookings] = useState(() => {
        const saved = localStorage.getItem('travel_bookings');
        return saved ? JSON.parse(saved) : [];
    });

    const [reviews, setReviews] = useState(() => {
        const saved = localStorage.getItem('travel_reviews');
        if (saved) return JSON.parse(saved);

        // Collect initial reviews from toursData
        const initialReviews = [];
        initialTours.forEach(tour => {
            if (tour.reviews) {
                tour.reviews.forEach(r => initialReviews.push({ ...r, tourId: tour.id, tourTitle: tour.title, id: Math.random() }));
            }
        });
        return initialReviews;
    });

    useEffect(() => {
        localStorage.setItem('travel_tours', JSON.stringify(tours));
    }, [tours]);

    useEffect(() => {
        localStorage.setItem('travel_bookings', JSON.stringify(bookings));
    }, [bookings]);

    useEffect(() => {
        localStorage.setItem('travel_reviews', JSON.stringify(reviews));
    }, [reviews]);

    const addTour = (tour) => {
        const newTour = { ...tour, id: tours.length > 0 ? Math.max(...tours.map(t => t.id)) + 1 : 1 };
        setTours([...tours, newTour]);
        return newTour;
    };

    const updateTour = (id, updatedTour) => {
        setTours(tours.map(t => t.id === id ? { ...t, ...updatedTour } : t));
    };

    const deleteTour = (id) => {
        setTours(tours.filter(t => t.id !== id));
    };

    const addBooking = (booking) => {
        const newBooking = { ...booking, id: Date.now(), status: 'pending', createdAt: new Date().toISOString() };
        setBookings([...bookings, newBooking]);
        return newBooking;
    };

    const updateBookingStatus = (id, status) => {
        setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
    };

    const deleteBooking = (id) => {
        setBookings(bookings.filter(b => b.id !== id));
    };

    const deleteReview = (id) => {
        setReviews(reviews.filter(r => r.id !== id));
    };

    const stats = {
        totalTours: tours.length,
        totalBookings: bookings.length,
        totalRevenue: bookings.reduce((acc, b) => acc + (b.totalPrice || 0), 0),
        pendingBookings: bookings.filter(b => b.status === 'pending').length,
        recentBookings: bookings.slice(-5).reverse()
    };

    return (
        <DataContext.Provider value={{
            tours, addTour, updateTour, deleteTour,
            bookings, addBooking, updateBookingStatus, deleteBooking,
            reviews, deleteReview,
            stats
        }}>
            {children}
        </DataContext.Provider>
    );
};
