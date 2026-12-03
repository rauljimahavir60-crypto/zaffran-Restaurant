const menu = [
  { name: "Truffle Malai Broccoli", category: "Starters", description: "Charred broccoli · truffle · cheddar · cardamom", price: 395, image: "paneer-tikka.jpg" },
  { name: "Charred Malai Paneer", category: "Starters", description: "Cashew cream · cardamom · peppers", price: 445, image: "paneer-tikka.jpg" },
  { name: "Tandoori Lamb Chops", category: "Starters", description: "Kashmiri chilli · hung curd · mint", price: 795, image: "lamb-chops.jpg" },
  { name: "Amritsari Fish", category: "Starters", description: "Ajwain · gram flour · radish chutney", price: 515, image: "lamb-chops.jpg" },
  { name: "Dahi Ke Kebab", category: "Starters", description: "Hung curd · raisin · green chilli", price: 365, image: "paneer-tikka.jpg" },
  { name: "Saffron Butter Chicken", category: "Main Course", description: "Charred chicken · tomato · cultured butter", price: 595, image: "butter-chicken.jpg" },
  { name: "Royal Awadhi Biryani", category: "Main Course", description: "Lamb · aged basmati · saffron", price: 675, image: "biryani.jpg" },
  { name: "Kashmiri Rogan Josh", category: "Main Course", description: "Slow-braised lamb · fennel · ratanjot", price: 645, image: "lamb-chops.jpg" },
  { name: "Paneer Khurchan", category: "Main Course", description: "Cottage cheese · peppers · tomato", price: 465, image: "paneer-tikka.jpg" },
  { name: "Dal ZAFFRAN", category: "Main Course", description: "Black lentil · smoked tomato · white butter", price: 425, image: "butter-chicken.jpg" },
  { name: "Malabar Prawn Curry", category: "Main Course", description: "Tiger prawns · coconut · kokum", price: 695, image: "butter-chicken.jpg" },
  { name: "Wild Mushroom Korma", category: "Main Course", description: "Forest mushrooms · cashew · mace", price: 495, image: "paneer-tikka.jpg" },
  { name: "Garlic & Coriander Naan", category: "Breads", description: "Tandoor-baked · cultured butter", price: 135, image: "butter-chicken.jpg" },
  { name: "Laccha Paratha", category: "Breads", description: "Layered whole wheat · ghee", price: 125, image: "butter-chicken.jpg" },
  { name: "Chilli Cheese Kulcha", category: "Breads", description: "Aged cheddar · chilli · onion seed", price: 185, image: "butter-chicken.jpg" },
  { name: "Saffron & Pistachio Rasmalai", category: "Desserts", description: "Soft chenna · saffron milk · pistachio", price: 295, image: "rasmalai.jpg" },
  { name: "Jaggery Crème Brûlée", category: "Desserts", description: "Palm jaggery · vanilla · sesame", price: 325, image: "rasmalai.jpg" },
  { name: "Warm Gulab Jamun", category: "Desserts", description: "Rose · cardamom · vanilla rabdi", price: 275, image: "rasmalai.jpg" },
  { name: "Mango & Saffron Lassi", category: "Beverages", description: "Alphonso mango · yoghurt · saffron", price: 225, image: "rasmalai.jpg" },
  { name: "Jamun Fizz", category: "Beverages", description: "Indian blackberry · lime · soda", price: 245, image: "rasmalai.jpg" },
  { name: "Masala Chai", category: "Beverages", description: "Assam tea · ginger · house spice", price: 145, image: "butter-chicken.jpg" },
  { name: "Kokum Spritz", category: "Beverages", description: "Kokum · basil · tonic", price: 265, image: "rasmalai.jpg" }
];

const state = { category: "All", search: "", cart: {} };
const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const money = value => `₹${Math.round(value).toLocaleString("en-IN")}`;

function renderMenu() {
  const filtered = menu.filter(item => (state.category === "All" || item.category === state.category) && item.name.toLowerCase().includes(state.search));
  qs("#menu-list").innerHTML = filtered.map(item => `
    <article class="menu-item">
      <div><h3>${item.name}</h3><p>${item.description}</p></div>
      <div class="menu-item-actions"><strong>${money(item.price)}</strong><button class="menu-add" data-item="${item.name}" aria-label="Add ${item.name} to cart">+</button></div>
    </article>`).join("");
  qs(".menu-empty").hidden = filtered.length > 0;
}

function itemByName(name) { return menu.find(item => item.name === name); }

function addToCart(name) {
  const item = itemByName(name);
  if (!item) return;
  state.cart[name] = (state.cart[name] || 0) + 1;
  renderCart();
  showToast(`${name} added to your bag`);
}

