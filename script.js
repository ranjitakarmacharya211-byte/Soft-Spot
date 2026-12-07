
// ===================================
// SOFT SPOT - MAIN JAVASCRIPT
// ===================================


// GET HTML ELEMENTS

const loginForm = document.getElementById("loginForm");
const loginBox = document.getElementById("loginBox");
const dashboard = document.getElementById("dashboard");

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");


// ===================================
// 1. SHOW AND HIDE PASSWORD
// ===================================

togglePassword.addEventListener("click", function() {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }

});


// ===================================
// 2. LOGIN
// ===================================

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    const namePart = email.split("@")[0];

    const formattedName = namePart
        .replace(/[._-]/g, " ")
        .replace(/\b\w/g, function(letter) {
            return letter.toUpperCase();
        });

    document.getElementById("welcomeName").textContent =
        formattedName;

    loginBox.hidden = true;
    dashboard.hidden = false;

    document.body.classList.remove("login-mode");

    showPage("home");

    window.scrollTo(0, 0);

});


// ===================================
// 3. DASHBOARD NAVIGATION
// ===================================

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page-section");

function showPage(pageName) {

    pages.forEach(function(page) {
        page.hidden = true;
    });

    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.hidden = false;
    }

    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.dataset.page === pageName) {
            link.classList.add("active");
        }

    });

    window.scrollTo(0, 0);

}


// Sidebar links

navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        showPage(link.dataset.page);

    });

});


// Home page shortcut buttons

document.querySelectorAll("[data-go]").forEach(function(button) {

    button.addEventListener("click", function() {

        showPage(button.dataset.go);

    });

});


// ===================================
// 4. EXPLORE PEOPLE SEARCH
// ===================================

const peopleSearch = document.getElementById("peopleSearch");

peopleSearch.addEventListener("input", function() {

    const searchValue = peopleSearch.value.toLowerCase().trim();

    const people = document.querySelectorAll(
        "#explorePeople .person-card"
    );

    let found = 0;

    people.forEach(function(person) {

        const personInfo = person.dataset.search.toLowerCase();

        if (personInfo.includes(searchValue)) {

            person.style.display = "block";
            found++;

        } else {

            person.style.display = "none";

        }

    });

    document.getElementById("noPeople").hidden = found !== 0;

});


// ===================================
// 5. SAY HELLO BUTTONS
// ===================================

document.querySelectorAll(".connect-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const personName = button.parentElement.querySelector("h3").textContent;

        alert("Your hello has been sent to " + personName + " ♡");

    });

});


// ===================================
// 6. STUDY, HANGOUT AND ACTIVITIES
// ===================================

document.querySelectorAll(".study-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        alert("You're interested in this study activity! ♡");

    });

});


document.querySelectorAll(".hangout-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        alert("Your interest in this quiet hangout has been noted! ♡");

    });

});


document.querySelectorAll(".activity-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        alert("Sounds fun! You're interested in this activity. ♡");

    });

});


// ===================================
// 7. FORGOT PASSWORD AND SIGN UP
// ===================================

document.getElementById("forgotPassword").addEventListener(
    "click",
    function(event) {

        event.preventDefault();

        alert("Password recovery will be available soon! ♡");

    }
);


document.getElementById("signupLink").addEventListener(
    "click",
    function(event) {

        event.preventDefault();

        alert("Account creation will be available soon! ♡");

    }
);


// ===================================
// 8. FIND YOUR VIBE - PERSONALITY QUIZ
// ===================================


// Sample matching people

const vibePeople = {

    cozy: [
        {
            name: "Maya",
            age: 20,
            detail: "Loves books, quiet cafes and peaceful conversations."
        },
        {
            name: "Anisha",
            age: 19,
            detail: "Enjoys journaling, movies and slow weekends."
        }
    ],

    creative: [
        {
            name: "Sara",
            age: 20,
            detail: "Loves music, photography and creative hobbies."
        },
        {
            name: "Nisha",
            age: 19,
            detail: "Enjoys art, fashion and making playlists."
        }
    ],

    adventurous: [
        {
            name: "Aarav",
            age: 21,
            detail: "Loves exploring new places and trying new things."
        },
        {
            name: "Sanjana",
            age: 20,
            detail: "Enjoys nature walks and discovering new cafes."
        }
    ],

    social: [
        {
            name: "Priya",
            age: 20,
            detail: "Loves fun conversations and making memories."
        },
        {
            name: "Rohan",
            age: 21,
            detail: "Enjoys games, movies and meeting new people."
        }
    ]

};


// Personality descriptions

const vibeDetails = {

    cozy: {
        title: "The Cozy Soul ☁",
        description: "You love peaceful moments, meaningful connections and comfortable silence. You appreciate friendships where you can simply be yourself."
    },

    creative: {
        title: "The Creative Dreamer 🎨",
        description: "You express yourself through music, art and imagination. You enjoy connecting with people who understand your creative side."
    },

    adventurous: {
        title: "The Little Explorer 🌷",
        description: "You are curious about the world and love discovering new things. You enjoy friendships that bring new experiences."
    },

    social: {
        title: "The Happy Connector ♡",
        description: "You enjoy laughter, conversations and making memories. You bring warmth and positive energy into friendships."
    }

};


