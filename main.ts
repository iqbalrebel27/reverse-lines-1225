import fs from "node:fs";
const n = fs.readdirSync("/input")[0];
let r = [...fs.readFileSync("/input/" + n, "utf8")]
  .reverse().join("").split("\n").reverse().join("\n");
if (r && !r.endsWith("\n")) r += "\n";
fs.writeFileSync("/output/" + n.slice(0, -3) + ".out", r);
