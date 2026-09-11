import { useState, useEffect } from 'react';
import ProductCard from '../../components/product/ProductCard';
import styles from './ShopPage.module.css';
import { categories } from '../../components/category/Category.jsx';

function ShopPage() {
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');

    useEffect(() => {
        async function loadProducts() {
            const response = await fetch('https://fakestoreapi.com/products');
            const data = await response.json();
            setProducts(data);
        }

        loadProducts();
    }, []);

    const filteredProducts = selectedCategory === 'all'
        ? products
        : products.filter((product) => product.category === selectedCategory);

    return (
        <div>
            <div className={styles.headers}>
                <h1>All our favorites</h1>

                <p className={styles.hero}>
                    Pick a quantity, then add it to your cart.
                </p>

                <select
                    className={styles.dropdown}
                    value={selectedCategory}
                    onChange={(event) => setSelectedCategory(event.target.value)}
                >
                    <option value="all">All categories</option>

                    <option value="men's clothing">Men's clothing</option>
                    <option value="women's clothing">Women's clothing</option>
                    <option value="jewelery">Jewelery</option>
                    <option value="electronics">Electronics</option>
                </select>
            </div>

            <div className={styles.cardsContainer}>
                {filteredProducts.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>
        </div>
    );
}

export default ShopPage;