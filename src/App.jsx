import { BrowserRouter,Routes, Route } from "react-router-dom"
import { Header } from "./components/header"
import { Home } from "./pages/home"
import { ContactUs } from "./pages/contactus"
import { ProductDetails } from "./pages/productDetails"
import { useState } from "react"


function App() {
 const [searchTerm , setSearchTerm] = useState("");

  return (
    <>
    <BrowserRouter>
    <Header searchTerm = {searchTerm} setSearchTerm ={setSearchTerm} />
    <Routes>
      <Route path="/" element={<Home searchTerm={searchTerm} />} />
      <Route path="/contact-us" element={<ContactUs />} />
      <Route path="/product/:id" element={<ProductDetails />} />

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
