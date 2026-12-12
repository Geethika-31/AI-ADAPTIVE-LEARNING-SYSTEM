
import joblib
import os
import pandas as pd

# Load the trained model
model_path = os.path.join(
    os.path.dirname(__file__),
    "student_performance_model.pkl"
)

model = joblib.load(model_path)


def predict_performance(study_hours, attendance, previous_score, quiz_score):

    input_data = pd.DataFrame([{
        "study_hours": study_hours,
        "attendance": attendance,
        "previous_score": previous_score,
        "quiz_score": quiz_score
    }])

    prediction = model.predict(input_data)[0]

    prediction = max(0, min(100, prediction))

    if prediction >= 75:
        category = "High Performance"
    elif prediction >= 50:
        category = "Moderate Performance"
    else:
        category = "Needs Improvement"

    return round(float(prediction), 2), category


if __name__ == "__main__":

    score, category = predict_performance(
        study_hours=5,
        attendance=85,
        previous_score=70,
        quiz_score=80
    )

    print("Predicted Future Score:", score)
    print("Performance Category:", category)
