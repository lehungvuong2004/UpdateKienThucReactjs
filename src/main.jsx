import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import LoginPage from "./style/login.jsx";
import RegisterPage from "./style/register.jsx";
import 'antd/dist/reset.css';
import UserPage from "./style/user.jsx";
import ProductPage from "./style/product.jsx";
import TodoApp from "./components/TodoApp.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
   
    children: [
       {
        index: true,
        element: <TodoApp />,
      },
      {
        path: "/user",
        element: <UserPage />,
      },
      {
        path: "/product",
        element: <ProductPage />,
      },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router} />
  </StrictMode>
);
