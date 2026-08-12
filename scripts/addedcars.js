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

//123
async function loadCars(searchPhone = null) {
  try {
    const user = JSON.parse(localStorage.getItem("user"));

    const isLoggedIn =
      user &&
      (user.email ||
        user.emailAddress ||
        user.phoneNumber ||
        user.ownerPhoneNumber);

    if (!isLoggedIn && !searchPhone) {
      console.log("No user logged in and no search phone");
      return;
    }

    const response = await fetch("https://rentcar.stepprojects.ge/api/Car");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const rawResponse = await response.json();
    const allCars = Array.isArray(rawResponse)
      ? rawResponse
      : Array.isArray(rawResponse.data)
        ? rawResponse.data
        : Array.isArray(rawResponse.value)
          ? rawResponse.value
          : [];

    const email = searchPhone
      ? ""
      : (user.email || user.emailAddress || "").toLowerCase();
    const phoneLower = phone.toLowerCase();

    const userCars = allCars.filter((car) => {
      const createdEmail = (
        car.createdByEmail ||
        car.CreatedByEmail ||
        ""
      ).toLowerCase();

      const createdBy = (
        car.createdBy ||
        car.CreatedBy ||
        car.ownerPhoneNumber ||
        ""
      )
        .toString()
        .toLowerCase();

      return (
        (email && createdEmail === email) ||
        (phoneLower && createdBy === phoneLower)
      );
    });

    displayCars(userCars);
  } catch (error) {
    console.error("Error loading cars:", error);
    const carsList = document.getElementById("carsList");
    if (carsList) {
      carsList.innerHTML =
        '<p class="error">Error loading cars. Please try again later.</p>';
    }
  }
}

function checkAuthAndLoad() {
  const user = JSON.parse(localStorage.getItem("user"));

  const authSection = document.getElementById("authSection");
  const userSection = document.getElementById("userSection");

  if (!authSection || !userSection) return;

  const isLoggedIn =
    user &&
    (user.email ||
      user.emailAddress ||
      user.phoneNumber ||
      user.ownerPhoneNumber);

  if (!isLoggedIn) {
    authSection.style.display = "block";
    userSection.style.display = "none";
  } else {
    authSection.style.display = "none";
    userSection.style.display = "block";
    loadCars();
  }
}

function displayCars(cars) {
  const carsList = document.getElementById("carsList");

  if (!cars || cars.length === 0) {
    carsList.innerHTML =
      '<p class="no-cars">No cars available at the moment.</p>';
    return;
  }

  carsList.innerHTML = cars
    .map((car) => {
      const imageUrl =
        car.image ||
        car.imageUrl1 ||
        car.imageUrl2 ||
        car.imageUrl3 ||
        car.image1 ||
        car.image2 ||
        car.image3 ||
        "";

      return `
        <div class="car-card">
          ${
            imageUrl
              ? `<img src="${imageUrl}" alt="${car.brand} ${car.model}">`
              : '<div class="no-image">No Image</div>'
          }
          <div class="car-info">
            <h3>${car.brand || "Unknown Brand"} ${
              car.model || "Unknown Model"
            }</h3>
            <p><strong>Year:</strong> ${car.year || "N/A"}</p>
            <p><strong>City:</strong> ${car.city || "N/A"}</p>
            <p><strong>Price:</strong> $${car.price || "N/A"}/day</p>
            <p><strong>Transmission:</strong> ${car.transmission || "N/A"}</p>
            <p><strong>Fuel Capacity:</strong> ${car.fuelCapacity || "N/A"}</p>
            <p>${car.description || ""}</p>
          </div>
        </div>
      `;
    })
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  checkAuthAndLoad();

  const searchBtn = document.getElementById("searchBtn");
  const phoneSearch = document.getElementById("phoneSearch");

  if (searchBtn && phoneSearch) {
    searchBtn.addEventListener("click", () => {
      const phone = phoneSearch.value.trim();
      if (phone) {
        loadCars(phone);
      } else {
        loadCars(); // load user's cars if no phone entered
      }
    });
  }
});

window.addEventListener("focus", checkAuthAndLoad);

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    checkAuthAndLoad();
  }
});