// Get quiz form

const vibeForm = document.getElementById("vibeForm");

vibeForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // Count the selected answers

    const scores = {
        cozy: 0,
        creative: 0,
        adventurous: 0,
        social: 0
    };


    // Read all six answers

    for (let i = 1; i <= 6; i++) {

        const selectedAnswer = document.querySelector(
            '#vibe input[name="q' + i + '"]:checked'
        );

        if (!selectedAnswer) {

            alert("Please answer all six questions first! ♡");
            return;

        }

        scores[selectedAnswer.value]++;

    }


    // Find the highest personality score

    let highestScore = -1;
    let result = "cozy";

    for (let vibe in scores) {

        if (scores[vibe] > highestScore) {

            highestScore = scores[vibe];
            result = vibe;

        }

    }


    // Show personality title

    document.getElementById("vibeTitle").textContent =
        vibeDetails[result].title;


    // Show personality description

    document.getElementById("vibeDescription").textContent =
        vibeDetails[result].description;


    // Display matching people

    const matchingPeople = document.getElementById("matchingPeople");

    matchingPeople.innerHTML = "";

    vibePeople[result].forEach(function(person) {

        const card = document.createElement("div");

        card.className = "match-card";

        const personName = document.createElement("h4");

        personName.textContent =
            person.name + ", " + person.age + " ♡";

        const personDetail = document.createElement("p");

        personDetail.textContent = person.detail;

        const helloButton = document.createElement("button");

        helloButton.type = "button";
        helloButton.textContent = "Say Hello";

        helloButton.addEventListener("click", function() {

            alert("Your hello has been sent to " + person.name + "! ♡");

        });


        // Add everything to the matching profile card

        card.appendChild(personName);
        card.appendChild(personDetail);
        card.appendChild(helloButton);

        matchingPeople.appendChild(card);

    });


    // Display the result section

    const vibeResult = document.getElementById("vibeResult");

    vibeResult.hidden = false;

    vibeResult.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// ===================================
// 9. PROFILE PICTURE UPLOAD
// ===================================

const profilePicture = document.getElementById("profilePicture");

profilePicture.addEventListener("change", function() {

    const file = profilePicture.files[0];

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {

        alert("Please select an image file.");
        profilePicture.value = "";
        return;

    }

    if (file.size > 5 * 1024 * 1024) {

        alert("Please choose an image smaller than 5 MB.");
        profilePicture.value = "";
        return;

    }

    const reader = new FileReader();

    reader.onload = function(event) {

        document.getElementById("profilePreview").src =
            event.target.result;

        document.getElementById("previewImage").src =
            event.target.result;

    };

    reader.readAsDataURL(file);

});


// ===================================
// 10. SAVE PROFILE
// ===================================

const profileForm = document.getElementById("profileForm");

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("profileName").value.trim();

    const age = document.getElementById("profileAge").value;

    const location = document.getElementById("profileLocation").value.trim();

    const bio = document.getElementById("profileBio").value.trim();

    const interests = document.getElementById("profileInterests").value.trim();

    const personality = document.getElementById("profilePersonality").value;

    const looking = document.getElementById("profileLooking").value;


    // Check required details

    if (!name || !age || !bio) {

        alert("Please enter your name, age and introduction. ♡");
        return;

    }


    // Check valid age

    if (Number(age) < 13 || Number(age) > 100) {

        alert("Please enter a valid age.");
        return;

    }


    // Update profile preview

    document.getElementById("previewName").textContent = name;

    document.getElementById("previewAge").textContent =
        age + " years old";

    document.getElementById("previewLocation").textContent =
        location || "Location not added";

    document.getElementById("previewBio").textContent = bio;

    document.getElementById("previewInterests").textContent =
        interests || "Still discovering my interests!";

    document.getElementById("previewPersonality").textContent =
        personality || "Not selected yet";

    document.getElementById("previewLooking").textContent =
        looking || "Not selected yet";


    // Update dashboard welcome name

    document.getElementById("welcomeName").textContent = name;


    alert("Your Soft Spot profile has been updated! ♡");

});


// ===================================
// 11. LOG OUT
// ===================================

document.getElementById("logoutBtn").addEventListener("click", function() {

    const confirmLogout = confirm("Are you sure you want to log out?");

    if (!confirmLogout) {
        return;
    }

    dashboard.hidden = true;

    loginBox.hidden = false;

    document.body.classList.add("login-mode");

    loginForm.reset();

    password.type = "password";

    togglePassword.textContent = "Show";

    showPage("home");

    window.scrollTo(0, 0);

});
