import { useState } from "react";
import { deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { motion, AnimatePresence } from "framer-motion";
import { FaEdit, FaTrash, FaSave, FaTimes, FaSearch, FaArrowUp, FaArrowDown, FaUtensils, FaCar, FaLightbulb, FaShoppingBag, FaHeartbeat, FaGamepad, FaEllipsisH, FaMoneyBillWave, FaShoppingBasket } from "react-icons/fa";

const categoryIcons = {
  income: <FaMoneyBillWave />,
  grocery: <FaShoppingBasket />,
  food: <FaUtensils />,
  transport: <FaCar />,
  utilities: <FaLightbulb />,
  shopping: <FaShoppingBag />,
  health: <FaHeartbeat />,
  entertainment: <FaGamepad />,
  other: <FaEllipsisH />
};

const ExpenseList = ({ expenses }) => {
  const [isEditing, setIsEditing] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editTime, setEditTime] = useState("");
  const [search, setSearch] = useState("");

  const filteredExpenses = expenses.filter(expense =>
    expense.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this expense?");
    if (confirmDelete) {
      try {
        await deleteDoc(doc(db, "expenses", id));
      } catch (error) {
        console.error("Error deleting expense: ", error);
      }
    }
  };

  const handleEdit = (expense) => {
    setIsEditing(expense.id);
    setEditTitle(expense.title);
    setEditAmount(expense.amount);
    setEditDate(expense.date);
    setEditTime(expense.time);
  };

  const handleUpdate = async (id) => {
    try {
      const expenseDoc = doc(db, "expenses", id);
      await updateDoc(expenseDoc, {
        title: editTitle,
        amount: parseFloat(editAmount),
        date: editDate,
        time: editTime,
      });
      setIsEditing(null);
    } catch (error) {
      console.error("Error updating expense: ", error);
    }
  };

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', fontWeight: '600' }}>Recent Transactions</h3>
        <div style={{ position: 'relative', width: '200px' }}>
          <FaSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)', fontSize: '0.9rem' }} />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="premium-input"
            style={{ paddingLeft: '36px', paddingTop: '8px', paddingBottom: '8px', fontSize: '0.85rem' }}
          />
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '4px' }}>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <AnimatePresence>
            {filteredExpenses.map((expense, index) => (
              <motion.li
                key={expense.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ delay: index * 0.03 }}
                style={{
                  padding: "16px",
                  borderRadius: "16px",
                  background: 'rgba(255, 255, 255, 0.6)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'background 0.2s ease'
                }}
                whileHover={{ background: 'rgba(255, 255, 255, 1)', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}
              >
                {isEditing === expense.id ? (
                  <div style={{ display: 'flex', gap: '8px', width: '100%', alignItems: 'center', flexWrap: 'wrap' }}>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="premium-input"
                      style={{ flex: 1, padding: '8px' }}
                    />
                    <input
                      type="number"
                      value={editAmount}
                      onChange={(e) => setEditAmount(e.target.value)}
                      className="premium-input"
                      style={{ width: '80px', padding: '8px' }}
                    />
                    <button onClick={() => handleUpdate(expense.id)} className="magnetic-button" style={{ padding: '8px 16px', fontSize: '0.8rem' }}><FaSave /></button>
                    <button onClick={() => setIsEditing(null)} className="magnetic-button secondary" style={{ padding: '8px 16px', fontSize: '0.8rem' }}><FaTimes /></button>
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        background: expense.amount > 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(244, 63, 94, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: expense.amount > 0 ? 'var(--accent-emerald)' : 'var(--accent-rose)',
                        fontSize: '1.1rem'
                      }}>
                        {expense.category && categoryIcons[expense.category] ? categoryIcons[expense.category] : (expense.amount > 0 ? <FaArrowUp /> : <FaArrowDown />)}
                      </div>
                      <div>
                        <div style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--text-primary)' }}>{expense.title}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                          {expense.category ? expense.category.charAt(0).toUpperCase() + expense.category.slice(1) : 'Uncategorized'} • {expense.date} <span style={{ opacity: 0.6 }}>at</span> {expense.time}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                      <div style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: expense.amount > 0 ? 'var(--accent-emerald)' : 'var(--text-primary)',
                        textAlign: 'right'
                      }}>
                        {expense.amount > 0 ? '+' : ''}PKR {Math.abs(expense.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </div>
                      <div style={{ display: 'flex', gap: '8px', opacity: 0.5 }} className="actions">
                        <button
                          onClick={() => handleEdit(expense)}
                          style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.9rem' }}
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(expense.id)}
                          style={{ background: 'none', border: 'none', color: 'var(--accent-rose)', cursor: 'pointer', fontSize: '0.9rem' }}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {filteredExpenses.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-tertiary)' }}>
            <p>No transactions found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseList;
