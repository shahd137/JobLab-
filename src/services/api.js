import jobs from "./JobsData";
const API_URL = "https://remotive.com/api/remote-jobs";
export async function fetchJobs() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Could not fetch remote jobs. Please try again.");
  }
  const data = await response.json();
  const remoteJobs = data.jobs.slice(0, 12).map((job, index) => ({
    id: 1000 + index,
    title: job.title,
    company: job.company_name,
    category: job.category || "Technology",
    type: job.job_type || "Full-time",
    level: "Remote",
    workMode: "Remote",
    salary: job.salary || "Not specified",
    location: job.candidate_required_location || "Remote",
    color: "blue",
    description: job.description
      ? job.description.replace(/<[^>]*>/g, " ").trim()
      : "No description available.",
    requirements: [
      "Check the original job listing for requirements.",
      "Review the job description before applying."
    ],
    applyUrl: job.url
  }));
  return [...jobs, ...remoteJobs];
}
export async function fetchJobById(id) {
  const allJobs = await fetchJobs();
  const job = allJobs.find(
    (item) => item.id === Number(id)
  );
  if (!job) {
    throw new Error("Job not found.");
  }
  return job;
}
