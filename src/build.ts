import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { themeFamily } from "./../theme";

const { values } = parseArgs({
  options: {
    output: {
      type: "string",
      short: "o",
      default: ".",
    },
  },
});

const removeUndefined = (obj: unknown): unknown => {
  if (Array.isArray(obj)) {
    return obj.map(removeUndefined);
  }

  if (obj !== null && typeof obj === "object") {
    return Object.fromEntries(
      Object.entries(obj)
        .filter(([, value]) => value !== undefined)
        .map(([key, value]) => [key, removeUndefined(value)]),
    );
  }

  return obj;
};

const main = async () => {
  const filename = `${themeFamily.name.toLowerCase().replace(/\s+/g, "-")}.json`;
  const outputPath = join(values.output ?? ".", filename);
  const cleanedTheme = removeUndefined(themeFamily);
  await writeFile(outputPath, JSON.stringify(cleanedTheme, null, 2));
  console.log(`Theme written to ${outputPath}`);
};

main();
