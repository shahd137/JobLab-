
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { fetchJobs } from "../services/api";
import JobCard from "../components/JobCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import FilterSidebar from "../components/FilterSideBar";

function Jobs({ savedJobIds = [], onToggleSavedJob }) {
  const [jobs, setJobs] = useState([]);
  const [searchText, setSearchText] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All"
  );

  const [selectedType, setSelectedType] = useState("All");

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

  // Update the URL when the selected category changes
  useEffect(() => {
    const currentCategory = searchParams.get("category");

    if (selectedCategory === "All") {
      if (currentCategory !== null) {
        searchParams.delete("category");
        setSearchParams(searchParams, { replace: true });
      }
    } else if (currentCategory !== selectedCategory) {
      searchParams.set("category", selectedCategory);
      setSearchParams(searchParams, { replace: true });
    }
  }, [selectedCategory, searchParams, setSearchParams]);

  // Filter jobs based on search text, category and type
  const filteredJobs = jobs.filter((job) => {
    const search = searchText.toLowerCase();

    const matchesSearch =
      job.title.toLowerCase().includes(search) ||
      job.company.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "All" ||
      job.category === selectedCategory;

    const matchesType =
      selectedType === "All" ||
      job.type === selectedType;

    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <main className="jh-dashboard">
      <section className="jh-welcome">
        <div>
          <span className="jh-eyebrow">
            EXPLORE CAREER OPPORTUNITIES
          </span>

          <h1>Find your next opportunity.</h1>

          <p>
            Browse opportunities that match your interests.
          </p>
        </div>
      </section>

      <section className="jh-search-section">
        <span>⌕</span>

        <input
          type="text"
          placeholder="Search job title or company..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </section>

      <section className="jh-content-layout">
        <FilterSidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
        />

        <div className="jh-jobs-content">
          <div className="jh-jobs-heading">
            <h2>
              {selectedCategory === "All"
                ? "All Jobs"
                : selectedCategory}
            </h2>

            <span className="jh-job-count">
              {loading ? "Loading..." : `${filteredJobs.length} jobs`}
            </span>
          </div>

          {loading && <Loader />}

          {!loading && error && (
            <ErrorMessage
              message={error}
              onRetry={loadJobs}
            />
          )}

          {!loading && !error && (
            <div className="jh-jobs-grid">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isSaved={savedJobIds.includes(job.id)}
                    onToggleSavedJob={onToggleSavedJob}
                  />
                ))
              ) : (
                <div className="jh-no-results">
                  <h3>No jobs found</h3>

                  <p>
                    Try changing your search or filters.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
export default Jobs;
