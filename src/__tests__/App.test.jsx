import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

describe('App routing', () => {
  it('navigates from home page to booking page', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('link', { name: /reserve a table/i }));
    expect(screen.getByRole('heading', { name: /book a table/i })).toBeInTheDocument();
  });
});
