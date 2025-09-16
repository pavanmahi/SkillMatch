import React from 'react';
import { motion } from 'framer-motion';
import styles from './SkillGapChart.module.css';

const SkillGapChart = ({ matchedSkills = [], missingSkills = [], skillCoverage, matchedSkillsCount, missingSkillsCount }) => {
  


  
  const renderSkillList = (skills, type) => (
    <ul className={`${type === 'matched' ? styles['matched'] : styles['missing']}`}>{
      skills.map((skill, index) => (
        <motion.li
          key={`skill-${type}-${index}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05, duration: 0.3 }}
          className={`${styles['skill-tag']} ${type === 'matched' ? styles['matched-skill'] : styles['missing-skill']}`}
        >
          {skill}
        </motion.li>
      ))}
    </ul>
  );
  
    if (!matchedSkills.length && !missingSkills.length) {
    return <p>No skill gap data available.</p>;
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`${styles['skill-gap-chart-container']} ${styles['flex-column']}`}
    >


      <div className={styles['skill-counts']}>
        <p>Matched Skills: <span style={{ color: '#4CAF50' }}>{matchedSkills.length}</span></p>
        <p>Missing Skills: <span style={{ color: '#F44336' }}>{missingSkills.length}</span></p>
      </div>

      {/* Placeholder for chart/visual effects */}
      <div className={styles['chart-placeholder']}>
        <h4>Skill Distribution Chart (Coming Soon!)</h4>
        {/* A simple bar chart could go here using a library like Chart.js or Recharts */}
      </div>


      <div className={`${styles['skill-lists-container']} ${styles['flex-column']}`}>
        <div>
          <h4>Matched Skills ({matchedSkills.length})</h4>
          {renderSkillList(matchedSkills, 'matched')}
        </div>
        <div>
          <h4>Missing Skills ({missingSkills.length})</h4>
          {renderSkillList(missingSkills, 'missing')}
        </div>
      </div>
    </motion.div>
  );
};

export default SkillGapChart;