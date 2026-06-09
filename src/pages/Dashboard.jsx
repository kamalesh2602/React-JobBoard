import { useMemo } from "react";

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
  },
  {
    id: 5,
    company: "Netflix",
    status: "Applied"
  }
];

function Dashboard() {
  const stats = useMemo(() => {
    console.log("Calculating dashboard stats...");

    return jobs.reduce(
      (acc, job) => {
        acc.total++;

        if (job.status === "Applied") {
          acc.applied++;
        }

        if (job.status === "Interview") {
          acc.interview++;
        }

        if (job.status === "Rejected") {
          acc.rejected++;
        }

        if (job.status === "Offer") {
          acc.offer++;
        }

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
  }, []);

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