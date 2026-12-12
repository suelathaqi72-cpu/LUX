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

    loginForm.addEventListener("submit", function(event) {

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
            localStorage.setItem("luxLoggedInUser", JSON.stringify({
               firstName: savedUser.firstName,
               lastName: savedUser.lastName,
              email: savedUser.email
            }));

// Redirect to homepage
setTimeout(function() {
    window.location.href = "index.html";
}, 1000);

        } else {

            message.textContent = "Incorrect email or password.";
            message.style.color = "#ff5555";

        }

    });

}
// REGISTER PAGE - SHOW / HIDE PASSWORD

const toggleRegisterPassword = document.getElementById("toggleRegisterPassword");
const registerPassword = document.getElementById("registerPassword");

if (toggleRegisterPassword && registerPassword) {

    toggleRegisterPassword.addEventListener("click", function() {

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

    toggleConfirmPassword.addEventListener("click", function() {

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

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const firstName = document.getElementById("firstName").value.trim();
        const lastName = document.getElementById("lastName").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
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
            password: password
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
    logoutButton.addEventListener("click", function() {

        localStorage.removeItem("luxLoggedInUser");

        window.location.href = "index.html";

    });

}
