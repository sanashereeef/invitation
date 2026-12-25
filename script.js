
function selectCharacter(name) {

    selectedCharacter = name;

    let message = document.getElementById("welcome-message");

    if (name === "Cheema") {
        message.innerHTML = "Hey Cheema! The queen with the short hair has entered the game! Your adventure starts now! 👑💗";
    }

    else if (name === "Neshreen") {
        message.innerHTML = "Hey Neshreen! Our long-haired beauty is here! Get ready for some unforgettable memories! ✨💕";
    }

    else if (name === "Maambi") {
        message.innerHTML = "Hey Maambi! The bestie with the coolest vibes has arrived! Your secret mission awaits! 💜🎮";
    }

    else if (name === "Yazlyn") {
        message.innerHTML = "Hey Yazlyn! Our gorgeous girl has entered the game! Let's make this adventure legendary! 💖";
    }

    document.getElementById("continue-btn").style.display = "inline-block";
}
function goToStory() {

    localStorage.setItem("selectedCharacter", selectedCharacter);

    window.location.href = "story.html";

}