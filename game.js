

let player = localStorage.getItem("selectedCharacter");

document.getElementById("player-welcome").innerHTML =
    "WELCOME, DETECTIVE " + player + "! 💗";


// NORMALIZE ANSWERS

function normalizeAnswer(answer) {
    return answer.toLowerCase().replace(/[^a-z0-9]/g, "");
}


// STAGE 1

function checkAnswer1() {

    let answer = document.getElementById("answer1").value;

    if (normalizeAnswer(answer) === "momos") {

        document.getElementById("result1").innerHTML =
            "CORRECT! Evidence accepted! 💗";

        document.getElementById("stage2").classList.remove("locked");

    } else {

        document.getElementById("result1").innerHTML =
            "INCORRECT! Try again, Detective! 😈";

    }

}


// STAGE 2

function checkAnswer2() {

    let answer = document.getElementById("answer2").value;

    let correctAnswer = "dramamomoskoreastickersanddiaries";

    if (normalizeAnswer(answer) === correctAnswer) {

        document.getElementById("result2").innerHTML =
            "PERFECT! All memories decoded! 💗";

        document.getElementById("stage3").classList.remove("locked");

    } else {

        document.getElementById("result2").innerHTML =
            "WRONG ORDER! Think carefully! 😈";

    }

}


// STAGE 3

function checkAnswer3() {

    let answer = document.getElementById("answer3").value;

    if (normalizeAnswer(answer) === "c") {

        document.getElementById("result3").innerHTML =
            "CORRECT! The liar has been exposed! 🎉";

        document.getElementById("stage4").classList.remove("locked");

    } else {

        document.getElementById("result3").innerHTML =
            "WRONG WITNESS! Try again! 😈";

    }

}


// STAGE 4

function checkAnswer4() {

    let answer = document.getElementById("answer4").value;

    if (normalizeAnswer(answer) === "okka") {

        document.getElementById("result4").innerHTML =
            "CASE SOLVED! YOU DID IT! 🎉💗";

        document.getElementById("invitation-btn").style.display =
            "block";

    } else {

        document.getElementById("result4").innerHTML =
            "ACCESS DENIED! Wrong password! 😈";

    }

}


// GO TO INVITATION

function goToInvitation() {

    window.location.href = "invitation.html";

}
