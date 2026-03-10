import React,{useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register(){

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [confirmPassword,setConfirmPassword] = useState("");

const navigate = useNavigate();

function handleRegister(e){

e.preventDefault();

if(password !== confirmPassword){
alert("Passwords do not match");
return;
}

axios.post("https://worksheet-auth.mashupstack.com/register",{
user_name:name,
email:email,
password:password
})

.then(function(response){

alert("Registration Successful");
navigate("/login");

})

.catch(function(error){

alert(error.response.data.message);

});

}

return(

<div className="container">

<div className="card shadow p-4 auth-card">

<h3 className="text-center mb-4 auth-head">Register</h3>

<form onSubmit={handleRegister}>

<div className="mb-3">
<label>Name</label>
<input type="text" className="form-control"
onChange={(e)=>setName(e.target.value)}
/>
</div>

<div className="mb-3">
<label>Email</label>
<input type="email" className="form-control"
onChange={(e)=>setEmail(e.target.value)}
/>
</div>

<div className="mb-3">
<label>Password</label>
<input type="password" className="form-control"
onChange={(e)=>setPassword(e.target.value)}
/>
</div>

<div className="mb-3">
<label>Confirm Password</label>
<input type="password" className="form-control"
onChange={(e)=>setConfirmPassword(e.target.value)}
/>
</div>

<button className="btn btn-primary w-100">
Register
</button>

</form>

</div>

</div>

);

}

export default Register;