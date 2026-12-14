console.log("LUX Rent a Car is working!");

const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");

if (togglePassword && password) {
  togglePassword.addEventListener("click", function () {
    if (password.type === "password") {
      password.type = "text";
      togglePassword.textContent = "Hide";
    } else {
      password.type = "password";
      togglePassword.textContent = "Show";
    }
  });
}

if (window.location.pathname.endsWith("booking.html")) {
  const loggedInUser = localStorage.getItem("luxLoggedInUser");

  if (!loggedInUser) {
    const currentBooking = window.location.search;

    window.location.href =
      "login.html?redirect=booking.html" + encodeURIComponent(currentBooking);
  }
}
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const message = document.getElementById("loginMessage");

    const savedUser = JSON.parse(localStorage.getItem("luxUser"));

    if (!savedUser) {
      message.textContent = "No account found. Please register first.";
      message.style.color = "#ff5555";
      return;
    }

    if (email === savedUser.email && password === savedUser.password) {
      message.textContent = "Login successful! Welcome to LUX.";
      message.style.color = "#4CAF50";

      localStorage.setItem(
        "luxLoggedInUser",
        JSON.stringify({
          firstName: savedUser.firstName,
          lastName: savedUser.lastName,
          email: savedUser.email,
        }),
      );

      setTimeout(function () {
        const redirectPage = new URLSearchParams(window.location.search).get(
          "redirect",
        );

        if (redirectPage) {
          window.location.href = redirectPage;
        } else {
          window.location.href = "index.html";
        }
      }, 1000);
    } else {
      message.textContent = "Incorrect email or password.";
      message.style.color = "#ff5555";
    }
  });
}

const toggleRegisterPassword = document.getElementById(
  "toggleRegisterPassword",
);
const registerPassword = document.getElementById("registerPassword");

if (toggleRegisterPassword && registerPassword) {
  toggleRegisterPassword.addEventListener("click", function () {
    if (registerPassword.type === "password") {
      registerPassword.type = "text";
      toggleRegisterPassword.textContent = "Hide";
    } else {
      registerPassword.type = "password";
      toggleRegisterPassword.textContent = "Show";
    }
  });
}

const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");
const confirmPassword = document.getElementById("confirmPassword");

if (toggleConfirmPassword && confirmPassword) {
  toggleConfirmPassword.addEventListener("click", function () {
    if (confirmPassword.type === "password") {
      confirmPassword.type = "text";
      toggleConfirmPassword.textContent = "Hide";
    } else {
      confirmPassword.type = "password";
      toggleConfirmPassword.textContent = "Show";
    }
  });
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document
      .getElementById("registerEmail")
      .value.trim()
      .toLowerCase();
    const password = registerPassword.value;
    const confirm = confirmPassword.value;

    const message = document.getElementById("registerMessage");

    if (password !== confirm) {
      message.textContent = "Passwords do not match!";
      message.style.color = "#ff5555";
      return;
    }

    const user = {
      firstName: firstName,
      lastName: lastName,
      phone: phone,
      email: email,
      password: password,
    };

    localStorage.setItem("luxUser", JSON.stringify(user));

    message.textContent = "Account created successfully! You can now login.";
    message.style.color = "#4CAF50";

    registerForm.reset();
  });
}

const loggedInUser = JSON.parse(localStorage.getItem("luxLoggedInUser"));
const navigation = document.querySelector("nav");

if (navigation && loggedInUser) {
  const welcome = document.createElement("span");

  welcome.textContent = "Welcome, " + loggedInUser.firstName + "!";
  welcome.classList.add("welcome-user");

  navigation.appendChild(welcome);

  const logoutButton = document.createElement("button");

  logoutButton.textContent = "Logout";
  logoutButton.classList.add("logout-button");

  navigation.appendChild(logoutButton);

  logoutButton.addEventListener("click", function () {
    localStorage.removeItem("luxLoggedInUser");

    window.location.href = "index.html";
  });
}

const colorButtons = document.querySelectorAll(".color-btn");

colorButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const newImage = this.dataset.image;

    const carCard = this.closest(".car-card");

    const carImage = carCard.querySelector(".car-image");

    carImage.src = newImage;
  });
});

const urlParams = new URLSearchParams(window.location.search);

const selectedCar = urlParams.get("car");
const selectedColor = urlParams.get("color");

const carDropdown = document.getElementById("selected-car");

if (selectedCar && carDropdown) {
  carDropdown.value = selectedCar;
}

const colorDisplay = document.getElementById("selected-color");

if (selectedColor && colorDisplay) {
  colorDisplay.textContent = selectedColor;
}

const carPrices = {
  "Mercedes-Benz S-Class": 175,
  "Audi A4": 40,
  "Renault Megane": 30,
  "Golf 8": 35,
  "BMW 530": 50,
  "Range Rover L460": 500,
  "Mercedes-AMG G 63": 650,
  "Toyota Corolla": 35,
  "BMW X5": 170,
};

const carSelect = document.getElementById("selected-car");
const pickupDate = document.getElementById("pickup-date");
const returnDate = document.getElementById("return-date");

const dailyPrice = document.getElementById("daily-price");
const totalDays = document.getElementById("total-days");
const totalPrice = document.getElementById("total-price");

