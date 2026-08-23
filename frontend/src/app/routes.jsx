import {createBrowserRouter,} from "react-router-dom";
import CustomerLayout from "../components/layout/customer/CustomerLayout";
import Home from "../features/customer/home/pages/Home";

const router = createBrowserRouter([
  {
    path: "/",

    element: <CustomerLayout />,

    children: [
      {
        index: true,

        element: <Home />,
      },
    ],
  },
]);

export default router;