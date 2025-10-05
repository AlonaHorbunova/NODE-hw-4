import "dotenv/config";
import fs from "node:fs/promises";

const FILENAME = process.env.FILENAME;
const CONTENT_TO_WRITE = "Тот, кто рычать не умеет, стаи своей не найдёт";

async function performFileOperations() {
  if (!FILENAME) {
    console.error(
      "Error: Environment variable FILENAME not found in .env file."
    );
    return;
  }

  const filePath = FILENAME;

  try {
    console.log(`\n➡️ Attempting to create/write a file: ${filePath}`);

    await fs.writeFile(filePath, CONTENT_TO_WRITE, "utf8");
    console.log(`✅ File "${filePath}" successfully created and saved.`);

    console.log(`\n➡️ Attempt to read file: ${filePath}`);
    const data = await fs.readFile(filePath, "utf8");

    console.log(`✅ Contents of the read file (${filePath}):`);

    console.log(data);
  } catch (error) {
    console.error(
      `\n❌ An error occurred while working with the file: ${error.message}`
    );
  }
}

performFileOperations();
