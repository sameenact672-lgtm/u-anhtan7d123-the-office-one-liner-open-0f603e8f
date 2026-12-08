import { mkdirSync, writeFileSync } from "node:fs";

const teamworkLine: string =
  "Nothing says teamwork like twelve people watching one person share the wrong screen with total confidence";
const outputPath: string = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, teamworkLine + "\n", "utf8");
console.log(teamworkLine);
