import styles from './ShopPage.module.css'
import { useCart } from "../../context/CartContext";

function ProductCard({ product, quantity }) {
  const { addToCart } = useCart();

  function handleAdd() {
    addToCart({ id: product.id, name: product.name, price: product.price, quantity });
  }

  return <button onClick={handleAdd}>Add to Cart</button>;
}

function ShopPage(){

}

export default ShopPage;