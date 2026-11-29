import { Link } from "react-router-dom";
function About() {
  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      initials: "SJ",
    },
    {
      name: "Michael Smith",
      role: "Head of Recruitment",
      initials: "MS",
    },
    {
      name: "Emma Wilson",
      role: "Community Manager",
      initials: "EW",
    },
  ];
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span>GET TO KNOW US</span>
          <h1>About JobLab</h1>
          <p>
            Helping people discover opportunities and build better careers.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container about-content">
          <div className="about-text">
            <span className="section-label">OUR MISSION</span>
            <h2>Making career opportunities accessible to everyone.</h2>
            <p>
              At JobLab, we believe everyone deserves the opportunity to find meaningful work and develop their professional potential.
            </p>
            <p>
              Our mission is to make job searching easier by connecting talented individuals with companies looking for new talent.
            </p>
            <Link to="/jobs" className="primary-button">Find Your Next Job</Link>
          </div>
          <div className="about-visual">
            <div className="about-visual-icon">🚀</div>
            <h3>Building better careers together</h3>
            <p>
              Your ambitions deserve the right opportunities.
            </p>
          </div>
        </div>
      </section>
      <section className="about-stats">
        <div className="container about-stats-grid">
          <div>
            <h2>100+</h2>
            <p>Career Opportunities</p>
          </div>
          <div>
            <h2>50+</h2>
            <p>Partner Companies</p>
          </div>
          <div>
            <h2>1K+</h2>
            <p>Job Seekers</p>
          </div>
          <div>
            <h2>24/7</h2>
            <p>Online Access</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading centered">
            <div>
              <span className="section-label">THE PEOPLE BEHIND JOBLAB</span>
              <h2>Meet Our Team</h2>
              <p>
                A team committed to helping people move forward.
              </p>
            </div>
          </div>
          <div className="team-grid">
            {team.map((member) => (
              <div className="team-card" key={member.name}>
                <div className="team-avatar">
                  {member.initials}
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export default About;