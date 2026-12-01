
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function MyApplications() {
  const [applications, setApplications] = useState([]);

  const statuses = [
    "Pending",
    "Reviewing",
    "Interview",
    "Accepted",
    "Rejected"
  ];

  useEffect(() => {
    const savedApplications = JSON.parse(
      localStorage.getItem("joblabApplications") || "[]"
    );
    setApplications(savedApplications);
  }, []);

  function updateStatus(id, newStatus) {
    const updatedApplications = applications.map((application) =>
      application.id === id
        ? { ...application, status: newStatus }
        : application
    );

    setApplications(updatedApplications);

    localStorage.setItem(
      "joblabApplications",
      JSON.stringify(updatedApplications)
    );
  }

  function removeApplication(id) {
    const updatedApplications = applications.filter(
      (application) => application.id !== id
    );

    setApplications(updatedApplications);

    localStorage.setItem(
      "joblabApplications",
      JSON.stringify(updatedApplications)
    );
  }

  return (
    <main className="jh-dashboard">
      <div className="jh-applications-heading">
        <div>
          <span className="jh-eyebrow">YOUR CAREER JOURNEY</span>
          <h1>My Applications</h1>
          <p>Keep track of the jobs you've applied for.</p>
        </div>

        <Link to="/jobs" className="jh-explore-button">
          Find More Jobs
        </Link>
      </div>

      <div className="jh-application-summary">
        <div>
          <span>Total Applications</span>
          <strong>{applications.length}</strong>
        </div>

        {statuses.map((status) => (
          <div key={status}>
            <span>{status}</span>
            <strong>
              {applications.filter((app) => app.status === status).length}
            </strong>
          </div>
        ))}
      </div>

      <h2 className="jh-applications-title">
        Your Submitted Applications
      </h2>

      {applications.length === 0 ? (
        <div className="jh-no-applications">
          <h3>No applications yet</h3>
          <p>
            You haven't applied for any jobs yet. Start exploring
            opportunities and submit your first application.
          </p>
          <Link to="/jobs" className="jh-explore-button">
            Explore Jobs
          </Link>
        </div>
      ) : (
        <div className="jh-applications-list">
          {applications.map((application) => (
            <div className="jh-application-item" key={application.id}>
              <div className="jh-application-info">
                <h3>{application.jobTitle}</h3>
                <p>{application.company}</p>

                <div className="jh-application-meta">
                  <span>CV: {application.resumeName}</span>
                  <span>Applied: {application.appliedAt}</span>
                </div>
              </div>

              <div className="jh-application-actions">
                <select
                  value={application.status}
                  onChange={(event) =>
                    updateStatus(application.id, event.target.value)
                  }
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                <button
                  className="jh-remove-application"
                  onClick={() => removeApplication(application.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default MyApplications;
