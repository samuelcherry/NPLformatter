function Entry({ vendor, onUpdate, onRemove }) {
  // SECURITY: Remove control characters from user input to prevent
  // newline injection and manipulation of the formatted output.

  function handleChange(e) {
    const { name, value } = e.target;

    // Only allow single-line text input
    const sanitizedValue = value.replace(/[\u0000-\u001F\u007F]/g, " ");

    onUpdate(vendor.id, {
      [name]: sanitizedValue,
    });
  }

  return (
    <form className="formContainer">
      <div className="title">
        <h2>Vendor Information</h2>
        <button
          type="button"
          className="remove"
          onClick={() => onRemove(vendor.id)}
        >
          X
        </button>
      </div>
      {/*SECURITY: Controlled inputs keep form values synchronized with
       React state rather than directly manipulating the DOM.*/}
      <div className="formRow">
        <label>First Name</label>
        <input
          name="firstName"
          value={vendor.firstName}
          onChange={handleChange}
          maxLength={100}
        />
      </div>
      <div className="formRow">
        <label>Last Name</label>
        <input
          name="lastName"
          value={vendor.lastName}
          onChange={handleChange}
          maxLength={100}
        />
      </div>
      <div className="formRow">
        <label>Company Name</label>
        <input
          name="companyName"
          value={vendor.companyName}
          onChange={handleChange}
          maxLength={200}
        />
      </div>
      <div className="formRow">
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={vendor.email}
          onChange={handleChange}
          maxLength={254}
        />
      </div>
      <div className="formRow">
        <label>Date of Birth</label>
        <input
          type="date"
          name="dob"
          value={vendor.dob}
          onChange={handleChange}
        />
      </div>
      <div className="formRow">
        <label>Government ID Number</label>
        <input
          type="text"
          name="governmentId"
          value={vendor.governmentId}
          onChange={handleChange}
          maxLength={100}
        />
      </div>
      <div className="formRow">
        <label>Country Where It Was Issued</label>
        <input
          name="issuingCountry"
          value={vendor.issuingCountry}
          onChange={handleChange}
          maxLength={100}
        />
      </div>
      <div className="formRow">
        <label>State Where It Was Issued</label>
        <input
          name="issuingState"
          value={vendor.issuingState}
          onChange={handleChange}
          maxLength={100}
        />
      </div>
      <div className="formRow">
        <label>Expiration Date</label>
        <input
          type="date"
          name="expirationDate"
          value={vendor.expirationDate}
          onChange={handleChange}
        />
      </div>
    </form>
  );
}

export default Entry;
