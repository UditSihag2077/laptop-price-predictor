from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
import pickle
import os

app = Flask(__name__)

CORS(app)


MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'models', 'pipeline.pkl')
try:
    with open(MODEL_PATH, 'rb') as file:
        pipeline = pickle.load(file)
except FileNotFoundError:
    print("Error: pipeline.pkl not found. Please run Notebook 03 first.")
    pipeline = None

@app.route('/predict', methods=['POST'])
def predict():
    if not pipeline:
        return jsonify({'error': 'Model not loaded on server'}), 500

    try:
     
        data = request.get_json()

        sample = pd.DataFrame([data])

        predicted_log_price = pipeline.predict(sample)[0]

      
        actual_price = int(np.exp(predicted_log_price))

        return jsonify({'price': actual_price})

    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
 
    app.run(debug=True, host='0.0.0.0', port=5000)