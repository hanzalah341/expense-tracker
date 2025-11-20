import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaWallet, FaInfoCircle, FaEnvelope, FaSignOutAlt, FaSignInAlt, FaUserPlus } from 'react-icons/fa';
import { auth } from '../firebase';

const Navbar = ({ user }) => {
  const location = useLocation();

  const navItems = user ? [
    { path: '/', icon: <FaHome />, label: 'Home' },
    { path: '/expenses', icon: <FaWallet />, label: 'Tracker' },
    { path: '/about', icon: <FaInfoCircle />, label: 'About' },
    { path: '/contact', icon: <FaEnvelope />, label: 'Contact' },
  ] : [
    { path: '/login', icon: <FaSignInAlt />, label: 'Login' },
    { path: '/signup', icon: <FaUserPlus />, label: 'Signup' },
  ];

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-8 left-0 right-0 z-50 flex justify-center pointer-events-none"
      style={{
        position: 'fixed',
        bottom: '30px',
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 1000,
        pointerEvents: 'none'
      }}
    >
      <div className="glass-panel" style={{
        display: 'flex',
        alignItems: 'center',
        padding: '12px 20px',
        borderRadius: '24px',
        gap: '12px',
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(20px)',
        border: '1px solid var(--border-subtle)',
        boxShadow: '0 20px 40px -10px rgba(0,0,0,0.5)',
        pointerEvents: 'auto'
      }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                textDecoration: 'none',
                position: 'relative'
              }}
            >
              <motion.div
                className="dock-item"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '50px',
                  height: '50px',
                  borderRadius: '16px',
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  background: isActive ? 'rgba(5, 150, 105, 0.1)' : 'transparent',
                  transition: 'all 0.3s ease'
                }}
                whileHover={{
                  scale: 1.1,
                  y: -5,
                  background: 'rgba(5, 150, 105, 0.05)',
                  color: 'var(--text-primary)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeDot"
                    style={{
                      position: 'absolute',
                      bottom: '6px',
                      width: '4px',
                      height: '4px',
                      borderRadius: '50%',
                      background: 'var(--accent-cyan)'
                    }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}

        {user && (
          <>
            <div style={{ width: '1px', height: '24px', background: 'var(--border-subtle)', margin: '0 4px' }} />
            <motion.button
              onClick={() => auth.signOut()}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '50px',
                height: '50px',
                borderRadius: '16px',
                border: 'none',
                background: 'transparent',
                color: 'var(--accent-rose)',
                cursor: 'pointer',
                fontSize: '1.1rem'
              }}
              whileHover={{
                scale: 1.1,
                y: -5,
                background: 'rgba(244, 63, 94, 0.1)'
              }}
              whileTap={{ scale: 0.95 }}
            >
              <FaSignOutAlt />
            </motion.button>
          </>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
