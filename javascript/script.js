// ============================================
// FILE: javascript/script.js
// PURPOSE: Entry point loaded by index.html (type="module").
// Shows how named and default imports work, logs to the console.
// HOW TO RUN: serve the folder (e.g. VS Code Live Server);
// ES modules do not load from file:// in most browsers.
// ============================================

import { add, subtract, multiply } from "./math.js";
import developer from "./developer.js";

console.log(add(10, 5));
console.log(subtract(10, 5));
console.log(multiply(10, 5));
console.log(developer.devName);
console.log(developer.skills);
