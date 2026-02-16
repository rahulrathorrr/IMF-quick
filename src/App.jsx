import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import About from './Components/About'
import Platform from './Components/Platform'
import WhoItsFor from './Components/WhoItsFor'
import Security from './Components/Security'
import Pricing from './Components/Pricing'
import Blog from './Components/Blog'
import Contact from './Components/Contact'

const App = () => {
  const router= createBrowserRouter([
    {
    path: '/',
    element: <AppLayout/>,
    errorElement: <ErrorPage/>,
    children:[
      {
        path:'/',
        element: <Home/>
      },
      {
        path:'/about',
        element: <About/>
      },
      {
        path:'/platform',
        element: <Platform/>
      },
      {
        path:'/who-its-for',
        element: <WhoItsFor/>
      },
      {
        path:'/security',
        element: <Security/>
      },
      {
        path:'/pricing',
        element: <Pricing/>
      },
      {
        path:'/blog',
        element: <Blog/>
      },
      {
        path:'/contact',
        element: <Contact/>
      },
    ]
    }

  ])
  return (
    <div>
     <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App