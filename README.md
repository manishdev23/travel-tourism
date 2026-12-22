
# Travel & Tourism Booking Platform

## Project Overview

The Travel & Tourism Booking Platform is a MERN stack web application that helps users explore destinations, hotels, homestays, and tour packages.

Users can register, log in, view travel information, make bookings, and manage their bookings.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML
- CSS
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

- User Registration and Login
- JWT Authentication
- Explore Destinations
- View Hotels and Homestays
- Tour Packages
- Booking Management
- Payment Records
- Reviews and Ratings
- Admin Dashboard

## Installation

### 1. Clone the Project

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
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

Configure:
- PORT
- MONGO_URI
- JWT_SECRET
- EMAIL_USER
- EMAIL_PASSWORD
- CLOUDINARY_CLOUD_NAME
- CLOUDINARY_API_KEY
- CLOUDINARY_API_SECRET

Create a `.env` file inside the frontend folder.

Configure:

```env
VITE_API_URL=http://localhost:5000/api
```

Never upload real passwords, API keys, or environment files to GitHub.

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

Travel & Tourism Booking Platform

## License

This project is created for educational purposes.
