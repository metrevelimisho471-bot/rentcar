function fileToBase64(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

function fillCreatorFields() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return;

  const createdBy = document.getElementById("createdBy");
  const createdByEmail = document.getElementById("createdByEmail");

  if (createdBy && !createdBy.value) {
    createdBy.value = user.phoneNumber || user.ownerPhoneNumber || "";
  }

  if (createdByEmail && !createdByEmail.value) {
    createdByEmail.value = user.email || user.emailAddress || "";
  }
}

async function addCar() {
  const formData = new FormData();

  formData.append("Brand", document.getElementById("brand").value);
  formData.append("Model", document.getElementById("model").value);
  formData.append("Year", document.getElementById("year").value);
  formData.append("Price", document.getElementById("price").value);
  formData.append(
    "Transmission",
    document.getElementById("transmission").value,
  );
  formData.append("City", document.getElementById("city").value);
  formData.append("Latitude", document.getElementById("latitude").value);
  formData.append("Longitude", document.getElementById("longitude").value);
  formData.append(
    "FuelCapacity",
    document.getElementById("fuelCapacity").value,
  );
  formData.append("Capacity", document.getElementById("capacity").value);
  formData.append("CreatedBy", document.getElementById("createdBy").value);
  formData.append(
    "CreatedByEmail",
    document.getElementById("createdByEmail").value,
  );

  const image1File = document.getElementById("image1").files[0];
  const image2File = document.getElementById("image2").files[0];
  const image3File = document.getElementById("image3").files[0];

  if (image1File) formData.append("Image1", await fileToBase64(image1File));
  if (image2File) formData.append("Image2", await fileToBase64(image2File));
  if (image3File) formData.append("Image3", await fileToBase64(image3File));

  fetch("https://rentcar.stepprojects.ge/api/Car", {
    method: "POST",
    body: formData,
  })
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("message").innerHTML =
        "<div class='success'>Car added successfully!</div>";
      console.log(data);
    })
    .catch((err) => {
      document.getElementById("message").innerHTML =
        "<div class='error'>Failed to add car</div>";
      console.error(err);
    });
}

document.addEventListener("DOMContentLoaded", () => {
  fillCreatorFields();
});
