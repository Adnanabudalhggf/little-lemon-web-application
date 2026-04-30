import { useState } from 'react';
import BookingForm from './BookingForm.jsx';
import CustomerDetailsForm from './CustomerDetailsForm.jsx';
import { submitAPI } from '../api.js';

const initialReservation = {
  date: '',
  time: '',
  guests: '2',
  occasion: 'Birthday',
};

const initialCustomer = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  notes: '',
};

export default function BookingPage({ availableTimes, dispatchAvailableTimes, onConfirmedBooking }) {
  const [step, setStep] = useState('reservation');
  const [reservation, setReservation] = useState(initialReservation);
  const [customer, setCustomer] = useState(initialCustomer);
  const [formMessage, setFormMessage] = useState('');

  function handleReservationComplete(nextReservation) {
    setReservation(nextReservation);
    setStep('customer');
    setFormMessage('Reservation details saved. Please enter your customer details.');
  }

  function handleCustomerComplete(nextCustomer) {
    const completeBooking = { ...reservation, ...nextCustomer };
    const submitted = submitAPI(completeBooking);

    if (submitted) {
      setCustomer(nextCustomer);
      onConfirmedBooking(completeBooking);
      return;
    }

    setFormMessage('We could not submit your booking. Please review the required fields and try again.');
  }

  return (
    <section className="booking-page">
      <div className="container booking-layout">
        <div className="booking-intro">
          <p className="eyebrow">Online reservations</p>
          <h1>Book a table</h1>
          <p>
            Choose your preferred date, time, party size, and then enter your customer details to complete the reservation.
          </p>
          <ol className="step-list" aria-label="Booking steps">
            <li className={step === 'reservation' ? 'active-step' : ''}>Table details</li>
            <li className={step === 'customer' ? 'active-step' : ''}>Customer details</li>
            <li>Confirmation</li>
          </ol>
          <p className="sr-only" aria-live="polite">{formMessage}</p>
        </div>

        <div className="form-panel">
          {step === 'reservation' ? (
            <BookingForm
              availableTimes={availableTimes}
              dispatchAvailableTimes={dispatchAvailableTimes}
              reservation={reservation}
              onComplete={handleReservationComplete}
            />
          ) : (
            <CustomerDetailsForm
              customer={customer}
              onBack={() => setStep('reservation')}
              onComplete={handleCustomerComplete}
            />
          )}
        </div>
      </div>
    </section>
  );
}
