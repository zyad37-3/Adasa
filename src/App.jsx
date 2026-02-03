import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Componend/NavBar/Navbar'
import Layout from './Componend/Layout/Layout'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './Componend/Home/Home'
import Modawen from './Componend/Modawen/Modawen'
import We from './Componend/We/We'
import Error from './Componend/error/Error'

 let browser=createBrowserRouter([
    {path:"",element:<Layout/>,children:[
      {path:"",element:<Home/>},
      {path:"Modawen",element:<Modawen/>},
      {path:"We",element:<We/>},
      {path:"*",element:<Error/>},
    ]}
  ])



function App() {
 



  return (
    <>
   
     <RouterProvider router={browser}></RouterProvider>
     
    </>
  )
}

export default App
