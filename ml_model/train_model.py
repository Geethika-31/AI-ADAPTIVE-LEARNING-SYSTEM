
import numpy as np
import pandas as pd
import joblib
import os

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score

# Create sample training data for the prototype
np.random.seed(42)

number_of_students = 500

study_hours = np.random.uniform(1, 10, number_of_students)
attendance = np.random.uniform(50, 100, number_of_students)
previous_score = np.random.uniform(30, 100, number_of_students)
quiz_score = np.random.uniform(20, 100, number_of_students)

# Generate illustrative future scores
future_score = (
    0.20 * previous_score
    + 0.35 * quiz_score
    + 2.5 * study_hours
    + 0.15 * attendance
    + np.random.normal(0, 5, number_of_students)
)

future_score = np.clip(future_score, 0, 100)

# Prepare dataset
data = pd.DataFrame({
    "study_hours": study_hours,
    "attendance": attendance,
    "previous_score": previous_score,
    "quiz_score": quiz_score,
    "future_score": future_score
})

X = data[[
    "study_hours",
    "attendance",
    "previous_score",
    "quiz_score"
]]

y = data["future_score"]

# Split data for training and testing
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train machine learning model
model = RandomForestRegressor(
    n_estimators=100,
    random_state=42
)

model.fit(X_train, y_train)

# Evaluate model
predictions = model.predict(X_test)

mae = mean_absolute_error(y_test, predictions)
r2 = r2_score(y_test, predictions)

print("Machine Learning Model Training Completed!")
print("Mean Absolute Error:", round(mae, 2))
print("R2 Score:", round(r2, 2))

# Save trained model
model_path = os.path.join(
    os.path.dirname(__file__),
    "student_performance_model.pkl"
)

joblib.dump(model, model_path)

print("Model saved successfully!")
