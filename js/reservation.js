document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const bookParam = params.get("book");
  if (bookParam) {
    const bookInput = document.getElementById("book");
    if (bookInput) bookInput.value = decodeURIComponent(bookParam);
  }
});

const reservationForm = document.getElementById('reservation-form');
const reserveMessage = document.getElementById('reserve-message');

if (reservationForm) {
  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const book = document.getElementById('book')?.value.trim();
    const date = document.getElementById('date')?.value.trim();
    const pickup = document.getElementById('pickup')?.value.trim();

    if (!name || !email || !book || !date || !pickup) {
      reserveMessage.className = 'error';
      reserveMessage.textContent = 'Please complete all required fields before submitting.';
      return;
    }

    reserveMessage.className = 'success';
    reserveMessage.textContent = 'Reservation submitted successfully. A confirmation email has been sent.';
    reservationForm.reset();
  });
}
