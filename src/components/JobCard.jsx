import { memo } from "react";
import { Link } from "react-router-dom";

function JobCard({ job, onDelete }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        margin: "10px",
        padding: "10px",
      }}
    >
      <h3>{job.company}</h3>

      <p>{job.role}</p>

      <p>{job.status}</p>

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
  );
}

export default memo(JobCard);