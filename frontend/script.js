const API_URL = "http://127.0.0.1:8001/predict";


// ==========================================
// THEME
// ==========================================

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const savedTheme = localStorage.getItem("placement-theme");

if (savedTheme) {
    document.body.classList.toggle(
        "dark",
        savedTheme === "dark"
    );
} else {
    const prefersDark =
        window.matchMedia("(prefers-color-scheme: dark)").matches;

    document.body.classList.toggle(
        "dark",
        prefersDark
    );
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const currentTheme =
        document.body.classList.contains("dark")
            ? "dark"
            : "light";

    localStorage.setItem(
        "placement-theme",
        currentTheme
    );

    updateThemeIcon();
});


function updateThemeIcon() {

    const dark =
        document.body.classList.contains("dark");

    themeIcon.textContent =
        dark ? "☀" : "☾";
}


// ==========================================
// FORM ELEMENTS
// ==========================================

const form =
    document.getElementById("predictionForm");

const button =
    document.getElementById("predictButton");

const buttonText =
    document.getElementById("buttonText");

const spinner =
    document.getElementById("spinner");

const errorMessage =
    document.getElementById("errorMessage");

const resultCard =
    document.getElementById("resultCard");

const predictionStatus =
    document.getElementById("predictionStatus");

const probabilityText =
    document.getElementById("probabilityText");

const probabilityBar =
    document.getElementById("probabilityBar");

const resultMessage =
    document.getElementById("resultMessage");

const resultBadge =
    document.getElementById("resultBadge");


// ==========================================
// FORM SUBMIT
// ==========================================

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    hideError();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }


    // Build request body exactly as FastAPI expects
    const data = {

        CGPA:
            Number(document.getElementById("cgpa").value),

        Internships:
            Number(document.getElementById("internships").value),

        Projects:
            Number(document.getElementById("projects").value),

        Workshops_Certifications:
            Number(document.getElementById("workshops").value),

        AptitudeTestScore:
            Number(document.getElementById("aptitude").value),

        SoftSkillsRating:
            Number(document.getElementById("softSkills").value),

        ExtracurricularActivities:
            Number(document.getElementById("extracurricular").value),

        PlacementTraining:
            Number(document.getElementById("training").value),

        SSC_Marks:
            Number(document.getElementById("ssc").value),

        HSC_Marks:
            Number(document.getElementById("hsc").value)
    };


    console.log("Sending data:", data);

    setLoading(true);


    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)
        });


        // Read backend response
        const result = await response.json();


        // If backend returns 4xx / 5xx
        if (!response.ok) {

            console.error(
                "Backend error:",
                result
            );

            throw new Error(
                result.detail
                    ? JSON.stringify(result.detail)
                    : "Prediction request failed"
            );
        }


        console.log(
            "Prediction response:",
            result
        );


        showResult(result);


    } catch (error) {

        console.error(
            "Prediction error:",
            error
        );

        showError(
            "Unable to generate a prediction. Please check that the FastAPI server is running on port 8001."
        );

    } finally {

        setLoading(false);

    }

});


// ==========================================
// SHOW RESULT
// ==========================================

function showResult(result) {

    const prediction =
        result.prediction;

    let probability =
        Number(result.placement_probability);


    if (Number.isNaN(probability)) {
        probability = 0;
    }


    /*
        Backend may return probability as:

        0.8542

        OR

        85.42
    */

    if (probability <= 1) {
        probability *= 100;
    }


    probability =
        Math.max(
            0,
            Math.min(100, probability)
        );


    // Prediction text
    predictionStatus.textContent =
        prediction;


    // Probability text
    probabilityText.textContent =
        `${probability.toFixed(2)}%`;


    // Show result card
    resultCard.classList.remove("hidden");


    // Reset probability bar
    probabilityBar.style.width = "0%";


    // Animate probability bar
    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            probabilityBar.style.width =
                `${probability}%`;

        });

    });


    // Determine placed / not placed
    const predictionText =
        String(prediction).toLowerCase();


    const placed =
        predictionText.includes("placed") &&
        !predictionText.includes("not");


    if (placed) {

        predictionStatus.style.color =
            "var(--success)";

        resultBadge.textContent =
            "Likely Placed";

        resultMessage.textContent =
            "The model indicates a strong likelihood of placement based on the provided student profile.";

    } else {

        predictionStatus.style.color =
            "var(--danger)";

        resultBadge.textContent =
            "Lower Likelihood";

        resultMessage.textContent =
            "The current student profile shows a lower placement likelihood based on the model prediction.";

    }


    resultCard.scrollIntoView({

        behavior: "smooth",

        block: "nearest"

    });

}


// ==========================================
// LOADING STATE
// ==========================================

function setLoading(isLoading) {

    button.disabled =
        isLoading;


    if (isLoading) {

        buttonText.textContent =
            "Analyzing...";

        spinner.classList.remove("hidden");

    } else {

        buttonText.textContent =
            "Predict Placement";

        spinner.classList.add("hidden");

    }

}


// ==========================================
// ERROR MESSAGE
// ==========================================

function showError(message) {

    errorMessage.textContent =
        message;

    errorMessage.classList.add("show");

}


function hideError() {

    errorMessage.textContent = "";

    errorMessage.classList.remove("show");

}