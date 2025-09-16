from resume_parser import extract_skills_from_pdf, extract_experience_from_pdf
from data_loader import load_kaggle_job_dataset, extract_job_skill_mappings, load_job_skill_mapping
from skill_gap import analyze_skill_gap
from recommendation_engine import recommend_learning_resources
from job_keyword_mapper import find_matching_job_title
from google.generativeai.types import HarmCategory, HarmBlockThreshold
from dotenv import load_dotenv
import os
import json
from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai

# Load environment variables
load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Flask app setup
app = Flask(__name__)
CORS(app)

# Configure Gemini
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

def generate_gemini_analysis(job_role, job_description, user_skills, matched_skills, missing_skills, user_experience):
    """Generate a structured career analysis using Gemini AI."""
    if not GEMINI_API_KEY:
        return {
            "overall_fit": "Unknown",
            "fit_percentage": 0,
            "key_strengths": ["Unable to analyze - API key not configured"],
            "areas_for_improvement": ["Configure Gemini API key"],
            "skill_recommendations": ["Set up proper API credentials"],
            "career_advice": "Please configure your Gemini API key to get detailed career analysis.",
            "next_steps": ["Contact administrator for API setup"]
        }

    model = genai.GenerativeModel('gemini-2.5-flash')
    
    # Calculate basic metrics for context
    total_skills_required = len(missing_skills) + len(matched_skills)
    match_percentage = (len(matched_skills) / total_skills_required * 100) if total_skills_required > 0 else 0
    
    prompt = f"""You are an AI career consultant. Analyze the candidate's profile against the job requirements and provide a structured JSON response.

Job Role: {job_role}
Job Description: {job_description[:500]}...  
Candidate's Skills: {', '.join(user_skills)}
Skills Matching Job Requirements: {', '.join(matched_skills)}
Skills Missing for Job: {', '.join(missing_skills)}
Current Match Percentage: {match_percentage:.1f}%
Candidate's Experience: {user_experience[:300]}...

Please provide your analysis in the following JSON format (return ONLY valid JSON, no other text):

{{
  "overall_fit": "Excellent|Good|Moderate|Needs Improvement",
  "fit_percentage": number between 0-100,
  "key_strengths": [
    "List 3-4 specific strengths from their skills and experience",
    "Be specific about technologies and capabilities"
  ],
  "areas_for_improvement": [
    "List 3-4 specific areas where they need to improve",
    "Focus on missing critical skills"
  ],
  "skill_recommendations": [
    "List 4-6 specific skills they should prioritize learning",
    "Include tools, technologies, or methodologies"
  ],
  "career_advice": "2-3 sentences of actionable career advice tailored to their background and the role",
  "next_steps": [
    "List 3-4 concrete next steps they should take",
    "Make them specific and actionable"
  ]
}}

Focus on being concise, specific, and actionable. Each array item should be a clear, single point."""

    try:
        response = model.generate_content(
            prompt,
            safety_settings={
                HarmCategory.HARM_CATEGORY_HATE_SPEECH: HarmBlockThreshold.BLOCK_NONE,
                HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT: HarmBlockThreshold.BLOCK_NONE,
                HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT: HarmBlockThreshold.BLOCK_NONE,
                HarmCategory.HARM_CATEGORY_HARASSMENT: HarmBlockThreshold.BLOCK_NONE,
            }
        )
        
        # Clean the response text and parse JSON
        response_text = response.text.strip()
        
        # Remove any potential markdown formatting
        if response_text.startswith('```json'):
            response_text = response_text[7:]
        if response_text.endswith('```'):
            response_text = response_text[:-3]
        response_text = response_text.strip()
        
        try:
            analysis_data = json.loads(response_text)
            
            # Validate the structure and provide defaults if needed
            required_fields = {
                "overall_fit": "Moderate",
                "fit_percentage": match_percentage,
                "key_strengths": ["Analysis in progress"],
                "areas_for_improvement": ["Detailed analysis pending"],
                "skill_recommendations": ["Recommendations being generated"],
                "career_advice": "Detailed career advice is being prepared based on your profile.",
                "next_steps": ["Analysis in progress"]
            }
            
            # Ensure all required fields exist
            for field, default in required_fields.items():
                if field not in analysis_data:
                    analysis_data[field] = default
            
            # Ensure fit_percentage is within valid range
            if not isinstance(analysis_data["fit_percentage"], (int, float)) or analysis_data["fit_percentage"] < 0:
                analysis_data["fit_percentage"] = match_percentage
            
            return analysis_data
            
        except json.JSONDecodeError as e:
            print(f"JSON parsing error: {e}")
            print(f"Raw response: {response_text}")
            
            # Fallback to structured analysis based on match percentage
            return generate_fallback_analysis(job_role, match_percentage, matched_skills, missing_skills, user_skills)
            
    except Exception as e:
        print(f"Error generating AI analysis: {e}")
        return generate_fallback_analysis(job_role, match_percentage, matched_skills, missing_skills, user_skills)


