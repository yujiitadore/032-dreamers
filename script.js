const bookingForm = document.getElementById('booking-form');
const formMessage = document.getElementById('form-message');
const serviceSelect = document.getElementById('service');
const serviceFeedback = document.getElementById('service-feedback');

if (bookingForm && formMessage) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(bookingForm);
    const value = (field) => String(formData.get(field) ?? '').trim();
    const service = value('service');
    const greeting = service === 'Studio session with DC'
      ? "Hi Maltino, I'd like to book a studio session with DC."
      : "Hi Maltino, I'd like to book a videographer.";
    const message = [
      greeting,
      `Name: ${value('name')}`,
      `Email: ${value('email')}`,
      value('date') && `Preferred date: ${value('date')}`,
      service && `Service: ${service}`,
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
}

if (serviceSelect && serviceFeedback) {
  serviceSelect.addEventListener('change', () => {
    serviceFeedback.textContent = serviceSelect.value
      ? `${serviceSelect.value} selected.`
      : '';
  });
}

document.querySelectorAll('.service-option').forEach((option) => {
  option.addEventListener('click', () => {
    if (!serviceSelect) return;

    serviceSelect.value = option.dataset.service ?? '';
    serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
    document.getElementById('booking')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
    serviceSelect.focus({ preventScroll: true });
  });
});

const videoCards = [...document.querySelectorAll('.video-card')];
const videoFilters = [...document.querySelectorAll('.video-filter')];
const videoResults = document.getElementById('video-results');

if (videoCards.length && videoFilters.length && videoResults) {
  videoFilters.forEach((filter) => {
    filter.addEventListener('click', () => {
      const selectedArtist = filter.dataset.filter ?? 'all';
      let visibleCount = 0;

      videoFilters.forEach((button) => {
        const isActive = button === filter;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
      });

      videoCards.forEach((card) => {
        const isVisible = selectedArtist === 'all' || card.dataset.artist === selectedArtist;
        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      videoResults.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'video' : 'videos'}`;
    });
  });
}
