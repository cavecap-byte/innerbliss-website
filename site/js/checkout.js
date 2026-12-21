const checkoutStatus = document.getElementById('checkout-status');
const requestedDate = new URLSearchParams(location.search).get('workshop');
const retryButton = document.getElementById('checkout-retry');
let checkoutRecord = null;
try {
  const saved = JSON.parse(sessionStorage.getItem('ib-checkout') || 'null');
  if (saved && (!requestedDate || JSON.parse(saved.payload).date === requestedDate)) checkoutRecord = saved;
} catch {
  // A saved workshop link also works when the browser blocks session storage.
}

async function verifyOrder(session) {
  checkoutStatus.textContent = 'Confirming your payment…';
  for (let attempt = 0; attempt < 15; attempt += 1) {
    const response = await fetch('/api/shop-status?' + new URLSearchParams({ session }));
    if (response.ok) {
      const order = await response.json();
      if (order.status === 'paid') {
        checkoutStatus.textContent = 'Payment received. Your order number is ' + order.number + '. A confirmation email will follow.';
        if (checkoutRecord) {
          const actual = JSON.parse(localStorage.getItem('ib-cart-v2') || '[]').map(({ id, opts, qty }) => ({ id, opts, qty }));
          if (JSON.parse(checkoutRecord.payload).delivery !== 'workshop' &&
              JSON.stringify(actual) === JSON.stringify(JSON.parse(checkoutRecord.payload).lines) &&
              checkoutRecord.session === session) localStorage.removeItem('ib-cart-v2');
          if (checkoutRecord.session === session) sessionStorage.removeItem('ib-checkout');
        }
        return;
      }
      if (order.status === 'expired') {
        checkoutStatus.textContent = 'This checkout has expired. Return to the shop to start again.';
        if (checkoutRecord?.session === session) sessionStorage.removeItem('ib-checkout');
        return;
      }
    }
    await new Promise(resolve => setTimeout(resolve, 2000));
  }
  checkoutStatus.textContent = 'Your payment has not been confirmed yet. Refresh this page to check again.';
}

async function showCheckout() {
  const session = new URLSearchParams(location.search).get('session_id');
  if (session) return verifyOrder(session);
  if (!requestedDate && !checkoutRecord) {
    checkoutStatus.textContent = 'Return to the shop and open your cart to place an order.';
    return;
  }
  const stock = await loadShopStock();
  if (requestedDate) {
    const event = EVENTS.find(e => e.date === requestedDate && e.workshop === 'candle-making');
    const back = document.getElementById('checkout-back');
    back.href = 'workshops.html#dates';
    back.textContent = '← All workshop dates';
    if (!event || Date.now() >= Date.parse(event.date + 'T15:00:00+08:00')) {
      checkoutStatus.textContent = 'This workshop date has passed or is unavailable.';
      return;
    }
    if (!stock || !checkoutRecord) return showWorkshopBooking(event, stock);
  } else if (!stock) {
    checkoutStatus.textContent = 'Return to your cart in the shop and send your order on WhatsApp. We’ll confirm the total and payment details.';
    return;
  }
  // Only request Stripe when the customer is actually starting online payment.
  if (!window.Stripe) await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://js.stripe.com/dahlia/stripe.js';
    script.onload = resolve;
    script.onerror = () => reject(new Error('Payment could not load. Please refresh the page to try again.'));
    document.head.appendChild(script);
  });
  const response = await fetch('/api/shop-checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...JSON.parse(checkoutRecord.payload), id: checkoutRecord.id })
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Checkout could not load.');
  checkoutRecord.session = result.session_id;
  sessionStorage.setItem('ib-checkout', JSON.stringify(checkoutRecord));
  const stripe = Stripe(result.publishable_key);
  const checkout = stripe.initCheckoutFormSdk({
    clientSecret: Promise.resolve(result.client_secret),
    appearance: {
      theme: 'night', labels: 'auto', inputs: 'spaced',
      variables: { borderRadius: '4px', colorBackground: '#ffffff', colorDanger: '#df1b41',
        colorPrimary: '#0570de', colorSuccess: '#00c853', colorText: '#30313d', fontFamily: 'default',
        fontSizeBase: '16px', spacingUnit: '4px' }
    }
  });
  const form = checkout.createForm({ layout: 'expanded' });
  form.mount('#checkout-form');
  const loaded = await checkout.loadActions();
  if (loaded.type !== 'success') throw new Error('Checkout could not load. Please refresh to try again.');
  checkoutStatus.textContent = 'Your payment is processed securely by Stripe in Hong Kong dollars.';
  form.on('confirm', async event => {
    try {
      const confirmation = await loaded.actions.confirm({ formConfirmEvent: event });
      if (confirmation.type === 'error') checkoutStatus.textContent = confirmation.error.message;
      else location.replace('checkout.html?' + new URLSearchParams({ session_id: result.session_id }));
    } catch {
      checkoutStatus.textContent = 'Could not confirm payment. Please try again.';
    }
  });
}

