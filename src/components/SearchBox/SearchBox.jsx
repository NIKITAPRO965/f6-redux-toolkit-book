
import styles from './SearchBox.module.css'

function SearchBox({ searchValue, onSearch }) {
  return (
    <input
      className={styles.search}
      value={searchValue}
      onChange={(evt) => onSearch(evt.target.value)}
      type="text"
      placeholder="Search contacts..."
    />
  )
}

export default SearchBox
