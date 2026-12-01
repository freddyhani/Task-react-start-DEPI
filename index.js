import ReactDOM from "react-dom/client";
import App from "./App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AllData } from "./Data/AllData";
const router = createBrowserRouter(
  [
  {
    path: "/",
    element: <App />,
  },
  {
    path: "about",
    element: <div>About</div>,
  },
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
<AllData>
  <RouterProvider router={router} />
</AllData>
)