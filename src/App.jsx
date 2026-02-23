import { Routes, Route } from 'react-router-dom'
import './index.css'
import Home from './components/Home'
import Product from './components/Product'
import NavBar from './components/NavBar'
import ProductDetails from './components/ProductDetails'

function App() {
    return (
        <div className="app-container">
            <NavBar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Product />} />
                <Route path="/products/:id" element={<ProductDetails />} />
            </Routes>
        </div>
    )
}

export default App