function showWorkshopBooking(event, stock) {
  const workshop = WORKSHOPS.find(w => w.slug === event.workshop);
  const day = new Date(event.date + 'T12:00:00').toLocaleDateString('en-HK', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  const details = document.getElementById('workshop-details');
  details.textContent = `${day} · ${event.time} HKT`;
  details.append(document.createElement('br'), `Mui Wo · HK$${workshop.price} per seat`);
  details.hidden = false;
  document.getElementById('checkout-heading').textContent = event.title;
  if (!stock) {
    document.title = event.title + ' | Inner Bliss Designs';
    checkoutStatus.textContent = 'Tell us how many seats you need on WhatsApp. We’ll confirm availability and send payment details before you pay.';
    const link = document.getElementById('workshop-whatsapp');
    link.href = workshopEnquiry(event);
    link.hidden = false;
    return;
  }
  const seats = stock['workshop:' + requestedDate] || 0;
  if (!seats) {
    checkoutStatus.textContent = 'No seats are currently available for this date.';
    return;
  }
  const booking = document.getElementById('workshop-booking');
  const count = document.getElementById('seat-count');
  count.max = Math.min(99, seats);
  const local = document.getElementById('local-payment');
  const refreshLocal = () => {
    const quantity = count.valueAsNumber;
    local.hidden = !count.checkValidity();
    if (local.hidden) return;
    document.getElementById('fps-total').textContent = 'HK$' + (quantity * workshop.price);
    const message = `Hi Inner Bliss! I paid for ${quantity} Candle Making seat(s) on ${requestedDate}. My name and email: `;
    document.getElementById('fps-receipt').href = 'https://wa.me/' + SHOP.whatsapp + '?text=' + encodeURIComponent(message);
  };
  count.addEventListener('input', refreshLocal);
  refreshLocal();
  booking.hidden = false;
  checkoutStatus.textContent = 'Choose how many seats you’d like to book.';
  booking.onsubmit = event => {
    event.preventDefault();
    checkoutRecord = {
      id: crypto.randomUUID(),
      payload: JSON.stringify({ delivery: 'workshop', date: requestedDate, quantity: count.valueAsNumber })
    };
    sessionStorage.setItem('ib-checkout', JSON.stringify(checkoutRecord));
    booking.hidden = true;
    local.hidden = true;
    startCheckout();
  };
}

function startCheckout() {
  showCheckout().catch(error => {
    checkoutStatus.textContent = error.message || 'Checkout could not load.';
    if (checkoutRecord && error.message === 'Start a new checkout for this cart.') retryButton.hidden = false;
  });
}

startCheckout();
retryButton.onclick = () => {
  delete checkoutRecord.session;
  checkoutRecord.id = crypto.randomUUID();
  sessionStorage.setItem('ib-checkout', JSON.stringify(checkoutRecord));
  location.reload();
};
