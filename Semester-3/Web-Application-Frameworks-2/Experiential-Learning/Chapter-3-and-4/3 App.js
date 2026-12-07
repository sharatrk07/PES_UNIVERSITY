//import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import 'bootstrap/dist/css/bootstrap.css';

/*
import Layout from "./components/Layout";
import Home from "./components/Home";
import Blogs from "./components/Blogs";
import Contact from "./components/Contact";
import NoPage from "./components/NoPage";
*/

/*
import Navbar from './components/parameter/Navbar';
import Home from './components/parameter/Home';
import Aboutus from './components/parameter/Aboutus';
import Contact from './components/parameter/Contact';
*/
/*
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Link,
    useNavigate,
    Outlet,
} from "react-router-dom";
*/
//import React, { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  NavLink,
  useNavigate,
  createSearchParams,
} from 'react-router-dom';
//import './style.css';

const Users = () => {
  const navigate = useNavigate();
  const params = { sort: 'date', order: 'newest' };

  const goToPosts = () =>
    navigate({
      pathname: '/posts',
      search: `?${createSearchParams(params)}`,
    });

  return (
    <div>
      <p>Users</p>
      <button onClick={goToPosts}>Go to Posts</button>
    </div>
  );
};
const Posts = () => <div>Post id:1</div>;





// Home Page Component
/*
const Home = () => {
    const navigate = useNavigate();
    return (
        <div>
            <h2>Home Page</h2>
        <button onClick={() =>
             navigate("/contact")}>Go to Contact</button>
        </div>
    );
};
// About Page Component 
const About = () => (
    <div>
        <h2>About Page</h2>
        <nav>
            <ul>
                <li>
                    <Link to="team">Our Team</Link>
                </li>
                <li>
                    <Link to="company">Our Company</Link>
                </li>
            </ul>
        </nav>
        <Outlet />
    </div>
);
// Components for other pages
const Contact = () => <h2>Contact Page</h2>;
const Team = () => <h2>Team Page</h2>;
const Company = () => <h2>Company page</h2>; 
*/

function App() {
  return (
    <div className="App">
<Router>
        <div className="nav">
          <NavLink
            to="users"
            className={({ isActive }) => (isActive ? 'active' : 'inactive')}
          >
            Users
          </NavLink>
          <NavLink
            to="posts"
            className={({ isActive }) => (isActive ? 'active' : 'inactive')}
          >
            Posts
          </NavLink>
        </div>
        <Routes>
          <Route path="users" element={<Users />} />
          <Route path="posts" element={<Posts />} />
          <Route path="" element={<Navigate to="/users" />} />
        </Routes>
      </Router>

  {/*    <Router>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
            <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>
    */}
{/*Implementing Routes for respective Path */}
  {/* <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />}>
      <Route path="team" element={<Team />} />
      <Route path="company" element={<Company />} />
      </Route>
     <Route path="/contact" element={<Contact />} />
    </Routes>
  </Router>
*/}
  
{/*
<BrowserRouter>
    <Navbar/>
    <Routes>        
      <Route path="/"  element={<Home/>} />
      <Route path="/aboutus"  element={<Aboutus />}/>
      <Route path="/contact"  element={<Contact/>}/>
    </Routes> 
    </BrowserRouter>
*/}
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
