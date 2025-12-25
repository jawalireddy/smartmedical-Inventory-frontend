// InventoryTable.jsx
import React from 'react';
import '../styles/dashboard.css';

export default function InventoryTable({ items }) {
    // Simple pagination logic (showing first 50 only for performance/demo)
    const displayItems = items.slice(0, 50);

    return (
        <div className="table-container">
            <div className="table-header">
                <h2>Live Inventory Status</h2>
                <span style={{ color: 'var(--secondary)', fontSize: '0.9rem' }}>Showing top 50 of {items.length} records</span>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Item Name</th>
                        <th>Category</th>
                        <th>Qty</th>
                        <th>Unit</th>
                        <th>RFID Tag</th>
                        <th>Expiry</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {displayItems.map((item) => (
                        <tr key={item.uuid}> {/* using generated uuid for uniqueness in combined data */}
                            <td style={{ fontWeight: '500' }}>{item.Item_Name}</td>
                            <td><span className="badge" style={{ background: '#e0f2fe', color: '#0369a1' }}>{item.Category_Name}</span></td>
                            <td style={{ fontWeight: 'bold' }}>{item.Quantity}</td>
                            <td>{item.Unit}</td>
                            <td style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{item.RFID_Tag || 'N/A'}</td>
                            <td style={{ color: item.isExpired ? 'red' : 'inherit' }}>{item.Expiry_Date}</td>
                            <td>
                                {item.Quantity < 10 ?
                                    <span className="badge badge-danger">Low Stock</span> :
                                    <span className="badge badge-success">In Stock</span>
                                }
                            </td>
                            <td>
                                <button className="action-btn btn-view">View</button>
                                <button className="action-btn btn-delete">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
