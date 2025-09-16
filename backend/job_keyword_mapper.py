"""Job Keyword Mapper for SkillMatch Application

This module provides functionality to map various keyword variations of job titles
to their standardized versions in the Job-Skill-Mapping.csv dataset.
"""

def get_job_keyword_mappings():
    """
    Define mappings from various job title keywords to standardized job titles.
    
    Returns:
        dict: A dictionary mapping keywords to standardized job titles
    """
    # Define keyword mappings for common job titles
    # Format: 'keyword': 'standardized job title'
    return {
        # Software Engineering
        'sde': 'Software Engineer',
        'software developer': 'Software Engineer',
        'software engineer': 'Software Engineer',
        'software development engineer': 'Software Engineer',
        'programmer': 'Software Engineer',
        'coder': 'Software Engineer',
        'developer': 'Software Engineer',
        'backend developer': 'Software Engineer',
        'backend engineer': 'Software Engineer',
        'frontend developer': 'Software Engineer',
        'frontend engineer': 'Software Engineer',
        'java developer': 'Software Engineer',
        'python developer': 'Software Engineer',
        'javascript developer': 'Software Engineer',
        'c++ developer': 'Software Engineer',
        'c# developer': 'Software Engineer',
        'go developer': 'Software Engineer',
        'ruby developer': 'Software Engineer',
        'php developer': 'Software Engineer',
        'web developer': 'Software Engineer',
        'application developer': 'Software Engineer',
        'software development': 'Software Engineer',
        'coding': 'Software Engineer',
        'programming': 'Software Engineer',
        
        # Full-Stack Development
        'fullstack': 'Full-Stack Developer',
        'full stack': 'Full-Stack Developer',
        'full-stack': 'Full-Stack Developer',
        'full stack developer': 'Full-Stack Developer',
        'full-stack developer': 'Full-Stack Developer',
        'fullstack developer': 'Full-Stack Developer',
        'full stack engineer': 'Full-Stack Developer',
        'full-stack engineer': 'Full-Stack Developer',
        'fullstack engineer': 'Full-Stack Developer',
        'mern stack': 'Full-Stack Developer',
        'mean stack': 'Full-Stack Developer',
        'lamp stack': 'Full-Stack Developer',
        'web stack': 'Full-Stack Developer',
        
        # Embedded Systems Engineering
        'embedded': 'Embedded Systems Engineer',
        'embedded systems': 'Embedded Systems Engineer',
        'embedded engineer': 'Embedded Systems Engineer',
        'embedded systems engineer': 'Embedded Systems Engineer',
        'firmware engineer': 'Embedded Systems Engineer',
        'firmware developer': 'Embedded Systems Engineer',
        'embedded software': 'Embedded Systems Engineer',
        'embedded developer': 'Embedded Systems Engineer',
        'iot developer': 'Embedded Systems Engineer',
        'iot engineer': 'Embedded Systems Engineer',
        'hardware engineer': 'Embedded Systems Engineer',
        'microcontroller': 'Embedded Systems Engineer',
        'real-time systems': 'Embedded Systems Engineer',
        
        # Data Science
        'data scientist': 'Data Scientist',
        'data science': 'Data Scientist',
        'data analyst': 'Data Scientist',
        'business analyst': 'Data Scientist',
        'analytics engineer': 'Data Scientist',
        'statistical analyst': 'Data Scientist',
        'research scientist': 'Data Scientist',
        'quantitative analyst': 'Data Scientist',
        'data mining': 'Data Scientist',
        'predictive modeling': 'Data Scientist',
        'business intelligence': 'Data Scientist',
        'bi analyst': 'Data Scientist',
        
        # AI Engineering
        'ai engineer': 'AI Engineer',
        'ai': 'AI Engineer',
        'artificial intelligence': 'AI Engineer',
        'artificial intelligence engineer': 'AI Engineer',
        'ai developer': 'AI Engineer',
        'ai researcher': 'AI Engineer',
        'ai specialist': 'AI Engineer',
        'deep learning': 'AI Engineer',
        'neural networks': 'AI Engineer',
        'computer vision': 'AI Engineer',
        
        # NLP Engineering
        'nlp': 'NLP Engineer',
        'nlp engineer': 'NLP Engineer',
        'natural language processing': 'NLP Engineer',
        'natural language processing engineer': 'NLP Engineer',
        'computational linguist': 'NLP Engineer',
        'language ai': 'NLP Engineer',
        'text analytics': 'NLP Engineer',
        'speech recognition': 'NLP Engineer',
        'language model': 'NLP Engineer',
        'chatbot developer': 'NLP Engineer',
        'nlp developer': 'NLP Engineer',
        
        # Cloud DevOps Engineering
        'devops': 'Cloud DevOps Engineer',
        'devops engineer': 'Cloud DevOps Engineer',
        'cloud engineer': 'Cloud DevOps Engineer',
        'cloud developer': 'Cloud DevOps Engineer',
        'site reliability engineer': 'Cloud DevOps Engineer',
        'sre': 'Cloud DevOps Engineer',
        'infrastructure engineer': 'Cloud DevOps Engineer',
        'ci/cd': 'Cloud DevOps Engineer',
        'continuous integration': 'Cloud DevOps Engineer',
        'continuous deployment': 'Cloud DevOps Engineer',
        'automation engineer': 'Cloud DevOps Engineer',
        'platform engineer': 'Cloud DevOps Engineer',
        'systems engineer': 'Cloud DevOps Engineer',
        'operations engineer': 'Cloud DevOps Engineer',
        
        # Cloud Architecture
        'cloud architect': 'Cloud Architect',
        'solutions architect': 'Cloud Architect',
        'aws architect': 'Cloud Architect',
        'azure architect': 'Cloud Architect',
        'gcp architect': 'Cloud Architect',
        'cloud infrastructure architect': 'Cloud Architect',
        'enterprise architect': 'Cloud Architect',
        'technical architect': 'Cloud Architect',
        'system architect': 'Cloud Architect',
        'infrastructure architect': 'Cloud Architect',
        'cloud solution architect': 'Cloud Architect',
        'cloud computing architect': 'Cloud Architect',
        
        # UI/UX Design
        'ui': 'UI/UX Designer',
        'ux': 'UI/UX Designer',
        'ui/ux': 'UI/UX Designer',
        'ui designer': 'UI/UX Designer',
        'ux designer': 'UI/UX Designer',
        'ui/ux designer': 'UI/UX Designer',
        'user interface designer': 'UI/UX Designer',
        'user experience designer': 'UI/UX Designer',
        'interaction designer': 'UI/UX Designer',
        'product designer': 'UI/UX Designer',
        'web designer': 'UI/UX Designer',
        'visual designer': 'UI/UX Designer',
        'interface designer': 'UI/UX Designer',
        'experience designer': 'UI/UX Designer',
        
        # Product Management
        'product manager': 'Product Manager',
        'product management': 'Product Manager',
        'product owner': 'Product Manager',
        'program manager': 'Product Manager',
        'technical product manager': 'Product Manager',
        'digital product manager': 'Product Manager',
        'product lead': 'Product Manager',
        'product specialist': 'Product Manager',
        'scrum master': 'Product Manager',
        'agile coach': 'Product Manager',
        'project manager': 'Product Manager',
        
        # Mobile App Development
        'mobile': 'Mobile App Developer',
        'mobile developer': 'Mobile App Developer',
        'mobile app developer': 'Mobile App Developer',
        'ios developer': 'Mobile App Developer',
        'android developer': 'Mobile App Developer',
        'ios engineer': 'Mobile App Developer',
        'android engineer': 'Mobile App Developer',
        'swift developer': 'Mobile App Developer',
        'kotlin developer': 'Mobile App Developer',
        'react native developer': 'Mobile App Developer',
        'flutter developer': 'Mobile App Developer',
        'mobile application developer': 'Mobile App Developer',
        'app developer': 'Mobile App Developer',
        
        # Blockchain Development
        'blockchain': 'Blockchain Developer',
        'blockchain developer': 'Blockchain Developer',
        'blockchain engineer': 'Blockchain Developer',
        'smart contract developer': 'Blockchain Developer',
        'crypto developer': 'Blockchain Developer',
        'cryptocurrency developer': 'Blockchain Developer',
        'solidity developer': 'Blockchain Developer',
        'web3 developer': 'Blockchain Developer',
        'dapp developer': 'Blockchain Developer',
        'ethereum developer': 'Blockchain Developer',
        'distributed ledger': 'Blockchain Developer',
        'token developer': 'Blockchain Developer',
        
        # Cybersecurity Analysis
        'cybersecurity': 'Cybersecurity Analyst',
        'cyber security': 'Cybersecurity Analyst',
        'security analyst': 'Cybersecurity Analyst',
        'cybersecurity analyst': 'Cybersecurity Analyst',
        'information security analyst': 'Cybersecurity Analyst',
        'infosec analyst': 'Cybersecurity Analyst',
        'security engineer': 'Cybersecurity Analyst',
        'security specialist': 'Cybersecurity Analyst',
        'security consultant': 'Cybersecurity Analyst',
        'cyber defense': 'Cybersecurity Analyst',
        'soc analyst': 'Cybersecurity Analyst',
        'security operations': 'Cybersecurity Analyst',
        
        # Penetration Testing
        'penetration tester': 'Penetration Tester',
        'pen tester': 'Penetration Tester',
        'pentester': 'Penetration Tester',
        'ethical hacker': 'Penetration Tester',
        'security tester': 'Penetration Tester',
        'red team': 'Penetration Tester',
        'vulnerability assessor': 'Penetration Tester',
        'security researcher': 'Penetration Tester',
        'offensive security': 'Penetration Tester',
        'security auditor': 'Penetration Tester',
        
        # QA Analysis
        'qa': 'QA Analyst',
        'qa analyst': 'QA Analyst',
        'quality assurance': 'QA Analyst',
        'quality assurance analyst': 'QA Analyst',
        'quality analyst': 'QA Analyst',
        'qa engineer': 'QA Analyst',
        'quality assurance engineer': 'QA Analyst',
        'test engineer': 'QA Analyst',
        'tester': 'QA Analyst',
        'software tester': 'QA Analyst',
        'quality control': 'QA Analyst',
        'test analyst': 'QA Analyst',
        
        # Data Engineering
        'data engineer': 'Data Engineer',
        'data engineering': 'Data Engineer',
        'big data engineer': 'Data Engineer',
        'data pipeline engineer': 'Data Engineer',
        'etl developer': 'Data Engineer',
        'data warehouse engineer': 'Data Engineer',
        'database engineer': 'Data Engineer',
        'data infrastructure': 'Data Engineer',
        'data architect': 'Data Engineer',
        'database administrator': 'Data Engineer',
        'dba': 'Data Engineer',
        
        # Machine Learning Engineering
        'ml engineer': 'Machine Learning Engineer',
        'machine learning engineer': 'Machine Learning Engineer',
        'ml developer': 'Machine Learning Engineer',
        'machine learning developer': 'Machine Learning Engineer',
        'deep learning engineer': 'Machine Learning Engineer',
        'ml specialist': 'Machine Learning Engineer',
        'ml researcher': 'Machine Learning Engineer',
        'ai/ml engineer': 'Machine Learning Engineer',
        'ml ops': 'Machine Learning Engineer',
        'mlops': 'Machine Learning Engineer',
        'ml systems': 'Machine Learning Engineer',
        
        # AR/VR Development
        'ar': 'AR/VR Developer',
        'vr': 'AR/VR Developer',
        'ar/vr': 'AR/VR Developer',
        'augmented reality': 'AR/VR Developer',
        'virtual reality': 'AR/VR Developer',
        'ar developer': 'AR/VR Developer',
        'vr developer': 'AR/VR Developer',
        'ar/vr developer': 'AR/VR Developer',
        'xr developer': 'AR/VR Developer',
        'mixed reality': 'AR/VR Developer',
        'unity developer': 'AR/VR Developer',
        'unreal developer': 'AR/VR Developer',
        '3d developer': 'AR/VR Developer',
        
        # Cloud Security Analysis
        'cloud security': 'Cloud Security Analyst',
        'cloud security analyst': 'Cloud Security Analyst',
        'cloud security engineer': 'Cloud Security Analyst',
        'cloud security architect': 'Cloud Security Analyst',
        'aws security': 'Cloud Security Analyst',
        'azure security': 'Cloud Security Analyst',
        'gcp security': 'Cloud Security Analyst',
        'cloud compliance': 'Cloud Security Analyst',
        'cloud governance': 'Cloud Security Analyst',
        'cloud risk': 'Cloud Security Analyst',
        'cloud protection': 'Cloud Security Analyst',
        
        # Network Engineering
        'network': 'Network Engineer',
        'network engineer': 'Network Engineer',
        'network administrator': 'Network Engineer',
        'network architect': 'Network Engineer',
        'network specialist': 'Network Engineer',
        'network analyst': 'Network Engineer',
        'networking': 'Network Engineer',
        'cisco engineer': 'Network Engineer',
        'network infrastructure': 'Network Engineer',
        'network security': 'Network Engineer',
        'network operations': 'Network Engineer',
        'noc engineer': 'Network Engineer',
    }

