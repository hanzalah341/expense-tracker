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
      className="navbar-container"
    >
      <div className="glass-panel navbar-dock">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className="dock-link"
            >
              <motion.div
                className={`dock-item ${isActive ? 'active' : ''}`}
                whileHover={{
                  scale: 1.1,
                  y: -5,
                  background: 'rgba(5, 150, 105, 0.05)',
                  color: 'var(--text-primary)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="dock-icon">{item.icon}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeDot"
                    className="active-dot"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}

        {user && (
          <>
            <div className="dock-divider" />
            <motion.button
              onClick={() => auth.signOut()}
              className="dock-logout"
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
