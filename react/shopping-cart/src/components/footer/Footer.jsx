import styles from './Footer.module.css'
import Logo from '../logo/Logo';
import { Link } from "react-router";

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.brand}>
                    <Logo iconSize={50} />
                    <p className={styles.text}>
                        Cozy, colorful everyday finds - picked with <br />
                        care, one small order at a time.
                    </p>
                </div>

                <div className={styles.links}>
                    <h4>Explore</h4>
                    <Link className={styles.link} to="/">Home</Link>
                    <Link className={styles.link} to="/shop">Shop</Link>
                    <Link className={styles.link} to="/cart">Cart</Link>
                </div>

                <div className={styles.contact}>
                    <h4>Say hello!</h4>
                    <div className={styles.mail}>
                        <div className={styles.circle}>
                            <img className={styles.mailIcon} src='src/assets/email.png' alt='mail' />
                        </div>
                        <a className={styles.link} href="mailto:hello@bloomshop.com">hello@bloomshop.com</a>
                    </div>
                </div>
            </div>

            <hr className={styles.divider} />

            <div className={styles.credits}>
                <p> &#169; Bloom</p>
                <p>A learning project</p>
            </div>
        </footer>
    );

}

export default Footer;