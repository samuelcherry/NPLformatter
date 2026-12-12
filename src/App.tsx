import "./App.css";
import Entry from "./components/Entry";
import { useState } from "react";

function App() {
  const [vendors, setVendors] = useState([]);

  function addVendor(newVendor) {
    setVendors((prev) => [...prev, newVendor]);
  }

  return (
    <>
      <h1>Vendor Manegement</h1>

      <Entry onAddVendor={addVendor} />

      <h2>Current Vendors</h2>

      {vendors.map((vendors, index) => (
        <div key={vendors.id}>
          <p>
            {vendors.firstName} {vendors.lastName}
          </p>
          <p>{vendors.company}</p>
        </div>
      ))}
    </>
  );
}

export default App;
