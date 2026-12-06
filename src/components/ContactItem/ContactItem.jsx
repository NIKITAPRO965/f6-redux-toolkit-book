
import styles from "./ContactItem.module.css"

function ContactItem({ contact, deleteContact, editContact }) {
  return (
    <li className={styles.item}>
      <div className={styles.info}>
        <p className={styles.name}>Name: {contact.name}</p>
        <p className={styles.number}>Number: {contact.number}</p>
      </div>
      <button onClick={()=> editContact(contact)} className={styles.button} type="button">edit</button>
      <button
        className={styles.button}
        onClick={() => deleteContact(contact.id)}
        type="button"
      >
        DELETE
      </button>
    </li>
  )
}

export default ContactItem
