import React,{useState} from "react";
import axios from "axios";

function Login(){

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

function handleLogin(e){

e.preventDefault();

axios.post("https://worksheet-auth.mashupstack.com/login",{
email:email,
password:password
})

.then(function(response){

alert("Successfully Logged In");
console.log("Token:",response.data.token);

})

.catch(function(error){

alert(error.response.data.message);

});

}

return(

<div className="container">

<div className="card shadow p-4 auth-card">

<h3 className="text-center mb-4 auth-head">Login</h3>

<form onSubmit={handleLogin}>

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

<button className="btn btn-success w-100">
Login
</button>

</form>

</div>

</div>

);

}

export default Login;