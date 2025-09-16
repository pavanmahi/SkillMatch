/**
 * API service for SkillMatch frontend
 * Handles communication with the backend for resume analysis
 */

// Base URL for API requests
const API_BASE_URL = 'http://127.0.0.1:5000';

/**
 * Analyzes a resume against a job role
 * @param {File} resumeFile - The resume file to analyze
 * @param {string} jobRole - The target job role
 * @returns {Promise} - Promise resolving to analysis results
 */
export const analyzeResume = async (resumeFile, jobRole) => {
  try {
    // Create form data for file upload
    const formData = new FormData();
    formData.append('resume', resumeFile);
    formData.append('job_title', jobRole || '');

    // Send POST request to backend
  const response = await fetch(`${API_BASE_URL}/analyze_resume`, {
    method: 'POST',
    body: formData,
  });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Resume analysis error:', error);
    throw error;
  }
};

/**
 * Gets recommended resources for a specific skill
 * @param {string} skill - The skill to get resources for
 * @returns {Promise} - Promise resolving to resources
 */
export const getResourcesForSkill = async (skill) => {
  try {
    const response = await fetch(`${API_BASE_URL}/resources?skill=${encodeURIComponent(skill)}`);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Resource fetch error:', error);
    throw error;
  }
};