/* =========================================
   HANEWW'S BIRTHDAY WEBSITE
   JavaScript: the brain behind the chaos.
   ========================================= */


/* ---------- HELPER FUNCTIONS ---------- */

// Find an element by its ID.
function getElement(id) {
    return document.getElementById(id);
}


// Play a small sound effect without needing an audio file.
let audioContext;

function playSound(frequency = 600, duration = 0.12, type = "sine") {
    try {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            return;
        }

        if (!audioContext) {
            audioContext = new AudioContextClass();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(
            frequency,
            audioContext.currentTime
        );

        gain.gain.setValueAtTime(
            0.12,
            audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + duration
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + duration);

    } catch (error) {
        // Sound effects are optional.
    }
}


// Show a pop-up with a title, message, and emoji.
function showPopup(title, message, emoji = "💗") {
    getElement("popupTitle").textContent = title;
    getElement("popupText").textContent = message;
    getElement("popupEmoji").textContent = emoji;

    getElement("popup").classList.remove("hidden");

    playSound(750, 0.15);
}


// Close the pop-up.
function closePopup() {
    getElement("popup").classList.add("hidden");
    playSound(400, 0.08);
}


// Allow the Escape key to close the pop-up.
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closePopup();
    }
});


/* ---------- START THE PARTY ---------- */

