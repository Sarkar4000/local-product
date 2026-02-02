// ================================
//  MAIN PAGE SCRIPTS (INDEX)
// ================================
document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     IMAGE SLIDER
  ========================== */
  const slides = document.querySelectorAll(".slide");

  if (slides.length > 0) {
      let currentSlide = 0;

      function showSlide(index) {
          slides.forEach((slide) => slide.classList.remove("active"));
          slides[index].classList.add("active");
      }

      function nextSlide() {
          currentSlide = (currentSlide + 1) % slides.length;
          showSlide(currentSlide);
      }

      // Show first slide immediately
      showSlide(currentSlide);

      // Move to next slide every 3 seconds
      setInterval(nextSlide, 3000);
  }

  /* =========================
     NAVBAR SCROLL EFFECT
  ========================== */
  let lastScrollTop = 0;
  const mainNavbar = document.querySelector(".navbar");
  const secondNavbar = document.querySelector(".Snavbar");

  window.addEventListener("scroll", () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      if (scrollTop > 10) {
          mainNavbar.classList.add("scrolled");
          secondNavbar.classList.add("scrolled");
      } else {
          mainNavbar.classList.remove("scrolled");
          secondNavbar.classList.remove("scrolled");
      }

      if (scrollTop > lastScrollTop && scrollTop > 100) {
          secondNavbar.classList.add("hide");
      } else {
          secondNavbar.classList.remove("hide");
      }

      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  });

  /* =========================
     TOP CATEGORY SCROLL (SLIDER)
  ========================== */
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");
  const carousel = document.querySelector(".category-carousel");

  if (prevBtn && nextBtn && carousel) {
      const scrollAmount = 260;

      nextBtn.addEventListener("click", () => {
          carousel.scrollBy({ left: scrollAmount, behavior: "smooth" });
      });

      prevBtn.addEventListener("click", () => {
          carousel.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      });
  }

  /* =========================
     SEARCH BAR → products.html
  ========================== */
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
      searchInput.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
              const q = searchInput.value.trim();
              // Go to products page with search query
              window.location.href = "products.html?search=" + encodeURIComponent(q);
          }
      });
  }

  /* =========================
     CATEGORY BUTTONS (TOP STRIP)
     → products.html
  ========================== */
  document.querySelectorAll(".category-btn").forEach(btn => {
      btn.addEventListener("click", () => {
          const cat = btn.dataset.category || "all";
          window.location.href = "products.html?category=" + encodeURIComponent(cat);
      });
  });

  /* =========================
     DROPDOWN CATEGORIES
     → products.html
  ========================== */
  document.querySelectorAll(".dropdown-menu a").forEach(link => {
      link.addEventListener("click", (e) => {
          e.preventDefault();
          const cat = link.dataset.category || "all";
          window.location.href = "products.html?category=" + encodeURIComponent(cat);
      });
  });

}); // end DOMContentLoaded


/* =========================
   PAGE REDIRECTS (DETAIL PAGES)
========================== */
function openCategory(id) {
    window.location.href = `category-details.html?id=${id}`;
}

function openProduct(id) {
    window.location.href = `product-details.html?id=${id}`;
}


/* =========================
   CART (LOCAL STORAGE)
========================== */
const CART_KEY = "cart";

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (err) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

/* Button click: Add to cart */
function addToCart(event, btn) {
    event.stopPropagation(); // prevents openProduct() when clicking button

    const card = btn.closest(".product-card");

    const product = {
        id: card.dataset.id,
        title: card.dataset.title,
        price: Number(card.dataset.price),
        seller: card.dataset.seller,
        image: card.dataset.image,
        qty: 1
    };

    const cart = getCart();

    const existing = cart.find(item => String(item.id) === String(product.id));

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push(product);
    }

    saveCart(cart);
    alert(`✅ Added to cart: ${product.title}`);
}

/* =========================
   BUY NOW
========================== */
function buyNow(event, btn) {
  event.stopPropagation();

  const card = btn.closest(".product-card");

  const product = {
    id: card.dataset.id,
    title: card.dataset.title,
    price: Number(card.dataset.price),
    seller: card.dataset.seller,
    image: card.dataset.image,
    qty: 1
  };

  localStorage.setItem("buyNowItem", JSON.stringify(product));
  window.location.href = "buy-now.html";
}






function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}







const CURRENT_KEY = "currentUser";

function getCurrentUser(){
  try { return JSON.parse(localStorage.getItem(CURRENT_KEY) || "null"); }
  catch(e){ return null; }
}

function logout(){
  localStorage.removeItem(CURRENT_KEY);
  window.location.href = "login.html";
}

function renderAuthLink(){
  const slot = document.getElementById("authLinkSlot");
  if(!slot) return;

  const me = getCurrentUser();
  slot.innerHTML = me
    ? `<a href="#" onclick="logout()">Logout</a>`
    : `<a href="login.html">Login</a>`;
}

document.addEventListener("DOMContentLoaded", renderAuthLink);

