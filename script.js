const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.querySelector('.cart-count');
const toast = document.getElementById('toast');

let cart = [];

menuBtn.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

function openCart() {
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  overlay.classList.add('show');
  document.body.classList.add('no-scroll');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  overlay.classList.remove('show');
  document.body.classList.remove('no-scroll');
}

document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 1800);
}

function renderCart() {
  cartCount.textContent = cart.length;
  cartTotal.textContent = `$${cart.reduce((sum, item) => sum + item.price, 0)}`;
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your bag is ready for something good.</p>';
    return;
  }
  cartItems.innerHTML = cart.map(item => `
    <div class="cart-line">
      <div><strong>${item.name}</strong><br><span>1 × $${item.price}</span></div>
      <strong>$${item.price}</strong>
    </div>
  `).join('');
}

function addToCart(button) {
  cart.push({ name: button.dataset.name, price: Number(button.dataset.price) });
  renderCart();
  showToast(`${button.dataset.name} added to your bag`);
}

document.querySelectorAll('.quick-add, .add-featured').forEach(button => {
  button.addEventListener('click', () => addToCart(button));
});

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.filter.active').classList.remove('active');
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.product-card').forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .13 });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

document.getElementById('newsletterForm').addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('email');
  document.getElementById('formMessage').textContent = `Welcome to VIVRA — check ${email.value} for your 15% code.`;
  email.value = '';
});

const cursorGlow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', event => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

document.getElementById('searchBtn').addEventListener('click', () => {
  document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  showToast('Explore the VIVRA collection');
});
