import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './component/Home'
import Product from './component/Product'
import Navbar from './component/Navbar'
import ProductDetails from './component/ProductDetails'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/product' element={<Product/>}/>
        <Route path='/product/:id' element={<ProductDetails/>}/>
        
      </Routes>
    </div>
  )
}

export default App
