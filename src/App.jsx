import { useState } from 'react';
import { Link, NavLink, Route, Routes } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import AddJob from './pages/AddJob';
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';

function App() {
  const [jobs, setJobs] = useState([]);

  console.log("Current Jobs:", jobs);

  function addJob(job) {
    setJobs((prev) => [...prev, job]);
  }

  return (
    <>
      <nav>
        <Link to="/">Dashboard</Link>
        <Link to="/addjob">Add Job</Link>

        <NavLink
          to="/jobs"
          className={({ isActive }) =>
            isActive ? "active" : "inactive"
          }
        >
          Jobs
        </NavLink>
      </nav>

      <Routes>
        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/addjob"
          element={<AddJob addJob={addJob} />}
        />

        <Route
          path="/jobs"
          element={<Jobs jobs={jobs} />}
        />

        <Route
          path="/jobs/:id"
          element={<JobDetails />}
        />
      </Routes>
    </>
  );
}

export default App;