
import React, { useState, useEffect } from 'react';

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap
} from 'react-leaflet';

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet marker icons
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const customIcon = new L.Icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

// Tourist destinations
const destinations = [
  {
    name: 'Mangaluru',
    lat: 12.9141,
    lng: 74.8560
  },
  {
    name: 'Mysore Palace',
    lat: 12.3052,
    lng: 76.6552
  },
  {
    name: 'Coorg',
    lat: 12.3375,
    lng: 75.8069
  },
  {
    name: 'Gokarna',
    lat: 14.5479,
    lng: 74.3188
  },
  {
    name: 'Bengaluru',
    lat: 12.9716,
    lng: 77.5946
  },
  {
    name: 'Kudremukh',
    lat: 13.2297,
    lng: 75.2509
  }
];

// Automatically move map to selected location
function MapUpdater({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo(position, 10, {
        duration: 1.5
      });
    }
  }, [position, map]);

  return null;
}

function MapPage() {
  const [myLocation, setMyLocation] = useState(null);
  const [selectedDestination, setSelectedDestination] =
    useState(destinations[0]);

  const [route, setRoute] = useState([]);
  const [distance, setDistance] = useState('');
  const [duration, setDuration] = useState('');

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Get current location using GPS
  const getMyLocation = () => {
    if (!navigator.geolocation) {
      setMessage('Your browser does not support location services.');
      return;
    }

    setMessage('Getting your current location...');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = [
          position.coords.latitude,
          position.coords.longitude
        ];

        setMyLocation(location);
        setRoute([]);
        setDistance('');
        setDuration('');

        setMessage('Your current location was found!');
      },
      (error) => {
        if (error.code === 1) {
          setMessage('Please allow location permission in your browser.');
        } else if (error.code === 2) {
          setMessage('Your current location is unavailable.');
        } else {
          setMessage('Location request timed out. Please try again.');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );
  };

  // Get travelling route using OSRM
  const startTravel = async () => {
    if (!myLocation) {
      setMessage('First click the My Location button.');
      return;
    }

    setLoading(true);
    setMessage('Finding your travel route...');

    setRoute([]);
    setDistance('');
    setDuration('');

    try {
      const startLat = myLocation[0];
      const startLng = myLocation[1];

      const endLat = selectedDestination.lat;
      const endLng = selectedDestination.lng;

      const url =
        `https://router.project-osrm.org/route/v1/driving/` +
        `${startLng},${startLat};${endLng},${endLat}` +
        `?overview=full&geometries=geojson`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Unable to get route.');
      }

      const data = await response.json();

      if (!data.routes || data.routes.length === 0) {
        throw new Error('No travelling route found.');
      }

      const travelRoute = data.routes[0];

      // Convert coordinates into Leaflet format
      const routeCoordinates =
        travelRoute.geometry.coordinates.map(
          ([longitude, latitude]) => [latitude, longitude]
        );

      setRoute(routeCoordinates);

      setDistance(
        (travelRoute.distance / 1000).toFixed(2) + ' km'
      );

      setDuration(
        (travelRoute.duration / 60).toFixed(0) + ' minutes'
      );

      setMessage('Travel route found successfully!');
    } catch (error) {
      setMessage(error.message || 'Unable to find the route.');
    } finally {
      setLoading(false);
    }
  };

  // Open Google Maps navigation
  const openGoogleMaps = () => {
    if (!myLocation) {
      setMessage('First find your current location.');
      return;
    }

    const origin = `${myLocation[0]},${myLocation[1]}`;
    const destination =
      `${selectedDestination.lat},${selectedDestination.lng}`;

    const googleMapsUrl =
      `https://www.google.com/maps/dir/?api=1` +
      `&origin=${origin}` +
      `&destination=${destination}` +
      `&travelmode=driving`;

    window.open(googleMapsUrl, '_blank', 'noopener,noreferrer');
  };

  const mapCenter = myLocation || [12.9716, 76.0];

  return (
    <div style={{ padding: '20px' }}>

      <h1>Travel & Tourism Navigation</h1>

      <p>
        Find your current location and discover the route
        to your favourite tourist destination.
      </p>

      {/* Travel Controls */}
      <div style={{
        background: '#f1f5f1',
        padding: '20px',
        borderRadius: '10px',
        marginBottom: '20px'
      }}>

        <button
          onClick={getMyLocation}
          style={buttonStyle}
        >
          📍 My Location
        </button>

        <br /><br />

        <label>
          <strong>Select Destination:</strong>
        </label>

        <br /><br />

        <select
          value={selectedDestination.name}
          onChange={(e) => {
            const destination = destinations.find(
              (place) => place.name === e.target.value
            );

            setSelectedDestination(destination);
            setRoute([]);
            setDistance('');
            setDuration('');
            setMessage('');
          }}
          style={{
            padding: '12px',
            width: '100%',
            maxWidth: '350px',
            borderRadius: '6px',
            border: '1px solid #ccc'
          }}
        >
          {destinations.map((place) => (
            <option key={place.name} value={place.name}>
              {place.name}
            </option>
          ))}
        </select>

        <br /><br />

        <button
          onClick={startTravel}
          disabled={loading}
          style={buttonStyle}
        >
          {loading ? 'Finding Route...' : '🚗 Start Travel'}
        </button>

        <button
          onClick={openGoogleMaps}
          style={{
            ...buttonStyle,
            background: '#1976d2'
          }}
        >
          🗺️ Open Google Maps
        </button>

        {message && (
          <p style={{ marginTop: '15px' }}>
            {message}
          </p>
        )}

        {distance && duration && (
          <div style={{
            background: 'white',
            padding: '15px',
            marginTop: '15px',
            borderRadius: '8px'
          }}>
            <h3>Travel Information</h3>
            <p><strong>Destination:</strong> {selectedDestination.name}</p>
            <p><strong>Distance:</strong> {distance}</p>
            <p><strong>Estimated driving time:</strong> {duration}</p>
          </div>
        )}

      </div>

      {/* Map */}
      <MapContainer
        center={mapCenter}
        zoom={7}
        style={{
          height: '550px',
          width: '100%',
          borderRadius: '12px'
        }}
      >

        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapUpdater
          position={myLocation || mapCenter}
        />

        {/* User Location */}
        {myLocation && (
          <Marker
            position={myLocation}
            icon={customIcon}
          >
            <Popup>
              <strong>Your Current Location</strong>
            </Popup>
          </Marker>
        )}

        {/* Destination Marker */}
        <Marker
          position={[
            selectedDestination.lat,
            selectedDestination.lng
          ]}
          icon={customIcon}
        >
          <Popup>
            <strong>{selectedDestination.name}</strong>
            <p>Your selected destination</p>
          </Popup>
        </Marker>

        {/* Travelling Route */}
        {route.length > 0 && (
          <Polyline
            positions={route}
            pathOptions={{
              color: 'blue',
              weight: 5
            }}
          />
        )}

      </MapContainer>

    </div>
  );
}

const buttonStyle = {
  background: '#16834a',
  color: 'white',
  border: 'none',
  padding: '12px 20px',
  borderRadius: '6px',
  cursor: 'pointer',
  marginRight: '10px',
  marginBottom: '5px'
};

export default MapPage;
