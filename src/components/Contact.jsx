import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle, FaSpinner } from 'react-icons/fa';

function Contact() {
  const [showPopup, setShowPopup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate a professional delay of 4.5 seconds
    setTimeout(() => {
      setIsLoading(false);
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 3000);
    }, 4500);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', width: '100%', position: 'relative' }}>
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            style={{
              position: 'fixed',
              top: '40px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              padding: '16px 24px',
              borderRadius: '16px',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              zIndex: 1000,
              border: '1px solid var(--accent-emerald)'
            }}
          >
            <FaCheckCircle style={{ color: 'var(--accent-emerald)', fontSize: '1.2rem' }} />
            <div>
              <h4 style={{ margin: 0, color: 'var(--text-primary)', fontSize: '0.95rem', fontWeight: '600' }}>Success!</h4>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Your message is successfully sent.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bento-card"
        style={{ maxWidth: '900px', width: '100%', padding: '40px' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h1 className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '16px' }}>
            Get in Touch
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            We'd love to hear from you. Our team is always here to chat.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '48px' }}>
          {/* Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div>
              <h3 style={{ color: 'var(--text-primary)', fontSize: '1.2rem', marginBottom: '8px', fontWeight: '600' }}>Contact Information</h3>
              <p style={{ color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>Fill out the form or reach us directly.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-emerald)' }}>
                  <FaPhone />
                </div>
                <div>
                  <div style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>Phone</div>
                  <div style={{ color: 'var(--text-primary)', fontWeight: '500' }}>0312-9225163</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(6, 182, 212, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)' }}>
                  <FaEnvelope />
                </div>
                <div>
                  <div style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>Email</div>
                  <div style={{ color: 'var(--text-primary)', fontWeight: '500' }}>support@expensetracker.com</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-violet)' }}>
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <div style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>Location</div>
                  <div style={{ color: 'var(--text-primary)', fontWeight: '500' }}>Karachi, Pakistan</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', color: 'var(--text-tertiary)', fontSize: '0.8rem', marginBottom: '6px', fontWeight: '500' }}>First Name</label>
                <input type="text" className="premium-input" placeholder="John" required disabled={isLoading} />
              </div>
              <div>
                <label style={{ display: 'block', color: 'var(--text-tertiary)', fontSize: '0.8rem', marginBottom: '6px', fontWeight: '500' }}>Last Name</label>
                <input type="text" className="premium-input" placeholder="Doe" required disabled={isLoading} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--text-tertiary)', fontSize: '0.8rem', marginBottom: '6px', fontWeight: '500' }}>Email</label>
              <input type="email" className="premium-input" placeholder="john@example.com" required disabled={isLoading} />
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--text-tertiary)', fontSize: '0.8rem', marginBottom: '6px', fontWeight: '500' }}>Message</label>
              <textarea className="premium-input" rows="4" style={{ resize: 'none' }} placeholder="How can we help you?" required disabled={isLoading}></textarea>
            </div>
            <button
              type="submit"
              className="magnetic-button"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', opacity: isLoading ? 0.7 : 1, cursor: isLoading ? 'not-allowed' : 'pointer' }}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  Sending... <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}><FaSpinner /></motion.div>
                </>
              ) : (
                <>
                  Send Message <FaPaperPlane style={{ fontSize: '0.8rem' }} />
                </>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

export default Contact;
