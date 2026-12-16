document.addEventListener("DOMContentLoaded", () => {
  const cart = [];

  const cartBadge = document.getElementById("cartBadge");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotal = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBody = document.getElementById("cartToastBody");

  const cartToast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

  // Render updated cart badge count, modal item list, and total price
  const renderCart = () => {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartBadge) {
      cartBadge.textContent = totalQty;
    }

    if (cartTotal) {
      cartTotal.textContent = `RM ${totalPrice.toFixed(2)}`;
    }

    if (!cartItemsList) return;

    if (cart.length === 0) {
      cartItemsList.innerHTML = '<li class="list-group-item text-muted text-center">Your cart is currently empty.</li>';
      return;
    }

    cartItemsList.innerHTML = cart
      .map(
        (item) => `
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <span class="fw-semibold">${item.name}</span>
            <small class="text-muted d-block">RM ${item.price.toFixed(2)} &times; ${item.qty}</small>
          </div>
          <span class="fw-bold">RM ${(item.price * item.qty).toFixed(2)}</span>
        </li>`
      )
      .join("");
  };

  // Handle add to cart button clicks
  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price"));

      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();

      if (toastBody && cartToast) {
        toastBody.textContent = `Added "${name}" to your cart.`;
        cartToast.show();
      }
    });
  });

  // Clear all items from cart
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  // Checkout confirmation
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) {
        alert("Your cart is empty. Add a product first!");
        return;
      }
      alert("Order placed! Thank you for shopping at TechZone.");
      cart.length = 0;
      renderCart();
      const modalInstance = bootstrap.Modal.getInstance(document.getElementById("cartModal"));
      if (modalInstance) {
        modalInstance.hide();
      }
    });
  }

  // Update active navigation link on scroll and close mobile menu on click
  const navLinks = document.querySelectorAll("#menu .nav-link");
  const navCollapseEl = document.getElementById("menu");
  const sections = document.querySelectorAll("header[id], section[id]");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapseEl).hide();
      }
    });
  });

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          link.removeAttribute("aria-current");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
          }
        });
      }
    });
  });

  // Simple contact form submission feedback
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Thank you! Your message has been sent to TechZone.");
      contactForm.reset();
    });
  }
});
