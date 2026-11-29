import Form from "../components/Form";
function Contact() {
  const contactFields = [
    {
      name: "name",
      label: "Full Name",
      type: "text",
      placeholder: "Enter your full name",
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      placeholder: "Enter your email",
    },
    {
      name: "subject",
      label: "Subject",
      type: "text",
      placeholder: "What is your message about?",
    },
    {
      name: "message",
      label: "Message",
      type: "textarea",
      placeholder: "Write your message here...",
    },
  ];
  async function handleContactSubmit(formData) {
    try {
      const messages = JSON.parse(
        localStorage.getItem("joblabMessages") || "[]"
      );
      messages.push({
        id: Date.now(),
        ...formData,
        submittedAt: new Date().toLocaleString(),
      });
      localStorage.setItem(
        "joblabMessages",
        JSON.stringify(messages)
      );
      alert("Your message has been sent successfully!");
    } catch (error) {
      console.error("Could not save message:", error);
      alert("Something went wrong. Please try again.");
    }
  }
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span>WE ARE HERE TO HELP</span>
          <h1>Contact Us</h1>
          <p>Have a question? We'd love to hear from you.</p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-layout">
          <div className="contact-info">
            <span className="section-label">GET IN TOUCH</span>
            <h2>Let's start a conversation.</h2>
            <p>Whether you need assistance or simply want to learn more about JobLab, send us a message. </p>
            <div className="contact-detail">
              <span>✉️</span>
              <div>
                <strong>Email</strong>
                <p>hello@joblab.example</p>
              </div>
            </div>
            <div className="contact-detail">
              <span>📍</span>
              <div>
                <strong>Location</strong>
                <p>Beirut, Lebanon</p>
              </div>
            </div>
            <div className="contact-detail">
              <span>🕒</span>
              <div>
                <strong>Availability</strong>
                <p>Monday - Friday</p>
              </div>
            </div>
          </div>
          <div className="contact-form-wrapper">
            <h2>Send us a message</h2>
            <p>
              Fill out the form below and we'll be happy to help.
            </p>
            <Form
              fields={contactFields}
              onSubmit={handleContactSubmit}
            />
          </div>
        </div>
      </section>
    </>
  );
}
export default Contact;
