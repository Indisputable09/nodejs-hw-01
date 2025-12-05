import { writeContacts } from "../utils/writeContacts.js";

export const removeAllContacts = async () => {
  try {
    const newContacts = [];
    await writeContacts(newContacts);
  } catch (error) {
    console.error("Error removing all contacts:", error);
  }
};

removeAllContacts();
