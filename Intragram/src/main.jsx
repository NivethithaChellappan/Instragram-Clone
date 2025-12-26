import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ViewStory from './viewStory.jsx'
import App from './App.jsx'
import './index.css'
import Profile from './profile.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App/>
  },
  {
    path: '/story/:id/:tot',
    element: <ViewStory/>
  },
  {
    path:'/profile',
    element: <Profile/>
  } 
]
)

createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />
)


