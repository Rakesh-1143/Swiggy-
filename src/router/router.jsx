import { createBrowserRouter } from "react-router-dom";
import Error from "../components/Error";
import Home from "../components/Home";
import Restrent from "../components/Restrent";
import Restromenu from "../components/Restromenu";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <Error />,
  },
  {
    path:"restrent",
    element:<Restrent></Restrent>
  },
  {
    path:"city/delhi/:id",
    element:<Restromenu></Restromenu>
  },
]);
export default router;
