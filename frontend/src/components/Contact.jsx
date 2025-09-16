import React from 'react';
import { motion } from 'framer-motion';
import styles from '../styles.module.css';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would handle form submission here
    alert('Thank you for your message! This is a demo, so no message was actually sent.');
  };

  return (
    <section className={styles['contact-section']} id="contact">
      <div className={styles['contact-container']}>
        <motion.div 
          className={styles['contact-content']}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className={styles['contact-title']}>Get In Touch</h2>
          <p className={styles['contact-description']}>
            Have questions about SkillMatch or want to learn more? Send us a message and we'll get back to you soon.
          </p>
          
          <form className={styles['contact-form']} onSubmit={handleSubmit}>
            <div className={styles['form-group']}>
              <label className={styles['form-label']} htmlFor="name">Name</label>
              <input 
                type="text" 
                id="name" 
                className={styles['form-input']} 
                placeholder="Your name"
                required
              />
            </div>
            
            <div className={styles['form-group']}>
              <label className={styles['form-label']} htmlFor="email">Email</label>
              <input 
                type="email" 
                id="email" 
                className={styles['form-input']} 
                placeholder="Your email address"
                required
              />
            </div>
            
            <div className={styles['form-group']}>
              <label className={styles['form-label']} htmlFor="message">Message</label>
              <textarea 
                id="message" 
                className={`${styles['form-input']} ${styles['form-textarea']}`} 
                placeholder="Your message"
                required
              ></textarea>
            </div>
            
            <motion.button 
              type="submit" 
              className={`${styles.btn} ${styles['btn-primary']} ${styles['submit-button']}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
      
      <footer className={styles.footer}>
        <div className={styles['footer-container']}>
          <div className={styles.copyright}>
            &copy; {new Date().getFullYear()} SkillMatch. All rights reserved.
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;