import styles from '../styles/footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        {/* Top section */}
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <div className={styles.footerLogo}>LOGO</div>
            <p className={styles.footerTagline}>
              Be the first to know about our new arrivals, exclusive offers and promotions.
            </p>
            <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()} aria-label="Newsletter subscription">
              <input
                type="email"
                placeholder="Enter your e-mail..."
                className={styles.newsletterInput}
                aria-label="Email address for newsletter"
              />
              <button type="submit" className={styles.newsletterBtn}>
                Subscribe
              </button>
            </form>
          </div>

          <div className={styles.footerLinks}>
            <div className={styles.footerLinkGroup}>
              <h3 className={styles.footerLinkHeading}>Support</h3>
              <ul className={styles.footerLinkList}>
                <li><a href="#" className={styles.footerLink}>FAQ</a></li>
                <li><a href="#" className={styles.footerLink}>Shipping</a></li>
                <li><a href="#" className={styles.footerLink}>Returns</a></li>
                <li><a href="#" className={styles.footerLink}>Track Order</a></li>
              </ul>
            </div>
            <div className={styles.footerLinkGroup}>
              <h3 className={styles.footerLinkHeading}>Company</h3>
              <ul className={styles.footerLinkList}>
                <li><a href="#" className={styles.footerLink}>About Us</a></li>
                <li><a href="#" className={styles.footerLink}>Careers</a></li>
                <li><a href="#" className={styles.footerLink}>Press</a></li>
                <li><a href="#" className={styles.footerLink}>Contact</a></li>
              </ul>
            </div>
            <div className={styles.footerLinkGroup}>
              <h3 className={styles.footerLinkHeading}>Legal</h3>
              <ul className={styles.footerLinkList}>
                <li><a href="#" className={styles.footerLink}>Privacy Policy</a></li>
                <li><a href="#" className={styles.footerLink}>Terms of Use</a></li>
                <li><a href="#" className={styles.footerLink}>Cookie Policy</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className={styles.footerBottom}>
          <p className={styles.footerCopyright}>
            &copy; {new Date().getFullYear()} Appscrip. All rights reserved.
          </p>
          <div className={styles.footerSocial}>
            <a href="#" aria-label="Follow us on Instagram" className={styles.socialLink}>Instagram</a>
            <a href="#" aria-label="Follow us on Facebook" className={styles.socialLink}>Facebook</a>
            <a href="#" aria-label="Follow us on Twitter" className={styles.socialLink}>Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
