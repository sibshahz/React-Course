// basic syntax of a component

import FooterComponent from "./components/footer.component";
import HeaderComponent from "./components/header.component";
import HomeComponent from "./pages/home.component";
import { BrowserRouter, Route, Routes } from "react-router";
import ProductPage from "./pages/products.component";
import AboutComponent from "./pages/about.component";
import ContactComponent from "./pages/contact.component";

function App() {
  return (
    <>
      <HeaderComponent />
      <BrowserRouter>
        <Routes>
          <Route index={true} path="/" element={<HomeComponent />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/about" element={<AboutComponent />} />
          <Route path="/contact" element={<ContactComponent />} />
        </Routes>
      </BrowserRouter>
      <FooterComponent />
    </>
  );
}

export default App;
