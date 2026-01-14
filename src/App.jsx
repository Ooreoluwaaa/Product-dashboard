import { Routes, Route } from 'react-router-dom'
import './index.css'
import Home from './components/Home'
import Product from './components/Product'
import Navbar from './components/Navbar'
import ProductDetails from './components/ProductDetails'

function App() {
    return (
        <div className="app-container">
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Product />} />
                <Route path="/products/:id" element={<ProductDetails />} />
                <Route path='/users' element={<Users />} />
            </Routes>
        </div>
    )
}

export default App
