
// SEARCH RECOMMENDATIONS

function searchRecommendations() {

    const input = document
        .getElementById("searchInput")
        .value.trim().toLowerCase();

    const cards = document.querySelectorAll(".card");

    const message = document.getElementById("searchMessage");

    let found = 0;

    if (input === "") {
        message.textContent = "Please enter a destination or category.";
        return;
    }

    cards.forEach(function(card) {

        const category = card.dataset.category.toLowerCase();

        const title = card.querySelector("h4").textContent.toLowerCase();

        const description = card.querySelector("p").textContent.toLowerCase();

        if (
            category.includes(input) ||
            title.includes(input) ||
            description.includes(input)
        ) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }

    });

    if (found > 0) {
        message.textContent = found + " recommendation(s) found!";
    } else {
        message.textContent = "No recommendations found. Try beaches, temples or countries.";
    }

    document.getElementById("recommendations").scrollIntoView({
        behavior: "smooth"
    });
}


// RESET RECOMMENDATIONS

function resetRecommendations() {

    const cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {
        card.style.display = "block";
    });

    document.getElementById("searchInput").value = "";

    document.getElementById("searchMessage").textContent =
        "All recommendations are displayed.";
}


// CONTACT FORM

document.getElementById("contactForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;

        document.getElementById("formMessage").textContent =
            "Thank you, " + name + "! Your form has been submitted successfully in this demo.";

        this.reset();

    }
);
