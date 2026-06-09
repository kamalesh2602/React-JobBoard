import { useCallback, useMemo, useState } from "react";
import JobCard from "../components/JobCard";
import { useJobs } from "../context/JobContext";

function Jobs() {
  const { jobs, deleteJob } = useJobs();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const handleDelete = useCallback(
    (id) => {
      deleteJob(id);
    },
    [deleteJob]
  );

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch = job.company
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        job.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [jobs, searchTerm, statusFilter]);

  return (
    <>
      <h1>Jobs</h1>

      <input
        type="text"
        placeholder="Search company"
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(e.target.value)
        }
        className="search-bar"
      />

      <select
        value={statusFilter}
        onChange={(e) =>
          setStatusFilter(e.target.value)
        }
      >
        <option value="All">All</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Rejected">Rejected</option>
        <option value="Offer">Offer</option>
      </select>

      <hr />
      <div className="jobs-grid">
      {filteredJobs.length === 0 ? (
        <p>No jobs found.</p>
      ) : (
        filteredJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            onDelete={handleDelete}
          />
        ))
      )}
      </div>
    </>
  );
}

export default Jobs;