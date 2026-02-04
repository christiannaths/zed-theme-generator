import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { themeFamily } from "./config.ts";

const { values } = parseArgs({
  options: {
    output: {
      type: "string",
      short: "o",
      default: ".",
    },
  },
});

const main = async () => {
  const filename = `${themeFamily.name.toLowerCase().replace(/\s+/g, "-")}.json`;
  const outputPath = join(values.output ?? ".", filename);
  await writeFile(outputPath, JSON.stringify(themeFamily, null, 2));
  console.log(`Theme written to ${outputPath}`);
};

main();
