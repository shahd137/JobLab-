import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchJobById } from "../services/api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [applicationError, setApplicationError] = useState("");
  async function loadJob() {
    try {
      setLoading(true);
      setError("");
      const data = await fetchJobById(id);
      setJob(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadJob();
  }, [id]);
  function handleApplicationSubmit(event) {
    event.preventDefault();
    setApplicationError("");
    const form = event.target;
    const resume = form.elements.resume.files[0];
    if (!resume) {
      setApplicationError("Please upload your CV.");
      return;
    }
    try {
      const applications = JSON.parse(
        localStorage.getItem("joblabApplications") || "[]"
      );
      const newApplication = {
        id: Date.now(),
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        fullName: form.elements.fullName.value,
        email: form.elements.email.value,
        coverLetter: form.elements.coverLetter.value,
        resumeName: resume.name,
        status: "Pending",
        appliedAt: new Date().toLocaleString()
      };
      applications.push(newApplication);
      localStorage.setItem(
        "joblabApplications",
        JSON.stringify(applications)
      );
      setSubmitted(true);
      setShowForm(false);
    } catch (err) {
      setApplicationError("Something went wrong. Please try again.");
    }
  }
  if (loading) {
    return <Loader />;
  }
  if (error) {
    return (
      <main className="jh-dashboard">
        <ErrorMessage message={error} onRetry={loadJob} />
      </main>
    );
  }
  return (
    <main className="jh-dashboard">
      <Link to="/jobs" className="jh-back-link">← Back to jobs</Link>
      <section className={`jh-details-card jh-${job.color}`}>
        <span className="jh-eyebrow">{job.category}</span>
        <h1>{job.title}</h1>
        <h3>{job.company}</h3>
        <div className="jh-tags">
          <span>{job.type}</span>
          <span>{job.level}</span>
          <span>{job.workMode}</span>
        </div>
        <div className="jh-details-information">
          <div>
            <span>Salary</span>
            <strong>{job.salary}</strong>
          </div>
          <div>
            <span>Location</span>
            <strong>{job.location}</strong>
          </div>
        </div>
      </section>
      <section className="jh-details-section">
        <h2>About the position</h2>
        <p>{job.description}</p>
        <h2>Requirements</h2>
        <ul>
          {job.requirements.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        {job.applyUrl ? (
          <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" className="jh-explore-button"> Apply on Company Website</a>
        ) : submitted ? (
          <div className="jh-application-success">
            <h3>Application submitted!</h3>
            <p> Your application for {job.title} at {job.company}  has been saved successfully.  </p>
          </div>
        ) : (
          <button className="jh-explore-button" onClick={() => setShowForm(!showForm)}>
            {showForm ? "Close Application" : "Apply Now"}
          </button>
        )}
        {showForm && !submitted && !job.applyUrl && (
          <div className="jh-application-form">
            <h2>Apply for this position</h2>
            <p className="jh-form-description">Fill in your details to submit your application.</p>
            <form onSubmit={handleApplicationSubmit}>
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text" id="fullName" name="fullName" placeholder="Enter your full name" required/>
              <label htmlFor="email">Email Address</label>
              <input
                type="email" id="email" name="email" placeholder="Enter your email address" required/>
              <label htmlFor="resume">Upload your CV (PDF)</label>
              <input
                type="file" id="resume"  name="resume" accept=".pdf,application/pdf" required/>
              <label htmlFor="coverLetter">Cover Letter (Optional)</label>
              <textarea
                id="coverLetter" name="coverLetter" rows="5" placeholder="Tell us a little about yourself..."/>
              {applicationError && (
                <p className="jh-application-error"> {applicationError} </p>
              )}
              <button type="submit" className="jh-explore-button">Submit Application</button>
            </form>
          </div>
        )}
      </section>
    </main>
  );
}
export default JobDetails;