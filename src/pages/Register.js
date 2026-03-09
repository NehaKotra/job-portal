import { useState } from "react";

function Register(){

const [formData,setFormData] = useState({
name:"",
email:"",
password:""
})

const handleChange = (e)=>{

setFormData({...formData,[e.target.name]:e.target.value})

}

const handleSubmit = (e)=>{

e.preventDefault()

localStorage.setItem("user",JSON.stringify(formData))

alert("Registration Successful")

}

return(

<div className="form-container">

<h2>Register</h2>

<form onSubmit={handleSubmit}>

<input name="name" placeholder="Name" onChange={handleChange} required/>

<input name="email" placeholder="Email" onChange={handleChange} required/>

<input name="password" placeholder="Password" type="password" onChange={handleChange} required/>

<button type="submit">Register</button>

</form>

</div>

)

}

export default Register