import styles from './Category.module.css'

export const categories = [
    {
        name: "clothes",
        description: "Shirts & pants",
        background: "#FCF0DA",
    },
    {
        name: "audio",
        description: "Headphones & speakers",
        background: "#F1ECFC",
    },
    {
        name: "wearables",
        description: "Smartwatches & bands",
        background: "#E6F4F0",
    },
    {
        name: "accessories",
        description: "Sunglasses & more",
        background: "#EBF3FA",
    },
];

function Category({ name, description, background }) {
    return (
        <div className={styles.card}>
            <div className={styles.circle} style={{ backgroundColor: background }}>
                <img className={styles.icon} src={`src/assets/categories/${name}.png`} alt={name} />
            </div>
            <h2 className={styles.categoryName}>{name}</h2>
            <p className={styles.description}>{description}</p>
        </div>
    );
}

export default Category;