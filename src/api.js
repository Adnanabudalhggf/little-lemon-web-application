// Simple deterministic mock API used by the booking flow.
// It behaves like a remote availability service without requiring an external server.

export function seededRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function fetchAPI(date) {
  const result = [];
  const baseTimes = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];
  const parsedDate = new Date(date);
  const seed = Number.isNaN(parsedDate.getTime()) ? 1 : parsedDate.getDate() + parsedDate.getMonth() + 1;

  baseTimes.forEach((time, index) => {
    if (seededRandom(seed + index) > 0.28) {
      result.push(time);
    }
  });

  return result.length ? result : ['18:00', '19:00', '20:00'];
}

export function submitAPI(formData) {
  return Boolean(formData?.date && formData?.time && formData?.guests && formData?.firstName && formData?.lastName && formData?.email);
}
