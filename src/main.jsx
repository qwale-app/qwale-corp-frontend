import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Navbar from './components/Navbar.jsx'
import Homepage from './components/Homepage.jsx'
import Contact from './components/Contact.jsx'
import Error from './components/Error.jsx'
import Team from './components/Team.jsx'

import './index.css'

const Version = () => {
    const date = new Date
    const versionId = "1.1.0"
    return (
        <p className="text-white text-xl" >Version number {versionId}<br/>{date.toUTCString()}<br/>(c) Faraaz Jan</p>
    )
}

const router = createBrowserRouter([
    {
        path: "/",
        element: <Navbar />,
        errorElement: <Navbar><Error/></Navbar>,
        children: [
            {
                path: "/",
                element: <Homepage />,
            },
            {
                path: "contact",
                element: <Contact />
            },
            {
                path: "team",
                element: <Team />
            },
            {
                path: ":unknownId",
                element: <Error />
            },
        ]
    },
    {
        path: "/webinfo",
        element: <Version />,
    }
])

ReactDOM.createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />
)
