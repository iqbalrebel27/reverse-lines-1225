import * as fs from "fs";

const files = fs.readdirSync("/input");
const file = files[0];
const text = fs.readFileSync("/input/" + file, "utf8");
const lines = text.split("\n");
const reversed = lines.map((line) => [...line].reverse().join(""));
let result = reversed.join("\n");
if (result && !result.endsWith("\n")) {
  result += "\n";
}
fs.writeFileSync("/output/" + file.slice(0, -3) + ".out", result);
