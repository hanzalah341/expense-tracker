import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "./firebase";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import AddExpenseForm from "./components/AddExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Analytics from "./components/Analytics";
import BudgetCard from "./components/BudgetCard";
import TopLoadingBar from "./components/TopLoadingBar";
import "./App.css";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  return auth.currentUser ? children : <Navigate to="/login" />;
};

// Authenticated Route Component for Login/Signup
const AuthenticatedRoute = ({ children }) => {
  return auth.currentUser ? <Navigate to="/" /> : children;
};

const AnimatedRoutes = ({ user, income, expense, balance, expenses }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/expenses" element={
          <ProtectedRoute>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              style={{ width: '100%' }}
            >
              <div style={{ marginBottom: '40px', textAlign: 'center' }}>
                <h1 className="text-gradient" style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '10px' }}>
                  Dashboard
                </h1>
                <p style={{ color: 'var(--text-secondary)' }}>Track your financial health in real-time.</p>
              </div>

              {/* Bento Grid Stats */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '24px',
                marginBottom: '40px'
              }}>
                <div className="bento-card">
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '8px' }}>Total Balance</div>
                  <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                    PKR {balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--accent-emerald)' }}>
                    <span>+2.5%</span>
                    <span style={{ color: 'var(--text-tertiary)' }}>vs last month</span>
                  </div>
                </div>

                <div className="bento-card">
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '8px' }}>Income</div>
                  <div style={{ fontSize: '2rem', fontWeight: '600', color: 'var(--accent-emerald)' }}>
                    PKR {income.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div style={{ width: '100%', height: '4px', background: 'rgba(16, 185, 129, 0.1)', marginTop: '15px', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ width: '70%', height: '100%', background: 'var(--accent-emerald)' }}></div>
                  </div>
                </div>

                <div className="bento-card">
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '8px' }}>Expenses</div>
                  <div style={{ fontSize: '2rem', fontWeight: '600', color: 'var(--accent-rose)' }}>
                    PKR {Math.abs(expense).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div style={{ width: '100%', height: '4px', background: 'rgba(244, 63, 94, 0.1)', marginTop: '15px', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ width: '45%', height: '100%', background: 'var(--accent-rose)' }}></div>
                  </div>
                </div>
              </div>

              {/* Budget Section */}
              <BudgetCard expense={expense} user={user} income={income} />

              {/* Analytics Section */}
              <Analytics expenses={expenses} />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px', alignItems: 'start' }}>
                <div className="bento-card" style={{ minHeight: '500px' }}>
                  <ExpenseList expenses={expenses} />
                </div>
                <div style={{ position: 'sticky', top: '20px' }}>
                  <AddExpenseForm user={user} />
                </div>
              </div>
            </motion.div>
          </ProtectedRoute>
        } />
        <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
        <Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
        <Route path="/signup" element={<AuthenticatedRoute><Signup /></AuthenticatedRoute>} />
        <Route path="/login" element={<AuthenticatedRoute><Login /></AuthenticatedRoute>} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  const [user, setUser] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      // Query expenses for the current user only
      const q = query(
        collection(db, "expenses"),
        where("uid", "==", user.uid)
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const expensesData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        // Sort by createdAt descending (newest first) in JavaScript
        // to avoid needing a composite index in Firestore
        expensesData.sort((a, b) => {
          const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt);
          const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt);
          return dateB - dateA;
        });

        setExpenses(expensesData);

        const totalIncome = expensesData
          .filter((item) => item.amount > 0)
          .reduce((acc, item) => acc + item.amount, 0);

        const totalExpense = expensesData
          .filter((item) => item.amount < 0)
          .reduce((acc, item) => acc + item.amount, 0);

        setIncome(totalIncome);
        setExpense(totalExpense);
        setBalance(totalIncome + totalExpense);
      });

      return () => unsubscribe();
    } else {
      setExpenses([]);
      setIncome(0);
      setExpense(0);
      setBalance(0);
    }
  }, [user]);

  if (loading) {
    return (
      <div style={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'var(--bg-primary)',
        color: 'var(--accent-emerald)'
      }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          style={{ width: '40px', height: '40px', border: '3px solid rgba(16, 185, 129, 0.3)', borderTopColor: 'var(--accent-emerald)', borderRadius: '50%' }}
        />
      </div>
    );
  }

  return (
    <Router>
      <TopLoadingBar />
      <div className="app-container">
        {user && <Navbar user={user} />}
        <div className="content-stage">
          <AnimatedRoutes user={user} income={income} expense={expense} balance={balance} expenses={expenses} />
        </div>
      </div>
    </Router>
  );
};

export default App;
