import { useParams } from "react-router-dom";


function JobDetails()
{
    const params =  useParams();

    return (
        <>
            <h1>JOb Details</h1>
            <h1>{params.id}</h1>
        </>
    )
}

export default JobDetails;