
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchJobs } from "../services/api";
import JobCard from "../components/JobCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function Home() {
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

  const featuredJobs = jobs.slice(0, 4);

  const categories = [
    ...new Set(jobs.map((job) => job.category).filter(Boolean))
  ];

  return (
    <main className="jh-home">
      <section className="jh-home-hero">
        <div className="jh-hero-content">
          <span className="jh-hero-label">
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h1>
            Find a job that feels like <span>your next big move.</span>
          </h1>

          <p>
            Discover opportunities, explore companies, and find a career path
            that matches your ambitions.
          </p>

          <div className="jh-hero-actions">
            <Link to="/jobs" className="jh-primary-button">
              Explore opportunities →
            </Link>

            <span className="jh-hero-note">
              New opportunities are waiting for you.
            </span>
          </div>
        </div>

        <div className="jh-hero-decoration">
          <div className="jh-floating-card">
            <span>YOUR CAREER</span>
            <h3>Starts with one opportunity.</h3>
            <div className="jh-card-line"></div>
            <div className="jh-card-line short"></div>
            <span className="jh-card-footer">
              MAKE YOUR NEXT MOVE →
            </span>
          </div>
        </div>
      </section>

      <section className="jh-home-intro">
        <div>
          <span className="jh-section-label">EXPLORE JOBLAB</span>
          <h2>Less searching. More discovering.</h2>
        </div>

        <p>
          Whether you're starting your career or looking for something new,
          JobLab helps you explore opportunities in one place.
        </p>
      </section>

      <section className="jh-home-categories">
        <div className="jh-home-section-heading">
          <div>
            <span className="jh-section-label">FIND YOUR DIRECTION</span>
            <h2>Explore by category</h2>
          </div>

          <Link to="/jobs" className="jh-text-link">
            View all jobs →
          </Link>
        </div>

        <div className="jh-category-grid">
          {categories.slice(0, 6).map((category, index) => (
            <Link
              to={`/jobs?category=${encodeURIComponent(category)}`}
              className="jh-category-card"
              key={category}
            >
              <span className="jh-category-number">
                0{index + 1}
              </span>

              <h3>{category}</h3>

              <span>Explore opportunities ↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="jh-home-featured">
        <div className="jh-home-section-heading">
          <div>
            <span className="jh-section-label">
              HANDPICKED OPPORTUNITIES
            </span>

            <h2>Jobs worth a look.</h2>

            <p>Here are a few opportunities to get you started.</p>
          </div>

          <Link to="/jobs" className="jh-text-link">
            See all jobs →
          </Link>
        </div>

        {loading && <Loader />}

        {!loading && error && (
          <ErrorMessage
            message={error}
            onRetry={loadJobs}
          />
        )}

        {!loading && !error && (
          <div className="jh-home-job-grid">
            {featuredJobs.length > 0 ? (
              featuredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))
            ) : (
              <p>No opportunities available right now.</p>
            )}
          </div>
        )}
      </section>

      <section className="jh-home-cta">
        <div>
          <span className="jh-section-label">
            READY FOR WHAT'S NEXT?
          </span>

          <h2>Your next opportunity could be one click away.</h2>

          <p>
            Start exploring and find where your skills can take you.
          </p>
        </div>

        <Link to="/jobs" className="jh-primary-button">
          Explore opportunities →
        </Link>
      </section>
    </main>
  );
}

export default Home;
