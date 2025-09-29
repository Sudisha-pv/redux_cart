import {  Route,Routes } from 'react-router-dom'
import './App.css'
import Header from './Components/Header'
import Cart from './Pages/Cart'
import Home from './Pages/Home'
import Pnf from './Pages/Pnf'
import Wishlist from './Pages/Wishlist'
import Footer from './Components/Footer'
import ViewProduct from './Pages/ViewProduct'

function App() {
  

  return (
    <>
     <Header/>

     <Routes>
      <Route  path='/' element={<Home/>}/>
      <Route  path='/view/:id' element={<ViewProduct/>}/>
      <Route  path='/cart' element={<Cart/>}/>
      <Route  path='/wishlist' element={<Wishlist/>}/>
      <Route  path='/*' element={<Pnf/>}/>
     </Routes>

     <Footer/>
    </>
  )
}

export default App
