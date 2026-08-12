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

// ================== LOAD CARS ==================
function loadCars() {
  const container = document.getElementById("carsContainer");
  if (!container) return;

  fetch(
    "https://rentcar.stepprojects.ge/api/Car/filter?pageIndex=1&pageSize=10",
  )
    .then((resp) => resp.json())
    .then((data) => {
      renderCars(data.data);
    })
    .catch((err) => console.error(err));
}

// ================== RENDER CARS ==================
function renderCars(cars) {
  const container = document.getElementById("carsContainer");
  if (!container) return;

  container.innerHTML = "";

  cars.forEach((car) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${car.imageUrl1}" alt="${car.brand}">
      <h3>${car.brand} ${car.model}</h3>
      <p>Year: ${car.year}</p>
      <p>City: ${car.city}</p>
      <p>Price: $${car.price}</p>
      <button class="rentBtn">Rent Now</button>
    `;

    // modal open
    card.addEventListener("click", () => openModal(car.id));

    // rent button
    const btn = card.querySelector(".rentBtn");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      purchaseCar(car.id);
    });

    container.appendChild(card);
  });
}

// ================== MODAL ==================
function openModal(id) {
  fetch(`https://rentcar.stepprojects.ge/api/Car/${id}`)
    .then((res) => res.json())
    .then((car) => {
      if (!car) return;

      const images = [car.imageUrl1, car.imageUrl2, car.imageUrl3].filter(
        Boolean,
      );

      document.getElementById("modalImages").innerHTML = images
        .map((url) => `<img src="${url}" alt="car image">`)
        .join("");

      document.getElementById("modalInfo").innerHTML = `
        <h2>${car.brand || "—"} ${car.model || ""}</h2>
        <p>Year: ${car.year || "—"}</p>
        <p>City: ${car.city || "—"}</p>
        <p>Transmission: ${car.transmission || "—"}</p>
        <p>Capacity: ${car.capacity || "—"}</p>
        <p>Fuel: ${car.fuelCapacity || "—"} L</p>
        <p>Price: $${car.price || 0}</p>
      `;

      document.getElementById("modalOverlay").classList.add("active");
    })
    .catch((err) => console.error(err));
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("active");
}

// ================== PURCHASE ==================
function purchaseCar(carId) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || !user.phoneNumber) {
    alert("გთხოვთ გაიაროთ ავტორიზაცია");
    window.location.href = "./pages/sign.html";
    return;
  }

  const url = `https://rentcar.stepprojects.ge/Purchase/purchase?phoneNumber=${user.phoneNumber}&carId=${carId}&multiplier=1`;

  fetch(url, { method: "POST" })
    .then((res) => res.json())
    .then((data) => {
      alert(`✅ Rented! ${data.brand} ${data.model}`);
    })
    .catch((err) => {
      console.error(err);
      alert("❌ Error");
    });
}

// ================== ANIMATION ==================
const lines = document.querySelectorAll(
  ".yellowline, .yellowline2, .yellowline3",
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate");
    }
  });
});

lines.forEach((line) => observer.observe(line));

// ================== INIT ==================
loadCars();
