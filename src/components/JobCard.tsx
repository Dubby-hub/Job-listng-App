import { useState } from "react";

type JobProps = {
  //   id: number;
  title: string;
  company: string;
  location: string;
  description: string;
  salary: string;
};

const JobCard = ({
  //   id,
  title,
  company,
  location,
  description,
  salary,
}: JobProps) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "14px",
        marginBottom: "16px",
        borderRadius: "9px",
      }}
    >
      <h2>{title}</h2>
      <p>{company}</p>
      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide Details" : "Show Details"}
      </button>

      {showDetails && (
        <div>
          <p>
            <strong>Location:</strong> {location}
          </p>
          <p>
            <strong>Description:</strong> {description}
          </p>
          <p>
            <strong>Salary:</strong> {salary}
          </p>
        </div>
      )}
    </div>
  );
};

export default JobCard;
