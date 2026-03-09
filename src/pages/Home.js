import { useState } from "react";
import jobs from "../data/jobs";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";

function Home(){

const [saved,setSaved] = useState([])
const [search,setSearch] = useState("")

const saveJob = (job) => {

const updated = [...saved,job]

setSaved(updated)

localStorage.setItem("savedJobs",JSON.stringify(updated))

alert("Job Saved!")

}

const filteredJobs = jobs.filter(job =>
job.title.toLowerCase().includes(search.toLowerCase())
)

return(

<div>

<SearchBar setSearch={setSearch}/>

<div className="container">

{filteredJobs.map(job =>(

<JobCard key={job.id} job={job} saveJob={saveJob}/>

))}

</div>

</div>

)

}

export default Home