def generate_fallback_analysis(job_role, match_percentage, matched_skills, missing_skills, user_skills):
    """Generate a fallback structured analysis when Gemini API fails."""
    
    # Determine overall fit based on match percentage
    if match_percentage >= 80:
        overall_fit = "Excellent"
        advice = f"You're well-qualified for the {job_role} position. Focus on the few remaining skills to achieve perfect alignment."
    elif match_percentage >= 60:
        overall_fit = "Good"
        advice = f"You have a solid foundation for the {job_role} role. Developing the missing skills will significantly strengthen your profile."
    elif match_percentage >= 40:
        overall_fit = "Moderate"
        advice = f"You have some relevant skills for {job_role}, but significant skill development is needed to be competitive."
    else:
        overall_fit = "Needs Improvement"
        advice = f"Consider substantial skill development and possibly gaining more experience before targeting {job_role} positions."
    
    # Generate key strengths
    key_strengths = []
    if matched_skills:
        key_strengths.append(f"Proficiency in {', '.join(matched_skills[:3])}")
        if len(matched_skills) > 3:
            key_strengths.append(f"Additional experience with {', '.join(matched_skills[3:6])}")
    if len(user_skills) > len(matched_skills):
        key_strengths.append("Diverse technical background with transferable skills")
    if not key_strengths:
        key_strengths = ["Willingness to learn and adapt to role requirements"]
    
    # Generate areas for improvement
    areas_for_improvement = []
    if missing_skills:
        areas_for_improvement.extend([f"Develop expertise in {skill}" for skill in missing_skills[:4]])
    if not areas_for_improvement:
        areas_for_improvement = ["Strengthen alignment with specific job requirements"]
    
    # Generate skill recommendations
    skill_recommendations = missing_skills[:6] if missing_skills else ["Consult job description for specific requirements"]
    
    # Generate next steps
    next_steps = [
        f"Focus on learning the top 3 missing skills: {', '.join(missing_skills[:3])}" if missing_skills else "Review job requirements carefully",
        "Build projects demonstrating relevant skills",
        "Consider relevant certifications or courses",
        "Update resume to highlight matching skills"
    ]
    
    return {
        "overall_fit": overall_fit,
        "fit_percentage": round(match_percentage, 1),
        "key_strengths": key_strengths[:4],
        "areas_for_improvement": areas_for_improvement[:4],
        "skill_recommendations": skill_recommendations,
        "career_advice": advice,
        "next_steps": next_steps[:4]
    }


