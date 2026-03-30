function loadUserPage() {
  const user = JSON.parse(localStorage.getItem("user"));
  const section = document.getElementById("userSection");

  if (!user || !user.token) {
    section.classList.add("hidden");
    return;
  }

  section.classList.remove("hidden");
  document.getElementById("userFirstName").textContent = user.firstName;
  document.getElementById("userLastName").textContent = user.lastName;
  document.getElementById("userEmail").textContent = user.email;
  document.getElementById("userPhone").textContent = user.phoneNumber;
  document.getElementById("userRole").textContent = user.role;

  fetch(`https://rentcar.stepprojects.ge/Purchase/${user.phoneNumber}`)
    .then((res) => res.json())
    .then((purchases) => {
      const list = document.getElementById("purchasesList");
      if (!purchases || !purchases.length) {
        list.innerHTML = "<p class='no-purchases'>No purchases yet.</p>";
        return;
      }
      list.innerHTML = purchases
        .map(
          (p) => `
          <div class="purchase-card">
            <h3>${p.carBrand} ${p.carModel}</h3>
            <p>City: ${p.city}</p>
            <p>Price Paid: $${p.pricePaid}</p>
          </div>
        `,
        )
        .join("");
    })
    .catch((err) => console.error(err));
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "./sign.html";
}

loadUserPage();
