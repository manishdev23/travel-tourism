
import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Main Pages
import Home from './pages/Home';
import About from './pages/About';
import Destinations from './pages/Destinations';
import DestinationDetails from './pages/DestinationDetails';
import Hotels from './pages/Hotels';
import HotelDetails from './pages/HotelDetails';
import Homestays from './pages/Homestays';
import TourPackages from './pages/TourPackages';
import PackageDetails from './pages/PackageDetails';
import Contact from './pages/Contact';
import Map from './pages/Map';

// Authentication Pages
import Login from './pages/Login';
import Register from './pages/Register';

// User Pages
import Dashboard from './pages/Dashboard';
import Booking from './pages/Booking';
import Payment from './pages/Payment';
import MyBookings from './pages/MyBookings';
import Profile from './pages/Profile';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageDestinations from './pages/admin/ManageDestinations';
import ManageHotels from './pages/admin/ManageHotels';
import ManagePackages from './pages/admin/ManagePackages';
import ManageBookings from './pages/admin/ManageBookings';
import ManageReviews from './pages/admin/ManageReviews';

// 404 Page
import NotFound from './pages/NotFound';

function App() {
  return (
    <Routes>

      {/* Home Page */}
      <Route path="/" element={<Home />} />

      {/* General Pages */}
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />

      {/* Destination Pages */}
      <Route path="/destinations" element={<Destinations />} />
      <Route
        path="/destinations/:id"
        element={<DestinationDetails />}
      />

      {/* Hotel Pages */}
      <Route path="/hotels" element={<Hotels />} />
      <Route
        path="/hotels/:id"
        element={<HotelDetails />}
      />

      {/* Homestay Page */}
      <Route path="/homestays" element={<Homestays />} />

      {/* Tour Package Pages */}
      <Route path="/packages" element={<TourPackages />} />
      <Route
        path="/packages/:id"
        element={<PackageDetails />}
      />

      {/* Authentication Pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* User Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* User Account Pages */}
      <Route path="/booking" element={<Booking />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/my-bookings" element={<MyBookings />} />
      <Route path="/profile" element={<Profile />} />

      {/* Admin Login */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Admin Dashboard */}
      <Route
        path="/admin/dashboard"
        element={<AdminDashboard />}
      />

      {/* Admin Management Pages */}
      <Route path="/admin/users" element={<ManageUsers />} />
      <Route
        path="/admin/destinations"
        element={<ManageDestinations />}
      />
      <Route
        path="/admin/hotels"
        element={<ManageHotels />}
      />
      <Route
        path="/admin/packages"
        element={<ManagePackages />}
      />
      <Route
        path="/admin/bookings"
        element={<ManageBookings />}
      />
      <Route
        path="/admin/reviews"
        element={<ManageReviews />}
      />

      {/* 404 - Page Not Found */}
      <Route path="*" element={<NotFound />} />

      <Route path="/map" element={<Map />} />

    </Routes>
  );
}

export default App;