function renderCart() {
  const entries = Object.entries(state.cart).filter(([, quantity]) => quantity > 0);
  const totalCount = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const subtotal = entries.reduce((sum, [name, quantity]) => sum + itemByName(name).price * quantity, 0);
  qs(".cart-count").textContent = totalCount;
  qs(".cart-items").innerHTML = entries.map(([name, quantity]) => {
    const item = itemByName(name);
    return `<div class="cart-row">
      <img class="cart-thumb" src="assets/images/${item.image}" alt="" />
      <div><h3>${name}</h3><div class="qty"><button data-cart-action="decrease" data-item="${name}" aria-label="Decrease ${name}">−</button><span>${quantity}</span><button data-cart-action="increase" data-item="${name}" aria-label="Increase ${name}">+</button></div></div>
      <div class="cart-row-price"><strong>${money(item.price * quantity)}</strong><button class="remove-item" data-cart-action="remove" data-item="${name}">Remove</button></div>
    </div>`;
  }).join("");
  qs(".cart-empty").hidden = entries.length > 0;
  qs(".cart-footer").style.display = entries.length ? "block" : "none";
  qs(".cart-subtotal").textContent = money(subtotal);
  qs(".cart-tax").textContent = money(subtotal * .05);
  qs(".cart-total strong").textContent = money(subtotal * 1.05);
}

function setCart(open) {
  qs(".cart").classList.toggle("open", open);
  qs(".cart").setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("locked", open);
  if (open) qs(".cart-close").focus();
}

let toastTimer;
function showToast(message) {
  const toast = qs(".toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

qsa(".menu-tab").forEach(button => button.addEventListener("click", () => {
  qsa(".menu-tab").forEach(tab => tab.classList.remove("active"));
  button.classList.add("active");
  state.category = button.dataset.category;
  renderMenu();
}));

qs("#menu-search").addEventListener("input", event => {
  state.search = event.target.value.trim().toLowerCase();
  renderMenu();
});

document.addEventListener("click", event => {
  const add = event.target.closest("[data-item]:is(.menu-add, .quick-add, .add-special)");
  if (add) addToCart(add.dataset.item);
  const action = event.target.closest("[data-cart-action]");
  if (action) {
    const name = action.dataset.item;
    if (action.dataset.cartAction === "increase") state.cart[name]++;
    if (action.dataset.cartAction === "decrease") state.cart[name]--;
    if (action.dataset.cartAction === "remove") delete state.cart[name];
    renderCart();
  }
});

qs(".cart-trigger").addEventListener("click", () => setCart(true));
qs(".cart-close").addEventListener("click", () => setCart(false));
qs(".cart-overlay").addEventListener("click", () => setCart(false));
qs(".close-and-menu").addEventListener("click", () => { setCart(false); location.hash = "menu"; });
qs(".checkout-button").addEventListener("click", () => showToast("Demo order reviewed — no payment collected"));

const navToggle = qs(".nav-toggle");
navToggle.addEventListener("click", () => {
  const open = qs(".main-nav").classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("locked", open);
});
qsa(".main-nav a").forEach(link => link.addEventListener("click", () => {
  qs(".main-nav").classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("locked");
}));

qsa(".gallery-item").forEach(item => item.addEventListener("click", () => {
  const lightbox = qs(".lightbox");
  const image = qs("img", lightbox);
  image.src = item.dataset.image;
  image.alt = qs("img", item).alt;
  qs("p", lightbox).textContent = item.dataset.caption;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
}));
function closeLightbox() {
  qs(".lightbox").classList.remove("open");
  qs(".lightbox").setAttribute("aria-hidden", "true");
  document.body.classList.remove("locked");
}
qs(".lightbox-close").addEventListener("click", closeLightbox);
qs(".lightbox").addEventListener("click", event => { if (event.target === qs(".lightbox")) closeLightbox(); });

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeLightbox();
    setCart(false);
  }
});

const dateInput = qs("#date");
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
dateInput.min = today.toISOString().split("T")[0];

qs("#reservation-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  qsa(".field", form).forEach(field => { field.classList.remove("invalid"); qs(".error", field).textContent = ""; });
  const values = Object.fromEntries(new FormData(form));
  const errors = {};
  if (!values.name || values.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[+\d][\d\s-]{8,14}$/.test(values.phone || "")) errors.phone = "Please enter a valid phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email || "")) errors.email = "Please enter a valid email address.";
  if (!values.date || values.date < dateInput.min) errors.date = "Please choose a future date.";
  if (!values.time) errors.time = "Please choose a time.";
  if (!values.guests) errors.guests = "Please select your party size.";
  Object.entries(errors).forEach(([name, message]) => {
    const field = qs(`[name="${name}"]`, form).closest(".field");
    field.classList.add("invalid");
    qs(".error", field).textContent = message;
  });
  if (Object.keys(errors).length) {
    qs(".field.invalid input, .field.invalid select", form).focus();
    return;
  }
  const success = qs(".form-success", form);
  qs("span", success).textContent = values.name.trim().split(" ")[0];
  success.hidden = false;
  form.reset();
  success.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

const observer = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 }) : null;
qsa(".reveal").forEach(element => observer ? observer.observe(element) : element.classList.add("visible"));

qs(".back-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
renderMenu();
renderCart();
