\# 🎓 Student Placement Prediction



A Machine Learning project that predicts whether a student is likely to be \*\*Placed\*\* or \*\*Not Placed\*\* based on academic performance, technical exposure, skills, internships, projects, certifications, placement training, and extracurricular activities.



The project follows an end-to-end Machine Learning workflow, starting from data exploration and preprocessing to training multiple classification algorithms, evaluating their performance, and selecting the best-performing model.



\---



\## 📌 Project Overview



Student placement outcomes can depend on several academic, technical, and skill-based factors.



The objective of this project is to analyze these factors and build a Machine Learning classification model capable of predicting a student's \*\*Placement Status\*\*.



The project includes:



\- Exploratory Data Analysis (EDA)

\- Data Cleaning and Preprocessing

\- Categorical Data Encoding

\- Feature and Target Separation

\- Train-Test Split

\- Feature Scaling

\- Machine Learning Model Training

\- Model Evaluation

\- Model Comparison

\- Final Model Selection

\- Saving the Trained Model

\- Saving the Feature Scaler



\---



\## 📊 Dataset



The dataset contains \*\*10,000 student records\*\* with academic, technical, and skill-related information.



\### Input Features



The following features are used for predicting student placement:



| Feature | Description |

|---|---|

| CGPA | Student's academic CGPA |

| Internships | Number of internships completed |

| Projects | Number of projects completed |

| Workshops/Certifications | Number of workshops or certifications completed |

| AptitudeTestScore | Student's aptitude test performance |

| SoftSkillsRating | Rating of communication and soft skills |

| ExtracurricularActivities | Participation in extracurricular activities |

| PlacementTraining | Whether the student attended placement training |

| SSC\_Marks | Secondary School academic marks |

| HSC\_Marks | Higher Secondary School academic marks |



\### Target Variable



The target variable is:



\*\*PlacementStatus\*\*



After preprocessing:



\- `0` → Not Placed

\- `1` → Placed



\---



\## 🔍 Exploratory Data Analysis



Exploratory Data Analysis was performed to understand the dataset and identify relationships between different features and student placement outcomes.



The analysis included:



\- Dataset shape and structure

\- Column information

\- Data types

\- Statistical summary

\- Missing value analysis

\- Placement status distribution

\- CGPA analysis

\- Internship analysis

\- Project analysis

\- Workshops and certifications analysis

\- Aptitude test score analysis

\- Soft skills analysis

\- Extracurricular activities analysis

\- Placement training analysis

\- SSC marks analysis

\- HSC marks analysis

\- Correlation analysis



A correlation heatmap was also used to understand the relationships between numerical features and placement status.



\---



\## ⚙️ Data Preprocessing



Before training the Machine Learning models, the dataset was prepared for model training.



The preprocessing stage included:



\### 1. Removing Unnecessary Features



`StudentID` was removed because it is only an identifier and does not provide useful information for predicting placement.



\### 2. Checking Missing Values



The dataset was checked for missing values before model training.



\### 3. Encoding Categorical Variables



Categorical variables such as:



\- ExtracurricularActivities

\- PlacementTraining

\- PlacementStatus



were converted into numerical representations suitable for Machine Learning algorithms.



\### 4. Feature and Target Separation



The dataset was separated into:



\- `X` → Input features

\- `y` → PlacementStatus target



The final feature matrix contained:



```text

X shape: (10000, 10)

```



The target contained:



```text

y shape: (10000,)

```



\### 5. Train-Test Split



The dataset was divided using an \*\*80:20 train-test split\*\*.



```text

Training Data: 8000 students

Testing Data: 2000 students

```



Stratified splitting was used to preserve the placement class distribution.



\### 6. Feature Scaling



Numerical features were standardized using:



\*\*StandardScaler\*\*



The scaler was fitted using the training data and then applied to the testing data.



\---



\## 🤖 Machine Learning Models



Five classification algorithms were trained and evaluated.



\### 1. Logistic Regression



Logistic Regression was used as a classification model for predicting whether a student would be placed.



\*\*Accuracy: 80.85%\*\*



\---



\### 2. Decision Tree Classifier



Decision Tree creates decision rules based on the input features to classify students.



\*\*Accuracy: 72.20%\*\*



\---



\### 3. Random Forest Classifier



Random Forest combines multiple Decision Trees to produce more stable predictions.



\*\*Accuracy: 78.75%\*\*



\---



