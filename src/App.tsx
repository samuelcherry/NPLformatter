import "./App.css";
import Entry from "./components/Entry";
import { useState } from "react";

// SECURITY: React's default text rendering escapes user-provided
// strings, helping prevent cross-site scripting (XSS).
// Avoid using dangerouslySetInnerHTML with vendor-supplied data.

function App() {
  const [vendors, setVendors] = useState([]);

  function addVendor() {
    const newVendor = {
      id: crypto.randomUUID(),
      firstName: "",
      lastName: "",
      companyName: "",
      email: "",
      dob: "",
      governmentId: "",
      issuingCountry: "",
      issuingState: "",
      expirationDate: "",
    };

    setVendors((prev) => [...prev, newVendor]);
  }

  const allowedFields = [
    "firstName",
    "lastName",
    "companyName",
    "email",
    "dob",
    "governmentId",
    "issuingCountry",
    "issuingState",
    "expirationDate",
  ];

  // SECURITY: Only allow updates to explicitly approved vendor fields.
  // This prevents unexpected properties from being added or existing
  // properties, such as the vendor ID, from being overwritten.

  function updateVendor(id, updatedData) {
    const safeUpdates = {};

    for (const field of allowedFields) {
      if (Object.hasOwn(updatedData, field)) {
        safeUpdates[field] = updatedData[field];
      }
    }

    setVendors((prev) =>
      prev.map((vendor) =>
        vendor.id === id ? { ...vendor, ...safeUpdates } : vendor,
      ),
    );
  }

  function removeVendor(id) {
    setVendors((prev) => prev.filter((vendor) => vendor.id !== id));
  }

  const output = vendors
    .map(
      (vendor) => `First Name: ${vendor.firstName}
Last Name: ${vendor.lastName}
Company Name: ${vendor.companyName}
Email: ${vendor.email}
Date of Birth: ${vendor.dob}
Government ID #: ${vendor.governmentId}
Country Issued: ${vendor.issuingCountry}
State Issued: ${vendor.issuingState}
Expiration Date: ${vendor.expirationDate}`,
    )
    .join("\n\n");

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-12">
      <div className="mx-auto max-w-4xl space-y-10">
        {/* Header */}
        <header className="border-b border-slate-200 pb-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Internal Tool
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
            Vendor Management
          </h1>
          <p className="mt-2 text-slate-500">
            Add vendor information and format it for easy copying.
          </p>
        </header>

        {/* Vendor Forms */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800">Vendor Entries</h2>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
              {vendors.length} Vendors
            </span>
          </div>

          {vendors.map((vendor) => (
            <Entry
              key={vendor.id}
              vendor={vendor}
              onUpdate={updateVendor}
              onRemove={removeVendor}
            />
          ))}

          <button
            onClick={addVendor}
            className="w-full rounded-lg border-2 border-dashed border-slate-300 bg-white py-4 font-semibold text-slate-600 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
          >
            + Add Another Vendor
          </button>
        </section>

        {/* Output */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-800">Formatted Output</h2>
          {/* SECURITY: Clipboard access is limited to an explicit user action.
            No vendor information is automatically copied or transmitted.*/}
          <button
            onClick={() => navigator.clipboard.writeText(output)}
            disabled={!output}
          >
            Copy Output
          </button>
          {/* SECURITY: Vendor information is formatted as plain text.
           No user-provided content is interpreted or rendered as HTML.*/}
          <textarea
            readOnly
            value={output}
            placeholder="Your formatted vendor information will appear here..."
            rows={Math.max(5, vendors.length * 5)}
            className="w-full rounded-xl border border-slate-300 bg-white p-5 font-mono text-sm leading-relaxed text-slate-700 shadow-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
          />
        </section>
      </div>
    </main>
  );
}

export default App;
