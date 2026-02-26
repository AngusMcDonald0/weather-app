import { useRef, useState } from 'react';
import type { LocationResult } from '../../types/location';
import { useLocationSearch } from '../../hooks/useLocationSearch';
import styles from './LocationSearch.module.css';

interface Props {
  onSelect: (location: LocationResult) => void;
}

export function LocationSearch({ onSelect }: Props) {
  const [inputValue, setInputValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: results, isFetching } = useLocationSearch(inputValue);

  function handleSelect(location: LocationResult) {
    const display = location.admin1
      ? `${location.name}, ${location.admin1}`
      : `${location.name}, ${location.country}`;
    setInputValue(display);
    setIsOpen(false);
    onSelect(location);
  }

  return (
    <div className={styles.wrapper} role="combobox" aria-expanded={isOpen} aria-haspopup="listbox">
      <input
        ref={inputRef}
        className={styles.input}
        type="text"
        placeholder="Type 3+ letters to search…"
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setTimeout(() => setIsOpen(false), 150)}
        aria-autocomplete="list"
        aria-label="Location search"
      />
      {isFetching && <span className={styles.spinner} aria-hidden="true" />}

      {isOpen && results && results.length > 0 && (
        <ul className={styles.dropdown} role="listbox">
          {results.map((loc) => (
            <li
              key={`${loc.lat}:${loc.lon}`}
              role="option"
              className={styles.option}
              onMouseDown={() => handleSelect(loc)}
            >
              <span className={styles.name}>{loc.name}</span>
              <span className={styles.meta}>
                {loc.admin1 ? `${loc.admin1}, ` : ''}{loc.country}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
