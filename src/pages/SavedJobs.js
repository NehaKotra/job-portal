import { useEffect,useState } from "react"

function SavedJobs(){

const [jobs,setJobs] = useState([])

useEffect(()=>{

const data = JSON.parse(localStorage.getItem("savedJobs")) || []

setJobs(data)

},[])

return(

<div className="container">

<h2>Saved Jobs</h2>

{jobs.length === 0 ?

<p>No saved jobs</p>

:

jobs.map(job=>(

<div className="job-card" key={job.id}>

<h3>{job.title}</h3>
<p>{job.company}</p>
<p>{job.location}</p>

</div>

))

}

</div>

)

}

export default SavedJobs