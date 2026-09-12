import styles from './CartItem.module.css';
import { useCart } from "../../context/CartContext";

function CartItem({ product }) {
    const { updateQuantity, removeFromCart } = useCart();

    const lineTotal = (product.price * product.quantity).toFixed(2);

    return (
        <div className={styles.card}>
            <div className={styles.mainInfo}>
                <div className={styles.iconWrapper}>
                    <img className={styles.icon} src={product.image} alt={product.name} />
                </div>

                <div className={styles.details}>
                    <h2 className={styles.name}>{product.name}</h2>
                    <p className={styles.unitPrice}>${product.price.toFixed(2)} each</p>
                </div>
            </div>

            <div className={styles.actions}>
                <div className={styles.plusMinusContainer}>
                    <button
                        className={styles.changeQty}
                        onClick={() => updateQuantity(product.id, Math.max(1, product.quantity - 1))}
                    >
                        −
                    </button>
                    <div className={styles.quantity}>{product.quantity}</div>
                    <button
                        className={styles.changeQty}
                        onClick={() => updateQuantity(product.id, product.quantity + 1)}
                    >
                        +
                    </button>
                </div>

                <p className={styles.lineTotal}>${lineTotal}</p>

                <button className={styles.deleteBtn} onClick={() => removeFromCart(product.id)} aria-label="Remove item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6h16Z" />
                    </svg>
                </button>
            </div>
        </div>
    );
}

export default CartItem;