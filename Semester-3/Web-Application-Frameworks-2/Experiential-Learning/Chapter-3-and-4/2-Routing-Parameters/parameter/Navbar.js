import React from 'react';
import {Link} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.css';

const Navbar=()=>{
    return (   
     <nav className="nav-wrapper red darken-3">
        <div className='navBar' 
        style={pageStyle}>
    
        <span className='Home'>
        <Link to="/">Home</Link>
        </span>     {'|'}
        <span className='aboutus'>
        <Link to="/aboutus">Aboutus</Link>
        </span>     {'|'}
       <span className='contact'>
       <Link to="/contact">Contact Us</Link>
        </span>
      </div>
      </nav>
   )

};

const pageStyle ={
    background: 'white',
    color: '',
    padding: '0.10em',

}

export default Navbar;