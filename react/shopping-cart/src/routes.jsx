import App from './App.jsx'
import HomePage from './pages/Home/HomePage.jsx'
import CartPage from './pages/Cart/CartPage.jsx'
import ShopPage from './pages/Shop/ShopPage.jsx'
import ErrorPage from './pages/Error/ErrorPage.jsx'

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "cart", element: <CartPage /> },
      { path: "shop", element: <ShopPage /> },
    ],
  },
];

export default routes;