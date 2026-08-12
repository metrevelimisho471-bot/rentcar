//  burger menu
const burger = document.querySelector(".burgerBtn");
const mobileMenu = document.querySelector(".mobileNav");
const header = document.querySelector("header");

if (burger && mobileMenu && header) {
  burger.addEventListener("click", () => {
    burger.classList.toggle("activeBurger");
    mobileMenu.classList.toggle("activeMenu");
    header.classList.toggle("menuOpen");
  });

  // Close menu when clicking a link
  const mobileLinks = document.querySelectorAll(".mobileNav a");
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      burger.classList.remove("activeBurger");
      mobileMenu.classList.remove("activeMenu");
      header.classList.remove("menuOpen");
    });
  });
}

//rent

function showProfile() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    document.getElementById("authSection").classList.remove("hidden");
    document.getElementById("userSection").classList.add("hidden");
    return;
  }

  document.getElementById("authSection").classList.add("hidden");
  document.getElementById("userSection").classList.remove("hidden");

  document.getElementById("userFirstName").textContent = user.firstName;
  document.getElementById("userLastName").textContent = user.lastName;
  document.getElementById("userEmail").textContent = user.email;
  document.getElementById("userPhone").textContent = user.phoneNumber;
  document.getElementById("userRole").textContent = user.role;

  loadPurchases(user.phoneNumber);
}

function loadPurchases(phoneNumber) {
  fetch(`https://rentcar.stepprojects.ge/Purchase/${phoneNumber}`)
    .then((res) => res.json())
    .then((purchases) => {
      const list = document.getElementById("purchasesList");

      if (!purchases || !purchases.length) {
        list.innerHTML = "<p class='no-purchases'>No rented cars yet.</p>";
        return;
      }

      list.innerHTML = purchases
        .map(
          (p) => `
          <div class="purchase-card">
            
            <h3>${p.carBrand} ${p.carModel}</h3>
            
            <p><strong>City:</strong> ${p.city}</p>
            <p><strong>Price:</strong> $${p.pricePaid}/day</p>
          </div>
        `,
        )
        .join("");
    })
    .catch((err) => console.error(err));
}

document.addEventListener("DOMContentLoaded", () => {
  showProfile();
});
