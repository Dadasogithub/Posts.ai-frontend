import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { ThemeProviderWrapper } from './context/ThemeContext.jsx'
import { PostsProvider } from './context/PostsContext.jsx'
import { CssBaseline, Box } from '@mui/material'
import Header from './components/Header.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProviderWrapper>
      <CssBaseline />
      <BrowserRouter>
        <AuthProvider>
          <PostsProvider>
            <Header />
            <Box sx={{ pt: 8, minHeight: '100vh', backgroundColor: 'background.default', flex: 1 }}>
              <App />
            </Box>
          </PostsProvider>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProviderWrapper>
  </StrictMode>,
)
