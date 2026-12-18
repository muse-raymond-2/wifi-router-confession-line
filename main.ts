const fs = require("node:fs");

const line = "I cut out during your final boss fight because you named me 'NETGEAR-5G' instead of Greg, like you promised in 2019.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
