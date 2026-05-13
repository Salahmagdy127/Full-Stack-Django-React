import { createBrowserRouter } from "react-router";
import MainLayout from "../MainLayout/MainLayout";
import Error from "../Pages/Error/Error";
import Home from "../Pages/Home/Home";
import About from "../Pages/About/About";
import Shop from "../Pages/Shop/Shop";
import Contact from "../Pages/Contact/Contact";
import Singleproduct from "../Pages/Singleproduct/Singleproduct";
import Cart from "../Pages/Cart/Cart";
import Login from "../Pages/Login/Login";
import Cartchekout from "../Pages/Cart/Cartchekout";
import AdminDashboard from "../Components/Admin/AdminDashboard";
import AddProduct from "../Components/Admin/AddProduct";
import Complaints from "../Components/Admin/Complaints";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/shop",
        element: <Shop />,
      },
      {

        path: "/shop/:gender",
        element: <Shop />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/singleproduct/:id",
        element: <Singleproduct />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/checkout",
        element: <Cartchekout />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },

  {
    path: "/admin", 
    element: <AdminDashboard />,
  },
  {
    path: "/admin/complaints", 
    element: <Complaints />,
  },
  {
    path: "/addproduct", 
    element: <AddProduct />,
  },
]);

export default router;