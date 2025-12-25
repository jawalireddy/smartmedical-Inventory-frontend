// DashboardCards.jsx
import React from 'react';
import '../styles/dashboard.css';

export default function DashboardCards({ totalItems, totalStock, lowStockCount }) {
    return (
        <div className="dashboard-cards">
            <div className="card">
                <h3>Total Items</h3>
                <div className="value text-blue">{totalItems}</div>
            </div>

            <div className="card">
                <h3>Total Stock Batches</h3>
                <div className="value text-blue">{totalStock}</div>
            </div>

            <div className="card" style={{ borderLeftColor: 'var(--danger)' }}>
                <h3>Low Stock Alerts</h3>
                <div className="value text-red">{lowStockCount}</div>
            </div>

            <div className="card" style={{ borderLeftColor: 'var(--success)' }}>
                <h3>System Status</h3>
                <div className="value text-green" style={{ fontSize: '1.5rem' }}>Active</div>
            </div>
        </div>
    );
}
