import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaExternalLinkAlt, FaVideo, FaBook, FaCheckCircle, FaTimesCircle, FaBullseye, FaChartLine } from 'react-icons/fa';

const UnifiedSkillDashboard = ({ analysisResults, jobRole }) => {
  const [activeTab, setActiveTab] = useState('overview');
  
  if (!analysisResults) {
    return <div className="loading">No analysis data available</div>;
  }

  const {
    skill_match_score = 0,
    matched_skills = [],
    missing_skills = [],
    recommendations = [],
    gemini_analysis
  } = analysisResults;

  // Parse gemini analysis
  let analysisData = gemini_analysis;
  if (typeof gemini_analysis === 'string') {
    try {
      analysisData = JSON.parse(gemini_analysis);
    } catch (e) {
      analysisData = null;
    }
  }

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#3b82f6';
    if (score >= 40) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent Match';
    if (score >= 60) return 'Good Match';
    if (score >= 40) return 'Moderate Match';
    return 'Needs Improvement';
  };

  // Clean URL helper
  const cleanUrl = (url) => {
    if (url && url.startsWith('[') && url.endsWith(']')) {
      return url.substring(1, url.length - 1);
    }
    return url;
  };

  const CircularProgress = ({ percentage, size = 120 }) => {
    const radius = (size - 16) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
    const color = getScoreColor(percentage);

    return (
      <div className="circular-progress" style={{ width: size, height: size }}>
        <svg width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#e5e7eb"
            strokeWidth="8"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth="8"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={circumference / 4}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dasharray 1s ease-in-out',
              transform: 'rotate(-90deg)',
              transformOrigin: 'center'
            }}
          />
        </svg>
        <div className="progress-text">
          <span className="percentage">{Math.round(percentage)}%</span>
          <span className="label">Match</span>
        </div>
      </div>
    );
  };

  return (
    <motion.div
      className="unified-dashboard"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <style jsx>{`
        .unified-dashboard {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .dashboard-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .dashboard-title {
          font-size: 32px;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 8px;
        }

        .dashboard-subtitle {
          font-size: 18px;
          color: #6b7280;
        }

        .score-overview {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 20px;
          padding: 32px;
          color: white;
          margin-bottom: 32px;
          display: flex;
          align-items: center;
          gap: 40px;
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
        }

        .circular-progress {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .progress-text {
          position: absolute;
          text-align: center;
        }

        .percentage {
          display: block;
          font-size: 28px;
          font-weight: bold;
        }

        .label {
          font-size: 14px;
          opacity: 0.8;
        }

        .score-details {
          flex: 1;
        }

        .score-title {
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .score-label {
          background: rgba(255, 255, 255, 0.2);
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 16px;
          display: inline-block;
        }

        .quick-stats {
          display: flex;
          gap: 24px;
          margin-top: 16px;
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
        }

        .stat-icon {
          font-size: 20px;
        }

        .tabs-container {
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          overflow: hidden;
        }

        .tabs-header {
          display: flex;
          background: #f8fafc;
          border-bottom: 1px solid #e5e7eb;
        }

        .tab-button {
          flex: 1;
          padding: 16px 20px;
          border: none;
          background: transparent;
          cursor: pointer;
          font-size: 15px;
          font-weight: 500;
          color: #6b7280;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .tab-button:hover {
          background: #e5e7eb;
          color: #374151;
        }

        .tab-button.active {
          background: #667eea;
          color: white;
          box-shadow: inset 0 -3px 0 rgba(255, 255, 255, 0.3);
        }

        .tab-content {
          padding: 32px;
          min-height: 400px;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
          margin-bottom: 32px;
        }

        .skills-section {
          background: #f8fafc;
          border-radius: 12px;
          padding: 24px;
          border: 2px solid transparent;
        }

        .skills-section.matched {
          border-color: #10b981;
          background: linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%);
        }

        .skills-section.missing {
          border-color: #ef4444;
          background: linear-gradient(135deg, #fef2f2 0%, #fef8f8 100%);
        }

        .skills-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .skills-title {
          font-size: 18px;
          font-weight: 600;
          margin: 0;
        }

        .skills-count {
          background: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 500;
        }

        .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .skill-tag {
          padding: 8px 12px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.2s ease;
        }

        .skill-tag.matched {
          background: #10b981;
          color: white;
        }

        .skill-tag.missing {
          background: #ef4444;
          color: white;
        }

        .analysis-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 32px;
          align-items: start;
        }

        .analysis-main {
          background: #f8fafc;
          border-radius: 12px;
          padding: 24px;
        }

        .analysis-sidebar {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-radius: 12px;
          padding: 24px;
        }

        .analysis-section {
          margin-bottom: 24px;
        }

        .analysis-section h4 {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 12px;
          color: #374151;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .analysis-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .analysis-item {
          padding: 12px 0;
          border-bottom: 1px solid #e5e7eb;
          font-size: 15px;
          line-height: 1.5;
          color: #4b5563;
        }

        .analysis-item:last-child {
          border-bottom: none;
        }

        .sidebar-section {
          margin-bottom: 24px;
        }

        .sidebar-section h5 {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .next-steps {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .next-step {
          display: flex;
          gap: 12px;
          padding: 12px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
        }

        .step-number {
          width: 24px;
          height: 24px;
          background: white;
          color: #667eea;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: bold;
          flex-shrink: 0;
        }

        .resources-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
        }

        .resource-card {
          background: white;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .resource-card:hover {
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          transform: translateY(-2px);
        }

        .resource-header {
          background: #f8fafc;
          padding: 20px;
          border-bottom: 1px solid #e5e7eb;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .resource-icon {
          width: 40px;
          height: 40px;
          background: #667eea;
          color: white;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }

        .resource-title {
          font-size: 18px;
          font-weight: 600;
          margin: 0;
          color: #374151;
        }

        .resource-links {
          padding: 20px;
          list-style: none;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .resource-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border-radius: 8px;
          text-decoration: none;
          color: #374151;
          background: #f8fafc;
          transition: all 0.2s ease;
        }

        .resource-link:hover {
          background: #e5e7eb;
          transform: translateX(4px);
        }

        .resource-link-icon {
          color: #667eea;
          flex-shrink: 0;
        }

        .resource-link-content {
          flex: 1;
        }

        .resource-link-title {
          font-weight: 500;
          margin: 0 0 4px 0;
          font-size: 14px;
        }

        .resource-link-source {
          font-size: 12px;
          color: #6b7280;
          margin: 0;
        }

        .empty-state {
          text-align: center;
          padding: 40px;
          color: #6b7280;
        }

        .empty-icon {
          font-size: 48px;
          margin-bottom: 16px;
          opacity: 0.5;
        }

        @media (max-width: 768px) {
          .score-overview {
            flex-direction: column;
            text-align: center;
            gap: 24px;
          }

          .skills-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .analysis-content {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .tabs-header {
            flex-wrap: wrap;
          }

          .tab-button {
            font-size: 13px;
            padding: 12px 16px;
          }

          .resources-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="dashboard-header">
        <h1 className="dashboard-title">Skill Analysis Dashboard</h1>
        <p className="dashboard-subtitle">Comprehensive analysis for {jobRole}</p>
      </div>

      {/* Score Overview */}
      <motion.div
        className="score-overview"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <CircularProgress percentage={analysisData.fit_percentage} />
        <div className="score-details">
          <h2 className="score-title">Overall Match Score</h2>
          <span className="score-label">{getScoreLabel(analysisData.fit_percentage)}</span>
          {analysisData?.career_advice && (
            <p style={{ opacity: 0.9, fontSize: '16px', lineHeight: 1.5, margin: '16px 0 0 0' }}>
              {analysisData.career_advice}
            </p>
          )}
          <div className="quick-stats">
            <div className="stat-item">
              <FaCheckCircle className="stat-icon" style={{ color: '#10b981' }} />
              <span>{matched_skills.length} Skills Matched</span>
            </div>
            <div className="stat-item">
              <FaTimesCircle className="stat-icon" style={{ color: '#ef4444' }} />
              <span>{missing_skills.length} Skills Needed</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabbed Content */}
      <div className="tabs-container">
        <div className="tabs-header">
          <button
            className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <FaChartLine />
            Skills Overview
          </button>
          <button
            className={`tab-button ${activeTab === 'analysis' ? 'active' : ''}`}
            onClick={() => setActiveTab('analysis')}
          >
            <FaBullseye />
            AI Analysis
          </button>
          <button
            className={`tab-button ${activeTab === 'resources' ? 'active' : ''}`}
            onClick={() => setActiveTab('resources')}
          >
            <FaBook />
            Learning Resources
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            className="tab-content"
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'overview' && (
              <div className="skills-grid">
                <div className="skills-section matched">
                  <div className="skills-header">
                    <FaCheckCircle style={{ color: '#10b981', fontSize: '20px' }} />
                    <h3 className="skills-title">Matched Skills</h3>
                    <span className="skills-count">{matched_skills.length}</span>
                  </div>
                  <ul className="skills-list">
                    {matched_skills.map((skill, index) => (
                      <motion.li
                        key={index}
                        className="skill-tag matched"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        {skill}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="skills-section missing">
                  <div className="skills-header">
                    <FaTimesCircle style={{ color: '#ef4444', fontSize: '20px' }} />
                    <h3 className="skills-title">Skills to Develop</h3>
                    <span className="skills-count">{missing_skills.length}</span>
                  </div>
                  <ul className="skills-list">
                    {missing_skills.map((skill, index) => (
                      <motion.li
                        key={index}
                        className="skill-tag missing"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        {skill}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'analysis' && analysisData && (
              <div className="analysis-content">
                <div className="analysis-main">
                  <div className="analysis-section">
                    <h4>
                      <span style={{ color: '#10b981' }}>💪</span>
                      Your Key Strengths
                    </h4>
                    <ul className="analysis-list">
                      {analysisData.key_strengths?.map((strength, index) => (
                        <li key={index} className="analysis-item">{strength}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="analysis-section">
                    <h4>
                      <span style={{ color: '#f59e0b' }}>📈</span>
                      Areas for Growth
                    </h4>
                    <ul className="analysis-list">
                      {analysisData.areas_for_improvement?.map((area, index) => (
                        <li key={index} className="analysis-item">{area}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="analysis-sidebar">
                  <div className="sidebar-section">
                    <h5>🎯 Recommended Skills</h5>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                      {analysisData.skill_recommendations?.map((skill, index) => (
                        <span
                          key={index}
                          style={{
                            background: 'rgba(255,255,255,0.2)',
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: '500'
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="sidebar-section">
                    <h5>🚀 Next Steps</h5>
                    <ul className="next-steps">
                      {analysisData.next_steps?.map((step, index) => (
                        <li key={index} className="next-step">
                          <span className="step-number">{index + 1}</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="resources-grid">
                {Object.keys(recommendations).length > 0 ? (
                  Object.entries(recommendations).map(([skill, resources]) => (
                    <motion.div
                      key={skill}
                      className="resource-card"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <div className="resource-header">
                        <div className="resource-icon">
                          {skill.charAt(0).toUpperCase()}
                        </div>
                        <h4 className="resource-title">{skill}</h4>
                      </div>
                      <ul className="resource-links">
                        {resources.map((resource, idx) => (
                          <li key={idx}>
                            <a
                              href={cleanUrl(resource.url)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="resource-link"
                            >
                              <div className="resource-link-icon">
                                {resource.type === 'video' ? <FaVideo /> : <FaBook />}
                              </div>
                              <div className="resource-link-content">
                                <p className="resource-link-title">{resource.name}</p>
                                <p className="resource-link-source">{resource.source}</p>
                              </div>
                              <FaExternalLinkAlt style={{ fontSize: '12px', opacity: 0.6 }} />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">📚</div>
                    <p>No learning resources available at the moment.</p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default UnifiedSkillDashboard;