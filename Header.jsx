// Header.jsx
import React from 'react';
import '../styles/main.css';

export default function Header({ onProfileClick }) {
    return (
        <header style={{
            background: 'var(--white)',
            padding: '1rem 2rem',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>🏥</div>
                <h1 style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>Smart Medical Inventory Dashboard</h1>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ position: 'relative', cursor: 'pointer' }}>
                    <span style={{ fontSize: '1.2rem' }}>🔔</span>
                    <span style={{
                        position: 'absolute', top: '-5px', right: '-5px',
                        background: 'var(--danger)', color: 'white',
                        borderRadius: '50%', padding: '2px 5px', fontSize: '0.7rem'
                    }}>3</span>
                </div>

                <div
                    onClick={onProfileClick}
                    style={{
                        display: 'flex', alignItems: 'center', gap: '0.5rem',
                        cursor: 'pointer', padding: '0.5rem', borderRadius: '4px',
                        background: '#f1f5f9'
                    }}
                >
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>Admin User</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>System Admin</div>
                    </div>
                    <div style={{ fontSize: '1.5rem' }}>👤</div>
                </div>

                <button className="text-red" style={{ background: 'transparent' }}>Logout</button>
            </div>
        </header>
    );
}
