console.log("LUX Rent a Car is working!");

// SHOW / HIDE PASSWORD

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
// LOGIN FORM VALIDATION

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const message = document.getElementById("loginMessage");

    // Get registered user from LocalStorage
    const savedUser = JSON.parse(localStorage.getItem("luxUser"));

    if (!savedUser) {
      message.textContent = "No account found. Please register first.";
      message.style.color = "#ff5555";
      return;
    }

    // Check login credentials
    if (email === savedUser.email && password === savedUser.password) {
      message.textContent = "Login successful! Welcome to LUX.";
      message.style.color = "#4CAF50";

      // Save logged-in user
      localStorage.setItem(
        "luxLoggedInUser",
        JSON.stringify({
          firstName: savedUser.firstName,
          lastName: savedUser.lastName,
          email: savedUser.email,
        }),
      );

      // Redirect to homepage
      setTimeout(function () {
        window.location.href = "index.html";
      }, 1000);
    } else {
      message.textContent = "Incorrect email or password.";
      message.style.color = "#ff5555";
    }
  });
}
// REGISTER PAGE - SHOW / HIDE PASSWORD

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

// CONFIRM PASSWORD - SHOW / HIDE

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

// REGISTER FORM VALIDATION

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

    // Save user information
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
// USER SESSION - WELCOME AND LOGOUT

const loggedInUser = JSON.parse(localStorage.getItem("luxLoggedInUser"));
const navigation = document.querySelector("nav");

if (navigation && loggedInUser) {
  // Create welcome message
  const welcome = document.createElement("span");

  welcome.textContent = "Welcome, " + loggedInUser.firstName + "!";
  welcome.classList.add("welcome-user");

  navigation.appendChild(welcome);

  // Create logout button
  const logoutButton = document.createElement("button");

  logoutButton.textContent = "Logout";
  logoutButton.classList.add("logout-button");

  navigation.appendChild(logoutButton);

  // Logout functionality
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

// Get the selected car from the URL
const urlParams = new URLSearchParams(window.location.search);
const selectedCar = urlParams.get("car");

// Select the car dropdown
const carDropdown = document.getElementById("selected-car");

// Automatically select the car
if (selectedCar && carDropdown) {
  carDropdown.value = selectedCar;
}

// BOOKING PRICE CALCULATION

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

  const start = new Date(pickupDate.value + "T00:00:00");
  const end = new Date(returnDate.value + "T00:00:00");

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

// CHECK DRIVING LICENSE EXPIRY DATE

const licenseExpiry = document.getElementById("license-expiry");

if (licenseExpiry) {
  const today = new Date();
  const todayString =
    today.getFullYear() +
    "-" +
    String(today.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(today.getDate()).padStart(2, "0");

  licenseExpiry.min = todayString;
}

// BOOKING DATE VALIDATION

const today = new Date();
const todayString =
  today.getFullYear() +
  "-" +
  String(today.getMonth() + 1).padStart(2, "0") +
  "-" +
  String(today.getDate()).padStart(2, "0");

if (pickupDate && returnDate) {
  pickupDate.min = todayString;

  pickupDate.addEventListener("change", function () {
    returnDate.min = pickupDate.value;

    if (returnDate.value && returnDate.value <= pickupDate.value) {
      returnDate.value = "";
    }

    calculateBookingPrice();
  });

  returnDate.addEventListener("change", calculateBookingPrice);
}

// CONFIRM BOOKING

const bookingForm = document.getElementById("booking-form");
const confirmation = document.getElementById("booking-confirmation");

if (bookingForm && confirmation) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("confirm-car").textContent = carSelect.value;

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

// CONTACT FORM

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
