import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { RouterProvider } from "react-router-dom"
import { router } from "./routes"
import { StoreProvider } from './hooks/useGlobalReducer'
import { AuthProvider } from './context/AuthContext'

const Main = () => {
    return (
        <React.StrictMode>
            <AuthProvider>
                <StoreProvider>
                    <RouterProvider router={router} />
                </StoreProvider>
            </AuthProvider>
        </React.StrictMode>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Main />);
