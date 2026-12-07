import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
/*
import Layout from "./components/Layout";
import Home from "./components/Home";
import Blogs from "./components/Blogs";
import Contact from "./components/Contact";
import NoPage from "./components/NoPage";
*/

import Navbar from './components/parameter/Navbar';
import Home from './components/parameter/Home';
import Aboutus from './components/parameter/Aboutus';
import Contact from './components/parameter/Contact';
function App() {
  return (
    <div className="App">
      <header className="App-header"> </header>
      <BrowserRouter>
       <Navbar/>
    <Routes>        
      <Route path="/"  element={<Home/>} />
      <Route path="/aboutus"  element={<Aboutus />}/>
      <Route path="/contact"  element={<Contact/>}/>
    </Routes> 
    </BrowserRouter>
    {/*  
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NoPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
    */}
    </div>
  );
}

export default App;
