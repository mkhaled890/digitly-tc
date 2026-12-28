require("dotenv").config();
const fs = require("fs");
const path = require("path");
const db = require("./db");

// Read src/data/pcComponents.js directly without modifying it
const filePath = path.join(__dirname, "../src/data/pcComponents.js");
const raw = fs.readFileSync(filePath, "utf8");
const jsCode =
  raw.replace("export const pcComponents =", "const pcComponents =") +
  "\nmodule.exports = pcComponents;";
const tempFn = new Function("module", jsCode);
const mod = { exports: {} };
tempFn(mod);
const pcComponents = mod.exports;

async function seed() {
  const conn = db.promise();
  let count = 0;

  for (const [category, items] of Object.entries(pcComponents)) {
    for (const item of items) {
      await conn.query(
        `INSERT INTO components (id, category, name, socket, ramType, wattage, maxWattage, price)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           name = VALUES(name),
           socket = VALUES(socket),
           ramType = VALUES(ramType),
           wattage = VALUES(wattage),
           maxWattage = VALUES(maxWattage),
           price = VALUES(price)`,
        [
          item.id,
          category,
          item.name,
          item.socket || null,
          item.ramType || null,
          item.wattage || null,
          item.maxWattage || null,
          item.price,
        ],
      );
      count++;
    }
  }

  console.log(`Seeded ${count} components into MySQL!`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
