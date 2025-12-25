// rfid.js
// Generates 1000 dummy RFID records linked to stock

import { stock } from './stock';

const rfid = [];

for (let i = 1; i <= 1000; i++) {
    const stockItem = stock[i - 1];

    rfid.push({
        RFID_Id: i,
        Stock_Id: stockItem.Stock_Id,
        RFID_Tag: `RFID-${stockItem.Stock_Id.toString().padStart(4, '0')}-${Math.random().toString(36).substring(7).toUpperCase()}`,
        Batch_Size: 50, // Fixed batch size as per example logic
        Assigned_Date: stockItem.Stocked_Date // RFID assigned when stocked
    });
}

export { rfid };
