import { useNavigate } from "react-router-dom";
function AddJob() {
    const navigate = useNavigate();
    function navToJobs(){
        navigate("/jobs")
    }
  return (
  <>
    <h1>Add Job</h1>
    <button onClick={navToJobs}>Save Job</button>

  </>
  )
}

export default AddJob;