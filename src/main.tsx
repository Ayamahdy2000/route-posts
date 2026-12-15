import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/global.css"
import App from './App.tsx'
import AuthContextProvider from './context/AuthContext.tsx'
import UserDataProvider from './context/UserDataContext.tsx'
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthContextProvider>
     <UserDataProvider>
       <App />
       <ToastContainer />
     </UserDataProvider>
    </AuthContextProvider>
  </StrictMode>,
)
