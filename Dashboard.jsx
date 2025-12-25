// -----------------------------------------------------------------------------
// PAGE: Dashboard.jsx
// -----------------------------------------------------------------------------
// This is the MAIN PAGE of your application.
// It acts like the "Manager". It collects data from all the data files,
// calculates totals (like Low Stock count), and passes that data to the Components (Header, Cards, Table) to display.

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import DashboardCards from '../components/DashboardCards';
import InventoryTable from '../components/InventoryTable';
import SlidePanel from '../components/SlidePanel';
import TemperatureChart from '../components/TemperatureChart';

// We import our dummy data files here
import { categories } from '../data/categories';
import { items } from '../data/items';
import { stock } from '../data/stock';
import { rfid } from '../data/rfid';
import { temperatureSensor } from '../data/temperatureSensor';

export default function Dashboard() {
    // "useState" is like a variable that React watches. When it changes, the screen updates.
    // isPanelOpen: Controls if the Side Menu is visible (true) or hidden (false).
    const [isPanelOpen, setIsPanelOpen] = useState(false);

    // dashboardData: Will hold the final list of items with all details (Name, Qty, Expiry) combined.
    const [dashboardData, setDashboardData] = useState([]);

    // metrics: Holds the summary numbers for the top cards.
    const [metrics, setMetrics] = useState({ totalItems: 0, totalStockBatches: 0, lowStock: 0 });

    // "useEffect" runs once when the page loads. We use it to prepare our data.
    useEffect(() => {
        // Here we COMBINE the data. "items.js" has names, but "stock.js" has quantities.
        // We calculate this connection here so the Table is easy to display.
        const combinedData = items.map(item => {
            const cat = categories.find(c => c.Category_Id === item.Category_ID);
            const stk = stock.find(s => s.Item_Id === item.Item_ID);
            const rfd = stk ? rfid.find(r => r.Stock_Id === stk.Stock_Id) : null;

            // Logic: Expiry Check (Simple string comparison for demo)
            const isExpired = stk ? new Date(stk.Expiry_Date) < new Date() : false;

            return {
                uuid: item.Item_ID, // unique key
                Item_Name: item.Item_Name,
                Category_Name: cat ? cat.Category_Name : 'Unknown',
                Quantity: stk ? stk.Quantity : 0,
                Unit: item.Unit,
                RFID_Tag: rfd ? rfd.RFID_Tag : '-',
                Expiry_Date: stk ? stk.Expiry_Date : '-',
                isExpired: isExpired,
                Category_ID: item.Category_ID // for filtering if implemented mainly
            };
        });

        setDashboardData(combinedData);

        // Calculate Metrics
        const lowStockCount = combinedData.filter(d => d.Quantity < 10).length;
        setMetrics({
            totalItems: items.length,
            totalStockBatches: stock.length, // Logic: 1 stock record = 1 batch in this model
            lowStock: lowStockCount
        });

    }, []);

    return (
        <div className="dashboard-page">
            <Header onProfileClick={() => setIsPanelOpen(true)} />

            <div className="container">
                <DashboardCards
                    totalItems={metrics.totalItems}
                    totalStock={metrics.totalStockBatches}
                    lowStockCount={metrics.lowStock}
                />

                {/* Live Temperature Visuals */}
                <TemperatureChart sensorData={temperatureSensor} categories={categories} />

                <InventoryTable items={dashboardData} />
            </div>

            <SlidePanel isOpen={isPanelOpen} onClose={() => setIsPanelOpen(false)} />
        </div>
    );
}
