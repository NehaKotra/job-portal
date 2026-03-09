import { useParams } from "react-router-dom";
import jobs from "../data/jobs";
import { useState } from "react";
import ApplyModal from "../components/ApplyModal";

function JobDetails(){

const {id} = useParams()

const job = jobs.find(j => j.id === parseInt(id))

const [showModal,setShowModal] = useState(false)

if(!job) return <h2>Job Not Found</h2>

return(

<div className="details">

<h2>{job.title}</h2>
<h3>{job.company}</h3>

<p><b>Location:</b> {job.location}</p>
<p><b>Salary:</b> {job.salary}</p>
<p><b>Type:</b> {job.type}</p>

<p>{job.description}</p>

<button onClick={()=>setShowModal(true)}>Apply Now</button>

{showModal &&
<ApplyModal
jobTitle={job.title}
closeModal={()=>setShowModal(false)}
/>
}

</div>

)

}

export default JobDetails