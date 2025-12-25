// TemperatureChart.jsx
import React from 'react';
import '../styles/dashboard.css'; // Reusing dashboard styles for consistency

export default function TemperatureChart({ sensorData, categories }) {
    // 1. Calculate Average Temperature per Category
    const categoryStats = categories.map(cat => {
        // Filter sensors for this category
        const sensors = sensorData.filter(s => s.Category_ID === cat.Category_Id);

        // Calculate Sum
        const totalTemp = sensors.reduce((acc, curr) => acc + curr.Temperature_Value, 0);

        // Calculate Avg
        const avgTemp = sensors.length > 0 ? (totalTemp / sensors.length).toFixed(1) : 0;

        return {
            name: cat.Category_Name,
            temp: parseFloat(avgTemp),
            target: cat.Temperature
        };
    });

    // Max temp for scaling the graph height (e.g., if max is 30, 30 = 100% height)
    const maxTemp = Math.max(...categoryStats.map(c => c.temp), 30);

    return (
        <div className="card" style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3>Live Temperature Monitoring</h3>
                <span style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>Average Sensor Readings (°C)</span>
            </div>

            {/* The Graph Container */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'flex-end',
                height: '250px',
                paddingTop: '30px',
                borderBottom: '2px solid var(--border)'
            }}>
                {categoryStats.map((stat) => (
                    <div key={stat.name} style={{ textAlign: 'center', width: '12%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                        {/* The Bar */}
                        <div
                            className="bar"
                            style={{
                                height: `${(stat.temp / maxTemp) * 200}px`, // Scale height
                                width: '100%',
                                backgroundColor: getBarColor(stat.temp),
                                borderRadius: '4px 4px 0 0',
                                transition: 'height 1s ease',
                                position: 'relative'
                            }}
                        >
                            {/* Tooltip on Hover (Simple title attribute or custom) */}
                            <div style={{
                                position: 'absolute', top: '-25px', width: '100%',
                                fontWeight: 'bold', fontSize: '0.9rem', color: 'var(--text-dark)'
                            }}>
                                {stat.temp}°
                            </div>
                        </div>

                        {/* X-Axis Label */}
                        <div style={{ marginTop: '10px', fontSize: '0.8rem', color: 'var(--secondary)', height: '40px' }}>
                            {stat.name}
                        </div>
                    </div>
                ))}
            </div>

            {/* Legend */}
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1.5rem', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><span style={{ width: 10, height: 10, background: '#3b82f6' }}></span> Optimal</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><span style={{ width: 10, height: 10, background: '#ef4444' }}></span> Critical</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><span style={{ width: 10, height: 10, background: '#10b981' }}></span> Normal</div>
            </div>
        </div>
    );
}

// Helper for Color Logic
const getBarColor = (temp) => {
    if (temp < 10) return '#3b82f6'; // Blue for Cold
    if (temp > 25) return '#ef4444'; // Red for Hot
    return '#10b981'; // Green for Normal
};
