import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { useJobs } from "../context/JobContext";

function EditJob() {
  const { id } = useParams();

  const {
    getJob,
    updateJob,
  } = useJobs();

  const navigate = useNavigate();

  const job = getJob(id);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: job,
  });

  function onSubmit(data) {
    updateJob({
      ...data,
      id,
    });

    navigate("/jobs");
  }

  if (!job) {
    return <h2>Job not found</h2>;
  }

  return (
    <>
      <h1>Edit Job</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input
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
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Rejected">Rejected</option>
            <option value="Offer">Offer</option>
          </select>
        </div>

        <div>
          <input
            type="date"
            {...register("appliedDate")}
          />
        </div>

        <button type="submit">
          Update Job
        </button>
      </form>
    </>
  );
}

export default EditJob;