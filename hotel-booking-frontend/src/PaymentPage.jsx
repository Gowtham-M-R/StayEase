import React from "react";
import "./PaymentPage.css";

function PaymentPage({ bookingDetails, onBack, onConfirmPayment }) {
  return (
    <div className="payment-page">
      <div className="payment-card">
        <h1>Complete Your Payment</h1>
        <p className="payment-subtitle">
          Scan the QR code below to continue your booking
        </p>

        <div className="payment-details">
          <h3>Booking Summary</h3>
          <p><strong>Hotel:</strong> {bookingDetails.hotelName}</p>
          <p><strong>Location:</strong> {bookingDetails.location}</p>
          <p><strong>Check-In:</strong> {bookingDetails.checkIn}</p>
          <p><strong>Check-Out:</strong> {bookingDetails.checkOut}</p>
          <p><strong>Guests:</strong> {bookingDetails.guests}</p>
          <p><strong>Amount:</strong> ₹{bookingDetails.price}</p>
        </div>

        <div className="qr-box">
          <img
            src="src\assets\Payment.jpeg"
            alt="Payment QR Code"
            className="qr-image"
          />
          <p className="scan-text">Scan this QR code to pay</p>
        </div>

        <div className="payment-buttons">
          <button className="back-btn" onClick={onBack}>
            Back
          </button>
          <button className="confirm-btn" onClick={onConfirmPayment}>
            I Have Paid
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;