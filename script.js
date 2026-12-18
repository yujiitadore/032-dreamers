const bookingForm = document.getElementById('booking-form');
const formMessage = document.getElementById('form-message');

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(bookingForm);
  const value = (field) => String(formData.get(field) ?? '').trim();
  const message = [
    "Hi Maltino, I'd like to book a videographer.",
    `Name: ${value('name')}`,
    `Email: ${value('email')}`,
    value('date') && `Shoot date: ${value('date')}`,
    value('service') && `Service: ${value('service')}`,
    value('details') && `Details: ${value('details')}`,
  ].filter(Boolean).join('\n');
  const whatsappUrl = `https://wa.me/254711765508?text=${encodeURIComponent(message)}`;
  const whatsappWindow = window.open(whatsappUrl, '_blank');

  if (whatsappWindow) {
    whatsappWindow.opener = null;
  }

  const fallbackLink = document.createElement('a');
  fallbackLink.href = whatsappUrl;
  fallbackLink.target = '_blank';
  fallbackLink.rel = 'noopener noreferrer';
  fallbackLink.textContent = 'open WhatsApp manually';
  formMessage.replaceChildren(
    document.createTextNode('Your request is ready. If WhatsApp did not open, '),
    fallbackLink,
    document.createTextNode('.'),
  );
  bookingForm.reset();
});
