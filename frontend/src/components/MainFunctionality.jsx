import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ResumeUpload from './upload/ResumeUpload';
import JobRoleInput from './jobInput/JobRoleInput';
import { analyzeResume } from '../services/api';
import PageTransition from './animations/PageTransition';
import styles from '../styles.module.css';

const MainFunctionality = ({ onAnalysisComplete, onAnalyzeClick }) => {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobRole, setJobRole] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const handleFileUpload = (file) => {
    setResumeFile(file); // Store the file immediately
  };

  const handleAnalyze = async () => {
    console.log('handleAnalyze - resumeFile:', resumeFile);
    console.log('handleAnalyze - jobRole:', jobRole);
    if (!resumeFile) {
      console.error('No file received in handleAnalyze');
      setError('Please upload a resume file.');
      setIsAnalyzing(false);
      return;
    }
    if (!jobRole) {
      console.error('No job role selected in handleAnalyze');
      setError('Please select a job role.');
      setIsAnalyzing(false);
      return;
    }

    if (onAnalyzeClick) onAnalyzeClick();

    setError(null);
    setIsAnalyzing(true);

    try {
      // Ensure both resumeFile and jobRole are available before proceeding
      if (!resumeFile) {
        setError('Please upload a resume file.');
        setIsAnalyzing(false);
        return;
      }
      if (!jobRole) {
        setError('Please enter a job role.');
        setIsAnalyzing(false);
        return;
      }
      const results = await analyzeResume(resumeFile, jobRole);
      setIsAnalyzing(false);
      if (onAnalysisComplete) {
        onAnalysisComplete({
          ...results,
          jobRole: jobRole
        });;
      }
    } catch (apiError) {
      console.warn('API call failed, using mock data instead:', apiError);
      setTimeout(() => {
        setIsAnalyzing(false);
        if (onAnalysisComplete) {
          const mockAnalysisResults = {
            matchScore: 68,
            jobRole: jobRole,
            matched_skills: ['JavaScript', 'React', 'HTML', 'CSS', 'Git'],
            missing_skills: ['TypeScript', 'Node.js', 'AWS'],
            recommendations: [
              {
                skill: 'TypeScript',
                videoResource: { title: 'TypeScript Crash Course', url: 'https://example.com/typescript-course' },
                readingResource: { title: 'TypeScript Handbook', url: 'https://example.com/typescript-handbook' }
              },
              {
                skill: 'Node.js',
                videoResource: { title: 'Node.js for Beginners', url: 'https://example.com/nodejs-course' },
                readingResource: { title: 'Node.js Documentation', url: 'https://example.com/nodejs-docs' }
              },
              {
                skill: 'AWS',
                videoResource: { title: 'AWS Essentials', url: 'https://example.com/aws-course' },
                readingResource: { title: 'AWS Getting Started Guide', url: 'https://example.com/aws-guide' }
              }
            ]
          };
          onAnalysisComplete(mockAnalysisResults);
        }
      });
    } 
  };

  const handleJobRoleSelect = (role) => {
    setJobRole(role);
    setError(null);
  };



  return (
    <section className={styles['main-section']} id="analysis">
      <div className={styles['main-container']}>
        <PageTransition>
          <h2 className={styles['section-title']}>Analyze Your Skills</h2>
          
          <div className={styles['content-block']}>
            <ResumeUpload onFileUpload={handleFileUpload} />
            <JobRoleInput onJobRoleSelect={handleJobRoleSelect} jobRole={jobRole} />
            
            {error && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={styles['error-message']}
              >
                {error}
              </motion.div>
            )}
            
            <div className={styles['text-center']}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`${styles['analyze-button']} ${isAnalyzing ? styles['btn-secondary'] : styles['btn-primary']}`}
                onClick={handleAnalyze}
                disabled={isAnalyzing}
              >
                {isAnalyzing ? (
                  <div className={styles['flex-center']}>
                    <div className={styles.spinner} />
                    Analyzing...
                  </div>
                ) : (
                  'Analyze My Resume'
                )}
              </motion.button>
            </div>
          </div>
        </PageTransition>
      </div>
    </section>
  );
};

export default MainFunctionality;