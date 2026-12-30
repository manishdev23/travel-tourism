
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/HotelDetails.css';

const hotels = [
  {
    id: '1',
    name: 'Ocean View Hotel',
    location: 'Goa, India',
    price: 2500,
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200',
    description:
      'Experience a relaxing and comfortable stay at Ocean View Hotel in beautiful Goa. Enjoy modern rooms, convenient facilities and a peaceful atmosphere for your perfect holiday.',
    facilities: [
      'Free Wi-Fi',
      'Swimming Pool',
      'Air Conditioning',
      'Restaurant',
      'Room Service',
      'Free Parking'
    ]
  },
  {
    id: '2',
    name: 'Green Valley Resort',
    location: 'Coorg, Karnataka, India',
    price: 3500,
    rating: '4.7',
    image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1200',
    description:
      'Enjoy a peaceful holiday surrounded by the beautiful green hills of Coorg. Green Valley Resort offers comfortable rooms, refreshing views and a relaxing atmosphere.',
    facilities: [
      'Free Wi-Fi',
      'Mountain View',
      'Air Conditioning',
      'Restaurant',
      'Room Service',
      'Garden'
    ]
  },
  {
    id: '3',
    name: 'Lake View Hotel',
    location: 'Kerala, India',
    price: 3000,
    rating: '4.6',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200',
    description:
      'Relax at Lake View Hotel in beautiful Kerala. Enjoy comfortable accommodation, scenic surroundings and convenient facilities for a memorable holiday.',
    facilities: [
      'Free Wi-Fi',
      'Lake View',
      'Air Conditioning',
      'Restaurant',
      'Room Service',
      'Free Parking'
    ]
  }
];

function HotelDetails() {
  const { id } = useParams();
  const hotel = hotels.find((item) => item.id === id);

  if (!hotel) {
    return (
      <>
        <Navbar />
        <main className="hotel-details-page">
          <div className="hotel-not-found">
            <h2>Hotel Not Found</h2>
            <p>The hotel you are looking for does not exist.</p>
            <Link to="/hotels" className="hotel-back-btn">
              Back to Hotels
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="hotel-details-page">

        <section className="hotel-details-hero">
          <div className="hotel-hero-content">
            <span>WELCOME TO YOUR PERFECT STAY</span>
            <h1>{hotel.name}</h1>
            <p>Relax, Refresh and Enjoy Your Holiday</p>
          </div>
        </section>

        <section className="hotel-details-container">
          <div className="hotel-details-card">

            <div className="hotel-details-image">
              <img src={hotel.image} alt={hotel.name} />
            </div>

            <div className="hotel-details-content">

              <div className="hotel-details-top">
                <div>
                  <h2>{hotel.name}</h2>
                  <p className="hotel-location">
                    📍 {hotel.location}
                  </p>
                </div>

                <span className="hotel-rating">
                  ⭐ {hotel.rating} / 5
                </span>
              </div>

              <p className="hotel-description">
                {hotel.description}
              </p>

              <div className="hotel-price-box">
                <span>Price per night</span>
                <h3>₹{hotel.price.toLocaleString('en-IN')}</h3>
                <p>Per room / night</p>
              </div>

              <div className="hotel-facilities">
                <h2>Hotel Facilities</h2>

                <div className="facilities-grid">
                  {hotel.facilities.map((facility) => (
                    <div className="facility-item" key={facility}>
                      <span>✓</span>
                      {facility}
                    </div>
                  ))}
                </div>
              </div>

              <div className="hotel-details-actions">
                <Link
                  to="/booking"
                  className="hotel-book-btn"
                  state={{
                    hotelId: hotel.id,
                    hotelName: hotel.name,
                    hotelPrice: hotel.price
                  }}
                >
                  Book Hotel →
                </Link>

                <Link to="/hotels" className="hotel-back-btn">
                  ← Back to Hotels
                </Link>
              </div>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default HotelDetails;
