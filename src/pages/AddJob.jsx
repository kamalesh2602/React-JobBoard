import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useJobs } from "../context/JobContext";

function AddJob() {
  const { addJob } = useJobs();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function onSubmit(data) {
    addJob(data);
    navigate("/jobs");
  }

  return (
    <>
      <h1>Add Job</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input
            placeholder="Company"
            {...register("company", {
              required: "Company is required",
            })}
          />
          {errors.company && (
            <p>{errors.company.message}</p>
          )}
        </div>

        <div>
          <input
            placeholder="Role"
            {...register("role", {
              required: "Role is required",
            })}
          />
          {errors.role && (
            <p>{errors.role.message}</p>
          )}
        </div>

        <div>
          <select
            {...register("status", {
              required: "Status is required",
            })}
          >
            <option value="">Select Status</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Rejected">Rejected</option>
            <option value="Offer">Offer</option>
          </select>

          {errors.status && (
            <p>{errors.status.message}</p>
          )}
        </div>

        <div>
          <input
            type="date"
            {...register("appliedDate", {
              required: "Date is required",
            })}
          />

          {errors.appliedDate && (
            <p>{errors.appliedDate.message}</p>
          )}
        </div>

        <button type="submit">
          Save Job
        </button>
      </form>
    </>
  );
}

export default AddJob;