
// =================================
// MIND OF BILLIONAIR - JAVASCRIPT
// =================================

// 1. MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuBtn.textContent = navLinks.classList.contains("active")
        ? "✕"
        : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// 2. PARTICLE BACKGROUND

const particleArea = document.getElementById("particles");

for (let i = 0; i < 35; i++) {
    const particle = document.createElement("span");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = (8 + Math.random() * 15) + "s";
    particle.style.animationDelay = (Math.random() * 10) + "s";
    particle.style.opacity = Math.random() * 0.5;

    particleArea.appendChild(particle);
}

// 3. CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

// 4. LOGIN AND SIGNUP MODAL

const authModal = document.getElementById("authModal");

const loginOpen = document.getElementById("loginOpen");
const signupOpen = document.getElementById("signupOpen");
const ctaSignup = document.getElementById("ctaSignup");

const modalClose = document.getElementById("modalClose");

const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");

const authForm = document.getElementById("authForm");
const authSubmit = document.getElementById("authSubmit");

const nameGroup = document.getElementById("nameGroup");
const userName = document.getElementById("userName");

const userEmail = document.getElementById("userEmail");
const userPassword = document.getElementById("userPassword");

const authMessage = document.getElementById("authMessage");

const switchText = document.getElementById("switchText");
const switchAuth = document.getElementById("switchAuth");

const togglePassword = document.getElementById("togglePassword");

let currentMode = "login";

// Open modal

function openModal(mode) {
    authModal.classList.add("active");
    document.body.style.overflow = "hidden";

    setMode(mode);
}

// Close modal

function closeModal() {
    authModal.classList.remove("active");
    document.body.style.overflow = "";
    authMessage.textContent = "";
}

// Switch login/signup mode

function setMode(mode) {
    currentMode = mode;

    authForm.reset();
    authMessage.textContent = "";

    if (mode === "signup") {

        modalTitle.textContent = "Create Account";
        modalSubtitle.textContent = "Join the Mind of Billionair community.";

        nameGroup.hidden = false;
        userName.required = true;

        authSubmit.textContent = "Create Account";

        switchText.innerHTML =
            'Already have an account? <button type="button" id="switchAuth">Login</button>';

    } else {

        modalTitle.textContent = "Welcome Back";
        modalSubtitle.textContent = "Login to your learning account.";

        nameGroup.hidden = true;
        userName.required = false;

        authSubmit.textContent = "Login";

        switchText.innerHTML =
            'Don\'t have an account? <button type="button" id="switchAuth">Sign Up</button>';
    }

    document.getElementById("switchAuth").addEventListener("click", () => {
        setMode(currentMode === "login" ? "signup" : "login");
    });
}

// Button events

loginOpen.addEventListener("click", () => openModal("login"));

signupOpen.addEventListener("click", () => openModal("signup"));

ctaSignup.addEventListener("click", () => openModal("signup"));

modalClose.addEventListener("click", closeModal);

// Click outside modal to close

authModal.addEventListener("click", event => {
    if (event.target === authModal) {
        closeModal();
    }
});

// Password show/hide

togglePassword.addEventListener("click", () => {

    if (userPassword.type === "password") {
        userPassword.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        userPassword.type = "password";
        togglePassword.textContent = "Show";
    }

});

// 5. DEMO SIGNUP AND LOGIN

authForm.addEventListener("submit", event => {

    event.preventDefault();

    const email = userEmail.value.trim().toLowerCase();
    const password = userPassword.value;

    if (currentMode === "signup") {

        const name = userName.value.trim();

        if (!name) {
            authMessage.textContent = "Please enter your full name.";
            return;
        }

        const newUser = {
            name: name,
            email: email,
            password: password
        };

        // Demo only: localStorage is not secure for real accounts.
        let users = JSON.parse(localStorage.getItem("mob_demo_users") || "[]");

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            authMessage.textContent = "This email is already registered.";
            return;
        }

        users.push(newUser);

        localStorage.setItem("mob_demo_users", JSON.stringify(users));

        authMessage.textContent =
            "Demo account created! You can now login.";

        setTimeout(() => {
            setMode("login");
        }, 1200);

    } else {

        const users = JSON.parse(localStorage.getItem("mob_demo_users") || "[]");

        const foundUser = users.find(user =>
            user.email === email && user.password === password
        );

        if (foundUser) {

            authMessage.textContent =
                "Demo login successful. Welcome, " + foundUser.name + "!";

            setTimeout(() => {
                closeModal();
                alert("Welcome to Mind of Billionair, " + foundUser.name + "!");
            }, 700);

        } else {

            authMessage.textContent =
                "Demo account not found. Please sign up first.";
        }
    }

});

// 6. PACKAGE BUTTONS

document.querySelectorAll(".package-btn").forEach(button => {

    button.addEventListener("click", () => {

        const selectedPackage = button.dataset.package;

        openModal("signup");

        authMessage.textContent =
            "Selected package: " + selectedPackage;

    });

});

// 7. ESCAPE KEY TO CLOSE MODAL

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeModal();
    }

});