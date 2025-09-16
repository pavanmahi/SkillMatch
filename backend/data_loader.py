import pandas as pd
from typing import List, Dict
import ast
import os

def load_kaggle_job_dataset(csv_path: str) -> pd.DataFrame:
    """
    Load the Kaggle job dataset into a pandas DataFrame.
    Args:
        csv_path (str): Path to the Kaggle CSV file.
    Returns:
        pd.DataFrame: Loaded dataset.
    """
    return pd.read_csv(csv_path)

def load_job_skill_mapping(csv_path: str = os.path.join("data", "Job-Skill-Mapping.csv")) -> pd.DataFrame:
    """
    Load the Job-Skill-Mapping dataset into a pandas DataFrame.
    Args:
        csv_path (str): Path to the Job-Skill-Mapping CSV file.
    Returns:
        pd.DataFrame: Loaded dataset.
    """
    if not os.path.exists(csv_path):
        print(f"Warning: Job-Skill-Mapping file not found at {csv_path}")
        return pd.DataFrame()
    return pd.read_csv(csv_path)

def extract_job_skill_mappings(df: pd.DataFrame) -> List[Dict[str, List[str]]]:
    """
    Extract job-skill mappings from the Kaggle DataFrame.
    Args:
        df (pd.DataFrame): Kaggle job dataset.
    Returns:
        List[Dict[str, List[str]]]: List of job-skill mappings.
    """
    # Check if this is the new Job-Skill-Mapping format
    if 'Job Role' in df.columns and 'Core Skills' in df.columns:
        return extract_job_skill_mappings_from_new_format(df)
    
    # Original Kaggle dataset format
    mappings = []
    for _, row in df.iterrows():
        job = row.get('job_title')
        skills = row.get('job_skill_set')
        if isinstance(skills, str):
            try:
                skills_list = ast.literal_eval(skills)
                if not isinstance(skills_list, list):
                    skills_list = []
            except Exception:
                skills_list = []
        else:
            skills_list = []
        if job and skills_list:
            mappings.append({'job': job, 'skills': skills_list})
    return mappings

def extract_job_skill_mappings_from_new_format(df: pd.DataFrame) -> List[Dict[str, List[str]]]:
    """
    Extract job-skill mappings from the new Job-Skill-Mapping CSV format.
    Args:
        df (pd.DataFrame): Job-Skill-Mapping dataset.
    Returns:
        List[Dict[str, List[str]]]: List of job-skill mappings.
    """
    mappings = []
    for _, row in df.iterrows():
        job = row.get('Job Role')
        domain = row.get('Domain', '')
        skills_str = row.get('Core Skills', '')
        
        if job and skills_str:
            # Parse skills from the comma-separated string with potential parentheses
            # Example: "Programming Languages (Python, Java), Data Structures"
            skills_list = []
            # Split by commas outside parentheses
            parts = []
            current = ""
            in_parentheses = False
            
            for char in skills_str:
                if char == '(' and not in_parentheses:
                    in_parentheses = True
                    current += char
                elif char == ')' and in_parentheses:
                    in_parentheses = False
                    current += char
                elif char == ',' and not in_parentheses:
                    parts.append(current.strip())
                    current = ""
                else:
                    current += char
            
            if current.strip():
                parts.append(current.strip())
            
            # Clean up and add to skills list
            for part in parts:
                skills_list.append(part.strip())
            
            mappings.append({
                'job': job,
                'domain': domain,
                'skills': skills_list
            })
    
    return mappings

if __name__ == "__main__":
    csv_path = os.path.join("data", "all_job_post.csv")
    df = load_kaggle_job_dataset(csv_path)
    print("Sample rows from Kaggle job dataset:")
    print(df.head())
    print("\nSample job-skill mappings:")
    mappings = extract_job_skill_mappings(df)
    for mapping in mappings[:5]:
        print(mapping)