function startParty() {
    getElement("intro").classList.add("hidden");

    getElement("birthdayContent").classList.remove("hidden");

    document.body.style.backgroundColor = "#fff5fa";

    launchConfetti(120);

    playSound(523, 0.12);
    setTimeout(() => playSound(659, 0.12), 120);
    setTimeout(() => playSound(784, 0.2), 240);

    showPopup(
        "WELCOME TO THE CHAOS!! 🎉",
        "Haneww, your birthday website is officially open. Prepare yourself for love, nonsense, and embarrassing memories.",
        "🎂"
    );

    // Music starts only if the browser permits it.
    // The music button is also available at all times.
    startMusic();

    setTimeout(function () {
        getElement("welcome").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 500);
}


/* ---------- BACKGROUND MUSIC ---------- */

const backgroundMusic = getElement("backgroundMusic");
const musicButton = getElement("musicButton");

let musicIsPlaying = false;

async function startMusic() {
    if (!backgroundMusic) {
        return;
    }

    try {
        await backgroundMusic.play();

        musicIsPlaying = true;
        musicButton.textContent = "🔇 Pause our vibes";

    } catch (error) {
        musicIsPlaying = false;
        musicButton.textContent = "🎵 Play our vibes";
    }
}


musicButton.addEventListener("click", async function () {
    if (musicIsPlaying) {
        backgroundMusic.pause();

        musicIsPlaying = false;
        musicButton.textContent = "🎵 Play our vibes";

        playSound(400, 0.08);

    } else {
        await startMusic();

        if (musicIsPlaying) {
            playSound(700, 0.1);
        }
    }
});


backgroundMusic.addEventListener("ended", function () {
    musicIsPlaying = false;
    musicButton.textContent = "🎵 Play our vibes";
});


/* ---------- RANDOM COMPLIMENTS ---------- */

const compliments = [
    "You are literally a walking serotonin boost. 💗",

    "Your laugh should be considered a national treasure. 😭",

    "You make ordinary days feel like the best memories.",

    "You are cute, funny, honest, and genuinely special.",

    "You have the kind of personality people remember.",

    "The universe was showing off when it made you. ✨",

    "You deserve every beautiful thing life has to offer.",

    "Never underestimate how much happiness you bring to people.",

    "You are one of a kind, and that is your superpower.",

    "Even your chaos is adorable. Unfortunately for everyone. 💀"
];


function showRandomCompliment() {
    const randomIndex = Math.floor(
        Math.random() * compliments.length
    );

    getElement("compliment").textContent =
        compliments[randomIndex];

    playSound(700, 0.12);
}


/* ---------- THE OFFICIAL ROAST ---------- */

const roasts = [
    [
        "Your brain has 47 tabs open, 12 are frozen, and music is playing from a tab nobody can find. 😭",
        "You could win an argument against yourself and still lose. 💀",
        "Being normal was an option. You rejected it immediately."
    ],

    [
        "Peace was never an option once you entered the room. 💅",
        "If chaos had a CEO, your application would be accepted immediately.",
        "You bring the energy of a group chat at 3 a.m."
    ],

    [
        "You are dangerously adorable. This is a formal complaint. 💗",
        "How are we supposed to roast you when you are this lovable?",
        "Your cuteness is interfering with our investigation. Case dismissed."
    ]
];


function revealRoast(cardIndex) {
    const results = document.querySelectorAll(".roast-result");

    const options = roasts[cardIndex];

    const randomIndex = Math.floor(
        Math.random() * options.length
    );

    results[cardIndex].textContent = options[randomIndex];

    playSound(350 + cardIndex * 150, 0.15, "triangle");
}


/* ---------- FRIENDSHIP QUIZ ---------- */

// These questions are playful and based on the
// friendship details supplied for the website.
// Edit the questions and answers to make them more personal.

const quizQuestions = [
    {
        question: "What was the name of our legendary freestyle?",
        answers: [
            "Crazy بالهبلة",
            "The National Anthem",
            "Queen of Chaos",
            "Math Homework"
        ],
        correct: 0,
        explanation:
            "CRAZY بالهبلة. A masterpiece that deserves a Grammy. 😭"
    },

    {
        question: "What kind of friendship do we have?",
        answers: [
            "Boring and quiet",
            "Cute, chaotic, and full of laughter",
            "Strictly professional",
            "We only talk about homework"
        ],
        correct: 1,
        explanation:
            "Exactly. Cute chaos is literally our brand. 💗"
    },

    {
        question: "What do I wish for you this year?",
        answers: [
            "More homework",
            "A lifetime supply of broccoli",
            "Joy, happiness, and beautiful memories",
            "To become a professional clown"
        ],
        correct: 2,
        explanation:
            "You deserve so much happiness, bestie. 🎂"
    },

    {
        question: "What is the official level of our chaos?",
        answers: [
            "A tiny bit",
            "Manageable",
            "Slightly concerning",
            "Scientifically impossible to measure"
        ],
        correct: 3,
        explanation:
            "Scientists have given up trying to measure us. 💀"
    },

    {
        question: "How long should our friendship last?",
        answers: [
            "One week",
            "Until the next argument",
            "Forever, obviously",
            "Until someone steals the snacks"
        ],
        correct: 2,
        explanation:
            "FOREVER. No cancellation policy. 💗"
    }
];


let currentQuestion = 0;
let quizScore = 0;
let questionAnswered = false;


function renderQuestion() {
    const question = quizQuestions[currentQuestion];

    questionAnswered = false;

    getElement("quizBox").classList.remove("hidden");
    getElement("quizResult").classList.add("hidden");

    getElement("questionCounter").textContent =
        "Question " + (currentQuestion + 1) +
        " of " + quizQuestions.length;

    getElement("scoreDisplay").textContent =
        "Score: " + quizScore;

    getElement("questionText").textContent =
        question.question;

    getElement("quizFeedback").textContent = "";

    getElement("nextQuestionButton").classList.add("hidden");

    getElement("progressBar").style.width =
        (currentQuestion / quizQuestions.length * 100) + "%";

    const answerContainer = getElement("answerButtons");

    answerContainer.innerHTML = "";

    question.answers.forEach(function (answer, index) {
        const button = document.createElement("button");

        button.className = "answer-button";
        button.textContent = answer;

        button.addEventListener("click", function () {
            chooseAnswer(index, button);
        });

        answerContainer.appendChild(button);
    });
}


function chooseAnswer(answerIndex, selectedButton) {
    if (questionAnswered) {
        return;
    }

    questionAnswered = true;

    const question = quizQuestions[currentQuestion];

    const answerButtons =
        document.querySelectorAll(".answer-button");

    answerButtons.forEach(function (button) {
        button.disabled = true;
    });

    const isCorrect = answerIndex === question.correct;

    if (isCorrect) {
        quizScore++;

        selectedButton.classList.add("correct");

        getElement("quizFeedback").textContent =
            "CORRECT!! " + question.explanation;

        playSound(880, 0.18);

    } else {
        selectedButton.classList.add("wrong");

        answerButtons[question.correct].classList.add("correct");

        getElement("quizFeedback").textContent =
            "WRONG ANSWER, BESTIE. 😭 " +
            question.explanation;

        playSound(240, 0.18, "triangle");
    }

    getElement("scoreDisplay").textContent =
        "Score: " + quizScore;

    getElement("progressBar").style.width =
        ((currentQuestion + 1) / quizQuestions.length * 100) + "%";

    getElement("nextQuestionButton").classList.remove("hidden");

    if (currentQuestion === quizQuestions.length - 1) {
        getElement("nextQuestionButton").textContent =
            "SHOW MY RESULTS 🏆";
    } else {
        getElement("nextQuestionButton").textContent =
            "NEXT QUESTION ➡️";
    }
}


function nextQuestion() {
    if (!questionAnswered) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        renderQuestion();
    } else {
        showQuizResults();
    }
}


