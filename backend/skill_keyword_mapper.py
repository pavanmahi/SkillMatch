"""Skill Keyword Mapper Module

This module provides functionality to map various skill keywords to standardized skill names
from the SkillMatch dataset. This helps in matching user skills to exact skills in the dataset.
"""
import re

def get_skill_keyword_mappings():
    """
    Define mappings from various skill keywords to standardized skill names.
    
    Returns:
        dict: A dictionary mapping keywords to standardized skill names
    """
    # Define keyword mappings for common skills
    # Format: 'keyword': 'standardized skill name'
    return {
        # Programming Languages
        'python': 'python',
        'py': 'python',
        'java': 'java',
        'javascript': 'javascript',
        'js': 'javascript',
        'typescript': 'javascript',
        'ts': 'javascript',
        'c++': 'c++',
        'cpp': 'c++',
        'c#': 'c#',
        'csharp': 'c#',
        'c/c++': 'c/c++',
        'c': 'c/c++',
        'go': 'go',
        'golang': 'go',
        'ruby': 'ruby',
        'php': 'php',
        'swift': 'swift',
        'kotlin': 'kotlin',
        'rust': 'rust',
        'scala': 'scala',
        'r': 'r',
        
        # Web Development
        'html': 'html',
        'html5': 'html',
        'css': 'css',
        'css3': 'css',
        'sass': 'css',
        'scss': 'css',
        'less': 'css',
        'react': 'react',
        'reactjs': 'react',
        'react.js': 'react',
        'angular': 'angular',
        'angularjs': 'angular',
        'angular.js': 'angular',
        'vue': 'vue',
        'vuejs': 'vue',
        'vue.js': 'vue',
        'node': 'node.js',
        'nodejs': 'node.js',
        'node.js': 'node.js',
        'express': 'express',
        'expressjs': 'express',
        'express.js': 'express',
        'django': 'django',
        'flask': 'flask',
        'spring': 'spring',
        'spring boot': 'spring',
        'springboot': 'spring',
        'jquery': 'jquery',
        'bootstrap': 'bootstrap',
        'tailwind': 'tailwind css',
        'tailwindcss': 'tailwind css',
        'tailwind css': 'tailwind css',
        
        # Databases
        'sql': 'sql',
        'mysql': 'mysql',
        'postgresql': 'postgresql',
        'postgres': 'postgresql',
        'oracle': 'oracle',
        'mongodb': 'mongodb',
        'mongo': 'mongodb',
        'nosql': 'nosql',
        'cassandra': 'cassandra',
        'redis': 'redis',
        'elasticsearch': 'elasticsearch',
        'dynamodb': 'dynamodb',
        'firebase': 'firebase',
        'db': 'databases',
        'database': 'databases',
        'databases': 'databases',
        'dbms': 'databases',
        
        # Version Control
        'git': 'git',
        'github': 'github',
        'gitlab': 'gitlab',
        'bitbucket': 'bitbucket',
        'svn': 'svn',
        'git & github': 'git & github',
        'version control': 'git',
        
        # Cloud & DevOps
        'aws': 'aws',
        'amazon web services': 'aws',
        'azure': 'azure',
        'microsoft azure': 'azure',
        'gcp': 'gcp',
        'google cloud': 'gcp',
        'google cloud platform': 'gcp',
        'cloud': 'cloud platforms',
        'cloud computing': 'cloud platforms',
        'cloud platforms': 'cloud platforms',
        'docker': 'docker',
        'kubernetes': 'kubernetes',
        'k8s': 'kubernetes',
        'jenkins': 'jenkins',
        'terraform': 'terraform',
        'ansible': 'ansible',
        'ci/cd': 'ci/cd',
        'cicd': 'ci/cd',
        'continuous integration': 'ci/cd',
        'continuous deployment': 'ci/cd',
        'devops': 'devops',
        'infrastructure as code': 'infrastructure as code',
        'iac': 'infrastructure as code',
        
        # Data Science & AI
        'machine learning': 'machine learning',
        'ml': 'machine learning',
        'deep learning': 'deep learning',
        'dl': 'deep learning',
        'artificial intelligence': 'artificial intelligence',
        'ai': 'artificial intelligence',
        'data science': 'data science',
        'data analysis': 'data analysis',
        'data analytics': 'data analysis',
        'data visualization': 'data visualization',
        'data viz': 'data visualization',
        'tableau': 'tableau',
        'power bi': 'power bi',
        'powerbi': 'power bi',
        'pandas': 'pandas',
        'numpy': 'numpy',
        'scipy': 'scipy',
        'scikit-learn': 'scikit-learn',
        'sklearn': 'scikit-learn',
        'tensorflow': 'tensorflow',
        'tf': 'tensorflow',
        'pytorch': 'pytorch',
        'keras': 'keras',
        'nlp': 'nlp',
        'natural language processing': 'nlp',
        'computer vision': 'computer vision',
        'cv': 'computer vision',
        'statistics': 'statistics',
        'statistical analysis': 'statistical analysis',
        'big data': 'big data',
        'hadoop': 'hadoop',
        'spark': 'spark',
        'apache spark': 'spark',
        'mlops': 'mlops',
        
        # Software Engineering Concepts
        'oop': 'object-oriented programming',
        'object oriented': 'object-oriented programming',
        'object-oriented': 'object-oriented programming',
        'object oriented programming': 'object-oriented programming',
        'object-oriented programming': 'object-oriented programming',
        'data structures': 'data structures & algorithms',
        'ds': 'data structures & algorithms',
        'algorithms': 'data structures & algorithms',
        'algo': 'data structures & algorithms',
        'dsa': 'data structures & algorithms',
        'data structures & algorithms': 'data structures & algorithms',
        'data structures and algorithms': 'data structures & algorithms',
        'design patterns': 'design patterns',
        'software architecture': 'software architecture',
        'system design': 'system design',
        'api': 'apis & web services',
        'apis': 'apis & web services',
        'rest': 'apis & web services',
        'restful': 'apis & web services',
        'rest api': 'apis & web services',
        'restful api': 'apis & web services',
        'graphql': 'graphql',
        'microservices': 'microservices',
        'web services': 'apis & web services',
        'apis & web services': 'apis & web services',
        
        # Testing & Quality Assurance
        'testing': 'testing',
        'unit testing': 'unit testing',
        'integration testing': 'integration testing',
        'qa': 'qa',
        'quality assurance': 'quality assurance',
        'test automation': 'test automation',
        'selenium': 'selenium',
        'jest': 'jest',
        'mocha': 'mocha',
        'junit': 'junit',
        'pytest': 'pytest',
        'debugging': 'debugging',
        'testing & debugging': 'testing & debugging',
        
        # Project Management & Methodologies
        'agile': 'agile',
        'scrum': 'scrum',
        'kanban': 'kanban',
        'jira': 'jira',
        'project management': 'project management',
        'product management': 'product management',
        'waterfall': 'waterfall',
        'sdlc': 'sdlc',
        'software development lifecycle': 'sdlc',
        
        # Mobile Development
        'android': 'android',
        'ios': 'ios',
        'react native': 'react native',
        'flutter': 'flutter',
        'xamarin': 'xamarin',
        'mobile app development': 'mobile app development',
        'mobile development': 'mobile app development',
        
        # UI/UX
        'ui': 'ui design',
        'ux': 'ux design',
        'ui/ux': 'ui/ux design',
        'user interface': 'ui design',
        'user experience': 'ux design',
        'figma': 'figma',
        'sketch': 'sketch',
        'adobe xd': 'adobe xd',
        'wireframing': 'wireframing',
        'prototyping': 'prototyping',
        'responsive design': 'responsive design',
        
        # Blockchain & Cryptocurrency
        'blockchain': 'blockchain',
        'ethereum': 'ethereum',
        'solidity': 'solidity',
        'smart contracts': 'smart contracts',
        'web3': 'web3',
        'web3.js': 'web3.js',
        'cryptocurrency': 'cryptocurrency',
        'crypto': 'cryptocurrency',
        
        # Cybersecurity
        'cybersecurity': 'cybersecurity',
        'cyber security': 'cybersecurity',
        'information security': 'information security',
        'infosec': 'information security',
        'network security': 'network security',
        'penetration testing': 'penetration testing',
        'pen testing': 'penetration testing',
        'ethical hacking': 'ethical hacking',
        'security': 'security',
        
        # Networking
        'networking': 'networking',
        'tcp/ip': 'tcp/ip',
        'dns': 'dns',
        'http': 'http',
        'https': 'https',
        'network administration': 'network administration',
        
        # Operating Systems
        'linux': 'linux',
        'unix': 'unix',
        'windows': 'windows',
        'macos': 'macos',
        'bash': 'bash',
        'shell scripting': 'shell scripting',
        'powershell': 'powershell',
        
        # Mathematics & Statistics
        'mathematics': 'mathematics',
        'math': 'mathematics',
        'linear algebra': 'linear algebra',
        'calculus': 'calculus',
        'probability': 'probability',
        'statistics': 'statistics',
        'mathematics (linear algebra, calculus)': 'mathematics (linear algebra, calculus)',
        
        # Soft Skills
        'communication': 'communication',
        'teamwork': 'teamwork',
        'leadership': 'leadership',
        'problem solving': 'problem-solving',
        'problem-solving': 'problem-solving',
        'critical thinking': 'critical thinking',
        'time management': 'time management',
        'adaptability': 'adaptability',
        'creativity': 'creativity',
        'collaboration': 'collaboration',
        'attention to detail': 'attention to detail',
        'business acumen': 'business acumen',
        'analytical skills': 'analytical skills',
        'analytical thinking': 'analytical skills',
        'presentation skills': 'presentation skills',
        'interpersonal skills': 'interpersonal skills',
        'people skills': 'interpersonal skills',
        
        # AR/VR
        'ar': 'ar',
        'vr': 'vr',
        'ar/vr': 'ar/vr',
        'augmented reality': 'augmented reality',
        'virtual reality': 'virtual reality',
        'unity': 'unity',
        'unreal engine': 'unreal engine',
        '3d modeling': '3d modeling',
        
        # Other Technical Skills
        'etl': 'etl',
        'extract transform load': 'etl',
        'data modeling': 'data modeling',
        'data warehousing': 'data warehousing',
        'business intelligence': 'business intelligence',
        'bi': 'business intelligence',
        'seo': 'seo',
        'search engine optimization': 'seo',
        'cms': 'cms',
        'content management system': 'cms',
        'wordpress': 'wordpress',
        'shopify': 'shopify',
        'woocommerce': 'woocommerce',
        'saas': 'saas',
        'software as a service': 'saas',
        'paas': 'paas',
        'platform as a service': 'paas',
        'iaas': 'iaas',
        'infrastructure as a service': 'iaas',
    }

