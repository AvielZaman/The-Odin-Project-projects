import { useState } from 'react';
import styles from './Navbar.module.css'
import { Link } from "react-router";
import { useCart } from "../../context/CartContext";
import Logo from "../logo/Logo";

function Navbar() {
    const { numOfItems } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    function closeMenu() {
        setIsMenuOpen(false);
    }

    return (
        <header className={styles.navbar}>
            <div className={styles.container}>
                <Logo iconSize={50} />

                <button
                    className={styles.menuToggle}
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    aria-label="Toggle menu"
                    aria-expanded={isMenuOpen}
                >
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                </button>

                <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
                    <ul className={styles.links}>
                        <li>
                            <Link to="/" onClick={closeMenu}>Home</Link>
                        </li>
                        <li>
                            <Link to="/shop" onClick={closeMenu}>Shop</Link>
                        </li>
                        <li>
                            <Link to="/cart" className={styles.cartLink} onClick={closeMenu}>
                                <img src="src/assets/cart.png" alt="cart" className={styles.cartIcon} />
                                Cart
                                <span className={styles.numberOfItems}>{numOfItems}</span>
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;