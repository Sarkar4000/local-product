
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
       TOP CATEGORY SCROLL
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

});

/* =========================
   PAGE REDIRECTS
========================== */
function openCategory(id) {
    window.location.href = `category-details.html?id=${id}`;
}

function openProduct(id) {
    window.location.href = `product-details.html?id=${id}`;
}


/* =========================
   SEARCH FUNCTIONALITY
========================== */
const searchInput = document.getElementById("searchInput");
const productCards = document.querySelectorAll(".product-card");

if (searchInput) {
    searchInput.addEventListener("keyup", () => {
        const searchValue = searchInput.value.toLowerCase();

        productCards.forEach(card => {
            const title = card.querySelector("h3").innerText.toLowerCase();
            const seller = card.querySelector(".seller").innerText.toLowerCase();

            if (title.includes(searchValue) || seller.includes(searchValue)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}




/* =========================
CATEGORY FILTER LOGIC
========================== */
const categoryButtons = document.querySelectorAll(
    '.category-btn, .category-info-btn'
);
const products = document.querySelectorAll('.product-card');

function filterCategory(category) {
    products.forEach(product => {
        if (product.dataset.category === category) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });

    // ✅ SAFE scroll (only if section exists)
    const popularSection = document.querySelector('.popular-products');
    if (popularSection) {
        popularSection.scrollIntoView({ behavior: 'smooth' });
    }
}

/* click from top categories */
document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        filterCategory(btn.dataset.category);
    });
});



/* =========================
   DROPDOWN CATEGORY CLICK
========================== */

document.querySelectorAll('.dropdown-menu a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const category = link.dataset.category;
        filterCategory(category);
    });
});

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



// BUY SECTION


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
