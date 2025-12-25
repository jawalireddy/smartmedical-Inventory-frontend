// -----------------------------------------------------------------------------
// DATA FILE: items.js
// -----------------------------------------------------------------------------
// This file generates 1000 Fake Items automatically.
// In a real app, this would come from a Database API.
// Here, we use a simple "Loop" to create 1000 items so your dashboard looks full.

import { categories } from './categories';

const items = [];
const manufacturers = ["Pfizer", "Novartis", "Roche", "Sanofi", "GlaxoSmithKline", "Johnson & Johnson"];
const units = ["Box", "Strip", "Vial", "Bottle", "Pack", "Unit"];

// Helper function to pick a random item from a list
// Example: getRandom(units) might return "Box" or "Vial" randomly.
const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

for (let i = 1; i <= 1000; i++) {
    const category = getRandom(categories);

    items.push({
        Item_ID: i,
        Item_Name: `Item-${i} ${category.Category_Name.slice(0, 3)}`, // Example: Item-1 Tab
        Category_ID: category.Category_Id,
        Unit: getRandom(units),
        Manufacturer: getRandom(manufacturers)
    });
}

export { items };
