
let player = localStorage.getItem("selectedCharacter");

document.getElementById("player-name").innerHTML =
    "WELCOME, " + player + "! 💗";



   function chooseOption(option) {
    let message = document.getElementById("choice-message");

    if (option === 1) {
        localStorage.setItem("storyChoice", "mystery");

        message.innerHTML =
            "You slowly open the envelope... Inside, you find a mysterious invitation! 💌";
    }
    else if (option === 2) {
        localStorage.setItem("storyChoice", "friendship");

        message.innerHTML =
            "You call your three besties. Suddenly, all four phones receive the same mysterious message! 📱";
    }

    document.getElementById("next-level").style.display = "inline-block";
}



    function goToQuiz() {
    let choice = localStorage.getItem("storyChoice");

    if (choice === "mystery") {
        window.location.href = "game.html";
    }
    else {
        window.location.href = "friendship.html";
    }
};

