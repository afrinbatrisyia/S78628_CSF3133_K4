document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearSpan = document.getElementById("footerYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Close Mobile Navbar Menu Automatically After Tapping a Link
  const navCollapseEl = document.getElementById("resortNav");
  const navLinks = document.querySelectorAll("#resortNav .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  // 3. Highlight Active Navbar Link Based on Current Section on Screen
  const sections = document.querySelectorAll("header[id], section[id]");

  const updateActiveNav = () => {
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
  };

  window.addEventListener("scroll", updateActiveNav);

  // 4. Pre-select Room When Clicking "Book" on a Room Card or "Claim Offer" in Modal
  const roomSelect = document.getElementById("roomType");
  const specialRequest = document.getElementById("specialRequest");

  document.querySelectorAll(".book-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenRoom = btn.getAttribute("data-room");
      if (roomSelect && chosenRoom) {
        roomSelect.value = chosenRoom;
      }
    });
  });

  const claimOfferBtn = document.getElementById("claimOfferBtn");
  const offerModalEl = document.getElementById("offerModal");

  if (claimOfferBtn && offerModalEl) {
    claimOfferBtn.addEventListener("click", () => {
      const modalInstance = bootstrap.Modal.getInstance(offerModalEl);
      if (modalInstance) {
        modalInstance.hide();
      }
      if (roomSelect) {
        roomSelect.value = "Sea View Deluxe";
      }
      if (specialRequest && !specialRequest.value.includes("PERMAISUNRISE")) {
        specialRequest.value = "Promo code: PERMAISUNRISE (Stay 3 Nights, Pay for 2)";
      }
    });
  }

  // 5. Bootstrap 5 Form Validation & Success Alert
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("bookingSuccessAlert");
  const closeAlertBtn = document.getElementById("closeSuccessAlert");

  if (closeAlertBtn && successAlert) {
    closeAlertBtn.addEventListener("click", () => {
      successAlert.classList.add("d-none");
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (bookingForm.checkValidity()) {
        if (successAlert) {
          successAlert.classList.remove("d-none");
          successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        bookingForm.reset();
        bookingForm.classList.remove("was-validated");
      } else {
        bookingForm.classList.add("was-validated");
      }
    });
  }
});