from typing import List, Dict
from skill_keyword_mapper import map_user_skills_to_job_skills

def analyze_skill_gap(user_skills: List[str], job_skills: List[str]) -> Dict[str, List[str]]:
    """
    Compare user's skills with job's required skills and return the gap and matches.
    Uses intelligent skill mapping to handle variations in skill names.
    
    Args:
        user_skills (List[str]): List of skills extracted from the user's resume.
        job_skills (List[str]): List of required skills for the job.
    Returns:
        Dict[str, List[str]]: Dictionary with 'missing_skills' and 'matched_skills'.
    """
    # Use the skill keyword mapper for intelligent skill matching
    result = map_user_skills_to_job_skills(user_skills, job_skills)
    
    # If no intelligent matches found, fall back to simple matching
    if not result['matched_skills'] and not result['missing_skills']:
        user_skills_set = set([s.strip().lower() for s in user_skills])
        job_skills_set = set([s.strip().lower() for s in job_skills])
        matched_skills = list(user_skills_set & job_skills_set)
        missing_skills = list(job_skills_set - user_skills_set)
        result = {
            'matched_skills': matched_skills,
            'missing_skills': missing_skills
        }
    
    return result

if __name__ == "__main__":
    # Example usage
    user_skills = ['communication', 'payroll processing', 'leadership', 'problem solving']
    job_skills = ['communication', 'payroll processing', 'analytical skills', 'employee relations', 'leadership']
    result = analyze_skill_gap(user_skills, job_skills)
    print("Matched skills:", result['matched_skills'])
    print("Missing skills:", result['missing_skills'])
