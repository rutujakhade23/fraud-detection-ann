from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import numpy as np
import joblib
from tensorflow.keras.models import load_model

app = Flask(__name__)
CORS(app)

# Load model & scaler
model = load_model("fraud_model.h5")
scaler = joblib.load("scaler.pkl")

@app.route("/")
def home():
    # This looks inside the /templates folder for index.html
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json["features"]
        
        # Preprocess the input
        features = np.array(data).reshape(1, -1)
        features = scaler.transform(features)

        # Get prediction
        prediction = model.predict(features)[0][0]
        
        # Prepare labels
        result = "Fraudulent Transaction" if prediction > 0.5 else "Legitimate Transaction"

        # IMPORTANT: These keys must match your script.js data.prediction/data.probability
        return jsonify({
            "prediction": result,
            "probability": round(float(prediction) * 100, 2)
        })
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"error": str(e)}), 400

if __name__ == "__main__":
    app.run(debug=True)