def find_matching_job_title(user_input, job_titles):
    """
    Find the matching standardized job title based on user input.
    
    Args:
        user_input (str): The job title entered by the user.
        job_titles (list): List of available job titles in the dataset.
    
    Returns:
        str: The standardized job title if found, None otherwise.
    """
    # Convert user input to lowercase for case-insensitive matching
    user_input = user_input.lower().strip()
    
    # Get the keyword mappings
    keyword_mappings = get_job_keyword_mappings()
    
    # Check if the user input directly matches a keyword
    if user_input in keyword_mappings:
        return keyword_mappings[user_input]
    
    # Check if any part of the user input matches a keyword
    for keyword, job_title in keyword_mappings.items():
        if keyword in user_input or user_input in keyword:
            # Verify that the mapped job title exists in our dataset
            if job_title in job_titles:
                return job_title
    
    # If no match found through keywords, try direct partial matching with available job titles
    for job_title in job_titles:
        if user_input in job_title.lower() or job_title.lower() in user_input:
            return job_title
    
    return None

if __name__ == "__main__":
    # Test the keyword mapping
    test_inputs = [
        "software developer", 
        "ml engineer", 
        "ai/ml developer", 
        "fullstack",
        "devops",
        "cloud security"
    ]
    
    # Mock job titles from dataset
    mock_job_titles = [
        "Software Engineer",
        "AI Engineer",
        "Full-Stack Developer",
        "Cloud DevOps Engineer",
        "Cloud Security Analyst"
    ]
    
    for test_input in test_inputs:
        result = find_matching_job_title(test_input, mock_job_titles)
        print(f"Input: '{test_input}' -> Matched: '{result}'")