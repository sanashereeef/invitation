
let player = localStorage.getItem("selectedCharacter");

document.getElementById("player-welcome").innerHTML =
    "DETECTIVE: " + player;

// STAGE 1
function checkAnswer1() {

    let answer = document.getElementById("answer1").value.trim().toUpperCase();

    if (answer === "MOMOS") {

        document.getElementById("result1").innerHTML =
            "Evidence accepted! You discovered the hidden word.";

        document.getElementById("stage2").classList.remove("locked");

    } else {

        document.getElementById("result1").innerHTML =
            "Incorrect! Examine the bold letters again.";

    }
}


// STAGE 2
function checkAnswer2() {

    let answer = document.getElementById("answer2").value
        .trim().toLowerCase().replace(/\s/g, "");

    if (answer === "drama,momos,korea,stickersanddiaries") {

        document.getElementById("result2").innerHTML =
            "Correct! The memory sequence has been decoded.";

        document.getElementById("stage3").classList.remove("locked");

    } else {

        document.getElementById("result2").innerHTML =
            "Wrong sequence! Check the symbols carefully.";

    }
}


// STAGE 3
function checkAnswer3() {

    let answer = document.getElementById("answer3").value.trim().toUpperCase();

    if (answer === "C") {

        document.getElementById("result3").innerHTML =
            "Excellent detective work! Witness C was lying.";

        document.getElementById("stage4").classList.remove("locked");

    } else {

        document.getElementById("result3").innerHTML =
            "That witness is telling the truth. Investigate again.";

    }
}


// STAGE 4
function checkAnswer4() {

    let answer = document.getElementById("answer4").value.trim().toUpperCase();

    if (answer === "OKKA") {

        document.getElementById("result4").innerHTML =
            "CASE SOLVED! You have unlocked the secret invitation.";

        document.getElementById("invitation-btn").style.display = "inline-block";

    } else {

        document.getElementById("result4").innerHTML =
            "Incorrect password. Think about Yooozzee's favourite word.";

    }
}


// FINAL PAGE
function goToInvitation() {

    window.location.href = "invitation.html";

}