def normalize_skill(skill):
    """
    Normalize a skill by converting to lowercase and stripping whitespace.
    
    Args:
        skill (str): The skill to normalize
        
    Returns:
        str: The normalized skill
    """
    return skill.lower().strip()

def find_matching_skill(user_skill, job_skills):
    """
    Finds the most relevant job skill that matches a given user skill.

    This function prioritizes a direct match to a job skill or its components
    and uses the keyword mappings to find broader matches.
    
    Args:
        user_skill (str): The skill from the user's resume.
        job_skills (list): The list of skills required for the job.

    Returns:
        str: The matched job skill string, or None if no match is found.
    """
    user_skill_norm = normalize_skill(user_skill)
    skill_mappings = get_skill_keyword_mappings()
    
    # Check for direct matches first
    for job_skill in job_skills:
        job_skill_norm = normalize_skill(job_skill)
        if user_skill_norm == job_skill_norm:
            return job_skill

    # Check against keyword mappings
    mapped_user_skill = skill_mappings.get(user_skill_norm)

    # Check for matches within compound job skills
    for job_skill in job_skills:
        job_skill_norm = normalize_skill(job_skill)
        
        # Handle compound skills like 'Programming Languages (Python, Java)'
        # Extract skills within parentheses or after other delimiters
        components = [job_skill_norm]
        
        # Add components from parentheses, commas, ampersands, etc.
        # This handles cases like 'Networking (TCP/IP)', 'Big Data (Hadoop, Spark)',
        # or 'Data Structures & Algorithms'
        
        # Parentheses
        paren_match = re.search(r'\(([^)]+)\)', job_skill)
        if paren_match:
            components.extend([normalize_skill(x) for x in paren_match.group(1).split(',')])

        # Ampersand/and
        if '&' in job_skill or ' and ' in job_skill_norm:
            parts = re.split(r' & | and ', job_skill_norm)
            components.extend([normalize_skill(x) for x in parts])

        # Check if the user skill or its mapped version is a component
        for component in components:
            if component == user_skill_norm or (mapped_user_skill and component == mapped_user_skill):
                return job_skill
            # Check for partial matches (e.g., 'tcp' in 'tcp/ip')
            if user_skill_norm in component:
                return job_skill
    
    # No match found
    return None

