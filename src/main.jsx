import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { FavoritesProvider } from './context/FavoritesContext.jsx'
import { TripsProvider } from './context/TripsContext.jsx'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ThemeProvider>
      <AuthProvider>
        <FavoritesProvider>
          <TripsProvider>
        <StrictMode>
          <App />
        </StrictMode>
        </TripsProvider>
        </FavoritesProvider>
      </AuthProvider>
    </ThemeProvider>
  </BrowserRouter>
)



// brwsr root tells react The URL changed. Don't reload the whole page. Just show a different React component."
