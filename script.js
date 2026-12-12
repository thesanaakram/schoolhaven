
// 1. Mobile Navigation Menu

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }
});

// Close menu after clicking a navigation link

const links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});


// 2. Dark Mode

const themeBtn = document.getElementById("themeBtn");

// Load previously selected theme

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }

});


// 3. Search Subjects

const searchInput = document.getElementById("searchInput");
const subjectCards = document.querySelectorAll(".subject-card");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", function() {

    let searchValue = searchInput.value.toLowerCase();
    let found = 0;

    subjectCards.forEach(function(card) {

        let subjectName = card.querySelector("h3")
            .textContent.toLowerCase();

        if (subjectName.includes(searchValue)) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }

    });

    if (found === 0) {
        noResults.classList.remove("hidden");
    } else {
        noResults.classList.add("hidden");
    }

});


// 4. Contact Form

const contactForm = document.getElementById("contactForm");
const formResult = document.getElementById("formResult");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        formResult.textContent = "Please fill in all fields.";
        formResult.style.color = "red";
        return;
    }

    // Get previously saved messages

    let messages = JSON.parse(
        localStorage.getItem("schoolMessages") || "[]"
    );

    // Create a new message

    let newMessage = {
        name: name,
        email: email,
        message: message,
        date: new Date().toLocaleString()
    };

    // Save the message

    messages.push(newMessage);

    localStorage.setItem(
        "schoolMessages",
        JSON.stringify(messages)
    );

    formResult.textContent =
        "Thank you, " + name +
        "! Your message has been saved successfully.";

    formResult.style.color = "green";

    contactForm.reset();

});
