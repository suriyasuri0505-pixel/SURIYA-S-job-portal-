import { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [savedJobs, setSavedJobs] = useState([]);

  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "TCS",
      location: "Chennai",
      salary: "₹6 LPA",
      description: "React Developer with JavaScript skills",
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "Infosys",
      location: "Bangalore",
      salary: "₹8 LPA",
      description: "Node.js and MongoDB Developer",
    },
    {
      id: 3,
      title: "UI Designer",
      company: "Wipro",
      location: "Coimbatore",
      salary: "₹5 LPA",
      description: "Figma and UI/UX Designer",
    },
    {
      id: 4,
      title: "Full Stack Developer",
      company: "HCL",
      location: "Chennai",
      salary: "₹9 LPA",
      description: "React and Spring Boot Developer",
    },
    {
      id: 5,
      title: "Software Engineer",
      company: "Cognizant",
      location: "Bangalore",
      salary: "₹7 LPA",
      description: "Software Development and Testing",
    },
    {
      id: 6,
      title: "Data Analyst",
      company: "Accenture",
      location: "Hyderabad",
      salary: "₹8 LPA",
      description: "Data Visualization and Analytics",
    },
    {
      id: 7,
      title: "Cloud Engineer",
      company: "IBM",
      location: "Pune",
      salary: "₹10 LPA",
      description: "AWS and Azure Cloud Solutions",
    },
    {
      id: 8,
      title: "DevOps Engineer",
      company: "Capgemini",
      location: "Chennai",
      salary: "₹9 LPA",
      description: "CI/CD and Docker Kubernetes",
    },
    {
      id: 9,
      title: "Cyber Security Analyst",
      company: "Tech Mahindra",
      location: "Bangalore",
      salary: "₹8 LPA",
      description: "Security Monitoring and Threat Analysis",
    },
    {
      id: 10,
      title: "Mobile App Developer",
      company: "Zoho",
      location: "Chennai",
      salary: "₹7 LPA",
      description: "Android and React Native Development",
    },
    {
      id: 11,
      title: "Machine Learning Engineer",
      company: "Amazon",
      location: "Hyderabad",
      salary: "₹14 LPA",
      description: "AI and Machine Learning Models",
    },
    {
      id: 12,
      title: "Product Designer",
      company: "Freshworks",
      location: "Chennai",
      salary: "₹8 LPA",
      description: "UI/UX Design and Product Research",
    },
  ];

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) &&
      (location === "" || job.location === location)
  );

  const saveJob = (id) => {
    if (!savedJobs.includes(id)) {
      setSavedJobs([...savedJobs, id]);
    }
  };

  return (
    <div className="container">
      <h1 className="heading">🚀 Placement Cell Job Portal</h1>

      <div className="banner">
        <h2>Find Your Dream Job</h2>
        <p>Search, Save and Apply for the Latest Opportunities</p>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h2>{filteredJobs.length}</h2>
          <p>Jobs Available</p>
        </div>

        <div className="stat-card">
          <h2>{savedJobs.length}</h2>
          <p>Saved Jobs</p>
        </div>

        <div className="stat-card">
          <h2>15+</h2>
          <p>Companies Hiring</p>
        </div>
      </div>

      <div className="filter-section">
        <input
          className="search-box"
          type="text"
          placeholder="🔍 Search Job Role"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="select-box"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          <option value="">All Locations</option>
          <option value="Chennai">Chennai</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Coimbatore">Coimbatore</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Pune">Pune</option>
        </select>
      </div>

      {filteredJobs.length === 0 ? (
        <div className="job-card">
          <h2>No Jobs Found 😔</h2>
          <p>Try another role or location.</p>
        </div>
      ) : (
        filteredJobs.map((job) => (
          <div key={job.id} className="job-card">
            <h3>💼 {job.title}</h3>

            <p>🏢 <strong>{job.company}</strong></p>
            <p>📍 {job.location}</p>
            <p>💰 {job.salary}</p>
            <p>{job.description}</p>

            <div className="button-group">
              <button
                className="btn save-btn"
                onClick={() => saveJob(job.id)}
              >
                Save ❤️
              </button>

              <button
                className="btn details-btn"
                onClick={() =>
                  alert(
                    `Job Role: ${job.title}
Company: ${job.company}
Location: ${job.location}
Salary: ${job.salary}
Description: ${job.description}`
                  )
                }
              >
                Details
              </button>

              <button
                className="btn apply-btn"
                onClick={() =>
                  alert(
                    `Successfully Applied for ${job.title} at ${job.company}! 🎉`
                  )
                }
              >
                Apply Now 🚀
              </button>
            </div>
          </div>
        ))
      )}

      <footer className="footer">
        © 2026 Placement Cell Job Portal | Built with React
      </footer>
    </div>
  );
}

export default App;