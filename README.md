# SkillMatch Project

This project provides a skill matching and analysis tool designed to help users identify their skill gaps based on job requirements and suggest relevant learning resources. It leverages Google Gemini AI for detailed analysis of resumes and job descriptions. The system recommends missing skill courses with direct links to learning platforms, and it comprises a Python-based backend for robust skill extraction, analysis, and recommendation, and a React frontend for an intuitive user experience and data visualization.

🔗 **Live Demo:** [Agri Intel Soil Classifier](https://skillmatch-s5yi.onrender.com)

## Project Structure

The project is organized into the following main directories:

- `backend/`: This directory houses all the Python-related code, including modules for data loading, resume parsing, skill matching logic, and the recommendation engine.
- `frontend/`: This directory contains the React application, responsible for the user interface, interaction, and displaying the skill analysis results.
- `docs/`: (To be created) This will contain comprehensive project documentation, including API specifications, architectural overview, and detailed explanations of algorithms used.
- `tests/`: (To be created) This directory will store all unit and integration tests for both the backend and frontend components to ensure code quality and reliability.

## Getting Started

To set up and run the SkillMatch project, follow these steps:

### Prerequisites

- Python 3.9+ (for the backend)
- Node.js and npm (for the frontend)

### Backend Setup

1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment (recommended):
   ```bash
   python -m venv venv
   .\venv\Scripts\activate
   ```
3. Install the required Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
   (Note: `requirements.txt` will be generated in a later step.)
4. Run the backend application:
   ```bash
   python pipeline.py # Or the appropriate entry point
   ```

### Frontend Setup

1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install the Node.js dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```

### Running the Application

Once both the backend and frontend servers are running, open your web browser and navigate to the address provided by the frontend development server (usually `http://localhost:3000`).

## Deployment

To deploy the application, follow these steps:

### Frontend Deployment

1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Build the optimized production assets:
   ```bash
   npm run build
   ```
3. The `build` folder is now ready to be deployed. You can serve it with a static server, for example, using `serve`:
   ```bash
   npm install -g serve
   serve -s build
   ```

### Backend Deployment

1. Ensure all required Python dependencies are installed:
   ```bash
   pip install -r requirements.txt
   ```
2. The backend can be deployed using a WSGI server (e.g., Gunicorn for production) or directly run if it's a simple script:
   ```bash
   python pipeline.py # Or your production entry point
   ```

## Usage

1. Upload your resume (PDF or DOCX format).
2. Enter the job role you are interested in.
3. The system will analyze your skills against the job requirements.
4. View your skill match score, identified skill gaps, and recommended resources to bridge those gaps.

## Contributing

Contributions are welcome! Please refer to the `CONTRIBUTING.md` (to be created) file for guidelines on how to contribute.

## License

This project is licensed under the MIT License. See the `LICENSE` (to be created) file for more details.
