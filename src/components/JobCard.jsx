import React from "react";
function JobCard({ company, onDelete }) {
  console.log("JobCard Rendered");

  return (
    <>
      <p>{company}</p>
      <button onClick={() => onDelete(1)}>
        Delete
      </button>
    </>
  );
}

export default React.memo(JobCard);