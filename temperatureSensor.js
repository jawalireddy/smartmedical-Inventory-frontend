// temperatureSensor.js
// Generates 1000 dummy sensor records

import { categories } from './categories';

const temperatureSensor = [];

// Helper to get random category
const getRandomCategory = () => categories[Math.floor(Math.random() * categories.length)];

for (let i = 1; i <= 1000; i++) {
    const category = getRandomCategory();

    // Generate temp slightly varying around target
    // e.g. if target 25, gen between 22 and 28
    // if N/A, just gen 22
    let baseTemp = 22;
    if (category.Temperature !== "N/A") {
        baseTemp = parseInt(category.Temperature);
    }

    const randomVariance = (Math.random() * 6) - 3; // -3 to +3
    const tempVal = (baseTemp + randomVariance).toFixed(2);

    temperatureSensor.push({
        Sensor_Data_Id: i,
        Sensor_ID: `SENS-${Math.floor(i / 100) + 1}`, // 10 sensors total
        Category_ID: category.Category_Id,
        Temperature_Value: parseFloat(tempVal),
        Recorded_At: new Date().toISOString() // Current time
    });
}

export { temperatureSensor };