function calculateBookingPrice() {
  if (!carSelect || !pickupDate || !returnDate) return;

  const selectedCar = carSelect.value;
  const price = carPrices[selectedCar];

  if (!price) {
    dailyPrice.textContent = "0€";
    totalDays.textContent = "0";
    totalPrice.textContent = "0€";
    return;
  }

  dailyPrice.textContent = price + "€";

  if (!pickupDate.value || !returnDate.value) {
    totalDays.textContent = "0";
    totalPrice.textContent = "0€";
    return;
  }

  if (!isValidDate(pickupDate.value) || !isValidDate(returnDate.value)) {
    totalDays.textContent = "Invalid dates";
    totalPrice.textContent = "0€";
    return;
  }

  const start = convertToDate(pickupDate.value);
  const end = convertToDate(returnDate.value);
  console.log("Pick-up:", pickupDate.value);
  console.log("Return:", returnDate.value);
  console.log("Start:", start);
  console.log("End:", end);
  console.log("Car:", selectedCar);
  console.log("Price:", price);

  const days = Math.round((end - start) / (1000 * 60 * 60 * 24));

  if (days <= 0) {
    totalDays.textContent = "Invalid dates";
    totalPrice.textContent = "0€";
    return;
  }

  totalDays.textContent = days;
  totalPrice.textContent = price * days + "€";
}

if (carSelect) carSelect.addEventListener("change", calculateBookingPrice);
if (pickupDate) pickupDate.addEventListener("change", calculateBookingPrice);
if (returnDate) returnDate.addEventListener("change", calculateBookingPrice);

calculateBookingPrice();

const today = new Date();
today.setHours(0, 0, 0, 0);

function isDateTodayOrFuture(dateValue) {
  if (!isValidDate(dateValue)) return false;

  return convertToDate(dateValue) >= today;
}

if (pickupDate && returnDate) {
  pickupDate.addEventListener("change", function () {
    if (pickupDate.value && !isDateTodayOrFuture(pickupDate.value)) {
      alert("Pick-up date cannot be in the past!");
      pickupDate.value = "";
    }

    calculateBookingPrice();
  });

  returnDate.addEventListener("change", function () {
    if (returnDate.value && !isDateTodayOrFuture(returnDate.value)) {
      alert("Return date cannot be in the past!");
      returnDate.value = "";
    }

    if (
      pickupDate.value &&
      returnDate.value &&
      convertToDate(returnDate.value) <= convertToDate(pickupDate.value)
    ) {
      alert("Return date must be after pick-up date!");
      returnDate.value = "";
    }

    calculateBookingPrice();
  });
}

const bookingForm = document.getElementById("booking-form");
const confirmation = document.getElementById("booking-confirmation");

if (bookingForm && confirmation) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("confirm-car").textContent = carSelect.value;

    document.getElementById("confirm-color").textContent =
      selectedColor || "Not selected";

    document.getElementById("confirm-pickup").textContent = pickupDate.value;

    document.getElementById("confirm-return").textContent = returnDate.value;

    document.getElementById("confirm-days").textContent = totalDays.textContent;

    document.getElementById("confirm-price").textContent =
      totalPrice.textContent;

    bookingForm.hidden = true;
    confirmation.hidden = false;

    confirmation.scrollIntoView({ behavior: "smooth" });
  });
}

const contactForm = document.getElementById("contact-form");
const contactConfirmation = document.getElementById("contact-confirmation");

if (contactForm && contactConfirmation) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    contactForm.hidden = true;
    contactConfirmation.hidden = false;

    contactConfirmation.scrollIntoView({ behavior: "smooth" });
  });
}

const dateInputs = [
  document.getElementById("license-expiry"),
  document.getElementById("pickup-date"),
  document.getElementById("return-date"),
];

dateInputs.forEach(function (input) {
  if (!input) return;

  input.addEventListener("input", function () {
    let numbers = input.value.replace(/\D/g, "").slice(0, 8);

    if (numbers.length > 4) {
      input.value =
        numbers.slice(0, 2) +
        "/" +
        numbers.slice(2, 4) +
        "/" +
        numbers.slice(4);
    } else if (numbers.length > 2) {
      input.value = numbers.slice(0, 2) + "/" + numbers.slice(2);
    } else {
      input.value = numbers;
    }
  });
});

function isValidDate(dateValue) {
  const parts = dateValue.split("/");

  if (parts.length !== 3 || parts[2].length !== 4) return false;

  const day = Number(parts[0]);
  const month = Number(parts[1]);
  const year = Number(parts[2]);

  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function convertToDate(dateValue) {
  const parts = dateValue.split("/");

  const day = Number(parts[0]);
  const month = Number(parts[1]);
  const year = Number(parts[2]);

  return new Date(year, month - 1, day);
}

const licenseExpiryInput = document.getElementById("license-expiry");

if (licenseExpiryInput) {
  licenseExpiryInput.addEventListener("change", function () {
    if (!licenseExpiryInput.value) return;

    if (!isDateTodayOrFuture(licenseExpiryInput.value)) {
      alert("License expiry date cannot be in the past!");
      licenseExpiryInput.value = "";
    }
  });
}
