import { useState } from 'react';
import { isValidEmail, normalizePhone } from '../utils.js';

export default function CustomerDetailsForm({ customer, onBack, onComplete }) {
  const [values, setValues] = useState(customer);
  const [errors, setErrors] = useState({});

  function validate(nextValues) {
    const nextErrors = {};

    if (nextValues.firstName.trim().length < 2) {
      nextErrors.firstName = 'First name must contain at least two characters.';
    }

    if (nextValues.lastName.trim().length < 2) {
      nextErrors.lastName = 'Last name must contain at least two characters.';
    }

    if (!isValidEmail(nextValues.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const phone = normalizePhone(nextValues.phone);
    if (!/^\+?[0-9]{7,15}$/.test(phone)) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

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
    <form className="booking-form" onSubmit={handleSubmit} noValidate aria-labelledby="customer-heading">
      <h2 id="customer-heading">Customer details</h2>
      <p>Enter your contact information so we can confirm your reservation.</p>

      <div className="two-column-fields">
        <div className="form-field">
          <label htmlFor="firstName">First name</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            value={values.firstName}
            onChange={handleChange}
            autoComplete="given-name"
            aria-describedby={errors.firstName ? 'firstName-error' : undefined}
            aria-invalid={Boolean(errors.firstName)}
            required
          />
          {errors.firstName && <span className="error-message" id="firstName-error" role="alert">{errors.firstName}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="lastName">Last name</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            value={values.lastName}
            onChange={handleChange}
            autoComplete="family-name"
            aria-describedby={errors.lastName ? 'lastName-error' : undefined}
            aria-invalid={Boolean(errors.lastName)}
            required
          />
          {errors.lastName && <span className="error-message" id="lastName-error" role="alert">{errors.lastName}</span>}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          autoComplete="email"
          aria-describedby={errors.email ? 'email-error' : undefined}
          aria-invalid={Boolean(errors.email)}
          required
        />
        {errors.email && <span className="error-message" id="email-error" role="alert">{errors.email}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="phone">Phone number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={handleChange}
          autoComplete="tel"
          aria-describedby={errors.phone ? 'phone-error' : undefined}
          aria-invalid={Boolean(errors.phone)}
          required
        />
        {errors.phone && <span className="error-message" id="phone-error" role="alert">{errors.phone}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="notes">Special request <span className="optional-label">optional</span></label>
        <textarea
          id="notes"
          name="notes"
          rows="4"
          value={values.notes}
          onChange={handleChange}
          placeholder="Tell us about seating preferences, allergies, or celebration details."
        />
      </div>

      <div className="button-row">
        <button className="secondary-button" type="button" onClick={onBack}>Back</button>
        <button className="primary-button" type="submit">Submit Reservation</button>
      </div>
    </form>
  );
}
