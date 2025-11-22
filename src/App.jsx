import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Header } from './components/Header'
import { BrowserRouter , Route ,Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { ContactUs } from './pages/contact-us'
import { Footer } from './components/Footer'
import { ProductDetails } from './pages/productDetails'

function App() {

  const [cartCount ,setCartCount] = useState(0)
  function addToCart(){
    setCartCount(cartCount+1);
  }
  return (
    <>
    <BrowserRouter>
          <Header cartCount={cartCount} />
    <Routes>
      <Route path="/"  element = {<Home addToCart={addToCart} /> }/>
      <Route path="/contact-us" element={<ContactUs />} />
      <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} />} />
    </Routes>
    <Footer />
    </BrowserRouter>
    </>
        )
}

export default App
