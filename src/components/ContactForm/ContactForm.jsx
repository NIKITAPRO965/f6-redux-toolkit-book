
import { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import styles from "./ContactForm.module.css";

function ContactForm({ addContact, updateContact, editingContact }) {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  useEffect(() => {
    if (editingContact) {
      setName(editingContact.name);
      setNumber(editingContact.number);
    }
  }, [editingContact]);

  const handleSubmit = (evt) => {
    evt.preventDefault();

    if (!name.trim() || !number.trim()) {
      alert("Заповніть поля");
      return;
    }

    if (editingContact) {
      updateContact({
        ...editingContact,
        name: name.trim(),
        number: number.trim(),
      });
    } else {
      addContact({
        id: nanoid(),
        name: name.trim(),
        number: number.trim(),
      });
    }

    setName("");
    setNumber("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        value={name}
        onChange={(evt) => setName(evt.target.value)}
        type="text"
        placeholder="Enter your name"
      />

      <input
        className={styles.input}
        value={number}
        onChange={(evt) => setNumber(evt.target.value)}
        type="text"
        placeholder="Enter your number"
      />

      <button className={styles.button} type="submit">
        {editingContact ? "Update Contact" : "Add Contact"}
      </button>
    </form>
  );
}

export default ContactForm;
