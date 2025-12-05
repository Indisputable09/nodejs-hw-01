import { createFakeContact } from "../utils/createFakeContact.js";
import { readContacts } from "../utils/readContacts.js";
import { writeContacts } from "../utils/writeContacts.js";

const generateContacts = async (number) => {
  try {
    const contacts = Array.from({ length: number }, () => createFakeContact());
    const existingContacts = await readContacts();
    const newContacts = existingContacts.concat(contacts);
    await writeContacts(newContacts);
  } catch (error) {
    console.error("Error generating contacts:", error);
  }
};

generateContacts(3);
