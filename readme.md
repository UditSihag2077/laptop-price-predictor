# Laptop Price Predictor

A machine learning pipeline and full-stack web application designed to predict laptop market prices based on hardware specifications. 

The project involves data engineering (handling mixed string/numeric text, missing values, and outliers), a scikit-learn training pipeline, a Flask API, and a React frontend.

## Project Structure

Laptop_Price_Predictor/
├── data/
│   ├── laptop_data.csv       # Raw dataset
│   └── cleaned_data.csv      # Processed dataset
├── notebooks/
│   ├── 01_EDA.ipynb                 # Exploratory Data Analysis
│   ├── 02_FeatureEngineering.ipynb  # Data cleaning and feature extraction
│   ├── 03_ModelTraining.ipynb       # Pipeline creation and hyperparameter tuning
│   └── 04_ModelEvaluation.ipynb     # Cross-validation and residual analysis
├── models/
│   ├── pipeline.pkl          # Serialized scikit-learn model
│   └── df.pkl                # Serialized dataframe for categorical references
├── backend/
│   ├── app.py                # Flask API
│   └── requirements.txt      # Python dependencies
├── frontend/
│   ├── src/                  # React source code (Vite)
│   ├── package.json          # Node dependencies
└── README.md


## Tech Stack

* **Machine Learning:** Python, Pandas, Scikit-Learn, XGBoost
* **Backend:** Flask, Flask-CORS
* **Frontend:** React, Vite, CSS3


## Local Setup & Installation

### 1. Backend (API)
The backend serves the ML model on port 5000.

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows use: venv\Scripts\activate
pip install -r requirements.txt
python app.py