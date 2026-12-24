import fs from "fs";
const inputName = fs.readdirSync("/input")[0];
const inputText = fs.readFileSync("/input/" + inputName, "utf8");
const reversedText = [...inputText].reverse().join("");
const outputLines = reversedText.split("\n").reverse();
let outputText = outputLines.join("\n");
if (outputText && !outputText.endsWith("\n")) outputText += "\n";
fs.writeFileSync("/output/" + inputName.slice(0, -3) + ".out", outputText);
