# Iris Species Classifier

Web app built with FastAPI and plain HTML, CSS, and JavaScript that classifies iris flowers into **`0 = setosa`**, **`1 = versicolor`**, or **`2 = virginica`**.

- **Model:** `iris_model.joblib` (`DecisionTreeClassifier` + `StandardScaler`, 4 features in saved column order)
- **Python:** `3.13`

## How to Run
```bash
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8002
```
Open `http://127.0.0.1:8002` in your browser.
