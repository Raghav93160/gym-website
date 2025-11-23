import { BrowserRouter as Router } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import './App.css';
import BMICalculator from "./components/BMICalculator";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Pricing from "./components/Pricing";
import WrokutSession from "./components/WrokutSession";

function App() {

  return (
    <>
       <Router>
        <Navbar/>
        <Hero/>
        <WrokutSession/>
        <Gallery/>
        <Pricing/>
        <BMICalculator/>
        <Contact/>
        <Footer/>
        <ToastContainer theme="dark" position="top-center"/>

       
       </Router>
    </>
  )
}

export default App
