import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ResumeFitAnalysis = ({ matchScore, jobRole, matched_skills, missing_skills, geminiAnalysis }) => {
  const [activeSection, setActiveSection] = useState('overview');
  
  // Parse gemini analysis if it's a string
  let analysisData = geminiAnalysis;
  if (typeof geminiAnalysis === 'string') {
    try {
      analysisData = JSON.parse(geminiAnalysis);
    } catch (e) {
      // Fallback to text analysis
      analysisData = null;
    }
  }

  // Get analysis message for fallback
  const getAnalysisMessage = () => {
    const safeMatchedSkills = matched_skills || [];
    const safeMissingSkills = missing_skills || [];

    if (matchScore >= 80) {
      return `Your resume shows an excellent match for the ${jobRole} role! You have most of the required skills, particularly in ${getTopSkills(safeMatchedSkills, 2).join(' and ')}. To achieve a perfect match, consider focusing on ${getTopSkills(safeMissingSkills, 2).join(' and ')}.`;
    } else if (matchScore >= 60) {
      return `Your resume shows a good match for the ${jobRole} role. Your strengths in ${getTopSkills(safeMatchedSkills, 2).join(' and ')} are valuable assets. To improve your candidacy, we recommend developing skills in ${getTopSkills(safeMissingSkills, 3).join(', ')}.`;
    } else if (matchScore >= 40) {
      return `Your resume shows a moderate match for the ${jobRole} role. While you have some relevant skills like ${getTopSkills(safeMatchedSkills, 2).join(' and ')}, you would benefit significantly from developing expertise in ${getTopSkills(safeMissingSkills, 3).join(', ')}.`;
    } else {
      return `Your current skills show limited alignment with the ${jobRole} role requirements. We recommend focusing on developing the key skills listed in the missing skills section, particularly ${getTopSkills(safeMissingSkills, 3).join(', ')}.`;
    }
  };

  const getTopSkills = (skills, count) => {
    return (skills || []).slice(0, count);
  };

  const getMatchQualityClass = (score) => {
    if (score >= 80) return 'excellent';
    if (score >= 60) return 'good';
    if (score >= 40) return 'moderate';
    return 'needs-improvement';
  };

  const getMatchQualityText = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Moderate';
    return 'Needs Improvement';
  };

  const renderStructuredAnalysis = () => {
    if (!analysisData) {
      return (
        <div className="fallback-analysis">
          <p className="analysis-text">{getAnalysisMessage()}</p>
        </div>
      );
    }

    return (
      <div className="structured-analysis">
        <div className="analysis-tabs">
          <button 
            className={`tab ${activeSection === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveSection('overview')}
          >
            📊 Overview
          </button>
          <button 
            className={`tab ${activeSection === 'strengths' ? 'active' : ''}`}
            onClick={() => setActiveSection('strengths')}
          >
            💪 Strengths
          </button>
          <button 
            className={`tab ${activeSection === 'improvements' ? 'active' : ''}`}
            onClick={() => setActiveSection('improvements')}
          >
            📈 Growth Areas
          </button>
          <button 
            className={`tab ${activeSection === 'recommendations' ? 'active' : ''}`}
            onClick={() => setActiveSection('recommendations')}
          >
            🎯 Next Steps
          </button>
        </div>

        <motion.div 
          className="tab-content"
          key={activeSection}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeSection === 'overview' && (
            <div className="overview-section">
              <div className="fit-score">
                <div className="score-circle">
                  <svg width="120" height="120">
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke={analysisData.fit_percentage >= 80 ? '#10b981' : 
                             analysisData.fit_percentage >= 60 ? '#3b82f6' :
                             analysisData.fit_percentage >= 40 ? '#f59e0b' : '#ef4444'}
                      strokeWidth="8"
                      strokeDasharray={`${analysisData.fit_percentage * 3.14} 314`}
                      strokeDashoffset="78.5"
                      className="score-progress"
                    />
                  </svg>
                  <div className="score-text">
                    <span className="percentage">{Math.round(analysisData.fit_percentage)}%</span>
                    <span className="label">Match</span>
                  </div>
                </div>
              </div>
              <div className="fit-details">
                <h4>Overall Assessment: <span className={`fit-rating ${getMatchQualityClass(analysisData.fit_percentage)}`}>{analysisData.overall_fit}</span></h4>
                <p className="career-advice">{analysisData.career_advice}</p>
              </div>
            </div>
          )}

          {activeSection === 'strengths' && (
            <div className="strengths-section">
              <h4>🌟 Your Key Strengths</h4>
              <div className="strength-list">
                {analysisData.key_strengths?.map((strength, index) => (
                  <motion.div 
                    key={index} 
                    className="strength-item"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="strength-icon">✅</div>
                    <div className="strength-text">{strength}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'improvements' && (
            <div className="improvements-section">
              <h4>📈 Areas for Growth</h4>
              <div className="improvement-list">
                {analysisData.areas_for_improvement?.map((area, index) => (
                  <motion.div 
                    key={index} 
                    className="improvement-item"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="improvement-icon">🎯</div>
                    <div className="improvement-text">{area}</div>
                  </motion.div>
                ))}
              </div>
              
              {analysisData.skill_recommendations && (
                <div className="skill-recommendations">
                  <h5>🛠️ Recommended Skills to Learn</h5>
                  <div className="skill-tags">
                    {analysisData.skill_recommendations.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeSection === 'recommendations' && (
            <div className="recommendations-section">
              <h4>🚀 Your Action Plan</h4>
              <div className="next-steps">
                {analysisData.next_steps?.map((step, index) => (
                  <motion.div 
                    key={index} 
                    className="next-step"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="step-number">{index + 1}</div>
                    <div className="step-content">{step}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="analysis-container"
    >
      <style jsx>{`
        .analysis-container {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 16px;
          padding: 24px;
          color: white;
          margin: 20px 0;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .analysis-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .analysis-title {
          font-size: 24px;
          font-weight: 700;
          margin: 0;
        }

        .analysis-icon {
          font-size: 28px;
        }

        .analysis-tabs {
          display: flex;
          gap: 8px;
          margin-bottom: 24px;
          border-bottom: 2px solid rgba(255,255,255,0.1);
        }

        .tab {
          background: transparent;
          border: none;
          color: rgba(255,255,255,0.7);
          padding: 12px 16px;
          border-radius: 8px 8px 0 0;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 14px;
          font-weight: 500;
        }

        .tab:hover {
          background: rgba(255,255,255,0.1);
          color: white;
        }

        .tab.active {
          background: rgba(255,255,255,0.2);
          color: white;
          border-bottom: 2px solid white;
        }

        .tab-content {
          min-height: 300px;
        }

        .overview-section {
          display: flex;
          gap: 32px;
          align-items: center;
        }

        .fit-score {
          position: relative;
        }

        .score-circle {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .score-progress {
          transform: rotate(-90deg);
          transform-origin: center;
          transition: stroke-dasharray 1s ease-in-out;
        }

        .score-text {
          position: absolute;
          text-align: center;
        }

        .percentage {
          display: block;
          font-size: 24px;
          font-weight: bold;
        }

        .label {
          font-size: 12px;
          opacity: 0.8;
        }

        .fit-details {
          flex: 1;
        }

        .fit-details h4 {
          margin: 0 0 16px 0;
          font-size: 20px;
        }

        .fit-rating {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
        }

        .fit-rating.excellent {
          background: #10b981;
        }

        .fit-rating.good {
          background: #3b82f6;
        }

        .fit-rating.moderate {
          background: #f59e0b;
        }

        .fit-rating.needs-improvement {
          background: #ef4444;
        }

        .career-advice {
          font-size: 16px;
          line-height: 1.6;
          opacity: 0.9;
        }

        .strength-list, .improvement-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .strength-item, .improvement-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 16px;
          background: rgba(255,255,255,0.1);
          border-radius: 12px;
          backdrop-filter: blur(10px);
        }

        .strength-icon, .improvement-icon {
          font-size: 20px;
          flex-shrink: 0;
        }

        .strength-text, .improvement-text {
          font-size: 15px;
          line-height: 1.5;
        }

        .skill-recommendations {
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid rgba(255,255,255,0.2);
        }

        .skill-recommendations h5 {
          margin: 0 0 16px 0;
          font-size: 18px;
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .skill-tag {
          background: rgba(255,255,255,0.2);
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 500;
        }

        .next-steps {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .next-step {
          display: flex;
          gap: 16px;
          padding: 16px;
          background: rgba(255,255,255,0.1);
          border-radius: 12px;
        }

        .step-number {
          width: 32px;
          height: 32px;
          background: white;
          color: #667eea;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 14px;
          flex-shrink: 0;
        }

        .step-content {
          flex: 1;
          font-size: 15px;
          line-height: 1.5;
          padding-top: 4px;
        }

        .fallback-analysis {
          padding: 20px;
          background: rgba(255,255,255,0.1);
          border-radius: 12px;
          backdrop-filter: blur(10px);
        }

        .analysis-text {
          font-size: 16px;
          line-height: 1.6;
          margin: 0;
        }

        @media (max-width: 768px) {
          .analysis-tabs {
            flex-wrap: wrap;
          }
          
          .tab {
            font-size: 12px;
            padding: 8px 12px;
          }
          
          .overview-section {
            flex-direction: column;
            text-align: center;
            gap: 20px;
          }
        }
      `}</style>

      <div className="analysis-header">
        <h3 className="analysis-title">AI Career Analysis</h3>
        <span className="analysis-icon">🤖</span>
      </div>

      {renderStructuredAnalysis()}
    </motion.div>
  );
};

export default ResumeFitAnalysis;