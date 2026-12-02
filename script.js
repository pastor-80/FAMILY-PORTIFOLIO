
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

// MOBILE MENU

menuBtn.addEventListener("click", function() {
    navbar.classList.toggle("show");
});

// CLOSE MENU AFTER CLICKING LINK

document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", function() {
        navbar.classList.remove("show");
    });
});

// REGISTRATION FORM

const form = document.getElementById("familyForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;
    const relationship = document.getElementById("relationship").value;
    const nationality = document.getElementById("nationality").value;
    const status = document.getElementById("status").value;

    const result = document.getElementById("result");

    const member = document.createElement("div");
    member.className = "card";

    const heading = document.createElement("h3");
    heading.textContent = name;

    const details = document.createElement("p");
    details.textContent =
        "Age: " + age +
        " | Gender: " + gender +
        " | Relationship: " + relationship +
        " | Nationality: " + nationality +
        " | Status: " + status;

    member.append(heading, details);
    result.appendChild(member);

    alert("Family member registered successfully!");

    form.reset();
});
