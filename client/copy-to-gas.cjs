const fs = require("fs");
const path = require("path");

const src = path.resolve(__dirname, "../dist/index.html");
const dest = path.resolve(__dirname, "../Sidebar.html");

fs.writeFileSync(dest, fs.readFileSync(src, "utf8"), "utf8");

console.log("✅ dist/index.html copied to Sidebar.html");
