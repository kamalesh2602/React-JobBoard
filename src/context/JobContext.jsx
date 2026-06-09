import { createContext, useContext, useEffect, useState } from "react";

const JobContext = createContext();

export function JobProvider({ children }) {
  const [jobs, setJobs] = useState(() => {
    const storedJobs = localStorage.getItem("jobs");
    return storedJobs ? JSON.parse(storedJobs) : [];
  });

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  function addJob(job) {
    const newJob = {
      ...job,
      id: Date.now().toString(),
    };

    setJobs((prev) => [...prev, newJob]);
  }

  function deleteJob(id) {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  }

  function updateJob(updatedJob) {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === updatedJob.id ? updatedJob : job
      )
    );
  }

  function getJob(id) {
    return jobs.find((job) => job.id === id);
  }

  return (
    <JobContext.Provider
      value={{
        jobs,
        addJob,
        deleteJob,
        updateJob,
        getJob,
      }}
    >
      {children}
    </JobContext.Provider>
  );
}

export function useJobs() {
  return useContext(JobContext);
}