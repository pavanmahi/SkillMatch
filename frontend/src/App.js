import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';
import styles from './styles.module.css';
import MainFunctionality from './components/MainFunctionality';
import SkillAnalysisDashboard from './components/dashboard/SkillAnalysisDashboard';
import UnifiedSkillDashboard from './components/dashboard/unifiedSkillDashboard';
import PageTransition from './components/animations/PageTransition';
import Contact from './components/Contact';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [analysisResults, setAnalysisResults] = useState(null);
  const [jobRole, setJobRole] = useState('');

  return (
    <div className={styles['app-container']}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles['header-container']}>
          <div>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className={styles.logo}
            >
              SkillMatch
            </motion.div>
          </div>
          <nav className={styles['nav-menu']}>
            <ul className={styles['nav-list']}>
              {['About', 'Analysis', 'Recommendations', 'Contact'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => setActiveSection(item.toLowerCase())}
                    className={`${styles['nav-item']} ${activeSection === item.toLowerCase() ? styles['nav-item-active'] : ''}`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className={styles['hero-section']}>
        <div className={styles['hero-container']}>
          <PageTransition className={styles['hero-content']}>
            <h1 className={styles['hero-title']}>
              Discover Your <span className={styles['text-primary']}>Career Potential</span>
            </h1>
            <p className={styles['hero-description']}>
              Analyze your resume, identify skill gaps, and get personalized learning recommendations for your dream job.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`${styles.btn} ${styles['btn-primary']}`}
              onClick={() => setActiveSection('analysis')}
            >
              Analyze Your Resume
            </motion.button>
          </PageTransition>
        </div>
      </section>

      {/* About Section */}
      <section className={styles['about-section']}>
        <div className={styles['about-container']}>
          <PageTransition className={styles['about-content']} delay={0.2}>
            <h2 className={styles['section-title']}>About SkillMatch</h2>
            <p className={styles['section-description']}>
              SkillMatch is an AI-powered career skill recommender designed specifically for fresh graduates. 
              We analyze your resume, identify skill gaps for your desired job role, and provide personalized 
              learning recommendations to help you succeed in your career journey.
            </p>
            <div className={styles['feature-grid']}>
              <div className={styles['feature-card']}>
                <div className={styles['feature-icon']}>📊</div>
                <h3 className={styles['feature-title']}>Skill Analysis</h3>
                <p className={styles['feature-description']}>Advanced AI algorithms analyze your resume to extract and evaluate your current skills.</p>
              </div>
              <div className={styles['feature-card']}>
                <div className={styles['feature-icon']}>🔍</div>
                <h3 className={styles['feature-title']}>Gap Identification</h3>
                <p className={styles['feature-description']}>We identify the skills you need to develop to become a stronger candidate for your target role.</p>
              </div>
              <div className={styles['feature-card']}>
                <div className={styles['feature-icon']}>🎯</div>
                <h3 className={styles['feature-title']}>Personalized Learning</h3>
                <p className={styles['feature-description']}>Get customized resource recommendations to help you acquire the skills you need.</p>
              </div>
            </div>
          </PageTransition>
        </div>
      </section>

      {/* Main Functionality Section */}
      <AnimatePresence mode="wait">
        <MainFunctionality 
          key="main-functionality"
          onAnalysisComplete={(results) => {
            console.log('Analysis results:', results);
            setAnalysisResults(results);
            setJobRole(results.jobRole || 'Frontend Developer'); // Default if not provided
            setActiveSection('dashboard');
          }} 
          onAnalyzeClick={() => {
            setAnalysisResults(null);
          }}
        />
      </AnimatePresence>
      
      {/* Skill Analysis Dashboard */}
      <AnimatePresence mode="wait">
        {analysisResults && (
          <PageTransition key="dashboard" delay={0.3}>
            {/* <SkillAnalysisDashboard 
              analysisResults={analysisResults} 
              jobRole={jobRole} 
            /> */}
            <UnifiedSkillDashboard analysisResults={analysisResults} jobRole={jobRole} />
          </PageTransition>
        )}
      </AnimatePresence>
      
      {/* Contact Section */}
      <Contact />
    </div>
  );
}

export default App;
