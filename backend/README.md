# Backend (Python Flask Application)

This directory contains the backend Flask application for the SkillMatch project.
It handles resume parsing, skill gap analysis, AI-powered career analysis, and serves as an API for the frontend.

## Project Structure

```
backend/
├── data/
│   ├── all_job_post.csv
│   └── Job-Skill-Mapping.csv
├── __pycache__/
├── data_loader.py
├── job_keyword_mapper.py
├── pipeline.py
├── recommendation_engine.py
├── requirements.txt
├── resume_parser.py
├── skill_gap.py
├── skill_keyword_mapper.py
└── README.md
```

## Setup

1.  **Navigate to the backend directory:**

    ```bash
    cd backend
    ```

2.  **Create and activate a virtual environment (recommended):**

    ```bash
    python -m venv venv
    .\venv\Scripts\activate
    ```

3.  **Install dependencies:**

    ```bash
    pip install -r requirements.txt
    ```

4.  **Set up environment variables:**

    Create a `.env` file in the `backend` directory with the following content:

    ```dotenv
    GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
    ```

    Replace `YOUR_GEMINI_API_KEY` with your actual Google Gemini API key. You can obtain one from the [Google AI Studio](https://ai.google.dev/).

## Running the Application

1.  **Ensure your virtual environment is activated.**

2.  **Run the Flask application:**

    ```bash
    flask run
    ```

    The backend server will typically run on `http://127.0.0.1:5000`.

## API Endpoints

*   **`/analyze_resume` (POST)**: Upload a resume (PDF) and a job title to get a comprehensive skill analysis.
    *   **Request Body (FormData):**
        *   `resume`: PDF file of the resume.
        *   `job_title`: String representing the target job role.

## Data

*   `backend/data/all_job_post.csv`: Contains a dataset of job postings.
*   `backend/data/Job-Skill-Mapping.csv`: Contains mappings of job roles to core skills.

## Contributing

See the main `README.md` in the project root for general contributing guidelines.