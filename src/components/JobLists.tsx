import JobCard from "./JobCard";
import { jobs } from "../data/jobs";

const JobList = () => {
  return (
    <div>
      {/* {jobs.map((job) => (
        <JobCard key={job.id} title={job.title} company={job.company} />
      ))} */}

      <h1>Job Listings</h1>

      {jobs.length > 0 ? (
        jobs.map((job) => (
          <JobCard
            key={job.id}
            title={job.title}
            company={job.company}
            location={job.location}
            description={job.description}
            salary={job.salary}
          />
        ))
      ) : (
        <p>No jobs available.</p>
      )}
    </div>
  );
};

export default JobList;
