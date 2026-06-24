
import Home from "./pages/Home";

import { Routes, Route } from "react-router-dom";
import ProductDetail from "./pages/ProductDetail/Productdetail";
function App() {
  return (

    <div>
     <Routes>
      <Route path="/" element={<Home />} />
       <Route path="/product/:id" element={<ProductDetail />} />
     </Routes>
      
    </div>

  )
  
}

export default App;