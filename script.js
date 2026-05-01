const travelContent = [
  {
    id: 1,
    cetegory: "beach",
    title: "Beach Getaway",
    description:
      "Escape to a serene beach getaway where golden sands meet crystal-clear waters. Relax under the sun, feel the cool ocean breeze, and enjoy peaceful moments away from the chaos of daily life.",
    image: "./image/beach1.jpg",
  },
  {
    id: 2,
    cetegory: "beach",
    title: "Beach infornt",
    description:
      "Experience the perfect beach getaway with soothing waves, golden sands, and a peaceful atmosphere designed for pure relaxation.",
    image: "./image/beach3.jpg",
  },
  {
    id: 3,
    cetegory: "city",
    title: "City life Experience",
    description:
      "Explore the vibrant energy of the city, filled with iconic landmarks, modern lifestyle, and endless opportunities to discover something new",
    image: "./image/city1.jpg",
  },
  {
    id: 4,
    cetegory: "city",
    title: "Urban Adventure",
    description:
      "Experience the excitement of city life with stunning skylines, diverse culture, and a dynamic atmosphere that never sleeps",
    image: "./image/city2.jpg",
  },
  {
    id: 5,
    cetegory: "city",
    title: "City Life",
    description:
      "Dive into the heart of the city where culture, entertainment, and innovation come together to create unforgettable experiences",
    image: "./image/city3.jpg",
  },
  {
    id: 6,
    cetegory: "city",
    title: "Metropolitan Vibes",
    description:
      "Enjoy the fast-paced lifestyle of a modern city, offering world-class attractions, shopping, and vibrant nightlife.",
    image: "./image/city1.jpg",
  },
  {
    id: 7,
    cetegory: "mountain",
    title: "Mountain Adventure",
    description:
      "Explore breathtaking landscapes, winding trails, and the beauty of nature in a refreshing mountain setting.",
    image: "./image/maountain2.jpg",
  },
  {
    id: 8,
    cetegory: "mountain",
    title: "Highland Retreat",
    description:
      "Enjoy a quiet escape surrounded by majestic peaks, cool weather, and stunning natural beauty.",
    image: "./image/mountain.jpg",
  },
];

function displayItem(items) {
  let travelContent = document.querySelector(".travelContent");
  travelContent.innerHTML = " ";
  items.forEach((item) => {
    travelContent.innerHTML += `
    <div class="card" style="width: 18rem;">
  <img src="${item.image}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${item.title}</h5>
    <p class="card-text">${item.description}</p>
    <a href="#" class="btn cardBtn">Book Now</a>
  </div>
</div>

    `;
  });
}
function searchBar() {
  let value = document.querySelector("#searchBar").value.toLowerCase();
  console.log(value);

  let filtered = travelContent.filter((item) =>
    item.title.toLowerCase().includes(value),
  );

  displayItem(filtered);
}

displayItem(travelContent);

//Form

let formData = document.querySelector("#form-data");

formData.addEventListener("submit", function (event) {
  event.preventDefault();
  let inputName = document.querySelector("#exampleInputName").value;
  let inputEmail = document.querySelector("#exampleInputEmail1").value;
  let inputPhone = document.querySelector("#exampleInputPhoneNumber").value;
  let inputbirthDate = document.querySelector("#examplebrithDate").value;
  let inputStatus = document.querySelector("#exampleStatus").value;

  let valid = true;

  if (inputName === "") {
    document.querySelector("#nameError").innerText = "Name is required";
    valid = false;
  } else {
    document.querySelector("#nameError").innerText = " ";
  }
  if (!inputEmail.includes("@")) {
    document.querySelector("#emailError").innerHTML = "Enter the vaild email";
    valid = false;
  } else {
    document.querySelector("#emailError").innerHTML = "";
  }

  if (inputPhone.length < 10) {
    document.querySelector("#phoneError").innerHTML =
      "Invaild Number number must 10 digit ";
    valid = false;
  } else {
    document.querySelector("#phoneError").innerHTML =
      "Enter the vaild phone Number";
  }

  if (inputbirthDate) {
    document.querySelector("#dateError").innerHTML = "Vaild Age";
    valid = true;
  } else {
    document.querySelector("#dateError").innerHTML = " ";
  }

  console.log(inputName);
  console.log(inputEmail);
  console.log(inputPhone);
  console.log(inputbirthDate);
  console.log(inputStatus);
});
