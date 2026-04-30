import { Link, useLocation } from 'react-router-dom';

export default function ConfirmedBooking() {
  const location = useLocation();
  const booking = location.state?.booking;

  return (
    <section className="confirmation-page">
      <div className="container confirmation-card" role="status" aria-live="polite">
        <div className="confirmation-icon" aria-hidden="true">✓</div>
        <p className="eyebrow">Reservation confirmed</p>
        <h1>Your table has been booked</h1>
        <p>
          Thank you for choosing Little Lemon. We look forward to welcoming you soon.
        </p>

        {booking ? (
          <dl className="booking-summary">
            <div>
              <dt>Date</dt>
              <dd>{booking.date}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{booking.time}</dd>
            </div>
            <div>
              <dt>Guests</dt>
              <dd>{booking.guests}</dd>
            </div>
            <div>
              <dt>Occasion</dt>
              <dd>{booking.occasion}</dd>
            </div>
            <div>
              <dt>Name</dt>
              <dd>{booking.firstName} {booking.lastName}</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>{booking.email}</dd>
            </div>
          </dl>
        ) : (
          <p className="muted-text">No booking details were provided. Please start a new reservation.</p>
        )}

        <div className="button-row center-buttons">
          <Link className="primary-button" to="/booking">Make another booking</Link>
          <Link className="secondary-button" to="/">Back to Home</Link>
        </div>
      </div>
    </section>
  );
}
