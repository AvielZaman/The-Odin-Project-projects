import styles from './ProductCard.module.css'
import { useCart } from "../../context/CartContext";
import fetchProductById from '../../utils/fakeStoreApi';
import { useState } from 'react';


function ProductCard({ product }) {
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(0);

    function handleAdd() {
        addToCart({ id: product.id, name: product.title, price: product.price, image: product.image, quantity });
    }

    function decrementQty() {
        setQuantity((prev) => Math.max(0, prev - 1));
    }

    function incrementQty() {
        setQuantity((prev) => prev + 1);
    }

    return (
        <div className={styles.card}>
            <img className={styles.image} src={product.image} alt="product photo" />

            <div className={styles.details}>
                <h2 className={styles.productName}>{product.title}</h2>
                <p className={styles.price}>${product.price}</p>
            </div>

            <div className={styles.buttons}>
                <div className={styles.plusMinusContainer}>
                    <button className={styles.changeQty} onClick={decrementQty}>-</button>
                    <div className={styles.quantity}>{quantity}</div>
                    <button className={styles.changeQty} onClick={incrementQty}>+</button>
                </div>
                <button className={styles.addBtn} onClick={handleAdd}>
                    <img className={styles.cartImg} src="src/assets/whiteCart.png" />
                    Add
                </button>
            </div>
        </div>
    );
}

export default ProductCard;