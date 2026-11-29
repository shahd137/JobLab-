import { useState } from "react";
function Form({ fields, onSubmit }) {
  const [formData, setFormData] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
    setSuccessMessage("");
    setErrorMessage("");
  }
  async function handleSubmit(event) {
    event.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");
    const emptyField = fields.some(
      (field) => !String(formData[field.name] || "").trim()
    );
    if (emptyField) {
      setErrorMessage("Please complete all required fields.");
      return;
    }
    const email = formData.email;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailPattern.test(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    try {
      await onSubmit(formData);
      setSuccessMessage("Your message was sent successfully!");
      setFormData({});
    } catch (error) {
      setErrorMessage(
        error.message || "Something went wrong. Please try again."
      );
    }
  }
  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {fields.map((field) => (
        <div className="form-group" key={field.name}>
          <label htmlFor={field.name}>
            {field.label}
          </label>
          {field.type === "textarea" ? (
            <textarea id={field.name} name={field.name} placeholder={field.placeholder} value={formData[field.name] || ""}
              onChange={handleChange} rows="5" required
            />
          ) : (
            <input
              id={field.name} name={field.name} type={field.type} placeholder={field.placeholder} value={formData[field.name] || ""}
              onChange={handleChange}  required
            />
          )}
        </div>
      ))}
      {errorMessage && (
        <p className="form-error">{errorMessage}</p>
      )}
      {successMessage && (
        <p className="form-success">{successMessage}</p>
      )}
      <button type="submit" className="primary-button">
        Send Message
      </button>
    </form>
  );
}
export default Form;