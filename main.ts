import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I've been spinning that plate nonstop for two minutes. Oh, I'm the heating part too? Well, good news: the soup is cold from every angle.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, `${line}\n`, "utf8");
