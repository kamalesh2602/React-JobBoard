import { useMemo, useState } from "react";

const jobs = [
  {
    id: 1,
    company: "Google",
    status: "Applied"
  },
  {
    id: 2,
    company: "Amazon",
    status: "Interview"
  },
  {
    id: 3,
    company: "Microsoft",
    status: "Rejected"
  },
  {
    id: 4,
    company: "Meta",
    status: "Offer"
  }
];

function Jobs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredJobs = useMemo(() => {
    console.log("Filtering jobs...");

    return jobs.filter((job) => {
      const matchesSearch = job.company
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        job.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  return (
    <>
      <h1>Jobs</h1>

      <input
        type="text"
        placeholder="Search company..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Rejected">Rejected</option>
        <option value="Offer">Offer</option>
      </select>

      <hr />

      {filteredJobs.map((job) => (
        <div key={job.id}>
          <p>
            {job.company} - {job.status}
          </p>
        </div>
      ))}
    </>
  );
}

export default Jobs;