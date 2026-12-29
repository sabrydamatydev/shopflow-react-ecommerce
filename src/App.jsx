import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/ui/Navbar';
import Home from './pages/Home';

function App() {
  return (
    <div className='w-full flex flex-col bg-bg font-sans text-text h-screen'>
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/products' element={"Shop"} >
          </Route>
          <Route path='/products/deals' element={"Deals"} />
          <Route path='/products/wishlist' element={"Wishlist"} />
          <Route path='/products/:id' element={"ProductDetails"} />
          <Route path='/cart' element={"Cart"} />
          <Route path='/login' element={"Login"} />
          <Route path='/checkout' element={"Checkout"} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
