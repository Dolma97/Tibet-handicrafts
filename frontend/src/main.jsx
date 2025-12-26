
import { createRoot } from 'react-dom/client'
import '../src/index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ShopContextProvider from './context/ShopContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter future={{v7_relativeSplatPath: true,}}>
    
      <ShopContextProvider>
          <App />
      </ShopContextProvider>
    
  

  </BrowserRouter>
  
)
