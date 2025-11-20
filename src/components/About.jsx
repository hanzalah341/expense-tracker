import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bento-card"
        style={{ maxWidth: '800px', width: '100%', padding: '40px' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '16px' }}>
            About Expense Tracker
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            Empowering your financial freedom through intelligent design.
          </p>
        </div>

        <div style={{ display: 'grid', gap: '32px' }}>
          <div>
            <h3 style={{ color: 'var(--text-primary)', fontSize: '1.25rem', marginBottom: '16px', fontWeight: '600' }}>Our Mission</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
              We believe that financial clarity shouldn't come at the cost of complexity. Our mission is to provide a tool that is not only powerful but also a joy to use. By combining advanced technology with premium design, we make tracking expenses feel less like a chore and more like an upgrade to your lifestyle.
            </p>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid var(--border-subtle)'
          }}>
            <h3 style={{ color: 'var(--accent-violet)', fontSize: '1.1rem', marginBottom: '16px', fontWeight: '600' }}>Technology Stack</h3>
            <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', listStyle: 'none', padding: 0 }}>
              {[
                { name: 'React 18', desc: 'Core Framework' },
                { name: 'Firebase', desc: 'Real-time Database' },
                { name: 'Framer Motion', desc: 'Advanced Animations' },
                { name: 'Glassmorphism', desc: 'UI Design System' }
              ].map((tech, index) => (
                <li key={index} style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{tech.name}</span>
                  <span style={{ color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>{tech.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
