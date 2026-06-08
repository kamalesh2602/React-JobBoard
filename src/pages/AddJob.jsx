import { useForm } from "react-hook-form";

function AddJob() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function onSubmit(data) {
    console.log(data);
  }

  return (
    <>
      <h1>Add Job</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          placeholder="Company"
          {...register("company", { required: true })}
        />

        {errors.company && (
          <p>Company is required</p>
        )}

        <input
          type="number"
          placeholder="mob"
          {...register("mobno")}
        />

        <input
          type="text"
          placeholder="role"
          {...register("role",{required:"Role missing"})}
        />
        {errors.company && (
          <p>{errors.role.message}</p>
        )}
        <button type="submit">
          Save Job
        </button>
      </form>
    </>
  );
}

export default AddJob;