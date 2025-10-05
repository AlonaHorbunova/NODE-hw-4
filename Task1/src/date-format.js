import { DateTime } from "luxon";

const now = DateTime.now();

const format1 = now.toFormat("dd-MM-yyyy");

const format2 = now.toFormat("MMM d yy");

const format3 = now.toFormat("dddd");

console.log(`Поточний час (DateTime.now()): ${now.toISO()}`);
console.log("----------------------------------------------------");
console.log(`1. Формат "DD-MM-YYYY":  ${format1}`);
console.log(`2. Формат "MMM D YY":    ${format2}`);
console.log(`3. Формат "dddd":        ${format3}`);
