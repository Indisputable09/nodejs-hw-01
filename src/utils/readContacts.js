import { PATH_DB } from "../constants/contacts.js";
import fs from "fs/promises";

export const readContacts = async () => {
  try {
    const content = await fs.readFile(PATH_DB, "utf-8");
    console.log("Contacts read from file successfully.");
    return JSON.parse(content);
  } catch (error) {
    console.error("Error reading contacts from file:", error);
  }
};
