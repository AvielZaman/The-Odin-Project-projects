import { useState } from 'react';
import styles from './Navbar.module.css'
import { NavLink } from "react-router";
import { useCart } from "../../context/CartContext";
import Logo from "../logo/Logo";

function Navbar() {
    const { numOfItems } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    function closeMenu() {
        setIsMenuOpen(false);
    }

    function getLinkClass({ isActive }) {
        return isActive ? styles.navLinkActive : undefined;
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
                            <NavLink to="/" end className={getLinkClass} onClick={closeMenu}>
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/shop" className={getLinkClass} onClick={closeMenu}>
                                Shop
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/cart"
                                className={({ isActive }) =>
                                    `${styles.cartLink} ${isActive ? styles.navLinkActive : ''}`
                                }
                                onClick={closeMenu}
                            >
                                <img src="src/assets/cart.png" alt="cart" className={styles.cartIcon} />
                                Cart
                                <span className={styles.numberOfItems}>{numOfItems}</span>
                            </NavLink>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;