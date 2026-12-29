"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Preloader.module.css';

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem('vb_preloader_seen');
      if (seen) return;
      sessionStorage.setItem('vb_preloader_seen', '1');
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 650);
      return () => clearTimeout(timer);
    } catch {
      setIsLoading(false);
    }
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          className={styles.preloader}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <div className={styles.logoContainer}>
            <div className={styles.logoWrapper}>
              <img
                src="/logo.png"
                alt="Vetical Builds Logo"
                width="100"
                height="63"
                className={styles.logoImg}
              />
            </div>
            <div className={styles.loadingText}>
              Vetical Builds
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
