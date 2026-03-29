import Head from 'next/head';
import { useState, useMemo } from 'react';
import Header from '../components/Header';
import FilterSidebar from '../components/FilterSidebar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import styles from '../styles/home.module.css';

const SORT_OPTIONS = [
  { value: 'recommended', label: 'RECOMMENDED' },
  { value: 'newest', label: 'Newest First' },
  { value: 'popular', label: 'Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export default function Home({ products }) {
  const [showFilter, setShowFilter] = useState(true);
  const [sortBy, setSortBy] = useState('recommended');
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);

  const sortedProducts = useMemo(() => {
    const arr = [...products];
    switch (sortBy) {
      case 'price-asc':
        return arr.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return arr.sort((a, b) => b.price - a.price);
      case 'popular':
        return arr.sort((a, b) => (b.rating?.count || 0) - (a.rating?.count || 0));
      case 'newest':
        return arr.sort((a, b) => b.id - a.id);
      default:
        return arr;
    }
  }, [products, sortBy]);

  const selectedSortLabel = SORT_OPTIONS.find((o) => o.value === sortBy)?.label;

  return (
    <>
      <Head>
        <title>Discover Our Products – Appscrip Store</title>
        <meta
          name="description"
          content="Shop the latest fashion accessories, bags, and more. Explore our curated product listing with top brands and trending styles."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Header />

      <main className={styles.main}>
        {/* Hero Banner */}
        <section className={styles.heroBanner} aria-label="Featured collection banner">
          <div className={styles.heroBannerInner}>
            <h1 className={styles.heroBannerTitle}>Discover Our Products</h1>
            <p className={styles.heroBannerSubtitle}>
              Lorem ipsum dolor sit amet consectetur. Amet est placerat in egestas erat imperdiet sed euismod.
            </p>
          </div>
        </section>

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.toolbarLeft}>
            <span className={styles.productCount}>
              {sortedProducts.length} <span className={styles.productCountLabel}>Items</span>
            </span>
            <button
              className={styles.filterToggleBtn}
              onClick={() => setShowFilter(!showFilter)}
              aria-expanded={showFilter}
              aria-controls="filter-sidebar"
            >
              {showFilter ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  Hide Filter
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                  </svg>
                  Show Filter
                </>
              )}
            </button>
          </div>

          <div className={styles.toolbarRight}>
            {/* Sort dropdown */}
            <div className={styles.sortWrapper}>
              <button
                className={styles.sortBtn}
                onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
                aria-expanded={sortDropdownOpen}
                aria-haspopup="listbox"
                aria-label="Sort products"
              >
                {selectedSortLabel}
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {sortDropdownOpen && (
                <ul className={styles.sortDropdown} role="listbox" aria-label="Sort options">
                  {SORT_OPTIONS.map((option) => (
                    <li
                      key={option.value}
                      role="option"
                      aria-selected={sortBy === option.value}
                      className={`${styles.sortOption} ${sortBy === option.value ? styles.sortOptionActive : ''}`}
                      onClick={() => {
                        setSortBy(option.value);
                        setSortDropdownOpen(false);
                      }}
                    >
                      {option.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className={styles.contentWrapper}>
          <div id="filter-sidebar">
            <FilterSidebar isVisible={showFilter} />
          </div>

          <section
            className={`${styles.productGrid} ${!showFilter ? styles.productGridFull : ''}`}
            aria-label="Product listing"
          >
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

// SSR: Fetch products server-side on every request
export async function getServerSideProps() {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    const products = await response.json();

    return {
      props: {
        products,
      },
    };
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return {
      props: {
        products: [],
      },
    };
  }
}