\### 4. K-Nearest Neighbors (KNN)



KNN predicts placement status based on similar students in the feature space.



The model was trained using:



```text

n\_neighbors = 5

```



\*\*Accuracy: 77.65%\*\*



\---



\### 5. Support Vector Machine (SVM)



SVM finds a decision boundary that separates placed and not-placed students.



\*\*Accuracy: 80.10%\*\*



\---



\## 📈 Model Comparison



| Machine Learning Model | Accuracy |

|---|---:|

| Logistic Regression | \*\*80.85%\*\* |

| Support Vector Machine | 80.10% |

| Random Forest | 78.75% |

| K-Nearest Neighbors | 77.65% |

| Decision Tree | 72.20% |



Among all five algorithms, \*\*Logistic Regression achieved the highest test accuracy of 80.85%\*\*.



\---



\## 🏆 Final Model Selection



After evaluating all five models, \*\*Logistic Regression\*\* was selected as the final Machine Learning model.



\### Final Accuracy



\*\*80.85%\*\*



The model also demonstrated good performance across:



\- Precision

\- Recall

\- F1-score

\- Confusion Matrix



Therefore, Logistic Regression was selected as the final model for predicting student placement status.



\---



\## 📊 Model Evaluation



Each Machine Learning model was evaluated using multiple classification metrics.



\### Accuracy



Measures the overall percentage of predictions that were correct.



\### Precision



Measures how many students predicted as belonging to a class actually belonged to that class.



\### Recall



Measures how effectively the model identified students belonging to each class.



\### F1-Score



Provides a balance between Precision and Recall.



\### Confusion Matrix



Shows the number of:



\- True Positives

\- True Negatives

\- False Positives

\- False Negatives



\### Classification Report



The classification report was used to compare:



\- Precision

\- Recall

\- F1-score

\- Support



for both placement classes.



\---



\## 💾 Saved Model



After comparing the models, the final Logistic Regression model was saved using \*\*Joblib\*\*.



```text

models/placement\_model.pkl

```



The fitted StandardScaler was also saved:



```text

models/scaler.pkl

```



Saving these objects allows the trained model to make predictions on new student data without retraining it every time.



\---



\## 📁 Project Structure



```text

Student-Placement-Prediction/

│

├── data/

│   └── placementdata.csv

│

├── models/

│   ├── placement\_model.pkl

│   └── scaler.pkl

│

├── notebooks/

│   ├── 01\_data\_exploration.ipynb

│   ├── 02\_data\_preprocessing.ipynb

│   └── 03\_model\_training.ipynb

│

├── .gitignore

│

└── README.md

```



\---



\## 🛠️ Technologies Used



\### Programming Language



\- Python



\### Data Analysis



\- Pandas

\- NumPy



\### Data Visualization



\- Matplotlib

\- Seaborn



\### Machine Learning



\- Scikit-learn



\### Model Saving



\- Joblib



\### Development Environment



\- JupyterLab

\- Anaconda



\### Version Control



\- Git

\- GitHub



\---



\## 🔄 Machine Learning Workflow



The complete project workflow is:



```text

Student Dataset

&#x20;     ↓

Data Exploration

&#x20;     ↓

Exploratory Data Analysis

&#x20;     ↓

Data Preprocessing

&#x20;     ↓

Categorical Encoding

&#x20;     ↓

Feature / Target Separation

&#x20;     ↓

Train-Test Split

&#x20;     ↓

Feature Scaling

&#x20;     ↓

Model Training

&#x20;     ↓

Model Evaluation

&#x20;     ↓

Model Comparison

&#x20;     ↓

Best Model Selection

&#x20;     ↓

Logistic Regression

&#x20;     ↓

Save Model + Scaler

&#x20;     ↓

Placement Prediction

```



\---



\## 🚀 Future Improvements



The project can be extended with:



\- Hyperparameter tuning

\- Cross-validation

\- Feature engineering

\- Feature importance analysis

\- ROC-AUC evaluation

\- Prediction interface

\- Flask or FastAPI backend

\- Interactive web application

\- Deployment of the trained model

\- Real-time student placement prediction



\---



\---



\## 👩‍💻 Author



\*\*Sneha Gupta\*\*



B.Tech Computer Science \& Engineering  

\*\*2nd Year Student\*\*  

\*\*BML Munjal University\*\*



\---



⭐ If you find this project useful, consider giving the repository a star!

