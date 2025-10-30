import React from "react";
import { useNavigate } from "react-router-dom";

const Summary = () => {
  const navigate = useNavigate();
  return (
    <>
      <div>Summary</div>
      <button
        onClick={() => {
          navigate(-1);
        }}
      >
        Go back
      </button>
    </>
  );
};

export default Summary;
