
let player = localStorage.getItem("selectedCharacter");

document.getElementById("player-welcome").innerHTML =
    "WELCOME, DETECTIVE " + player + "! 💗";

// QUESTIONS

let questions = [

    {
        title: "01. THE UNUSED TREASURE",
        question: "She keeps collecting two things, but rarely uses them. What are they?"
    },

    {
        title: "02. EMOTIONAL ESCAPE",
        question: "When Yooozzee feels sad, what does she escape into?"
    },

    {
        title: "03. THE FOOD INCIDENT",
        question: "What is the one situation that can instantly make her angry?"
    },

    {
        title: "04. THE FRIENDSHIP CODE",
        question: "Name the TWO qualities Yooozzee values most in friendship."
    },

    {
        title: "05. THE FINAL SECRET",
        question: "What do her friends misunderstand about her?"
    }

];

let currentQuestion = 0;


// DISPLAY QUESTION

function showQuestion() {

    document.getElementById("question-number").innerHTML =
        "QUESTION " + (currentQuestion + 1) + " / 5";

    document.getElementById("question-title").innerHTML =
        questions[currentQuestion].title;

    document.getElementById("question-text").innerHTML =
        questions[currentQuestion].question;

    document.getElementById("answer").value = "";

    document.getElementById("feedback").innerHTML = "";

    document.getElementById("answer").focus();

}


// CHECK ANSWERS

function submitAnswer() {

    let userAnswer = document.getElementById("answer")
        .value.trim().toLowerCase()
        .replace(/[.,!?]/g, " ")
        .replace(/\s+/g, " ");

    let isCorrect = false;


    if (userAnswer === "") {

        document.getElementById("feedback").innerHTML =
            "Don't leave the evidence empty! 😂";

        return;
    }


    // QUESTION 1
    if (currentQuestion === 0) {

        isCorrect =
            userAnswer.includes("sticker") &&
            userAnswer.includes("diar");

    }


    // QUESTION 2
    else if (currentQuestion === 1) {

        isCorrect =
            userAnswer.includes("drama");

    }


    // QUESTION 3
    else if (currentQuestion === 2) {

        isCorrect =
            userAnswer.includes("hunger");

    }


    // QUESTION 4
    else if (currentQuestion === 3) {

        isCorrect =
            userAnswer.includes("honesty") &&
            userAnswer.includes("together");

    }


    // QUESTION 5
    else if (currentQuestion === 4) {

        isCorrect =
            userAnswer.includes("tone") ||
            (userAnswer.includes("way") &&
             userAnswer.includes("speak"));

    }


    // CORRECT ANSWER

    if (isCorrect) {

        document.getElementById("feedback").innerHTML =
            "CORRECT! Evidence accepted! 💗";

        currentQuestion++;

        if (currentQuestion < questions.length) {

            setTimeout(function() {

                showQuestion();

            }, 1200);

        }

        else {

            setTimeout(function() {

                document.querySelector(".question").innerHTML =

                    "<h2>INVESTIGATION COMPLETE! 🎉</h2>" +

                    "<p>You actually know Yooozzee pretty well!</p>" +

                    "<p>All five questions solved. The secret invitation is unlocked!</p>";

                document.getElementById("question-number").innerHTML =
                    "5 / 5 COMPLETED";

                document.getElementById("invitation-btn").style.display =
                    "inline-block";

            }, 1200);

        }

    }


    // WRONG ANSWER

    else {

        document.getElementById("feedback").innerHTML =
            "INCORRECT! 😈 Think harder, Detective. Try again!";

    }

}


// OPEN INVITATION

function goToInvitation() {

    window.location.href = "invitation.html";

}


// SHOW FIRST QUESTION

showQuestion();