function showQuizResults() {
    getElement("quizBox").classList.add("hidden");

    getElement("quizResult").classList.remove("hidden");

    getElement("progressBar").style.width = "100%";

    let title;
    let message;

    if (quizScore === 5) {
        title = "THE ULTIMATE BESTIE 👑";

        message =
            "5/5!! HANEEEWW, YOU ARE THE CEO OF THIS FRIENDSHIP. " +
            "You know the lore, you know the chaos, you know EVERYTHING. " +
            "Your certificate is being printed as we speak.";

    } else if (quizScore >= 3) {
        title = "CERTIFIED BESTIE 💗";

        message =
            quizScore + "/5! Not bad, bestie! " +
            "Your friendship certificate remains valid, " +
            "but the committee recommends more chaotic conversations.";

    } else {
        title = "BESTIE, WE NEED TO TALK. 😭";

        message =
            quizScore + "/5! PLEASE REVIEW THE FRIENDSHIP LORE. " +
            "Luckily, you are cute, so your certificate is not revoked.";
    }

    getElement("quizResultTitle").textContent = title;
    getElement("quizResultText").textContent = message;

    launchConfetti(90);

    playSound(700, 0.12);
    setTimeout(() => playSound(900, 0.18), 150);
}


function restartQuiz() {
    currentQuestion = 0;
    quizScore = 0;
    questionAnswered = false;

    renderQuestion();

    getElement("quizBox").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// Prepare the quiz immediately.
renderQuestion();


/* ---------- WOULD YOU RATHER ---------- */

const choiceQuestions = [
    {
        question: "Choose your destiny, Haneww.",
        options: [
            "Be famous and chaotic 🌟",
            "Be rich and chaotic 💸"
        ],
        results: [
            "The paparazzi would never recover from your nonsense. 😭",
            "Rich, chaotic, and buying unnecessary things? Iconic."
        ]
    },

    {
        question: "What kind of birthday celebration?",
        options: [
            "A huge party with everyone 🎉",
            "A cozy day with your favorite people 🧸"
        ],
        results: [
            "Main character energy. We need a red carpet.",
            "Honestly, good people and good memories are everything. 💗"
        ]
    },

    {
        question: "Which superpower would you choose?",
        options: [
            "Read minds 🧠",
            "Pause time ⏳"
        ],
        results: [
            "The gossip potential is terrifying. 💀",
            "Unlimited naps and extra time? Excellent choice."
        ]
    },

    {
        question: "Choose your forever vibe.",
        options: [
            "Cute but unhinged 🎀",
            "Mysterious but hilarious 🖤"
        ],
        results: [
            "Cute little menace. We already knew.",
            "Mysterious until you start laughing at your own joke."
        ]
    }
];


let choiceQuestionIndex = 0;


function renderChoiceQuestion() {
    const question = choiceQuestions[choiceQuestionIndex];

    getElement("choiceQuestion").textContent =
        question.question;

    const buttons = document.querySelectorAll(".choice-buttons button");

    buttons[0].textContent = question.options[0];
    buttons[1].textContent = question.options[1];

    getElement("choiceResult").textContent = "";
}


function makeChoice(optionIndex) {
    const question = choiceQuestions[choiceQuestionIndex];

    getElement("choiceResult").textContent =
        question.results[optionIndex];

    playSound(650 + optionIndex * 150, 0.12);
}


function nextChoiceQuestion() {
    choiceQuestionIndex++;

    if (choiceQuestionIndex >= choiceQuestions.length) {
        choiceQuestionIndex = 0;
    }

    renderChoiceQuestion();

    playSound(500, 0.1);
}


/* ---------- BIRTHDAY CAKE ---------- */

let candleIsOut = false;


function makeWish() {
    if (candleIsOut) {
        getElement("wishMessage").textContent =
            "Your wish is already on its way to the universe, bestie. 💗";

        return;
    }

    candleIsOut = true;

    getElement("flame").classList.add("off");

    getElement("wishMessage").textContent =
        "WISH GRANTED!! 🎉 May this year bring you more happiness " +
        "than you can even imagine. Keep that wish between you and the universe. 💗";

    getElement("wishButton").textContent =
        "YOUR WISH IS OUT THERE ✨";

    getElement("relightButton").classList.remove("hidden");

    playSound(800, 0.15);
    setTimeout(() => playSound(1000, 0.2), 150);

    launchConfetti(100);
}


function relightCandle() {
    candleIsOut = false;

    getElement("flame").classList.remove("off");

    getElement("wishMessage").textContent = "";

    getElement("wishButton").textContent =
        "BLOW OUT THE CANDLE! 🌬️";

    getElement("relightButton").classList.add("hidden");

    playSound(600, 0.12);
}


/* ---------- SECRET MESSAGE ---------- */

function revealSecret() {
    const secret = getElement("secretMessage");

    secret.classList.remove("hidden");

    launchConfetti(70);

    playSound(700, 0.12);
    setTimeout(() => playSound(900, 0.18), 140);

    secret.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


/* ---------- CONFETTI EFFECT ---------- */

function launchConfetti(amount = 60) {
    const container = getElement("confettiContainer");

    const confettiColors = [
        "#ff4fa3",
        "#ffcae2",
        "#a45ee5",
        "#ffe66d",
        "#ffffff",
        "#ff168a"
    ];

    for (let i = 0; i < amount; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            confettiColors[
                Math.floor(Math.random() * confettiColors.length)
            ];

        piece.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        piece.style.animationDelay =
            (Math.random() * 0.7) + "s";

        piece.style.width =
            (6 + Math.random() * 8) + "px";

        piece.style.height =
            (8 + Math.random() * 12) + "px";

        piece.style.borderRadius =
            Math.random() > 0.5 ? "50%" : "2px";

        container.appendChild(piece);

        // Remove each piece after its animation finishes.
        setTimeout(function () {
            piece.remove();
        }, 6000);
    }
}


/* ---------- FINAL SURPRISE ---------- */

function finalSurprise() {
    launchConfetti(180);

    playSound(523, 0.12);
    setTimeout(() => playSound(659, 0.12), 120);
    setTimeout(() => playSound(784, 0.12), 240);
    setTimeout(() => playSound(1047, 0.3), 360);

    showPopup(
        "HAPPY BIRTHDAY, HANEWW!! 🎂",
        "I LOVE YOUUUU, BESTIE!! May this year be full of laughter, joy, unforgettable memories, and everything your beautiful heart deserves. NEVER STOP BEING YOU!! 💗",
        "👑🎉💗"
    );
}


/* ---------- BONUS: CELEBRATION KEY ---------- */

// Press the letter H anywhere to celebrate.
document.addEventListener("keydown", function (event) {
    if (
        event.key.toLowerCase() === "h" &&
        !event.ctrlKey &&
        !event.altKey &&
        !event.metaKey &&
        !event.repeat
    ) {
        launchConfetti(25);
        playSound(750, 0.1);
    }
});


/* ---------- INITIAL CONSOLE MESSAGE ---------- */

console.log(
    "🎀 HANEWW'S BIRTHDAY WEBSITE IS READY. " +
    "Made with love, chaos, and approximately 947 brain cells. 💗"
);