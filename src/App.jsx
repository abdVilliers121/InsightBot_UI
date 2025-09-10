import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./Components/Layout/AppLayout";
import Home from "./Components/pages/Home";
import About from "./Components/pages/About";
import Contact from "./Components/pages/Contact";
import Login from "./Components/pages/login";
import Error from "./Components/pages/Error";
import Signup from "./Components/pages/Signup";

const App=()=>{
  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout />,
      errorElement:<Error />,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:'/about',
          element:<About />
        },
        {
          path:'/contact',
          element:<Contact />
        },
      ]
    },
    {
      path:"/login",
      element:<Login />
    },
    {
      path:'/signup',
      element:<Signup />
    }
  ])
  return <RouterProvider router={router} />;
}

export default App