def run_skillmatch_pipeline(resume_path: str, job_title: str, use_new_data: bool = True):
    """
    Full SkillMatch pipeline: parse resume, select job by title, analyze skill gap, recommend resources.
    """
    # Step 1: Extract user skills and experience from resume
    user_skills = extract_skills_from_pdf(resume_path)
    print(f"Extracted user skills: {user_skills}")

    user_experience = extract_experience_from_pdf(resume_path)

    # Step 2: Load job dataset
    if use_new_data and os.path.exists(os.path.join("data", "Job-Skill-Mapping.csv")):
        print("Using new Job-Skill-Mapping data format")
        df = load_job_skill_mapping()
    else:
        print("Using original Kaggle job dataset")
        df = load_kaggle_job_dataset(os.path.join("data", "all_job_post.csv"))

    job_mappings = extract_job_skill_mappings(df)
    if not job_mappings:
        raise ValueError("No job mappings found in dataset.")

    available_job_titles = [job['job'] for job in job_mappings]

    # Step 3: Match job title
    matched_job_title = find_matching_job_title(job_title, available_job_titles)
    selected_job = None
    if matched_job_title:
        for job in job_mappings:
            if job['job'] == matched_job_title:
                selected_job = job
                break

    if not selected_job:
        print(f"\nJob title '{job_title}' not found in dataset.")
        print("\nAvailable job titles:")
        for job in job_mappings:
            print(f"- {job['job']}")
        return None

    job_description = selected_job.get('Job Description', '')

    # Step 4: Analyze skill gap
    gap_result = analyze_skill_gap(user_skills, selected_job['skills'])

    # Step 5: Recommend learning resources
    recommendations = recommend_learning_resources(gap_result['missing_skills'])

    # Step 6: Coverage calculation
    total_job_skills = len(selected_job['skills'])
    matched_skills_count = len(gap_result['matched_skills'])
    skill_coverage_score = (matched_skills_count / total_job_skills * 100) if total_job_skills > 0 else 0
    skill_match_percentage = skill_coverage_score

    # Step 7: Gemini AI analysis
    gemini_analysis = generate_gemini_analysis(
        job_role=job_title,
        job_description=job_description,
        user_skills=user_skills,
        matched_skills=gap_result['matched_skills'],
        missing_skills=gap_result['missing_skills'],
        user_experience=user_experience
    )

    # Final structured result
    result = {
        'user_skills': user_skills,
        'job_title': job_title,
        'job_required_skills': selected_job['skills'],
        'matched_skills': gap_result['matched_skills'],
        'missing_skills': gap_result['missing_skills'],
        'skill_coverage_score': skill_coverage_score,
        'skill_match_percentage': skill_match_percentage,
        'recommendations': recommendations,
        'user_experience': user_experience,
        'gemini_analysis': gemini_analysis
    }

    return result


@app.route('/analyze_resume', methods=['POST'])
def analyze_resume():
    if 'resume' not in request.files:
        return jsonify({'error': 'No resume file provided'}), 400
    if 'job_title' not in request.form:
        return jsonify({'error': 'No job title provided'}), 400

    resume_file = request.files['resume']
    job_title = request.form['job_title']

    if resume_file.filename == '':
        return jsonify({'error': 'No selected file'}), 400

    temp_resume_path = os.path.join('temp', resume_file.filename)
    os.makedirs('temp', exist_ok=True)
    resume_file.save(temp_resume_path)

    try:
        result = run_skillmatch_pipeline(temp_resume_path, job_title, use_new_data=True)
        if result:
            return jsonify(result), 200
        else:
            return jsonify({'error': 'Skill analysis failed or job title not found'}), 404
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': f'An unexpected error occurred: {str(e)}'}), 500
    finally:
        if os.path.exists(temp_resume_path):
            os.remove(temp_resume_path)


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description='SkillMatch Pipeline')
    parser.add_argument('--resume', type=str, default="sample_resume.pdf", help='Path to resume PDF')
    parser.add_argument('--job', type=str, help='Job title')
    parser.add_argument('--json', action='store_true', help='Output results as JSON')
    parser.add_argument('--mode', choices=['api', 'cli'], default='api', help='Run as API or CLI')
    args = parser.parse_args()

    if args.mode == "api":
        app.run(debug=True, host='0.0.0.0', port=5000)
    else:
        job_title = args.job if args.job else input("Enter the job title you are interested in: ")
        resume_path = args.resume
        if not os.path.isfile(resume_path):
            print(f"Resume file not found: {resume_path}\nPlease provide a valid PDF resume.")
        else:
            result = run_skillmatch_pipeline(resume_path, job_title, use_new_data=True)
            if args.json and result:
                print(json.dumps(result, indent=2))
            else:
                print(result)
