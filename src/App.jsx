import React from "react";
import { createBrowserRouter } from "react-router-dom";
import AppLayout from "./Components/pages/AppLayout";
import Home from "./Components/pages/Home";

const App=()=>{
  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        
      ]
    }
  ])
  return(
    
  )
}

export default App