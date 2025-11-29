import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaEdit, FaCheck, FaWallet } from 'react-icons/fa';

const BudgetCard = ({ expense, user, income }) => {
    const [budget, setBudget] = useState(() => {
        if (!user) return 50000;
        const savedBudget = localStorage.getItem(`monthlyBudget_${user.uid}`);
        return savedBudget ? parseFloat(savedBudget) : 50000;
    });
    const [isEditing, setIsEditing] = useState(false);
    const [newBudget, setNewBudget] = useState(budget);

    // Auto-update budget when income changes
    useEffect(() => {
        if (user && income > 0) {
            const autoBudget = income > 5000 ? income - 5000 : income;
            setBudget(autoBudget);
            localStorage.setItem(`monthlyBudget_${user.uid}`, autoBudget);
        }
    }, [income, user]);

    useEffect(() => {
        if (user) {
            localStorage.setItem(`monthlyBudget_${user.uid}`, budget);
        }
    }, [budget, user]);

    const handleSave = () => {
        setBudget(parseFloat(newBudget));
        setIsEditing(false);
    };

    const totalExpense = Math.abs(expense);
    const percentage = Math.min((totalExpense / budget) * 100, 100);

    // Determine color based on percentage
    let progressColor = '#10b981'; // Green
    if (percentage > 75) progressColor = '#f59e0b'; // Orange
    if (percentage > 90) progressColor = '#ef4444'; // Red

    return (
        <motion.div
            className="bento-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{ marginBottom: '24px' }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        background: 'rgba(5, 150, 105, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--accent-violet)'
                    }}>
                        <FaWallet />
                    </div>
                    <div>
                        <h3 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', fontWeight: '600' }}>Monthly Budget</h3>
                        <p style={{ color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>Keep your spending on track</p>
                    </div>
                </div>

                {isEditing ? (
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <input
                            type="number"
                            value={newBudget}
                            onChange={(e) => setNewBudget(e.target.value)}
                            className="premium-input"
                            style={{ width: '100px', padding: '8px' }}
                            autoFocus
                        />
                        <button onClick={handleSave} className="magnetic-button" style={{ padding: '8px 12px' }}>
                            <FaCheck />
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={() => setIsEditing(true)}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--text-secondary)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '0.9rem'
                        }}
                    >
                        <span style={{ fontWeight: '600' }}>PKR {budget.toLocaleString()}</span>
                        <FaEdit />
                    </button>
                )}
            </div>

            <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Spent: <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>PKR {totalExpense.toLocaleString()}</span></span>
                <span style={{ color: 'var(--text-tertiary)' }}>{percentage.toFixed(1)}%</span>
            </div>

            <div style={{
                width: '100%',
                height: '12px',
                background: 'rgba(0,0,0,0.05)',
                borderRadius: '100px',
                overflow: 'hidden',
                position: 'relative'
            }}>
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    style={{
                        height: '100%',
                        background: progressColor,
                        borderRadius: '100px',
                        boxShadow: `0 0 10px ${progressColor}40`
                    }}
                />
            </div>

            {percentage >= 100 && (
                <div style={{ marginTop: '12px', color: 'var(--accent-rose)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    ⚠️ You have exceeded your monthly budget!
                </div>
            )}
        </motion.div>
    );
};

export default BudgetCard;
