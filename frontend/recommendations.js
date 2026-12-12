const results = JSON.parse(sessionStorage.getItem("quizResults"));
const student = JSON.parse(sessionStorage.getItem("studentDetails"));

const title = document.getElementById("recommendationTitle");
const message = document.getElementById("studentMessage");
const container = document.getElementById("recommendationContainer");

if (!results || !student) {
    title.textContent = "No Quiz Results Found";
    message.textContent = "Please register and complete a quiz first.";
} else {
    title.textContent = student.subject + " - Performance Dashboard";

    message.textContent =
        "Great work, " + student.name +
        "! Here is your learning performance.";

    // Overall performance
    const summary = document.createElement("div");
    summary.className = "feature-card overall-card";

    const summaryHeading = document.createElement("h2");
    summaryHeading.textContent = "Overall Performance";

    const overallScore = document.createElement("h1");
    overallScore.textContent = results.percentage.toFixed(1) + "%";

    const scoreDetails = document.createElement("p");
    scoreDetails.textContent =
        "You scored " + results.score + " out of " + results.total;

    summary.appendChild(summaryHeading);
    summary.appendChild(overallScore);
    summary.appendChild(scoreDetails);

    container.appendChild(summary);

    // Topic-wise performance
    // Topic-wise performance
const topicHeading = document.createElement("h2");
topicHeading.textContent = "Topic-wise Performance";
topicHeading.style.gridColumn = "1 / -1";
container.appendChild(topicHeading);

    for (const topic in results.topics) {
        const data = results.topics[topic];

        const percentage = (data.correct / data.total) * 100;

        const card = document.createElement("div");
        card.className = "feature-card";

        const heading = document.createElement("h3");
        heading.textContent = topic;

        const score = document.createElement("p");
        score.textContent = percentage.toFixed(0) + "%";

        const progress = document.createElement("progress");
        progress.value = percentage;
        progress.max = 100;
        progress.style.width = "100%";
        progress.style.height = "18px";

        const recommendation = document.createElement("p");

        if (percentage < 50) {
            recommendation.textContent =
                "Needs improvement: Review the basic concepts and practise beginner-level questions.";
        } else if (percentage < 75) {
            recommendation.textContent =
                "Good progress: Practise more questions to strengthen your understanding.";
        } else {
            recommendation.textContent =
                "Excellent work: Revise this topic regularly and try advanced questions.";
        }

        card.appendChild(heading);
        card.appendChild(score);
        card.appendChild(progress);
        card.appendChild(recommendation);

        container.appendChild(card);
    }
}


// ML Performance Prediction

document.getElementById("predictionForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const studyHours = Number(document.getElementById("studyHours").value);
    const attendance = Number(document.getElementById("attendance").value);
    const previousScore = Number(document.getElementById("previousScore").value);
    const quizScore = Number(document.getElementById("currentQuizScore").value);

    const resultContainer = document.getElementById("predictionResult");

    resultContainer.textContent = "Predicting your performance...";

    try {
        const response = await fetch("/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                study_hours: studyHours,
                attendance: attendance,
                previous_score: previousScore,
                quiz_score: quizScore
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Prediction failed");
        }

        resultContainer.innerHTML = `
            <h2>Prediction Results</h2>
            <h3>Predicted Future Score: ${result.predicted_score}%</h3>
            <p>Performance Category: ${result.category}</p>
        `;

    } catch (error) {
        resultContainer.textContent = "Error: " + error.message;
    }
});
