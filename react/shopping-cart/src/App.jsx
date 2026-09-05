import { CartProvider } from "./context/CartContext";
import Navbar from "./components/navbar/Navbar";
import { Outlet } from "react-router";
import Footer from "./components/footer/Footer";
import './App.css';

function App() {
    return (
        <CartProvider>
            <div className="appWrapper">
                <Navbar />
                <main className="main">
                    <Outlet />
                </main>
                <Footer />
            </div>
        </CartProvider>
    );
}

export default App;