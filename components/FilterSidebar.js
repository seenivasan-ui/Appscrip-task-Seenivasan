import { useState } from 'react';
import styles from '../styles/filter-sidebar.module.css';

const FILTER_SECTIONS = [
  {
    id: 'ideal-for',
    label: 'Ideal For',
    options: ['Men', 'Women', 'Baby & Kids'],
  },
  {
    id: 'occasion',
    label: 'Occasion',
    options: ['Casual', 'Formal', 'Party', 'Ethnic'],
  },
  {
    id: 'work',
    label: 'Work',
    options: ['Office', 'Work From Home'],
  },
  {
    id: 'fabric',
    label: 'Fabric',
    options: ['Cotton', 'Polyester', 'Denim', 'Silk'],
  },
  {
    id: 'segment',
    label: 'Segment',
    options: ['Budget', 'Premium', 'Luxury'],
  },
  {
    id: 'suitable-for',
    label: 'Suitable For',
    options: ['Skinny', 'Slim', 'Regular', 'Plus Size'],
  },
  {
    id: 'raw-materials',
    label: 'Raw Materials',
    options: ['Organic', 'Recycled', 'Conventional'],
  },
  {
    id: 'pattern',
    label: 'Pattern',
    options: ['Solid', 'Striped', 'Checkered', 'Floral'],
  },
];

function FilterSection({ section }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState([]);

  const toggleOption = (option) => {
    setSelected((prev) =>
      prev.includes(option) ? prev.filter((o) => o !== option) : [...prev, option]
    );
  };

  return (
    <div className={styles.filterSection}>
      <button
        className={styles.filterSectionHeader}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={`filter-${section.id}`}
      >
        <span>{section.label}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className={isOpen ? styles.chevronOpen : ''}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {isOpen && (
        <ul id={`filter-${section.id}`} className={styles.filterOptions}>
          {section.options.map((option) => (
            <li key={option}>
              <label className={styles.filterOptionLabel}>
                <input
                  type="checkbox"
                  checked={selected.includes(option)}
                  onChange={() => toggleOption(option)}
                  className={styles.filterCheckbox}
                  aria-label={`Filter by ${option}`}
                />
                <span>{option}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function FilterSidebar({ isVisible }) {
  return (
    <aside
      className={`${styles.filterSidebar} ${isVisible ? styles.visible : styles.hidden}`}
      aria-label="Product filters"
    >
      <div className={styles.filterHeader}>
        <h2 className={styles.filterTitle}>Filters</h2>
        <button className={styles.filterClearBtn}>Clear All</button>
      </div>

      <div className={styles.filterContent}>
        {FILTER_SECTIONS.map((section) => (
          <FilterSection key={section.id} section={section} />
        ))}
      </div>
    </aside>
  );
}
