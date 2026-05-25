# qr-maker
Lightweight, privacy-first Google Chrome extension that generates high-contrast QR codes instantly from any text or URL. The core encoding engine runs entirely client-side, ensuring your data never leaves your machine.

# Supervised Machine Learning & Evaluation Framework

An end-to-end Machine Learning project analyzing, tuning, and evaluating classical classification algorithms on a high-dimensional dataset ($784$ features) exhibiting strong class imbalance. 

This repository covers the complete pipeline: from Exploratory Data Analysis (EDA) and dimensionality reduction to hyperparameter tuning via custom Stratified $K$-Fold Cross-Validation, and rigorous metric diagnostics.

## 📊 Project Workflow & Methodology

### 1. Data Exploration & Imbalance Handling
* **Dimensionality:** Dataset consists of $4000$ examples mapped across $784$ features (e.g., $28 \times 28$ pixel maps).
* **Class Imbalance:** Features a highly uneven target variable layout with a **3.87:1 imbalance ratio** (Class `-1`: $79.5\%$, Class `+1`: $20.6\%$).
* **Pre-processing:** Implements robust feature scaling strategies (`StandardScaler` and `MinMaxScaler`) inside clean, leak-proof scikit-learn pipelines.

### 2. Dimensionality Reduction
* Employs Principal Component Analysis (**PCA**) to capture maximum variance while reducing feature footprint to lower execution costs and mitigate the curse of dimensionality.

### 3. Model Architecture Exploration
The pipeline tracks, trains, and evaluates four diverse classifiers:
* **Logistic Regression:** Log-linear decision boundary profiling with regularization tuning.
* **K-Nearest Neighbors (KNN):** Distance-based non-parametric classifier optimizing neighborhood limits ($k$).
* **Support Vector Classifier (SVC):** Kernel-based maximal margin classification optimization.
* **Random Forest:** Ensemble bagging tree architecture tuning estimators and leaf depths.

### 4. Hyperparameter Optimization & Validation
* Utilizes a deterministic pseudo-random infrastructure based on a fixed random seed `2209660` for rigorous reproducibility.
* Employs **Stratified K-Fold Cross-Validation** during grid search optimization to safeguard validation splits against skewed distributions.
* Deep dive evaluation using multiple robust metrics: Accuracy, Balanced Accuracy, F1-Score, ROC-AUC, Average Precision (PR-AUC), and Matthew's Correlation Coefficient (MCC).

## 🛠️ Stack & Dependencies

* **Language:** Python 3.x
* **Libraries:** `scikit-learn`, `numpy`, `pandas`, `scipy`, `matplotlib`

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
   cd your-repo-name
