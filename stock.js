// stock.js
// Generates 1000 dummy stock records linked to items

import { items } from './items';

const stock = [];
const suppliers = ["MedSupply Co.", "PharmaDist Inc.", "HealthCare Logistics", "Global Meds"];

// Helper for random date within range
const randomDate = (start, end) => {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString().split('T')[0];
};

for (let i = 1; i <= 1000; i++) {
    // One stock entry per item for simplicity in this 1-to-1 mapping for demo
    // Or we could have multiple stocks per item. Let's do 1-to-1 to match 1000 items = 1000 stock records easily.
    const item = items[i - 1];

    stock.push({
        Stock_Id: i,
        Item_Id: item.Item_ID,
        Quantity: Math.floor(Math.random() * 200), // 0 to 199
        Stocked_Date: randomDate(new Date(2023, 0, 1), new Date()),
        Manufacturing_Date: randomDate(new Date(2022, 0, 1), new Date(2023, 0, 1)),
        Expiry_Date: randomDate(new Date(), new Date(2026, 0, 1)), // Future date
        Supplier_Name: suppliers[Math.floor(Math.random() * suppliers.length)]
    });
}

export { stock };
