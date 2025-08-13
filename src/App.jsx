import react from "react";
import "./index.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";// import Hero from "./Componets/Hero";
import Header from "./Componets/Header";
import Home from "./Componets/pages/Home";
import Footer from "./Componets/Footer";
import Gallery from "./Componets/pages/Gallery";
import About from "./Componets/pages/About";
import Contact from "./Componets/pages/Contact";
import Blog from "./Componets/pages/Blog";





function App() {
  return(
    <div>
<Router>
     
<Header/>
<Routes>
  <Route path="/" element={<Home/>}/>
<Route path="/gallery" element={<Gallery/>}/>
  <Route path="/about" element={<About/>}/>
<Route path="/contact" element={<Contact/>}/>
<Route path="/blog" element={<Blog/>}/>
  {/* <Route path="/" element={<Hero/>}/> */}
</Routes>
     
</Router>
<Footer/>
    </div>
  );
}


export default App;