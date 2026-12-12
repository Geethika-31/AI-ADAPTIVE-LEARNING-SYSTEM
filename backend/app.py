
from flask import Flask, send_from_directory, request, jsonify
from pathlib import Path
import sys

# Project paths
BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"

# Import the ML prediction function
sys.path.insert(0, str(BASE_DIR))
from ml_model.predict import predict_performance

app = Flask(__name__)


@app.route("/")
def home():
    return send_from_directory(FRONTEND_DIR, "index.html")


@app.route("/student")
def student():
    return send_from_directory(FRONTEND_DIR, "student.html")


@app.route("/quiz")
def quiz():
    return send_from_directory(FRONTEND_DIR, "quiz.html")


@app.route("/recommendations")
def recommendations():
    return send_from_directory(FRONTEND_DIR, "recommendations.html")


# ML prediction API
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "No input data provided"}), 400

        study_hours = float(data["study_hours"])
        attendance = float(data["attendance"])
        previous_score = float(data["previous_score"])
        quiz_score = float(data["quiz_score"])

        if not 0 <= study_hours <= 24:
            return jsonify({"error": "Study hours must be between 0 and 24"}), 400

        if not all(0 <= value <= 100 for value in [
            attendance, previous_score, quiz_score
        ]):
            return jsonify({"error": "Scores and attendance must be between 0 and 100"}), 400

        predicted_score, category = predict_performance(
            study_hours,
            attendance,
            previous_score,
            quiz_score
        )

        return jsonify({
            "predicted_score": predicted_score,
            "category": category
        })

    except (KeyError, TypeError, ValueError):
        return jsonify({"error": "Please provide valid numerical inputs"}), 400

    except Exception:
        app.logger.exception("Prediction failed")
        return jsonify({"error": "Unable to generate prediction"}), 500


@app.route("/<path:filename>")
def frontend_files(filename):
    return send_from_directory(FRONTEND_DIR, filename)


if __name__ == "__main__":
    app.run(debug=True)
