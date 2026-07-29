from fastapi import FastAPI
from pydantic import BaseModel, Field
import pandas as pd
import joblib
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware


# Create FastAPI application
app = FastAPI(
    title="Student Placement Prediction API",
    description="API for predicting student placement using Machine Learning",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Load trained ML pipeline
BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "models" / "final_placement_pipeline.pkl"

model = joblib.load(MODEL_PATH)

print("Placement prediction model loaded successfully!")


# Student input schema with validation
class StudentData(BaseModel):

    CGPA: float = Field(
        ge=0,
        le=10,
        description="Student CGPA"
    )

    Internships: int = Field(
        ge=0,
        description="Number of internships"
    )

    Projects: int = Field(
        ge=0,
        description="Number of projects"
    )

    Workshops_Certifications: int = Field(
        ge=0,
        description="Number of workshops or certifications"
    )

    AptitudeTestScore: int = Field(
        ge=0,
        le=100,
        description="Aptitude test score"
    )

    SoftSkillsRating: float = Field(
        ge=0,
        le=5,
        description="Soft skills rating"
    )

    ExtracurricularActivities: int = Field(
        ge=0,
        le=1,
        description="0 = No, 1 = Yes"
    )

    PlacementTraining: int = Field(
        ge=0,
        le=1,
        description="0 = No, 1 = Yes"
    )

    SSC_Marks: int = Field(
        ge=0,
        le=100,
        description="SSC marks percentage"
    )

    HSC_Marks: int = Field(
        ge=0,
        le=100,
        description="HSC marks percentage"
    )


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Student Placement Prediction API is running"
    }


# Placement prediction endpoint
@app.post("/predict")
def predict_placement(student: StudentData):
    try:
        input_data = pd.DataFrame([{
            "CGPA": student.CGPA,
            "Internships": student.Internships,
            "Projects": student.Projects,
            "Workshops/Certifications": student.Workshops_Certifications,
            "AptitudeTestScore": student.AptitudeTestScore,
            "SoftSkillsRating": student.SoftSkillsRating,
            "ExtracurricularActivities": student.ExtracurricularActivities,
            "PlacementTraining": student.PlacementTraining,
            "SSC_Marks": student.SSC_Marks,
            "HSC_Marks": student.HSC_Marks
        }])

        prediction = model.predict(input_data)[0]
        probability = model.predict_proba(input_data)[0][1]

        result = "Placed" if prediction == 1 else "Not Placed"

        return {
            "prediction": result,
            "placement_probability": round(float(probability) * 100, 2)
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(e)}"
        )