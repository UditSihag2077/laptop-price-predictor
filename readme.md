# Laptop Price Predictor

A full-stack machine learning application designed to predict laptop market prices based on hardware specifications. 

This project takes raw laptop data, processes it to extract meaningful features (such as Pixels Per Inch and processor categories), trains multiple regression models, and serves the best-performing model through a React frontend and a Flask REST API.

## Screenshots
![Home Page](screenshots/home.png)
![Predcition](screenshots/prediction.png)

## Key Features

* Predictive Modeling: Uses a hyperparameter-tuned Random Forest Regressor to estimate prices.
* Feature Engineering: Handles mixed string/numeric text, extracts screen resolution, calculates PPI, and groups sparse categories.
* Interactive UI: A responsive React frontend that allows users to input custom laptop configurations and instantly view estimated market prices.
* REST API: A Flask backend that receives JSON payloads, processes the data through a Scikit-Learn pipeline, and returns predictions.

## Tech Stack

* Machine Learning: Python, Pandas, Numpy, Scikit-Learn, XGBoost
* Backend: Flask, Flask-CORS, Gunicorn
* Frontend: React, Vite, CSS

## Dataset and Model Performance

The dataset consists of 1,303 laptops across 19 global brands. Input features include RAM, Weight, Touchscreen capability, IPS panel presence, PPI, CPU brand and type, storage capacity (SSD/HDD), GPU brand, and Operating System.

During the training phase, multiple models were evaluated, including Linear Regression, Ridge, Lasso, KNN, Decision Trees, XGBoost, Gradient Boosting, and Extra Trees. 

The final selected model is a Random Forest Regressor optimized using RandomizedSearchCV. 
* R-squared Score: 0.887
* Mean Absolute Error (MAE): 0.152 (on log-transformed prices)
* Root Mean Squared Error (RMSE): 0.201

![Model Comparision](screenshots/model_comparision.png)

## Project Structure

* data/: Contains the raw dataset and the processed, cleaned dataset.
* notebooks/: Jupyter notebooks detailing Exploratory Data Analysis, Feature Engineering, Model Training, and Cross-Validation.
* models/: Contains the serialized Scikit-Learn pipeline (pipeline.pkl) and dataframe references.
* backend/: The Flask application serving the model endpoint.
* frontend/: The React user interface source code.

## How to Run Locally

To run this project on your local machine, you will need to start both the backend API and the frontend development server.

### 1. Setup the Backend

Navigate to the backend directory, set up a Python virtual environment, and install the required dependencies.

```bash
cd backend
python -m venv venv

# On Mac/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

pip install -r requirements.txt
python app.py
```

The Flask server will start running on `http://localhost:5000`.

### 2. Setup the Frontend

Open a new terminal window, navigate to the frontend directory, install the Node dependencies, and start the development server.

```bash
cd frontend
npm install
npm run dev
```

The React application will now be accessible in your browser (typically at `http://localhost:5173`).