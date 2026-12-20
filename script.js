const questions = document.querySelectorAll(".qnax");

const answers = [
    "Netflix is a streaming service where you can watch movies, TV shows and documentaries.",
    "Netflix plans have different prices depending on the plan you choose.",
    "You can watch Netflix on your TV, mobile, tablet and computer.",
    "You can cancel your Netflix membership anytime through your account settings.",
    "You can watch movies, TV shows, documentaries, anime and Netflix Originals.",
    "Yes! Netflix offers kids profiles and parental controls."
];

questions.forEach((question, index) => {

    const answer = document.createElement("p");
    answer.className = "faq-answer";
    answer.textContent = answers[index];
    answer.style.display = "none";

    question.insertAdjacentElement("afterend", answer);

    question.addEventListener("click", () => {

        const isOpen = answer.style.display === "block";

        document.querySelectorAll(".faq-answer").forEach(item => {
            item.style.display = "none";
        });

        document.querySelectorAll(".qnax svg").forEach(icon => {
            icon.innerHTML = '<path d="M12 5v14M5 12h14"/>';
        });

        if (!isOpen) {
            answer.style.display = "block";

            const icon = question.querySelector("svg");

            if (icon) {
                icon.innerHTML = '<path d="M5 12h14"/>';
            }
        }
    });
});


// 2. POSTER CLICK

const posters = document.querySelectorAll(".p img");

posters.forEach(poster => {

    poster.style.cursor = "pointer";

    poster.addEventListener("click", () => {

        let movieName = poster.dataset.title || poster.alt;

        if (!movieName.trim()) {
            movieName = prompt("Enter movie or series name:");
        }

        if (!movieName || !movieName.trim()) return;

        const searchURL =
            "https://www.google.com/search?q=" +
            encodeURIComponent(movieName + " Netflix trailer");

        window.open(searchURL, "_blank");
    });
});


// 3. EMAIL BUTTONS

function submitEmail(inputId) {

    const input = document.getElementById(inputId);
    const email = input.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        alert("Please enter your email address!");
        input.focus();
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address!");
        input.focus();
        return;
    }

    console.log("Customer Email:", email);

    alert("Thanks for your data!");

    input.value = "";
}


// First email button

const firstButton = document.querySelector(".placeholder button");

if (firstButton) {
    firstButton.addEventListener("click", () => {
        submitEmail("f");
    });
}


// Second email button

const secondButton = document.querySelector(".placeholderX button");

if (secondButton) {
    secondButton.addEventListener("click", () => {
        submitEmail("abx");
    });
}


// 4. ENTER KEY SUPPORT

["f", "abx"].forEach(id => {

    const input = document.getElementById(id);

    if (input) {
        input.addEventListener("keydown", event => {

            if (event.key === "Enter") {
                submitEmail(id);
            }

        });
    }
});


// 5. SIGN IN BUTTON

const signInButton = document.querySelector(".logo button");

if (signInButton) {
    signInButton.addEventListener("click", () => {
        window.open("https://www.netflix.com/login", "_blank");
    });
}


// 6. SMOOTH SCROLL

document.documentElement.style.scrollBehavior = "smooth";

console.log("JavaScript is working!");
