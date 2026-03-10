import React from "react";
import { Link } from "react-router-dom";

function Navbar(){

return(

<nav className="navbar navbar-dark bg-dark">

<div className="container">

<span className="navbar-brand">User System</span>

<div>

<Link to="/" className="nav-link-custom">
Register 
</Link>

<Link to="/login" className="nav-link-custom">
Login
</Link>

</div>

</div>

</nav>

);

}

export default Navbar;