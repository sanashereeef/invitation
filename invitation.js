
let selectedPlace = "";
let selectedDate = "";
let selectedResponse = "";


// CHOOSE PLACE

function choosePlace(button, place) {

    selectedPlace = place;

    let buttons = document.querySelectorAll(".place-btn");

    buttons.forEach(function(btn) {
        btn.classList.remove("selected");
    });

    button.classList.add("selected");
}


// YES BUTTON

function sayYes(response) {

    let dateChoice = document.getElementById("outing-date").value;

    if (selectedPlace === "") {
        alert("Choose where we're going first! 😂");
        return;
    }

    if (dateChoice === "") {
        alert("Choose a date first! 💗");
        return;
    }

    if (dateChoice === "suggest") {

        selectedDate = document.getElementById("custom-date").value;

        if (selectedDate === "") {
            alert("Please suggest your date!");
            return;
        }

    } else {
        selectedDate = dateChoice;
    }

    selectedResponse = response;

    document.getElementById("final-message").innerHTML =

        "<h2>IT'S A DATE!!! 💗</h2>" +
        "<p>Destination: " + selectedPlace + "</p>" +
        "<p>Date: " + selectedDate + "</p>" +
        "<h3>" + selectedResponse + "</h3>" +
        "<p>Yooozzee is waiting for you! 💌</p>";

    // START CELEBRATION AFTER YES

    celebrate();

}


// CUSTOM DATE

function showCustomDate() {

    let choice = document.getElementById("outing-date").value;
    let customDate = document.getElementById("custom-date");

    if (choice === "suggest") {
        customDate.style.display = "inline-block";
    } else {
        customDate.style.display = "none";
    }

}


// RUNAWAY NO BUTTON

function moveButton() {

    let button = document.getElementById("runaway-btn");

    let x = Math.random() * 200 - 100;
    let y = Math.random() * 150 - 75;

    button.style.transform = `translate(${x}px, ${y}px)`;

}


// FULL SCREEN CONFETTI CELEBRATION

function celebrate() {

    let celebration = document.getElementById("celebration");

    celebration.innerHTML = "";

    let colors = [
        "#ff4da6",
        "#c084fc",
        "#ffdf6c",
        "#7df9ff",
        "#ffffff",
        "#ff75d8",
        "#a6ff96"
    ];

    // CREATE 12 BURSTS ACROSS THE SCREEN

    for (let burst = 0; burst < 12; burst++) {

        setTimeout(function() {

            let centerX = Math.random() * window.innerWidth;
            let centerY = Math.random() * window.innerHeight;

            for (let i = 0; i < 45; i++) {

                let piece = document.createElement("div");

                piece.className = "confetti";

                piece.style.left = centerX + "px";
                piece.style.top = centerY + "px";

                piece.style.backgroundColor =
                    colors[Math.floor(Math.random() * colors.length)];

                let angle = Math.random() * Math.PI * 2;
                let distance = 150 + Math.random() * 500;

                let x = Math.cos(angle) * distance;
                let y = Math.sin(angle) * distance;

                piece.style.setProperty("--x", x + "px");
                piece.style.setProperty("--y", y + "px");

                piece.style.animationDelay = Math.random() * 0.3 + "s";

                celebration.appendChild(piece);

                setTimeout(function() {
                    piece.remove();
                }, 4000);

            }

        }, burst * 200);

    }

    // FOUR CUTE EMOJIS TOGETHER

    let cute = document.createElement("div");

    cute.className = "cute-emojis";
    cute.innerHTML = " 🐻 🐯 🐰 🦊  🐼";

    celebration.appendChild(cute);

    setTimeout(function() {
        cute.remove();
    }, 5000);

}

