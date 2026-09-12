import styles from './CartPage.module.css'
import { useCart } from "../../context/CartContext";
import EmptyCart from '../../components/emptyCart/EmptyCart';
import CartItem from '../../components/cartItem/CartItem';

function CartPage() {
    const { cartItems, numOfItems } = useCart();
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div>
            <h1 className={styles.cartHeader}>Your cart</h1>
            {numOfItems === 0 ?
                <EmptyCart />
                :
                <div className={styles.container}>
                    <p className={styles.description}>Adjust quantities anytime, or remove an item you don't need.</p>

                    <div className={styles.cardsContainer}>
                        {cartItems.map((product) => (
                            <CartItem key={product.id} product={product} />
                        ))}
                    </div>

                    <div className={styles.totalRow}>
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                </div>
            }
        </div>
    );
}

export default CartPage;