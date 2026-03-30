import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import AuthPage from "./AuthPage";
import PaymentPage from "./PaymentPage";

const hotelData = [
  {
    id: 1,
    name: "Sea View Resort",
    location: "Chennai",
    price: 3200,
    rating: 4.5,
    amenities: ["WiFi", "Pool", "Parking"],
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Grand Palace Hotel",
    location: "Bangalore",
    price: 4500,
    rating: 4.7,
    amenities: ["WiFi", "Breakfast", "Gym"],
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Mountain Nest Inn",
    location: "Ooty",
    price: 2800,
    rating: 4.3,
    amenities: ["WiFi", "Parking", "Restaurant"],
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "City Comfort Stay",
    location: "Hyderabad",
    price: 3500,
    rating: 4.4,
    amenities: ["WiFi", "AC", "Breakfast"],
    image:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Royal Orchid Stay",
    location: "Coimbatore",
    price: 3900,
    rating: 4.6,
    amenities: ["WiFi", "Pool", "Breakfast"],
    image:
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Lake View Suites",
    location: "Madurai",
    price: 3000,
    rating: 4.2,
    amenities: ["WiFi", "Parking", "AC"],
    image:
      "https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=900&q=80",
  },
];

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [message, setMessage] = useState("");

  const [searchLocation, setSearchLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  const [showPaymentPage, setShowPaymentPage] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  useEffect(() => {
  try {
    const storedUser = localStorage.getItem("loggedInUser");

    if (storedUser && storedUser !== "undefined") {
      setCurrentUser(JSON.parse(storedUser));
    }
  } catch (error) {
    console.error("Invalid user data in localStorage");
    localStorage.removeItem("loggedInUser"); // cleanup
  }
}, []);

  const filteredHotels = useMemo(() => {
    return hotelData.filter((hotel) =>
      hotel.location.toLowerCase().includes(searchLocation.toLowerCase())
    );
  }, [searchLocation]);

  const handleAuthSuccess = (user, type) => {
  // ✅ store user
  localStorage.setItem("loggedInUser", JSON.stringify(user));

  // ✅ update state
  setCurrentUser(user);

  setShowAuth(false);

  setMessage(
    type === "login"
      ? `Welcome back, ${user.username || user.name}!`
      : "Account created successfully! Please login to continue."
  );

  setTimeout(() => {
    setMessage("");
  }, 3000);
};

  const handleLogout = () => {
  localStorage.removeItem("loggedInUser");
  localStorage.removeItem("token"); // ✅ important

  setCurrentUser(null);

  setMessage("Logged out successfully.");

  setTimeout(() => {
    setMessage("");
  }, 3000);
};

  const handleBookNow = (hotel) => {
    if (!currentUser) {
      setMessage("Please login first to book a hotel.");
      setShowAuth(true);
      return;
    }

    if (!checkIn || !checkOut) {
      setMessage("Please select check-in and check-out dates before booking.");
      return;
    }

    const bookingData = {
      id: Date.now(),
      userEmail: currentUser.email,
      userName: currentUser.username || currentUser.name,
      hotelName: hotel.name,
      location: hotel.location,
      price: hotel.price,
      checkIn,
      checkOut,
      guests,
      reservationNumber: `RES${Math.floor(Math.random() * 1000000)}`,
    };

    setSelectedBooking(bookingData);
    setShowPaymentPage(true);
  };

 
 const handleConfirmPayment = () => {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  bookings.push(selectedBooking);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  setShowPaymentPage(false);

  // ⭐ POPUP MESSAGE
  setPopupMessage(`
✅ Payment successful!

Booking confirmed for ${selectedBooking.hotelName}
Reservation No: ${selectedBooking.reservationNumber}

Confirmation has been sent to:
${selectedBooking.userEmail}
  `);

  setShowPopup(true);
  setSelectedBooking(null);
};

  if (showPaymentPage && selectedBooking) {
    return (
      <PaymentPage
        bookingDetails={selectedBooking}
        onBack={() => setShowPaymentPage(false)}
        onConfirmPayment={handleConfirmPayment}
      />
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">StayEase</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#hotels">Hotels</a>
          <a href="#offers">Offers</a>
          <a href="#contact">Contact</a>

          {currentUser ? (
            <>
                <span className="welcome-text">
                  Hi, {currentUser.username || currentUser.name}
                </span>
              <button className="nav-btn logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <button
              className="nav-btn signup-btn"
              onClick={() => setShowAuth(true)}
            >
              Login / Sign Up
            </button>
          )}
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-overlay">
          <h1>Find Your Perfect Stay</h1>
          <p>Browse, search, and book hotels easily and securely.</p>

          <div className="search-box">
            <input
              type="text"
              placeholder="Enter location"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
            />

            <input
              type="date"
              value={checkIn}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => {
                const selectedCheckIn = e.target.value;
                setCheckIn(selectedCheckIn);

                if (checkOut) {
                  const checkInDate = new Date(selectedCheckIn);
                  const checkOutDate = new Date(checkOut);

                  const diffTime = checkOutDate - checkInDate;
                  const diffDays = diffTime / (1000 * 60 * 60 * 24);

                  if (checkOutDate < checkInDate || diffDays > 15) {
                    setCheckOut("");
                  }
                }
              }}
            />

            <input
              type="date"
              value={checkOut}
              min={checkIn || new Date().toISOString().split("T")[0]}
              max={
                checkIn
                  ? new Date(
                      new Date(checkIn).getTime() + 15 * 24 * 60 * 60 * 1000
                    )
                      .toISOString()
                      .split("T")[0]
                  : ""
              }
              onChange={(e) => setCheckOut(e.target.value)}
            />

            <input
              type="number"
              min="1"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              placeholder="Guests"
            />
          </div>
        </div>
      </section>

      {/* {message && <div className="message-box">{message}</div>} */}
      {message && (
  <div className="message-box">
    {message.split("\n").map((line, index) => (
      <p key={index}>{line}</p>
    ))}
  </div>
)}
      <section className="features">
        <div className="feature-card">
          <h3>Secure Booking</h3>
          <p>Simple and safe hotel booking process.</p>
        </div>
        <div className="feature-card">
          <h3>Best Hotels</h3>
          <p>Browse top-rated hotels with great amenities.</p>
        </div>
        <div className="feature-card">
          <h3>Easy Search</h3>
          <p>Filter hotels by location and preference.</p>
        </div>
      </section>

      <section className="hotel-section" id="hotels">
        <h2>Featured Hotels</h2>

        <div className="hotel-grid">
          {filteredHotels.length > 0 ? (
            filteredHotels.map((hotel) => (
              <div className="hotel-card" key={hotel.id}>
                <img src={hotel.image} alt={hotel.name} />
                <div className="hotel-info">
                  <h3>{hotel.name}</h3>
                  <p>
                    <strong>Location:</strong> {hotel.location}
                  </p>
                  <p>
                    <strong>Price:</strong> ₹{hotel.price} / night
                  </p>
                  <p>
                    <strong>Rating:</strong> ⭐ {hotel.rating}
                  </p>
                  <p>
                    <strong>Amenities:</strong> {hotel.amenities.join(", ")}
                  </p>
                  <button onClick={() => handleBookNow(hotel)}>Book Now</button>
                </div>
              </div>
            ))
          ) : (
            <p className="no-hotels">No hotels found for this location.</p>
          )}
        </div>
      </section>

      <section className="offers" id="offers">
        <h2>Special Offers</h2>

        <div className="offer-cards">
          <div className="offer-card">
            <h3>20% Off</h3>
            <p>
              Use code <strong>WELCOME20</strong> on your first booking.
            </p>
          </div>
          <div className="offer-card">
            <h3>Summer Sale</h3>
            <p>Enjoy discounts on selected premium hotels.</p>
          </div>
          <div className="offer-card">
            <h3>Loyalty Rewards</h3>
            <p>Earn reward points for every completed booking.</p>
          </div>
        </div>
      </section>

      <footer className="footer" id="contact">
        <h3>StayEase</h3>
        <p>Email: support@stayease.com</p>
        <p>Phone: +91 98765 43210</p>
        <p>© 2026 StayEase. All rights reserved.</p>
      </footer>
      {showPopup && (
  <div className="popup-overlay">
    <div className="popup-card">
      {popupMessage
        .split("\n")
        .filter((line) => line.trim() !== "")
        .map((line, index) => (
          <p key={index}>{line}</p>
        ))}

      <button onClick={() => setShowPopup(false)}>OK</button>
    </div>
  </div>
)}

      {showAuth && (
        <AuthPage
          onClose={() => setShowAuth(false)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
}

export default App;