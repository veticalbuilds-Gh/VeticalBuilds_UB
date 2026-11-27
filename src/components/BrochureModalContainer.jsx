"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiDownload, FiX, FiAlertCircle } from 'react-icons/fi';
import styles from './BrochureButton.module.css';

export default function BrochureModalContainer() {
  const [modalState, setModalState] = useState({ isOpen: false, projectName: '', brochureUrl: '' });
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    const handleOpenModal = (e) => {
      setModalState({
        isOpen: true,
        projectName: e.detail.projectName,
        brochureUrl: e.detail.brochureUrl,
      });
      setSaveError('');
      document.body.style.overflow = 'hidden';
      window.dispatchEvent(new CustomEvent('globalModalState', { detail: { isOpen: true } }));
    };

    window.addEventListener('openBrochureModal', handleOpenModal);
    return () => window.removeEventListener('openBrochureModal', handleOpenModal);
  }, []);

  const handleClose = () => {
    setModalState(prev => ({ ...prev, isOpen: false }));
    document.body.style.overflow = '';
    window.dispatchEvent(new CustomEvent('globalModalState', { detail: { isOpen: false } }));
    // Reset form after exit animation
    setTimeout(() => {
      setSubmitted(false);
      setSaveError('');
      setFormData({ name: '', email: '', phone: '' });
    }, 400);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && modalState.isOpen) handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalState.isOpen]);

  const handleChange = (e) => {
    setSaveError('');
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setSaveError('');

    // ✅ AWAIT the Sanity lead save — enquiry MUST be recorded before brochure is released
    try {
      const res = await fetch('/api/submit-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          project: modalState.projectName,
          source: 'Brochure Download',
        }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        // Show a non-blocking warning — still let the user download
        console.warn('Lead save returned an error:', json.error);
        setSaveError('Note: Your enquiry could not be fully saved. Please contact us directly on WhatsApp.');
      }
    } catch (err) {
      console.error('Network error while saving lead:', err);
      setSaveError('Note: Your enquiry could not be fully saved. Please contact us directly on WhatsApp.');
    }

    // ✅ Trigger brochure download via server-side proxy so browser forces
    //    a file save instead of opening the PDF in a new tab (cross-origin issue fix)
    if (modalState.brochureUrl) {
      let fileName = `${modalState.projectName.replace(/\s+/g, '-')}-Brochure`;
      const url = modalState.brochureUrl;
      if (url.endsWith('.pdf')) fileName += '.pdf';
      else if (url.endsWith('.jpg') || url.endsWith('.jpeg')) fileName += '.jpg';
      else fileName += '.pdf';

      // Route the request through our Next.js proxy (/api/download-brochure)
      // which adds Content-Disposition: attachment, forcing a real download
      const proxyUrl = `/api/download-brochure?url=${encodeURIComponent(url)}&name=${encodeURIComponent(fileName)}`;

      const link = document.createElement('a');
      link.href = proxyUrl;
      link.download = fileName;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    // Build WhatsApp message
    let text = `Hello Vetical Builds Team,\n\nI am interested in your property project.\n\nName: ${formData.name}\nPhone: ${formData.phone}\n`;
    if (formData.email) text += `Email: ${formData.email}\n`;
    text += `Project: ${modalState.projectName}\n\nI would like to know more about the pricing, availability, and site visit details.\n\nPlease contact me with further information.\n\nThank you.`;

    const encodedText = encodeURIComponent(text);
    const waUrl = `https://wa.me/919501731511?text=${encodedText}`;
    setWhatsappUrl(waUrl);

    setIsSending(false);
    setSubmitted(true);

    // Open WhatsApp after 2.5s
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 2500);
  };

  return (
    <AnimatePresence>
      {modalState.isOpen && (
        <motion.div 
          className={styles.overlayWrapper}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className={styles.overlay} onClick={handleClose} />
          <motion.div 
            className={styles.modal}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
          >
            <button className={styles.closeBtn} onClick={handleClose}>
              <FiX size={24} />
            </button>

            {!submitted ? (
              <div className={styles.modalContent}>
                <h3 className={styles.modalTitle} style={{ fontWeight: 'bold' }}>For Full Information,<br/>Download Brochure</h3>
                <p className={styles.modalSub}>Enter your details to download the complete brochure for <strong>{modalState.projectName}</strong>.</p>
                
                <form onSubmit={handleSubmit} className={styles.form}>
                  <input type="text" name="_honey" style={{ display: 'none' }} />
                  <div className={styles.inputGroup}>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" required maxLength="100" className={styles.input} autoFocus />
                  </div>
                  <div className={styles.inputGroup}>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" required maxLength="100" className={styles.input} />
                  </div>
                  <div className={styles.inputGroup}>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" required maxLength="20" className={styles.input} />
                  </div>
                  <button type="submit" className={styles.submitBtn} disabled={isSending}>
                    {isSending ? 'Saving your enquiry...' : <><FiDownload /> Download Now</>}
                  </button>
                </form>
                {saveError && (
                  <p className={styles.saveErrorText} style={{ color: '#c0392b', fontSize: '0.78rem', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <FiAlertCircle size={14} /> {saveError}
                  </p>
                )}
                <p className={styles.privacyText}>Your information is secure. We hate spam as much as you do.</p>
              </div>
            ) : (
              <motion.div 
                className={styles.successContent}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className={styles.successIconWrapper}>
                  <motion.svg 
                    className={styles.successSvg} 
                    viewBox="0 0 50 50"
                    initial="hidden"
                    animate="visible"
                  >
                    <motion.circle 
                      cx="25" cy="25" r="22" 
                      fill="transparent" 
                      stroke="#0E7A74" 
                      strokeWidth="3"
                      variants={{
                        hidden: { pathLength: 0 },
                        visible: { pathLength: 1, transition: { duration: 0.6, ease: "easeOut" } }
                      }}
                    />
                    <motion.path 
                      d="M16 26l6 6 13-13" 
                      fill="transparent" 
                      stroke="#0E7A74" 
                      strokeWidth="4" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      variants={{
                        hidden: { pathLength: 0 },
                        visible: { pathLength: 1, transition: { duration: 0.4, delay: 0.4, ease: "easeOut" } }
                      }}
                    />
                  </motion.svg>
                </div>
                <h3 className={styles.modalTitle}>Success!</h3>
                <p className={styles.modalSub}>Your brochure download has started.</p>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={styles.whatsappBtn} onClick={handleClose}>
                  Continue to WhatsApp
                </a>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
