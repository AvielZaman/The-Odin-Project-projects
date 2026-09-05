import styles from './Navbar.module.css'
import { Link } from "react-router";
import { useCart } from "../../context/CartContext";
import Logo from "../logo/Logo";

function Navbar() {
    const { numOfItems } = useCart();

    return (
        <header className={styles.navbar}>
            <div className={styles.container}>
                <div className={styles.leftSide}>
                    <Logo iconSize={50} />
                </div>
                <nav>
                    <ul className={styles.links}>
                        <li>
                            <Link to="/">Home</Link>
                        </li>
                        <li>
                            <Link to="/shop">Shop</Link>
                        </li>
                        <li>
                            <Link to="/cart" className={styles.cartLink}>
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