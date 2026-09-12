import { Link } from "react-router";
import styles from './ErrorPage.module.css';

const ErrorPage = () => {
    return (
        <div className={styles.container}>
            <div className={styles.imgCircle}>
                <span className={styles.emoji}>🌵</span>
            </div>

            <h1 className={styles.heading}>Oh no, this route doesn't exist!</h1>
            <p className={styles.description}>
                The page you're looking for wandered off somewhere.
            </p>

            <Link to="/" className={styles.btn}>Back to home</Link>
        </div>
    );
};

export default ErrorPage;