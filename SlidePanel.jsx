// SlidePanel.jsx
import React, { useState } from 'react';
import '../styles/slidePanel.css';
import '../styles/main.css';

// Import Data directly as requested
import { categories } from '../data/categories';
import { items } from '../data/items';
import { stock } from '../data/stock';
import { rfid } from '../data/rfid';

export default function SlidePanel({ isOpen, onClose }) {
    const [selectedCatId, setSelectedCatId] = useState("");
    const [selectedItemId, setSelectedItemId] = useState("");

    if (!isOpen) return null;

    // --- Category Logic ---
    const currentCategory = categories.find(c => c.Category_Id.toString() === selectedCatId);
    const catItems = items.filter(i => i.Category_ID.toString() === selectedCatId);
    // Calculate total stock for this category by summing stock of its items
    const catStockCount = catItems.reduce((acc, item) => {
        const s = stock.find(s => s.Item_Id === item.Item_ID);
        return acc + (s ? s.Quantity : 0);
    }, 0);

    // --- Item Logic ---
    const currentItem = items.find(i => i.Item_ID.toString() === selectedItemId);
    const currentStock = currentItem ? stock.find(s => s.Item_Id === currentItem.Item_ID) : null;
    const currentRfid = currentStock ? rfid.find(r => r.Stock_Id === currentStock.Stock_Id) : null;

    return (
        <>
            <div className="slide-overlay" onClick={onClose}></div>
            <div className="slide-panel">
                <div className="panel-header">
                    <h2>Admin Controls</h2>
                    <button onClick={onClose} style={{ background: 'transparent', fontSize: '1.5rem' }}>×</button>
                </div>

                {/* Admin Details */}
                <div className="panel-section">
                    <h3>Admin Profile</h3>
                    <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '4px', marginTop: '0.5rem' }}>
                        <div className="detail-row"><span>Name:</span> <span className="detail-value">Dr. Strange</span></div>
                        <div className="detail-row"><span>Role:</span> <span className="detail-value text-blue">Chief Pharmacist</span></div>
                        <div className="detail-row"><span>ID:</span> <span className="detail-value">ADM-001</span></div>
                    </div>
                </div>

                {/* Category Dropdown */}
                <div className="panel-section">
                    <label>Check Category Details</label>
                    <select
                        className="panel-select"
                        value={selectedCatId}
                        onChange={(e) => setSelectedCatId(e.target.value)}
                    >
                        <option value="">Select Category...</option>
                        {categories.map(c => <option key={c.Category_Id} value={c.Category_Id}>{c.Category_Name}</option>)}
                    </select>

                    {currentCategory && (
                        <div style={{ background: '#f0fdf4', padding: '1rem', borderRadius: '4px', border: '1px solid #bbf7d0' }}>
                            <div className="detail-row"><span>ID:</span> <span className="detail-value">{currentCategory.Category_Id}</span></div>
                            <div className="detail-row"><span>Temp Limit:</span> <span className="detail-value">{currentCategory.Temperature}</span></div>
                            <div className="detail-row"><span>Total Items:</span> <span className="detail-value">{catItems.length}</span></div>
                            <div className="detail-row"><span>Total Stock:</span> <span className="detail-value">{catStockCount} units</span></div>
                        </div>
                    )}
                </div>

                {/* Item Dropdown */}
                <div className="panel-section">
                    <label>Inspect Specific Item</label>
                    <select
                        className="panel-select"
                        value={selectedItemId}
                        onChange={(e) => setSelectedItemId(e.target.value)}
                    >
                        <option value="">Select Item...</option>
                        {/* Showing first 100 items only to keep dropdown fast/simple */}
                        {items.slice(0, 100).map(i => <option key={i.Item_ID} value={i.Item_ID}>{i.Item_Name}</option>)}
                    </select>
                    {selectedItemId && !currentItem && <div style={{ color: 'red' }}>Item not found.</div>}

                    {currentItem && currentStock && (
                        <div style={{ background: '#eff6ff', padding: '1rem', borderRadius: '4px', border: '1px solid #bfdbfe' }}>
                            <div className="detail-row"><span>Name:</span> <span className="detail-value">{currentItem.Item_Name}</span></div>
                            <div className="detail-row"><span>Mfg:</span> <span className="detail-value">{currentItem.Manufacturer}</span></div>
                            <div className="detail-row"><span>Unit:</span> <span className="detail-value">{currentItem.Unit}</span></div>
                            <div className="detail-row"><span>Stock:</span> <span className="detail-value">{currentStock.Quantity}</span></div>
                            <div className="detail-row"><span>RFID:</span> <span className="detail-value" style={{ fontFamily: 'monospace' }}>{currentRfid ? currentRfid.RFID_Tag : 'N/A'}</span></div>
                            <div className="detail-row"><span>Expiry:</span> <span className="detail-value text-red">{currentStock.Expiry_Date}</span></div>
                        </div>
                    )}
                </div>

            </div>
        </>
    );
}
