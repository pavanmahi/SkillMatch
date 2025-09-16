from typing import List, Dict
import pandas as pd
import os

# Fallback mocked database of learning resources for demonstration
FALLBACK_RESOURCES = {
    'communication': ['Effective Communication - Coursera', 'Business Communication - Udemy'],
    'payroll processing': ['Payroll Management - LinkedIn Learning'],
    'analytical skills': ['Data Analysis with Excel - Coursera'],
    'employee relations': ['Employee Relations Fundamentals - edX'],
    'leadership': ['Leadership Skills - Coursera', 'Leading Teams - Udemy'],
    'problem solving': ['Creative Problem Solving - Coursera'],
}

def load_learning_resources(csv_path: str = os.path.join("data", "SkillMatch-Resources.csv")) -> Dict[str, List[Dict]]:
    """
    Load learning resources from CSV file.
    Args:
        csv_path (str): Path to the SkillMatch-Resources CSV file.
    Returns:
        Dict[str, List[Dict]]: Mapping from skill name to list of resource dictionaries.
    """
    resources_dict = {}
    
    if not os.path.exists(csv_path):
        print(f"Warning: Learning resources file not found at {csv_path}")
        print("Using fallback resource database.")
        return {k: [{'name': r} for r in v] for k, v in FALLBACK_RESOURCES.items()}
    
    try:
        df = pd.read_csv(csv_path)
        for _, row in df.iterrows():
            skill_name = row.get('Skill Name')
            
            # Skip empty skill names (these are additional resources for the previous skill)
            if pd.isna(skill_name) or skill_name == '':
                continue
                
            resource_name = row.get('Resource Name')
            resource_type = row.get('Resource Type', '')
            source = row.get('Source', '')
            url = row.get('URL', '')
            
            if skill_name and resource_name:
                skill_key = skill_name.strip().lower()
                
                if skill_key not in resources_dict:
                    resources_dict[skill_key] = []
                    
                resources_dict[skill_key].append({
                    'name': resource_name,
                    'type': resource_type,
                    'source': source,
                    'url': url
                })
        
        return resources_dict
    except Exception as e:
        print(f"Error loading learning resources: {e}")
        print("Using fallback resource database.")
        return {k: [{'name': r} for r in v] for k, v in FALLBACK_RESOURCES.items()}

# Load resources at module import time
LEARNING_RESOURCES = load_learning_resources()

def recommend_learning_resources(missing_skills: List[str]) -> Dict[str, List[Dict]]:
    """
    Recommend learning resources for each missing skill.
    Args:
        missing_skills (List[str]): List of missing skills.
    Returns:
        List[Dict]: A list of recommended resource dictionaries, each including the skill it's for.
    """
    recommendations = {}
    
    for skill in missing_skills:
        key = skill.strip().lower()
        resources = []
        
        if key in LEARNING_RESOURCES:
            resources = LEARNING_RESOURCES[key]
        else:
            # Try partial match
            for resource_key in LEARNING_RESOURCES.keys():
                if key in resource_key or resource_key in key:
                    resources = LEARNING_RESOURCES[resource_key]
                    break
            
            if not resources:
                resources = [{
                    'name': f"No resource found for '{skill}' (add to database)",
                    'type': '', 'source': '', 'url': ''
                }]
        
        recommendations[skill] = resources
    
    return recommendations

if __name__ == "__main__":
    missing_skills = ['analytical skills', 'employee relations', 'leadership']
    recs = recommend_learning_resources(missing_skills)
    for skill, resources in recs.items():
        print(f"Skill: {skill}")
        for res in resources:
            print(f"  - {res}")
