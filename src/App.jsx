
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import MyApplications from "./pages/MyApplications";
import SavedJobs from "./pages/SavedJobs";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  const [savedJobIds, setSavedJobIds] = useState(() => {
    try {
      const savedJobs = localStorage.getItem("joblab-saved-jobs");
      return savedJobs ? JSON.parse(savedJobs) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "joblab-saved-jobs",
      JSON.stringify(savedJobIds)
    );
  }, [savedJobIds]);

  function handleToggleSavedJob(jobId) {
    setSavedJobIds((currentIds) =>
      currentIds.includes(jobId)
        ? currentIds.filter((id) => id !== jobId)
        : [...currentIds, jobId]
    );
  }

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/jobs"
          element={
            <Jobs
              savedJobIds={savedJobIds}
              onToggleSavedJob={handleToggleSavedJob}
            />
          }
        />

        <Route path="/jobs/:id" element={<JobDetails />} />

        <Route
          path="/saved-jobs"
          element={
            <SavedJobs
              savedJobIds={savedJobIds}
              onToggleSavedJob={handleToggleSavedJob}
            />
          }
        />

        <Route path="/my-applications" element={<MyApplications />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
