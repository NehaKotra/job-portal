import { Link } from "react-router-dom";

function JobCard({job,saveJob}){

return(

<div className="job-card">

<h3>{job.title}</h3>
<p><b>{job.company}</b></p>
<p>{job.location}</p>
<p>{job.salary}</p>

<Link to={`/job/${job.id}`}>
<button>View Details</button>
</Link>

<button onClick={()=>saveJob(job)}>Save</button>

</div>

)

}

export default JobCard;