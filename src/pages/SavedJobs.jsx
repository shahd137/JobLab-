
import { useEffect, useState } from "react";
import { fetchJobs } from "../services/api";
import JobCard from "../components/JobCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function SavedJobs({ savedJobIds, onToggleSavedJob }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadJobs() {
    try {
      setLoading(true);
      setError("");

      const data = await fetchJobs();
      setJobs(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadJobs();
  }, []);

  const savedJobs = jobs.filter((job) =>
    savedJobIds.includes(job.id)
  );

  return (
    <main className="jh-dashboard">
      <section className="jh-welcome">
        <div>
          <span className="jh-eyebrow">YOUR COLLECTION</span>
          <h1>Saved Jobs</h1>
          <p>Keep track of opportunities you want to explore.</p>
        </div>
      </section>

      <section className="jh-jobs-content">
        {loading && <Loader />}

        {!loading && error && (
          <ErrorMessage message={error} onRetry={loadJobs} />
        )}

        {!loading && !error && (
          <>
            <div className="jh-jobs-heading">
              <h2>Your Bookmarks</h2>
              <span className="jh-job-count">
                {savedJobs.length} saved jobs
              </span>
            </div>

            <div className="jh-jobs-grid">
              {savedJobs.length > 0 ? (
                savedJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isSaved={true}
                    onToggleSavedJob={onToggleSavedJob}
                  />
                ))
              ) : (
                <div className="jh-no-results">
                  <h3>No saved jobs yet</h3>
                  <p>
                    Browse available opportunities and bookmark
                    the ones you like.
                  </p>
                </div>
              )}
            </div>
          </>
        )}
      </section>
    </main>
  );
}

export default SavedJobs;
