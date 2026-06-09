import { useMemo } from "react";
import { useJobs } from "../context/JobContext";

function Dashboard() {
  const { jobs } = useJobs();

  const stats = useMemo(() => {
    return jobs.reduce(
      (acc, job) => {
        acc.total++;

        if (job.status === "Applied") acc.applied++;
        if (job.status === "Interview") acc.interview++;
        if (job.status === "Rejected") acc.rejected++;
        if (job.status === "Offer") acc.offer++;

        return acc;
      },
      {
        total: 0,
        applied: 0,
        interview: 0,
        rejected: 0,
        offer: 0,
      }
    );
  }, [jobs]);

  return (
    <>
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <p className="stat-card">Total Jobs: {stats.total}</p>
        <p className="stat-card">Applied: {stats.applied}</p>
        <p className="stat-card">Interview: {stats.interview}</p>
        <p className="stat-card">Rejected: {stats.rejected}</p>
        <p className="stat-card">Offer: {stats.offer}</p>
      </div>

    </>
  );
}

export default Dashboard;