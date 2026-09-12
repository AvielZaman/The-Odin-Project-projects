import styles from './CartPage.module.css'
import { useCart } from "../../context/CartContext";
import EmptyCart from '../../components/emptyCart/EmptyCart';

function CartPage() {
    const { cartItems, numOfItems } = useCart();

    return (
        <div>
            <h1>Your cart</h1>
            {numOfItems === 0 ?
                <EmptyCart />
                :
                <div className={styles.container}>

                </div>
            }
        </div>
    );
}

export default CartPage;