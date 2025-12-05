import { createFakeContact } from "../utils/createFakeContact.js";
import { readContacts } from "../utils/readContacts.js";
import { writeContacts } from "../utils/writeContacts.js";

export const addOneContact = async () => {
  try {
    const contact = createFakeContact();
    const contacts = await readContacts();
    const newContacts = contacts.concat(contact);
    await writeContacts(newContacts);
  } catch (error) {
    console.error("Error adding one contact:", error);
  }
};

addOneContact();
