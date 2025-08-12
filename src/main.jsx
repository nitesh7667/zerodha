import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import AboutPage from "./landing-page/about/aboutPage.jsx";
import ProductPage from "./landing-page/product/productPage.jsx";
import PricePage from "./landing-page/pricing/pricePage.jsx";
import SupportPage from "./landing-page/support/supportPage.jsx";
import Signup from "./landing-page/signup/signup.jsx";
import "@fortawesome/fontawesome-free/css/all.min.css";
import HomePage from "./landing-page/home/HomePage.jsx";
import NavBar from "./landing-page/Nav.jsx";
import Footer from "./landing-page/Fotter.jsx";


createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  <NavBar/>
    <Routes>
      <Route path="/" element={<App />}></Route>
      <Route path='/Home' element={<HomePage/>}></Route>
      <Route path="/About" element={<AboutPage />}></Route>
      <Route path="/Product" element={<ProductPage />}></Route>
      <Route path="/Pricing" element={<PricePage />}></Route>
      <Route path="/Support" element={<SupportPage />}></Route>
      <Route path="/SignUp" element={<Signup />}></Route>
    </Routes>
    <Footer/>
  </BrowserRouter>
);
