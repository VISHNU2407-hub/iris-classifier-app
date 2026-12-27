const COLUMNS = [
  "sepal length (cm)",
  "sepal width (cm)",
  "petal length (cm)",
  "petal width (cm)",
];

const SAMPLE = [7.0, 3.2, 4.7, 1.4]; // versicolor (1)

document.getElementById("sample-btn").addEventListener("click", () => {
  SAMPLE.forEach((v, i) => (document.getElementById(`f_${i}`).value = v));
});

const resultBox = document.getElementById("result");
const errorBox = document.getElementById("error");

document.getElementById("predict-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  errorBox.classList.add("hidden");
  resultBox.classList.add("hidden");

  const values = {};
  for (let i = 0; i < COLUMNS.length; i++) {
    const v = parseFloat(document.getElementById(`f_${i}`).value);
    if (Number.isNaN(v)) {
      errorBox.textContent = `Please enter a valid number for ${COLUMNS[i]}.`;
      errorBox.classList.remove("hidden");
      return;
    }
    values[COLUMNS[i]] = v;
  }

  try {
    const res = await fetch("/api/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ values }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || `Request failed (${res.status})`);
    document.getElementById("pred-value").textContent = `${data.prediction} — ${data.label}`;
    resultBox.classList.remove("hidden");
  } catch (err) {
    errorBox.textContent = err.message;
    errorBox.classList.remove("hidden");
  }
});
