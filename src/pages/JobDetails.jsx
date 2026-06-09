import { useParams } from "react-router-dom";
import { useJobs } from "../context/JobContext";

function JobDetails() {
    const { id } = useParams();

    const { getJob } = useJobs();

    const job = getJob(id);

    if (!job) {
        return <h2>Job not found</h2>;
    }

    return (
        <>
            <h1>Job Details</h1>
            <div className="details-card">
                <p>
                    <strong>Company:</strong>{" "}
                    {job.company}
                </p>

                <p>
                    <strong>Role:</strong>{" "}
                    {job.role}
                </p>

                <p>
                    <strong>Status:</strong>{" "}
                    {job.status}
                </p>

                <p>
                    <strong>Applied Date:</strong>{" "}
                    {job.appliedDate}
                </p>
            </div>

        </>
    );
}

export default JobDetails;