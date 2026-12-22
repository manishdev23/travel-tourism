import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App.jsx';

// Auth Context
import { AuthProvider } from './context/AuthContext';

// Booking Context
import { BookingProvider } from './context/BookingContext';

// CSS Files
import './index.css';
import './assets/styles/global.css';
import './assets/styles/components.css';

// Render React Application
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <BookingProvider>
          <App />
        </BookingProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);