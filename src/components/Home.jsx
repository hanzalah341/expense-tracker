import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaRocket, FaShieldAlt, FaChartLine, FaArrowRight } from "react-icons/fa";

const Home = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
      textAlign: 'center',
      padding: '20px'
    }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ maxWidth: '800px' }}
      >
        <div style={{
          display: 'inline-block',
          padding: '6px 16px',
          borderRadius: '100px',
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid var(--border-subtle)',
          color: 'var(--accent-cyan)',
          fontSize: '0.85rem',
          fontWeight: '600',
          marginBottom: '24px'
        }}>
          v2.0 is here
        </div>

        <h1 style={{
          fontSize: '5rem',
          fontWeight: '800',
          lineHeight: '1.1',
          marginBottom: '24px',
          letterSpacing: '-0.02em'
        }}>
          <span className="text-gradient">Master Your</span><br />
          <span className="text-aurora">Financial Future</span>
        </h1>

        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 48px', lineHeight: '1.6' }}>
          The most advanced expense tracker ever built. Real-time analytics, intelligent categorization, and a design that feels like magic.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '80px' }}>
          <Link to="/expenses" style={{ textDecoration: 'none' }}>
            <button className="magnetic-button" style={{ fontSize: '1.1rem', padding: '16px 40px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              Get Started <FaArrowRight style={{ fontSize: '0.9rem' }} />
            </button>
          </Link>
          <Link to="/about" style={{ textDecoration: 'none' }}>
            <button className="magnetic-button secondary" style={{ fontSize: '1.1rem', padding: '16px 40px' }}>
              Learn More
            </button>
          </Link>
        </div>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px',
        width: '100%',
        maxWidth: '1200px'
      }}>
        {[
          { icon: <FaRocket />, title: "Lightning Fast", desc: "Built on a modern stack for instant interactions and zero latency." },
          { icon: <FaShieldAlt />, title: "Bank-Grade Security", desc: "Your data is encrypted and protected by enterprise-level security protocols." },
          { icon: <FaChartLine />, title: "Real-time Analytics", desc: "Visualize your spending habits with beautiful, interactive charts." }
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
            className="bento-card"
            style={{ textAlign: 'left', padding: '32px' }}
          >
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              color: 'var(--text-primary)',
              marginBottom: '20px'
            }}>
              {item.icon}
            </div>
            <h3 style={{ marginBottom: '12px', color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: '600' }}>{item.title}</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Home;