import React from 'react';
import { Stagger } from '../animations';
import { motion } from 'framer-motion';
import styles from '../../styles.module.css';
import { FaExternalLinkAlt, FaVideo, FaBook } from 'react-icons/fa';

const RecommendedResources = ({ recommendations = {} }) => {
  // If recommendations is empty
  if (!recommendations || Object.keys(recommendations).length === 0) {
    return (
      <div className={`${styles['resources-container']} ${styles['resources-empty-container']} text-center`}>
        <h3 className={styles['resources-title']}>Recommended Resources</h3>
        <p className={styles['resources-description']}>
          No recommended resources found. Please select skills to see suggestions.
        </p>
      </div>
    );
  }

  // Helper function to clean the URL string
  const cleanUrl = (url) => {
    if (url && url.startsWith('[') && url.endsWith(']')) {
      return url.substring(1, url.length - 1);
    }
    return url;
  };

  return (
    <div className={styles['resources-container']}>
      <div className={styles['resources-header']}>
        <h3 className={styles['resources-title']}>Recommended Resources</h3>
        <p className={styles['resources-description']}>
          Based on your skill gap analysis, here are some resources to help you improve.
        </p>
      </div>
      
      <Stagger className={styles['resources-grid']} staggerDelay={0.1}>
        {Object.entries(recommendations).map(([skill, resources]) => (
          <motion.div 
            key={skill}
            className={styles['resource-card']}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className={styles['resource-header']}>
              <div className={styles['resource-icon']}>
                {skill.charAt(0).toUpperCase()}
              </div>
              <h4 className={styles['resource-title']}>{skill}</h4>
            </div>
            
            <ul className={styles['resource-links']}>
              {resources && resources.length > 0 ? (
                resources.map((resource, idx) => (
                  <li key={idx}>
                    <motion.a
                      href={cleanUrl(resource.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className={`${styles['resource-link']} ${resource.type === 'video' ? styles['video-resource'] : styles['reading-resource']}`}
                    >
                      <div className={styles['resource-link-icon']}>
                        {resource.type === 'video' ? <FaVideo /> : <FaBook />}
                      </div>
                      <div className={styles['resource-link-content']}>
                        <p className={styles['resource-link-type']}>
                          {resource.type === 'video' ? 'Video Course' : 'Reading Material'}
                        </p>
                        <p className={styles['resource-link-title']}>{resource.name}</p>
                        <p className={styles['resource-link-source']}>Source: {resource.source}</p>
                      </div>
                      <FaExternalLinkAlt className={styles['external-link-icon']} />
                    </motion.a>
                  </li>
                ))
              ) : (
                <li className={styles['resources-empty']}>
                  No specific resources found for this skill.
                </li>
              )}
            </ul>
          </motion.div>
        ))}
      </Stagger>
    </div>
  );
};

export default RecommendedResources;
