import { Link } from 'react-router';
import styles from './HomePage.module.css'
import Category from '../../components/category/Category';
import { categories } from '../../components/category/Category';

function HomePage() {
    return (
        <div className={styles.container}>
            <div className={styles.heroAndImage}>
                <div className={styles.hero}>
                    <h1>Little things that make <br />
                        <span className={styles.heroSpan}>every day nicer.</span>
                    </h1>
                    <p className={styles.text}>Cozy, colorful everyday finds - picked with care. Take
                        a look around.
                    </p>
                    <button className={styles.btn}>
                        <Link to="/shop" className={styles.btnLink}>Shop now!</Link>
                    </button>
                </div>

                <div className={styles.imgCircle}>
                    <div className={styles.innerCircle}>
                        <img className={styles.cartIcon} src='src/assets/coloredCart.png' alt='cart' />
                    </div>
                </div>
            </div>

            <h2>Shop by category</h2>
            <div className={styles.categories}>
                {categories.map((category) => (
                    <Category
                        key={category.name}
                        name={category.name}
                        description={category.description}
                        background={category.background}
                    />
                ))}
            </div>
        </div>
    );
}

export default HomePage;