def map_user_skills_to_job_skills(user_skills, job_skills):
    """
    Map user skills to job skills using keyword matching.
    
    Args:
        user_skills (list): List of skills extracted from the user's resume
        job_skills (list): List of required skills for the job
        
    Returns:
        dict: Dictionary with 'matched_skills' and 'missing_skills'
    """
    matched_skills = set()
    matched_job_skills_norm = set()

    for user_skill in user_skills:
        matched_job_skill = find_matching_skill(user_skill, job_skills)
        if matched_job_skill:
            # Add to the set of matched job skills to avoid duplicates
            matched_skills.add(matched_job_skill)
            matched_job_skills_norm.add(normalize_skill(matched_job_skill))

    # Determine missing skills
    missing_skills = []
    for job_skill in job_skills:
        job_skill_norm = normalize_skill(job_skill)
        # Check if the job skill itself or a part of a compound skill has been matched
        is_matched = False
        if job_skill_norm in matched_job_skills_norm:
            is_matched = True
        else:
            # Check if any component of the job skill is already matched
            components = re.split(r'[(),&\s]+', job_skill_norm)
            for comp in components:
                if comp and comp in matched_job_skills_norm:
                    is_matched = True
                    break
            
            # The previous logic can get complex, a simpler check is better
            # Check if the user has a skill that maps to the job skill
            # This handles cases where a user skill like 'hadoop' matches 'Big Data Frameworks'
            if not is_matched:
                for user_skill in user_skills:
                    if find_matching_skill(user_skill, [job_skill]):
                        is_matched = True
                        break

        if not is_matched:
            missing_skills.append(job_skill)
            
    # Convert the set of matched skills back to a list
    matched_skills_list = list(matched_skills)
    
    return {
        'matched_skills': matched_skills_list,
        'missing_skills': missing_skills
    }

