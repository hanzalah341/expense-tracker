import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';

const COLORS = ['#059669', '#34d399', '#10b981', '#6ee7b7', '#047857', '#065f46', '#064e3b'];

const Analytics = ({ expenses }) => {
    // Process data for Pie Chart (Category Breakdown)
    const categoryData = expenses
        .filter(e => e.amount < 0) // Only expenses
        .reduce((acc, curr) => {
            const category = curr.category || 'other';
            const existing = acc.find(item => item.name === category);
            if (existing) {
                existing.value += Math.abs(curr.amount);
            } else {
                acc.push({ name: category, value: Math.abs(curr.amount) });
            }
            return acc;
        }, [])
        .sort((a, b) => b.value - a.value);

    // Process data for Area Chart (Daily Spending Trend)
    const trendData = expenses
        .filter(e => e.amount < 0)
        .reduce((acc, curr) => {
            const date = curr.date; // Assuming date is YYYY-MM-DD
            const existing = acc.find(item => item.date === date);
            if (existing) {
                existing.amount += Math.abs(curr.amount);
            } else {
                acc.push({ date, amount: Math.abs(curr.amount) });
            }
            return acc;
        }, [])
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(-7); // Last 7 days/entries for cleaner view

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '24px' }}>
            {/* Spending by Category */}
            <motion.div
                className="bento-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                style={{ minHeight: '300px', display: 'flex', flexDirection: 'column' }}
            >
                <h3 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', fontWeight: '600', marginBottom: '20px' }}>Spending by Category</h3>
                {categoryData.length > 0 ? (
                    <div style={{ flex: 1, width: '100%', minHeight: '200px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        background: 'rgba(255, 255, 255, 0.9)',
                                        border: '1px solid var(--border-subtle)',
                                        borderRadius: '12px',
                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                    }}
                                    itemStyle={{ color: 'var(--text-primary)' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginTop: '10px' }}>
                            {categoryData.map((entry, index) => (
                                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: COLORS[index % COLORS.length] }} />
                                    {entry.name.charAt(0).toUpperCase() + entry.name.slice(1)}
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-tertiary)' }}>
                        No expense data yet
                    </div>
                )}
            </motion.div>

            {/* Spending Trend */}
            <motion.div
                className="bento-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{ minHeight: '300px', display: 'flex', flexDirection: 'column' }}
            >
                <h3 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', fontWeight: '600', marginBottom: '20px' }}>Spending Trend</h3>
                {trendData.length > 0 ? (
                    <div style={{ flex: 1, width: '100%', minHeight: '200px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData}>
                                <defs>
                                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#059669" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                                <XAxis
                                    dataKey="date"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        background: 'rgba(255, 255, 255, 0.9)',
                                        border: '1px solid var(--border-subtle)',
                                        borderRadius: '12px',
                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="amount"
                                    stroke="#059669"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorAmount)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                ) : (
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-tertiary)' }}>
                        No trend data available
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default Analytics;
