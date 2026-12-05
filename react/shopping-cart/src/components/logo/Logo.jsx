import styles from './Logo.module.css'

function Logo({ iconSize = 50 }) {
    return (
        <div className={styles.container}>
            <img
                className={styles.icon}
                src="src/assets/flower.png"
                alt="bloom"
                style={{ width: iconSize, height: iconSize }}
            />
            <h1>Bloom</h1>
        </div>
    );
}

export default Logo;