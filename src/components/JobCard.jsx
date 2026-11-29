
import { Link } from "react-router-dom";
function JobCard({ job }) {
  return (
    <div className={`jh-job-card jh-${job.color}`}>
      <div className="jh-card-top">
        <span>{job.category}</span>
        <span className="jh-company-logo">
          {job.company.charAt(0)}
        </span>
      </div>
      <p className="jh-company">{job.company}</p>
      <h3>{job.title}</h3>
      <div className="jh-tags">
        <span>{job.type}</span>
        <span>{job.level}</span>
        <span>{job.workMode}</span>
      </div>
      <div className="jh-card-bottom">
        <div>
          <strong>{job.salary}</strong>
          <p>{job.location}</p>
        </div>
        <Link to={`/jobs/${job.id}`} className="jh-details-button">
          Details
        </Link>
      </div>
    </div>
  );
}
export default JobCard;