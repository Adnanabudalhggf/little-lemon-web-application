import { useEffect, useState } from 'react';
import { getTodayString } from '../utils.js';

export default function BookingForm({ availableTimes, dispatchAvailableTimes, reservation, onComplete }) {
  const [values, setValues] = useState(reservation);
  const [errors, setErrors] = useState({});
  const today = getTodayString();

  useEffect(() => {
    if (!values.date) {
      setValues((current) => ({ ...current, date: today }));
      dispatchAvailableTimes({ type: 'dateChanged', date: today });
    }
  }, [today, values.date, dispatchAvailableTimes]);

  useEffect(() => {
    if (availableTimes.length && !availableTimes.includes(values.time)) {
      setValues((current) => ({ ...current, time: availableTimes[0] }));
    }
  }, [availableTimes, values.time]);

  function validate(nextValues) {
    const nextErrors = {};

    if (!nextValues.date) {
      nextErrors.date = 'Please choose a reservation date.';
    } else if (nextValues.date < today) {
      nextErrors.date = 'Please choose today or a future date.';
    }

    if (!nextValues.time) {
      nextErrors.time = 'Please choose an available time.';
    }

    const guestsNumber = Number(nextValues.guests);
    if (!Number.isInteger(guestsNumber) || guestsNumber < 1 || guestsNumber > 10) {
      nextErrors.guests = 'Guests must be between 1 and 10.';
    }

    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (name === 'date') {
      dispatchAvailableTimes({ type: 'dateChanged', date: value });
    }

    if (Object.keys(errors).length) {
      setErrors(validate(nextValues));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      onComplete(values);
    }
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate aria-labelledby="reservation-heading">
      <h2 id="reservation-heading">Table reservation</h2>
      <p>Start by selecting your table booking details.</p>

      <div className="form-field">
        <label htmlFor="date">Choose date</label>
        <input
          id="date"
          name="date"
          type="date"
          min={today}
          value={values.date}
          onChange={handleChange}
          aria-describedby={errors.date ? 'date-error' : undefined}
          aria-invalid={Boolean(errors.date)}
          required
        />
        {errors.date && <span className="error-message" id="date-error" role="alert">{errors.date}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="time">Choose time</label>
        <select
          id="time"
          name="time"
          value={values.time}
          onChange={handleChange}
          aria-describedby={errors.time ? 'time-error' : undefined}
          aria-invalid={Boolean(errors.time)}
          required
        >
          {availableTimes.map((time) => (
            <option key={time} value={time}>{time}</option>
          ))}
        </select>
        {errors.time && <span className="error-message" id="time-error" role="alert">{errors.time}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="guests">Number of guests</label>
        <input
          id="guests"
          name="guests"
          type="number"
          min="1"
          max="10"
          value={values.guests}
          onChange={handleChange}
          aria-describedby={errors.guests ? 'guests-error' : 'guests-help'}
          aria-invalid={Boolean(errors.guests)}
          required
        />
        <span id="guests-help" className="field-help">Choose between 1 and 10 guests.</span>
        {errors.guests && <span className="error-message" id="guests-error" role="alert">{errors.guests}</span>}
      </div>

      <fieldset className="occasion-group">
        <legend>Occasion</legend>
        {['Birthday', 'Anniversary', 'Business', 'Casual dinner'].map((occasion) => (
          <label className="radio-pill" key={occasion}>
            <input
              type="radio"
              name="occasion"
              value={occasion}
              checked={values.occasion === occasion}
              onChange={handleChange}
            />
            <span>{occasion}</span>
          </label>
        ))}
      </fieldset>

      <button className="primary-button full-width" type="submit">Submit / Next</button>
    </form>
  );
}
