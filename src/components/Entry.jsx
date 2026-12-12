import { useState } from "react";

function Entry({ onAddVendor }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    phone: "",
    dob: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    onAddVendor({
      ...formData,
      id: crypto.randomUUID(),
    });

    setFormData({
      firstName: "",
      lastName: "",
      company: "",
      phone: "",
      dob: "",
    });
  }

  return (
    <form className="formContainer" onSubmit={handleSubmit}>
      <h2>Vendor Information</h2>
      <div className="formRow">
        <label htmlFor="firstName">First Name</label>
        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
        />
      </div>

      <div className="formRow">
        <label htmlFor="lastName">Last Name</label>
        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
        />
      </div>

      <div className="formRow">
        <label htmlFor="company">Company</label>
        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleChange}
        />
      </div>

      <div className="formRow">
        <label htmlFor="phone">Phone</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>

      <div className="formRow">
        <label htmlFor="dob">Date of Birth</label>
        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
        />
      </div>

      <button type="submit">Add Vendor</button>
    </form>
  );
}

export default Entry;
