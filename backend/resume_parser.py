"""
Resume Parsing Module for SkillMatch

This module provides functionality to extract skills from PDF resumes.
It uses a simple keyword-based approach with a predefined list of common skills.
"""
import os
import re
from typing import List
import PyPDF2

# Predefined list of common skills to look for in resumes
COMMON_SKILLS = [
    # Programming Languages
    "Python", "Java", "JavaScript", "C++", "C#", "Ruby", "PHP", "Swift", "Kotlin", "Go",
    "Rust", "TypeScript", "Scala", "Perl", "Shell", "SQL", "R", "MATLAB", "Objective-C",
    # Grouped Programming Concepts
    "Data Structures", "Algorithms", "Data Structures and Algorithms", "Data Structures & Algorithms",
    # Web Development
    "HTML", "CSS", "React", "Angular", "Vue", "Node.js", "Express", "Django", "Flask",
    "Spring", "ASP.NET", "jQuery", "Bootstrap", "Sass", "Less", "Webpack", "Babel",
    # Frameworks & Libraries
    "Scikit-learn", "TensorFlow", "Keras", "Pandas", "NumPy", "Matplotlib", "BeautifulSoup",
    # Data Science & Analytics
    "Machine Learning", "Deep Learning", "Data Analysis", "Data Visualization",
    "Statistics", "SciPy", "NLP", "Computer Vision", "Big Data", "Hadoop", "Spark", "Tableau", "Power BI",
    # Databases & Tools
    "SQL", "MySQL", "PostgreSQL", "MongoDB", "SQLite", "Oracle", "SQL Server", "Redis",
    "Elasticsearch", "Cassandra", "DynamoDB", "Firebase", "Neo4j", "Vertex AI Studio", "Power BI", "Figma",
    # DevOps & Cloud
    "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Jenkins", "Git", "GitHub",
    "GitLab", "CI/CD", "Terraform", "Ansible", "Puppet", "Chef", "Prometheus", "Grafana",
    # Mobile Development
    "Android", "iOS", "React Native", "Flutter", "Xamarin", "Cordova", "Ionic",
    # Soft Skills
    "Communication", "Teamwork", "Problem Solving", "Critical Thinking", "Leadership",
    "Time Management", "Adaptability", "Creativity", "Emotional Intelligence",
    # Project Management
    "Agile", "Scrum", "Kanban", "Waterfall", "JIRA", "Trello", "Asana", "MS Project",
    "Risk Management", "Budgeting", "Stakeholder Management",
    # Human Resources
    "Recruitment", "Talent Acquisition", "Employee Relations", "Performance Management",
    "Compensation", "Benefits", "HRIS", "Onboarding", "Training", "Development",
    "Succession Planning", "Workforce Planning", "HR Analytics", "Employee Engagement",
    "Diversity & Inclusion", "Labor Relations", "Compliance", "HR Policies",
    "Payroll", "HR Strategy"
]



def extract_experience_from_pdf(pdf_path: str) -> str:
    """
    Extract experience section from a PDF resume.
    Args:
        pdf_path (str): Path to the PDF resume file.
    Returns:
        str: Extracted experience text.
    """
    text = extract_text_from_pdf(pdf_path)
    if not text:
        return ""

    experience_patterns = [
        re.compile(r"(work experience|experience|professional experience)\n([\s\S]*?)(education|skills|projects|$)", re.IGNORECASE),
        re.compile(r"(work experience|experience|professional experience):\n([\s\S]*?)(education|skills|projects|$)", re.IGNORECASE)
    ]

    for pattern in experience_patterns:
        match = pattern.search(text)
        if match:
            return match.group(2).strip()
    return "No experience section found."

def extract_skills_from_pdf(file_path: str) -> List[str]:
    """
    Extract skills from a PDF resume using keyword matching.
    Args:
        file_path (str): Path to the PDF resume file.
    Returns:
        List[str]: List of extracted skills.
    """
    try:
        if not os.path.isfile(file_path):
            raise FileNotFoundError(f"File not found: {file_path}")
            
        # Extract text from PDF
        text = extract_text_from_pdf(file_path)
        if not text:
            print("Warning: No text extracted from PDF")
            return []
            
        # Find skills in the text
        found_skills = []
        for skill in COMMON_SKILLS:
            # Use word boundary regex to match whole words only
            pattern = r'\b' + re.escape(skill) + r'\b'
            if re.search(pattern, text, re.IGNORECASE):
                found_skills.append(skill)
        # Additional logic to extract grouped/compound skills
        # Example: extract skills listed in grouped formats like 'Frameworks & Libraries: Scikit-learn, TensorFlow, Keras, Pandas, NumPy, Matplotlib, BeautifulSoup'
        grouped_patterns = [
            r'Frameworks & Libraries:([\w\s,\-&]+)',
            r'Databases & Tools:([\w\s,\-&]+)',
            r'Programming:([\w\s,\-&]+)',
            r'Computer Science Fundamentals:([\w\s,\-&]+)'
        ]
        for gp in grouped_patterns:
            matches = re.findall(gp, text, re.IGNORECASE)
            for match in matches:
                for item in re.split(r',|\band\b|\&|\-|/', match):
                    item = item.strip()
                    if item and item not in found_skills:
                        found_skills.append(item)
        return found_skills
    except Exception as e:
        print(f"Error extracting skills: {e}")
        return []
        
def extract_text_from_pdf(file_path: str) -> str:
    """
    Extract text content from a PDF file.
    Args:
        file_path (str): Path to the PDF file.
    Returns:
        str: Extracted text content.
    """
    try:
        with open(file_path, 'rb') as file:
            reader = PyPDF2.PdfReader(file)
            text = ""
            for page in reader.pages:
                text += page.extract_text() or ""
            return text
    except Exception as e:
        print(f"Error extracting text from PDF: {e}")
        return ""
