import { BrowserRouter, Routes ,Route } from "react-router-dom"
import { Home } from "./Home"
import { ContactUs } from "./Contact"
import { Product } from "./Product"
import { Header } from "./header"
import { NotFound } from "./Notfound"
import { Refrence } from "./refrence"
import { ProductDetails } from "./productDetails"


function App() {
 

  return (
    <>

     <Header />
      <Routes>
          <Route path="/home" element={<Home />}/>
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/product" element={<Product />}/>
          <Route path="/refrence/react" element={<Refrence />}/>
          <Route path="/product/:id" element={<ProductDetails />}/>
          <Route path="*" element={<NotFound />}/>
      </Routes>
  

    </>
  )
}

export default App
