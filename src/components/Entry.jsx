function Entry({ vendor, onUpdate, onRemove }) {
  function handleChange(e) {
    const { name, value } = e.target;

    onUpdate(vendor.id, {
      [name]: value,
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

      <div className="formRow">
        <label>First Name</label>
        <input
          name="firstName"
          value={vendor.firstName}
          onChange={handleChange}
        />
      </div>

      <div className="formRow">
        <label>Last Name</label>
        <input
          name="lastName"
          value={vendor.lastName}
          onChange={handleChange}
        />
      </div>

      <div className="formRow">
        <label>Company Name</label>
        <input
          name="companyName"
          value={vendor.companyName}
          onChange={handleChange}
        />
      </div>

      <div className="formRow">
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={vendor.email}
          onChange={handleChange}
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
        />
      </div>

      <div className="formRow">
        <label>Country Where It Was Issued</label>
        <input
          name="issuingCountry"
          value={vendor.issuingCountry}
          onChange={handleChange}
        />
      </div>

      <div className="formRow">
        <label>State Where It Was Issued</label>
        <input
          name="issuingState"
          value={vendor.issuingState}
          onChange={handleChange}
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
