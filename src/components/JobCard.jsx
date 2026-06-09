import { memo } from "react";
import { Link } from "react-router-dom";

function JobCard({ job, onDelete }) {
    return (
        <div className="job-card">
            <h3>{job.company}</h3>

            <p>{job.role}</p>

            <p>{job.status}</p>
            <div className="job-actions">
                <Link to={`/jobs/${job.id}`}>
                    View
                </Link>

                {" | "}

                <Link to={`/jobs/edit/${job.id}`}>
                    Edit
                </Link>

                {" | "}

                <button onClick={() => onDelete(job.id)}>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default memo(JobCard);