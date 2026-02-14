import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Brend from './pages/Brend'
import Sale from './pages/Sale'
import Arrvals from './pages/Arrvals'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* MUHIM: path="/" BO‘LISHI SHART */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="brend" element={<Brend />} />
          <Route path="sale" element={<Sale />} />
          <Route path="arrvals" element={<Arrvals />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App