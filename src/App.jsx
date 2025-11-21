import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from './Layout/Layout';
import { RouterProvider } from 'react-router';
import First from './pages/first';
import About from './pages/about';
import Pages from './pages/pages';
import Shop from './pages/shop';
import SingleShop from './pages/singleShop';
import Portfolio from './pages/portfolio';
import LastPage from './pages/lastPage';
import Team from './pages/team';
import  NotFound from './pages/not';

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <First />
        },
        {
          path: "Home",
          element: <First />
        },
        {
          path: "About",
          element: <About />
        },
        {
          path: "Pages",
          element: <Pages />
        },
        {
          path: "Shop",
          element: <Shop />
        },
        {
          path: "Single_Shop",
          element: <SingleShop />
        },
        {
          path: "Portfolio",
          element: <Portfolio />
        },
        {
          path: "Team",
          element: <Team />
        },
        {
          path: "404",
          element: <NotFound />
        },
        {
          path:"/singe/:id",
          element: <LastPage/>
        }
      ]
    }
  ])
  return (
      <RouterProvider router={router}/>
  )
}

export default App