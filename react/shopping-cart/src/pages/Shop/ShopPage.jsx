import { useState, useEffect } from 'react';
import ProductCard from '../../components/product/ProductCard';
import styles from './ShopPage.module.css'

function ShopPage() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        async function loadProducts() {
            const response = await fetch('https://fakestoreapi.com/products');
            const data = await response.json();
            setProducts(data);
        }
        loadProducts();
    }, []);

    return (
        <div>
            <h1>All our favorites</h1>
            <p>Pick a quantity, then add it to your cart.</p>
            <div className={styles.cardsContainer}>
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}

export default ShopPage;