if __name__ == "__main__":
    # Test the updated skill mapping functionality
    user_skills = ['Python', 'Java', 'Data Structures', 'Algorithms', 'SQL', 'Git', 'GitHub', 'Communication', 'Teamwork']
    job_skills = ['Programming Languages (Python, Java)', 'Data Structures & Algorithms', 'Testing & Debugging', 'DevOps', 'Git & GitHub', 'Agile', 'SQL', 'Object-Oriented Programming', 'APIs & Web Services']

    print("--- Test Case 1: Standard Skills ---")
    result = map_user_skills_to_job_skills(user_skills, job_skills)
    
    print("\nUser Skills:")
    for skill in user_skills:
        print(f"  - {skill}")
    
    print("\nJob Skills:")
    for skill in job_skills:
        print(f"  - {skill}")
    
    print("\nMatched Skills:")
    for skill in result['matched_skills']:
        print(f"  - {skill}")
    
    print("\nMissing Skills:")
    for skill in result['missing_skills']:
        print(f"  - {skill}")

    print("\n" + "="*50 + "\n")

    # Test case with component skills
    user_skills_2 = ['Hadoop', 'Spark', 'TCP/IP', 'Linux']
    job_skills_2 = ['Big Data Frameworks (Hadoop, Spark)', 'Networking (TCP/IP)', 'Linux', 'Security']
    
    print("--- Test Case 2: Component Skills ---")
    result_2 = map_user_skills_to_job_skills(user_skills_2, job_skills_2)
    
    print("\nUser Skills:")
    for skill in user_skills_2:
        print(f"  - {skill}")
    
    print("\nJob Skills:")
    for skill in job_skills_2:
        print(f"  - {skill}")
    
    print("\nMatched Skills:")
    for skill in result_2['matched_skills']:
        print(f"  - {skill}")
    
    print("\nMissing Skills:")
    for skill in result_2['missing_skills']:
        print(f"  - {skill}")