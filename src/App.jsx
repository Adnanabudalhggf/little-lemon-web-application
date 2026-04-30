import { useReducer } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './components/HomePage.jsx';
import BookingPage from './components/BookingPage.jsx';
import ConfirmedBooking from './components/ConfirmedBooking.jsx';
import { fetchAPI } from './api.js';
import { getTodayString } from './utils.js';

function updateTimes(_state, action) {
  if (action.type === 'dateChanged') {
    return fetchAPI(action.date);
  }
  return _state;
}

function initializeTimes() {
  return fetchAPI(getTodayString());
}

export { updateTimes, initializeTimes };

export default function App() {
  const [availableTimes, dispatchAvailableTimes] = useReducer(updateTimes, undefined, initializeTimes);
  const navigate = useNavigate();

  function handleConfirmedBooking(booking) {
    navigate('/confirmed', { state: { booking } });
  }

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/booking"
            element={
              <BookingPage
                availableTimes={availableTimes}
                dispatchAvailableTimes={dispatchAvailableTimes}
                onConfirmedBooking={handleConfirmedBooking}
              />
            }
          />
          <Route path="/confirmed" element={<ConfirmedBooking />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
