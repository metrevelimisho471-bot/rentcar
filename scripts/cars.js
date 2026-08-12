let currentPage = 1;

function loadCities() {
  fetch("https://rentcar.stepprojects.ge/api/Car/cities")
    .then((res) => res.json())
    .then((cities) => {
      const select = document.getElementById("filterCity");
      cities.forEach((city) => {
        const option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        select.appendChild(option);
      });
    })
    .catch((err) => console.error(err));
}

function openModal(id) {
  fetch(`https://rentcar.stepprojects.ge/api/Car/${id}`)
    .then((res) => res.json())
    .then((car) => {
      const images = [car.imageUrl1, car.imageUrl2, car.imageUrl3].filter(
        Boolean,
      );

      document.getElementById("modalImages").innerHTML = images
        .map((url) => `<img src="${url}" alt="car image">`)
        .join("");

      document.getElementById("modalInfo").innerHTML = `
        <h2>${car.brand || "—"} ${car.model || ""}</h2>
        <p><span>Year:</span> ${car.year || "—"}</p>
        <p><span>City:</span> ${car.city || "—"}</p>
        <p><span>Transmission:</span> ${car.transmission || "—"}</p>
        <p><span>Capacity:</span> ${car.capacity || "—"}</p>
        <p><span>Fuel Capacity:</span> ${car.fuelCapacity || "—"} L</p>
        <p><span>Price:</span> $${car.price || 0}</p>
        <p><span>Created By:</span> ${car.createdBy || "—"}</p>
      `;

      document.getElementById("modalOverlay").classList.add("active");
    })
    .catch((err) => console.error(err));
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("active");
}

function loadCarsFilter(page) {
  currentPage = page || 1;

  const city = document.getElementById("filterCity").value;
  const startYear = document.getElementById("filterStartYear").value;
  const endYear = document.getElementById("filterEndYear").value;

  let url = `https://rentcar.stepprojects.ge/api/Car/filter?pageIndex=${currentPage}&pageSize=10`;

  if (city) url += `&city=${city}`;
  if (startYear) url += `&startYear=${startYear}`;
  if (endYear) url += `&endYear=${endYear}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      showCards(data.data);
      showPagination(data.totalPages);
    })
    .catch((err) => console.error(err));
}

function resetFilter() {
  document.getElementById("filterCity").value = "";
  document.getElementById("filterStartYear").value = "";
  document.getElementById("filterEndYear").value = "";
  loadCarsFilter(1);
}

function showCards(cars) {
  const grid = document.getElementById("carsGrid");
  grid.innerHTML = "";

  cars.forEach((car) => {
    const card = document.createElement("div");
    card.classList.add("car-card");

    card.innerHTML = `
      <div class="car-card-img">
        <img src="${car.imageUrl1 || "../assets/pexels-zachtheshoota-2568539.jpg"}" alt="${car.brand || "Car"}">
      </div>
      <div class="car-card-info">
        <h3>${car.brand || "—"} ${car.model || ""}</h3>
        <p>Year: ${car.year || "—"}</p>
        <p>City: ${car.city || "—"}</p>
        <p>Transmission: ${car.transmission || "—"}</p>
        <p>Capacity: ${car.capacity || "—"}</p>
        <div class="car-card-footer">
          <span class="car-price">$${car.price || 0}</span>
          <button>Rent Now</button>
        </div>
      </div>
    `;

    card.addEventListener("click", () => openModal(car.id));

    const rentBtn = card.querySelector("button");
    rentBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user || !user.token) {
        window.location.href = "./sign.html";
        return;
      }
      fetch(
        `https://rentcar.stepprojects.ge/Purchase/purchase?phoneNumber=${user.phoneNumber}&carId=${car.id}&multiplier=1`,
        {
          method: "POST",
        },
      )
        .then((res) => res.json())
        .then((data) => {
          alert(`Rented! ${data.brand} ${data.model} — $${data.pricePaid}/day`);
        })  
        .catch((err) => console.error(err));
    });

    grid.appendChild(card);
  });
}

function showPagination(totalPages) {
  const pagination = document.getElementById("carsPagination");
  pagination.innerHTML = "";

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    if (i === currentPage) btn.classList.add("active-page");
    btn.onclick = () => loadCarsFilter(i);
    pagination.appendChild(btn);
  }
}

loadCities();
loadCarsFilter(1);
