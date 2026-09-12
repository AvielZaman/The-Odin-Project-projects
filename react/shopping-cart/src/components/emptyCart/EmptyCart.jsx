import styles from './EmptyCart.module.css';
import { Link } from 'react-router';

function EmptyCart() {
    return (
        <div className={styles.container}>
            <div className={styles.imgCircle}>
                <img className={styles.cartIcon} src='src/assets/purpleCart.png' alt='cart' />
            </div>

            <h2>Your cart is empty!</h2>
            <p className={styles.description}>Looks like you haven't added anything yet. <br />
                Go find something you like!
            </p>

            <button className={styles.btn}>
                <Link to="/shop" className={styles.btnLink}>Start shopping</Link>
            </button>
        </div>
    );
}

export default EmptyCart;