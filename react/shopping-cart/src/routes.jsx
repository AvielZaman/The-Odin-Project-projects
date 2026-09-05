import App from './App.jsx'
import CartPage from './pages/Cart/CartPage.jsx'
import ShopPage from './pages/Shop/ShopPage.jsx'
import ErrorPage from './pages/Error/ErrorPage.jsx'

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
  },
  {
    path: "cart",
    element: <CartPage />,
  },
  {
    path: "shop",
    element: <ShopPage />,
  },
];

export default routes;
