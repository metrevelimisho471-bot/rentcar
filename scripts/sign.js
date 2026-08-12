function showProfile() {
  const user = JSON.parse(localStorage.getItem("user"));
  document.getElementById("authSection").classList.add("hidden");
  document.getElementById("userSection").classList.remove("hidden");
  document.getElementById("userFirstName").textContent = user.firstName;
  document.getElementById("userLastName").textContent = user.lastName;
  document.getElementById("userEmail").textContent = user.email;
  document.getElementById("userPhone").textContent = user.phoneNumber;
  document.getElementById("userRole").textContent = user.role;

  // fetch(`https://rentcar.stepprojects.ge/Purchase/${user.phoneNumber}`)
  //   .then((res) => res.json())
  //   .then((purchases) => {
  //     const list = document.getElementById("purchasesList");
  //     if (!purchases || !purchases.length) {
  //       list.innerHTML = "<p class='no-purchases'>No purchases yet.</p>";
  //       return;
  //     }
  //     list.innerHTML = purchases
  //       .map(
  //         (p) => `
  //         <div class="purchase-card">
  //           <h3>${p.carBrand} ${p.carModel}</h3>
  //           <p>City: ${p.city}</p>
  //           <p>Price Paid: $${p.pricePaid}</p>
  //         </div>
  //       `,
  //       )
  //       .join("");
  //   })
  //   .catch((err) => console.error(err));
}

function logout() {
  localStorage.removeItem("user");
  location.reload();
}

const savedUser = JSON.parse(localStorage.getItem("user"));
if (savedUser && savedUser.token) {
  showProfile();
}

const regForm = document.querySelector("#regForm");
const signInForm = document.querySelector("#signInForm");

const regBtn = document.querySelector("#regBtn");
const signInBtn = document.querySelector("#signInBtn");

/* Toggle */
regBtn.addEventListener("click", () => {
  regForm.classList.remove("hidden");
  signInForm.classList.add("hidden");

  regBtn.classList.add("active");
  signInBtn.classList.remove("active");
});

signInBtn.addEventListener("click", () => {
  signInForm.classList.remove("hidden");
  regForm.classList.add("hidden");

  signInBtn.classList.add("active");
  regBtn.classList.remove("active");
});

/* REGISTER */
regForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const regData = {
    phoneNumber: document.querySelector("#regNumber").value,
    password: document.querySelector("#regPassword").value,
    email: document.querySelector("#regEmail").value,
    firstName: document.querySelector("#regFirstName").value,
    lastName: document.querySelector("#regLastName").value,
    role: "user",
  };

  console.log(regData);

  try {
    let resp = await fetch(
      "https://rentcar.stepprojects.ge/api/Users/register",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(regData),
      },
    );

    if (!resp.ok) {
      let msg = await resp.text();
      alert(msg);
      return;
    }

    alert("Registration successful!");
    regForm.reset();
  } catch (err) {
    console.error(err);
  }
});

/* LOGIN */
signInForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const signInData = {
    phoneNumber: document.querySelector("#signInNumber").value,
    password: document.querySelector("#signInPassword").value,
  };

  try {
    let resp = await fetch("https://rentcar.stepprojects.ge/api/Users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(signInData),
    });

    if (!resp.ok) {
      let msg = await resp.text();
      alert(msg);
      return;
    }

    let data = await resp.json();

    localStorage.setItem("user", JSON.stringify(data));
    signInForm.reset();
    showProfile();
  } catch (err) {
    console.error(err);
  }
});
