import React from "react";
import { RouterProvider } from "react-router-dom";
import router from "./router";

const Router: React.FC = () => {
  return <RouterProvider router={router} />;
};
export default Router;
