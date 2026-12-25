
let player = localStorage.getItem("selectedCharacter");

let messages = {

    "Cheema": "Hey Cheema! The queen with the short hair has entered the game! Your adventure starts now! 👑💗",

    "Neshreen": "Hey Neshreen! Our long-haired beauty is here! Get ready for some unforgettable memories! ✨💕",

    "Maambi": "Hey Maambi! The bestie with the coolest vibes has arrived! Your secret mission awaits! 💜🎮",

    "Yazlyn": "Hey Yazlyn! Our gorgeous girl has entered the game! Let's make this adventure legendary! 💖"

};

document.getElementById("welcome-title").innerHTML =
    "WELCOME, " + (player || "BESTIE") + "!";

document.getElementById("welcome-message").innerHTML =
    messages[player] || "Welcome to Bestie Quest! 💗";

function goToStory() {
    window.location.href = "story.html";
}
