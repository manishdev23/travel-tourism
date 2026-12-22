
# Travel & Tourism Booking Platform

## Project Overview

The Travel & Tourism Booking Platform is a full-stack MERN application that helps users explore destinations, hotels, homestays, and tour packages.

Users can register, log in using Gmail OTP verification, explore travel information, make bookings, and manage their bookings.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Project Structure

```text
travel-tourism/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Features

- User Registration
- Gmail OTP Verification
- Secure User Login
- Explore Destinations
- View Hotels and Homestays
- Tour Packages
- Booking Management
- Payment Records
- Reviews and Ratings
- Admin Dashboard
- User Profile Management

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/manishdev23/travel-tourism.git
cd travel-tourism
```

### 2. Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend URL:

http://localhost:5000

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

http://localhost:5173

## Environment Variables

Create a `.env` file inside the backend folder.

Configure the required variables:

- PORT
- MONGO_URI
- JWT_SECRET
- OTP_SECRET
- SIGNOPS_SECRET_KEY
- CLOUDINARY_CLOUD_NAME
- CLOUDINARY_API_KEY
- CLOUDINARY_API_SECRET

Never upload actual passwords, API keys, or `.env` files to GitHub.

## Database

MongoDB Atlas is used to store:

- Users
- Destinations
- Hotels
- Homestays
- Tour Packages
- Bookings
- Payments
- Reviews

## Author

Manish

## License

This project is created for educational purposes.
