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

      <p>Total Jobs: {stats.total}</p>
      <p>Applied: {stats.applied}</p>
      <p>Interview: {stats.interview}</p>
      <p>Rejected: {stats.rejected}</p>
      <p>Offer: {stats.offer}</p>
    </>
  );
}

export default Dashboard;