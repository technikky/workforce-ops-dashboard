import React from 'react'
import ReactDOM from 'react-dom/client'
// HashRouter is used so client-side routes work on static hosts (GitHub Pages)
// without server rewrites — refreshing a deep link never 404s.
import { HashRouter } from 'react-router-dom'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'
import { DataProvider } from './context/DataContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <ThemeProvider>
        <DataProvider>
          <App />
        </DataProvider>
      </ThemeProvider>
    </HashRouter>
  </React.StrictMode>,
)
