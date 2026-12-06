
import ContactItem from "../ContactItem/ContactItem"
import styles from "./ContactList.module.css"

function ContactList({ contacts, deleteContact, editContact }) {
  return (
    <ul className={styles.list}>
      {contacts.map((contact) => {
        return (
          <ContactItem
            editContact={editContact}
            deleteContact={deleteContact}
            key={contact.id}
            contact={contact}
          />
        )
      })}
    </ul>
  )
}

export default ContactList
