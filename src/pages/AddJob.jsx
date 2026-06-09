import { useForm } from "react-hook-form";

function AddJob({addJob}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
    company: "Google",
    role: "Frontend Developer"
  }
  });

  function onSubmit(data) {
    addJob(data);
    console.log(data)
  }

  return (
    <>
      <h1>Add Job</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input
            type="text"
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
            type="text"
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
              required: "Applied date is required",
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