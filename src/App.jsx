import { NavLink, Route, Routes } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import AddJob from "./pages/AddJob";
import Jobs from "./pages/Jobs";
import EditJob from "./pages/EditJob";
import JobDetails from "./pages/JobDetails";

function App() {
  return (
    <>
      <nav>
        <NavLink to="/">Dashboard</NavLink>{" "}
        <NavLink to="/addjob">Add Job</NavLink>{" "}
        <NavLink to="/jobs">Jobs</NavLink>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/addjob" element={<AddJob />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/jobs/edit/:id" element={<EditJob />} />
      </Routes>
    </>
  );
}

export default App;