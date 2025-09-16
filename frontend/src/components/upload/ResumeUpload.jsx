import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import styles from '../../styles.module.css';

const ResumeUpload = ({ onFileUpload, jobRole }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null); // 'success', 'error', or null
  const fileInputRef = useRef(null);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      validateAndSetFile(droppedFile);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      validateAndSetFile(selectedFile);
    }
  };

  const validateAndSetFile = (file) => {
    // Check if file is PDF or DOCX
    const fileType = file.type;
    if (
      fileType === 'application/pdf' ||
      fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ) {
      setFile(file);
      setUploadStatus('success');
      if (onFileUpload) {
        onFileUpload(file, jobRole);
      }
    } else {
      setFile(null);
      setUploadStatus('error');
    }
  };

  const handleClick = () => {
    fileInputRef.current.click();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={styles['width-full']}
    >
      <div
        className={`${styles['upload-container']} ${isDragging ? styles['border-color-primary'] + ' ' + styles['bg-primary-light'] : 
          uploadStatus === 'success' ? styles['border-color-success'] + ' ' + styles['bg-success-light'] : 
          uploadStatus === 'error' ? styles['border-color-danger'] + ' ' + styles['bg-danger-light'] : ''}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          style={{ display: 'none' }}
        />

        <div className={`${styles['flex-column']} ${styles['flex-center']} ${styles['gap-md']}`}>
          {isLoading ? (
            <div className={styles.spinner} />
          ) : (
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={styles['upload-icon']}
            >
              {uploadStatus === 'success' ? '✅' : uploadStatus === 'error' ? '❌' : '📄'}
            </motion.div>
          )}

          <h3 className={styles['upload-text']}>
            {uploadStatus === 'success'
              ? 'Resume Uploaded Successfully!'
              : uploadStatus === 'error'
              ? 'Invalid File Format'
              : 'Drag & Drop or Click to Upload Resume'}
          </h3>

          <p className={styles['upload-subtext']}>
            {uploadStatus === 'success'
              ? `File: ${file ? file.name : ''}`
              : uploadStatus === 'error'
              ? 'Please upload a PDF or DOCX file'
              : 'Supported formats: PDF, DOCX'}
          </p>

          {uploadStatus === 'error' && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`${styles['btn-primary']} ${styles['mt-md']}`}
              onClick={(e) => {
                e.stopPropagation();
                setUploadStatus(null);
              }}
            >
              Try Again
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ResumeUpload;