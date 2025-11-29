import { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { motion } from "framer-motion";
import { FaPlus, FaUtensils, FaCar, FaLightbulb, FaShoppingBag, FaHeartbeat, FaGamepad, FaEllipsisH, FaMoneyBillWave, FaShoppingBasket } from "react-icons/fa";

const categories = [
  { id: 'income', label: 'Income', icon: <FaMoneyBillWave /> },
  { id: 'grocery', label: 'Grocery', icon: <FaShoppingBasket /> },
  { id: 'food', label: 'Food & Dining', icon: <FaUtensils /> },
  { id: 'transport', label: 'Transportation', icon: <FaCar /> },
  { id: 'utilities', label: 'Utilities', icon: <FaLightbulb /> },
  { id: 'shopping', label: 'Shopping', icon: <FaShoppingBag /> },
  { id: 'health', label: 'Health', icon: <FaHeartbeat /> },
  { id: 'entertainment', label: 'Entertainment', icon: <FaGamepad /> },
  { id: 'other', label: 'Other', icon: <FaEllipsisH /> },
];

const AddExpenseForm = ({ user }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState(() => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
  const [category, setCategory] = useState("other");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (title && amount && date && time && user) {
      // If category is income, ensure amount is positive, otherwise negative for expenses
      const finalAmount = category === 'income' ? Math.abs(parseFloat(amount)) : -Math.abs(parseFloat(amount));

      await addDoc(collection(db, "expenses"), {
        uid: user.uid,
        title,
        amount: finalAmount,
        date,
        time,
        category,
        createdAt: new Date(),
      });
      setTitle("");
      setAmount("");
      // Reset to current time/date
      setDate(new Date().toISOString().split('T')[0]);
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
      setCategory("other");
    }
  };

  return (
    <motion.div
      className="bento-card"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h3 style={{ color: 'var(--text-primary)', marginBottom: '20px', fontSize: '1.1rem', fontWeight: '600' }}>
        New Transaction
      </h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', color: 'var(--text-tertiary)', fontSize: '0.8rem', marginBottom: '6px', fontWeight: '500' }}>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Grocery Shopping"
            className="premium-input"
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div>
            <label style={{ display: 'block', color: 'var(--text-tertiary)', fontSize: '0.8rem', marginBottom: '6px', fontWeight: '500' }}>Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="premium-input"
            />
          </div>
          <div>
            <label style={{ display: 'block', color: 'var(--text-tertiary)', fontSize: '0.8rem', marginBottom: '6px', fontWeight: '500' }}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="premium-input"
              style={{ appearance: 'none', cursor: 'pointer' }}
            >
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div>
            <label style={{ display: 'block', color: 'var(--text-tertiary)', fontSize: '0.8rem', marginBottom: '6px', fontWeight: '500' }}>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="premium-input"
              style={{ colorScheme: 'light' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', color: 'var(--text-tertiary)', fontSize: '0.8rem', marginBottom: '6px', fontWeight: '500' }}>Time</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="premium-input"
              style={{ colorScheme: 'light' }}
            />
          </div>
        </div>
        <button
          type="submit"
          className="magnetic-button"
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '8px',
            marginTop: '8px',
            width: '100%'
          }}
        >
          <FaPlus style={{ fontSize: '0.9rem' }} /> Add Transaction
        </button>
      </form>
    </motion.div>
  );
};

export default AddExpenseForm;
