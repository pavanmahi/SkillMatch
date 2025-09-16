import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from '../../styles.module.css';

const JobRoleInput = ({ onJobRoleSelect }) => {
  const [jobRole, setJobRole] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Sample job roles - in a real app, these could come from an API
  const commonJobRoles = [
    'Software Engineer',
    'Data Scientist',
    'Full-Stack Developer',
    'Frontend Developer',
    'Backend Developer',
    'DevOps Engineer',
    'Machine Learning Engineer',
    'AI Engineer',
    'Cloud Architect',
    'Product Manager',
    'UX/UI Designer',
  ];

  useEffect(() => {
    if (jobRole.trim() === '') {
      setSuggestions([]);
      return;
    }

    const filtered = commonJobRoles.filter((role) =>
      role.toLowerCase().includes(jobRole.toLowerCase())
    );
    setSuggestions(filtered);
  }, [jobRole]);

  const handleInputChange = (e) => {
    setJobRole(e.target.value);
    setShowSuggestions(true);
  };

  const handleSuggestionClick = (suggestion) => {
    setJobRole(suggestion);
    setShowSuggestions(false);
    if (onJobRoleSelect) {
      onJobRoleSelect(suggestion);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (jobRole.trim() !== '' && onJobRoleSelect) {
      onJobRoleSelect(jobRole);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className={`${styles['width-full']} ${styles['mt-lg']}`}
    >
      <form onSubmit={handleSubmit} className={styles['input-container']}>
        <div className={styles['input-wrapper']}>
          <div className={styles['input-icon']}>💼</div>
          <input
            type="text"
            value={jobRole}
            onChange={handleInputChange}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder="Enter your desired job role"
            className={styles['input-field']}
          />

        </div>

        {showSuggestions && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{ position: 'absolute', zIndex: 10, width: '100%', marginTop: 'var(--spacing-xs)' }}
            className={`${styles['bg-dark']} ${styles['border-color-gray']} ${styles['border-radius-md']} ${styles['shadow-md']}`}
          >
            <ul>
              {suggestions.map((suggestion, index) => (
                <li
                  key={index}
                  className={`${styles['p-sm']} ${styles['hover-bg-secondary']} ${styles['cursor-pointer']}`}
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </form>
    </motion.div>
  );
};

export default JobRoleInput;