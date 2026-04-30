import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from '../components/BookingForm.jsx';

describe('BookingForm', () => {
  const defaultProps = {
    availableTimes: ['17:00', '18:00', '19:00'],
    dispatchAvailableTimes: vi.fn(),
    reservation: {
      date: '2026-05-22',
      time: '18:00',
      guests: '2',
      occasion: 'Birthday',
    },
    onComplete: vi.fn(),
  };

  it('renders required booking controls', () => {
    render(<BookingForm {...defaultProps} />);

    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit \/ next/i })).toBeInTheDocument();
  });

  it('shows validation when guest number is outside allowed range', async () => {
    const user = userEvent.setup();
    render(<BookingForm {...defaultProps} />);

    const guests = screen.getByLabelText(/number of guests/i);
    await user.clear(guests);
    await user.type(guests, '12');
    await user.click(screen.getByRole('button', { name: /submit \/ next/i }));

    expect(screen.getByText(/guests must be between 1 and 10/i)).toBeInTheDocument();
  });
});
