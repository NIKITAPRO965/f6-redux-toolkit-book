import { useState } from "react";
import ContactForm from "./components/ContactForm/ContactForm";
import ContactList from "./components/ContactList/ContactList";
import SearchBox from "./components/SearchBox/SearchBox";
import styles from "./App.module.css";

function App() {
  const [editingContact, setEditingContact] = useState(null);
  const [searchValue, setSearchValue] = useState("");

  const [contacts, setContacts] = useState([
    { id: 1, name: "Nikita", number: 965 },
    { id: 2, name: "Alex", number: 123 },
    { id: 3, name: "Max", number: 456 },
    { id: 4, name: "Daniel", number: 789 },
    { id: 5, name: "Artem", number: 321 },
  ]);

  const editContact = (contact) => {
    setEditingContact(contact);
  };

  const updateContact = (updatedContact) => {
    setContacts(
      contacts.map((contact) =>
        contact.id === updatedContact.id ? updatedContact : contact,
      ),
    );

    setEditingContact(null);
  };

  const addContact = (newContact) => {
    setContacts([...contacts, newContact]);
  };

  const deleteContact = (contactId) => {
    setContacts(contacts.filter((contact) => contact.id !== contactId));

    if (editingContact && editingContact.id === contactId) {
      setEditingContact(null);
    }
  };

  const onSearch = (text) => {
    setSearchValue(text);
  };

  const filteredContact = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchValue.toLowerCase()),
  );

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Phone Book</h1>

      <p className={styles.count}>Кількість контактів: {contacts.length}</p>

      <ContactForm
        editingContact={editingContact}
        updateContact={updateContact}
        addContact={addContact}
      />

      <SearchBox onSearch={onSearch} searchValue={searchValue} />

      <ContactList
        editContact={editContact}
        deleteContact={deleteContact}
        contacts={filteredContact}
      />
    </div>
  );
}

export default App;
