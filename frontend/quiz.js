
const studentDetails = JSON.parse(
    sessionStorage.getItem("studentDetails")
);

const questionBank = {
    "Python": [
        {
            question: "Which keyword is used to define a function in Python?",
            options: ["function", "def", "define", "fun"],
            answer: "def",
            topic: "Functions"
        },
        {
            question: "Which data type stores True or False?",
            options: ["int", "str", "bool", "float"],
            answer: "bool",
            topic: "Data Types"
        },
        {
            question: "Which loop is commonly used to iterate over a list?",
            options: ["for", "switch", "case", "do"],
            answer: "for",
            topic: "Loops"
        },
        {
            question: "Which symbol is used for comments in Python?",
            options: ["//", "#", "/*", "<!--"],
            answer: "#",
            topic: "Basic Syntax"
        }
    ],

    "Mathematics": [
        {
            question: "What is the derivative of x²?",
            options: ["x", "2x", "x²", "2"],
            answer: "2x",
            topic: "Calculus"
        },
        {
            question: "What is the value of 5 × 6?",
            options: ["11", "25", "30", "35"],
            answer: "30",
            topic: "Arithmetic"
        },
        {
            question: "What is the probability of getting a head in one fair coin toss?",
            options: ["0", "1/4", "1/2", "1"],
            answer: "1/2",
            topic: "Probability"
        },
        {
            question: "What is the sum of the angles in a triangle?",
            options: ["90°", "180°", "270°", "360°"],
            answer: "180°",
            topic: "Geometry"
        }
    ],

    "Computer Networks": [
        {
            question: "What does TCP stand for?",
            options: [
                "Transmission Control Protocol",
                "Transfer Communication Process",
                "Technical Control Program",
                "Transport Connection Protocol"
            ],
            answer: "Transmission Control Protocol",
            topic: "TCP"
        },
        {
            question: "Which protocol is connectionless?",
            options: ["TCP", "UDP", "HTTP", "FTP"],
            answer: "UDP",
            topic: "UDP"
        },
        {
            question: "How many layers are there in the OSI model?",
            options: ["4", "5", "7", "8"],
            answer: "7",
            topic: "OSI Model"
        },
        {
            question: "Which device connects different networks?",
            options: ["Hub", "Router", "Repeater", "Switch"],
            answer: "Router",
            topic: "Networking Devices"
        }
    ],

    "Database Management": [
        {
            question: "What does SQL stand for?",
            options: [
                "Structured Query Language",
                "Simple Question Language",
                "System Query Logic",
                "Sequential Query Language"
            ],
            answer: "Structured Query Language",
            topic: "SQL Basics"
        },
        {
            question: "Which command retrieves data from a table?",
            options: ["INSERT", "DELETE", "SELECT", "UPDATE"],
            answer: "SELECT",
            topic: "SQL Commands"
        },
        {
            question: "Which key uniquely identifies each record?",
            options: ["Foreign Key", "Primary Key", "Candidate Value", "Duplicate Key"],
            answer: "Primary Key",
            topic: "Keys"
        },
        {
            question: "Which command removes a table from a database?",
            options: ["DELETE", "REMOVE", "DROP", "CLEAR"],
            answer: "DROP",
            topic: "SQL Commands"
        }
    ]
};

const quizContainer = document.getElementById("quizContainer");
const resultContainer = document.getElementById("quizResult");
const submitButton = document.getElementById("submitQuiz");

if (!studentDetails) {
    quizContainer.innerHTML = "<p>Please register before starting the quiz.</p>";
    submitButton.disabled = true;
} else {
    const subject = studentDetails.subject;
    const questions = questionBank[subject];

    document.getElementById("quizSubject").textContent =
        subject + " Quiz";

    document.getElementById("studentWelcome").textContent =
        "Good luck, " + studentDetails.name + "! Answer all questions.";

    questions.forEach((q, index) => {
        const questionDiv = document.createElement("div");
        questionDiv.className = "feature-card";

        questionDiv.innerHTML = `
            <h3>Question ${index + 1}: ${q.question}</h3>
            <p>Topic: ${q.topic}</p>
            ${q.options.map(option => `
                <label style="display:block; margin:12px 0;">
                    <input type="radio"
                           name="question${index}"
                           value="${option}">
                    ${option}
                </label>
            `).join("")}
        `;

        quizContainer.appendChild(questionDiv);
    });

    submitButton.addEventListener("click", function () {
        let score = 0;
        const topicResults = {};

        questions.forEach((q, index) => {
            const selected = document.querySelector(
                `input[name="question${index}"]:checked`
            );

            if (!topicResults[q.topic]) {
                topicResults[q.topic] = {
                    correct: 0,
                    total: 0
                };
            }

            topicResults[q.topic].total++;

            if (selected && selected.value === q.answer) {
                score++;
                topicResults[q.topic].correct++;
            }
        });

        const percentage = (score / questions.length) * 100;

        let resultHTML = `
            <h2>Quiz Results</h2>
            <h3>Score: ${score} / ${questions.length}</h3>
            <h3>Percentage: ${percentage.toFixed(1)}%</h3>
            <h3>Topic-wise Performance</h3>
        `;

        for (const topic in topicResults) {
            const data = topicResults[topic];
            const topicPercentage =
                (data.correct / data.total) * 100;

            resultHTML += `
                <p>
                    <strong>${topic}:</strong>
                    ${data.correct}/${data.total}
                    (${topicPercentage.toFixed(0)}%)
                    ${topicPercentage < 50 ? " - Needs Improvement" : " - Good"}
                </p>
            `;
        }

        resultContainer.innerHTML = resultHTML;
        submitButton.disabled = true;

        sessionStorage.setItem("quizResults", JSON.stringify({
            subject: subject,
            score: score,
            total: questions.length,
            percentage: percentage,
            topics: topicResults
        }));

                const recommendationButton = document.createElement("button");

        recommendationButton.textContent =
            "View Personalized Recommendations";

        recommendationButton.onclick = function () {
            window.location.href = "/recommendations";
        };

        resultContainer.appendChild(recommendationButton);
    });
}
