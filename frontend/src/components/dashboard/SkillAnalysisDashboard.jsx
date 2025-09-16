import React from 'react';
import CircularProgressBar from './CircularProgressBar';
import SkillGapChart from './SkillGapChart';
import ResumeFitAnalysis from './ResumeFitAnalysis';
import RecommendedResources from './RecommendedResources';
import { FadeIn, SlideUp, Stagger } from '../animations';
import styles from '../../styles.module.css';

const SkillAnalysisDashboard = ({ analysisResults, jobRole }) => {
  const { skill_match_score, matched_skills, missing_skills, recommendations, skill_coverage, matched_skills_count, missing_skills_count, gemini_analysis } = analysisResults;

  return (
    <section className={styles['dashboard-section']} id="dashboard">
      <div className={styles['dashboard-container']}>
        <FadeIn duration={0.8}>
          <h2 className={`${styles['section-title']} ${styles['text-center']} ${styles['mb-xl']}`}>Skill Analysis Dashboard</h2>
          
          <Stagger initialDelay={0.1} staggerDelay={0.2}>
              {/* Key Metrics Card */}
              <SlideUp className={`${styles['dashboard-card']} ${styles['match-score-container']} ${styles['no-overflow']}`} duration={0.5}>
                <div className={styles['dashboard-card-header']}>
                  <h3 className={styles['dashboard-card-title']}>Skill Match Score: {typeof skill_match_score === 'number' ? skill_match_score.toFixed(2) : 'N/A'}%</h3>

                </div>
                <div className={`${styles['dashboard-card-content']} ${styles['no-overflow']}`}>
                  <CircularProgressBar percentage={skill_match_score} size={120} strokeWidth={10} />
                </div>
              </SlideUp>
              
              {/* Resume Fit Analysis */}
              <SlideUp className={styles['dashboard-card']} duration={0.5} delay={0.2}>
                <ResumeFitAnalysis 
                  matchScore={skill_match_score} 
                  matched_skills={matched_skills} 
                  missing_skills={missing_skills}
                  jobRole={jobRole}
                  geminiAnalysis={gemini_analysis}
                />
              </SlideUp>
            
            {/* Skill Gap Chart */}
            <SlideUp className={`${styles['dashboard-card']} ${styles['mt-lg']} ${styles['skill-gap-analysis-card']}`} duration={0.5} delay={0.4}>
              <div className={styles['dashboard-card-header']}>
                <h3 className={styles['dashboard-card-title']}>Skill Gap Analysis</h3>
              </div>
              <div className={styles['dashboard-card-content']}>
                <SkillGapChart 
          matchedSkills={matched_skills} 
          missingSkills={missing_skills} 
          skillCoverage={skill_coverage} 
          matchedSkillsCount={matched_skills_count}
          missingSkillsCount={missing_skills_count}
        />
              </div>
            </SlideUp>
            
            {/* Recommended Resources */}
            <SlideUp className={`${styles['resources-section']} ${styles['mt-xl']}`} duration={0.5} delay={0.6}>
              <RecommendedResources className={styles['resources-grid']} recommendations={recommendations} />
            </SlideUp>
          </Stagger>
        </FadeIn>
      </div>
    </section>
  );
};

export default SkillAnalysisDashboard;