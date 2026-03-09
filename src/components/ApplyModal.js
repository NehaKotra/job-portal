import { useState } from "react";

function ApplyModal({jobTitle,closeModal}){

const [data,setData] = useState({
name:"",
email:"",
resume:""
})

const handleChange = (e)=>{

setData({...data,[e.target.name]:e.target.value})

}

const handleSubmit = (e)=>{

e.preventDefault()

alert("Application Submitted for " + jobTitle)

closeModal()

}

return(

<div className="modal">

<div className="modal-content">

<h2>Apply for {jobTitle}</h2>

<form onSubmit={handleSubmit}>

<input name="name" placeholder="Name" onChange={handleChange} required/>

<input name="email" placeholder="Email" onChange={handleChange} required/>

<input name="resume" placeholder="Resume Link"/>

<button type="submit">Submit</button>

<button type="button" onClick={closeModal}>Cancel</button>

</form>

</div>

</div>

)

}

export default ApplyModal