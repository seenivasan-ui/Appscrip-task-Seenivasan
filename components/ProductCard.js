import { useState } from 'react';
import styles from '../styles/product-card.module.css';

export default function ProductCard({ product }) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const { title, price, image, category, rating } = product;

  // Build SEO-friendly image alt text from title
  const altText = `${title} - ${category} product`;

  return (
    <article className={styles.productCard}>
      <div className={styles.productImageWrapper}>
        <img
          src={image}
          alt={altText}
          className={styles.productImage}
          loading="lazy"
        />
        <button
          className={`${styles.wishlistBtn} ${isWishlisted ? styles.wishlisted : ''}`}
          onClick={() => setIsWishlisted(!isWishlisted)}
          aria-label={isWishlisted ? `Remove ${title} from wishlist` : `Add ${title} to wishlist`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>
      </div>

      <div className={styles.productInfo}>
        <h2 className={styles.productTitle}>{title}</h2>

        <div className={styles.productMeta}>
          <span className={styles.productPrice}>${price.toFixed(2)}</span>
          {rating && (
            <div className={styles.productRating} aria-label={`Rating: ${rating.rate} out of 5`}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span>{rating.rate}</span>
              <span className={styles.ratingCount}>({rating.count})</span>
            </div>
          )}
        </div>

        <button className={styles.addToCartBtn} aria-label={`Add ${title} to cart`}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}
