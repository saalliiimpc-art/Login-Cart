
import { BrowserRouter,Routes,Route } from 'react-router-dom'

import Login from './pages/login'
import Register from './pages/register'
import ProductPage from './pages/Products'
import CartPage from './pages/Cart'
function App() {
  
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/cartpage" element={<CartPage />} />
        </Routes>
      
      </BrowserRouter>
      
    </>
  )
}

export default App
