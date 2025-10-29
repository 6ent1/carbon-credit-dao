import React, { useState } from "react";

function CreditTable() {
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState({
    action: "",
    date: "",
    verifiedBy: "",
    location: "",
    qrCodeId: "",
    credits: "",
    notes: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEntries([...entries, form]);
    setForm({
      action: "",
      date: "",
      verifiedBy: "",
      location: "",
      qrCodeId: "",
      credits: "",
      notes: "",
    });
  };

  return (
    <div>
      <h2>Carbon Credit Actions</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          name="action"
          placeholder="Action Type"
          value={form.action}
          onChange={handleChange}
          required
        />
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <input
          name="verifiedBy"
          placeholder="Verified By"
          value={form.verifiedBy}
          onChange={handleChange}
          required
        />
        <input
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          required
        />
        <input
          name="qrCodeId"
          placeholder="QR Code ID"
          value={form.qrCodeId}
          onChange={handleChange}
          required
        />
        <input
          name="credits"
          type="number"
          step="0.1"
          placeholder="Credits"
          value={form.credits}
          onChange={handleChange}
          required
        />
        <input
          name="notes"
          placeholder="Notes"
          value={form.notes}
          onChange={handleChange}
        />
        <button type="submit">Add Entry</button>
      </form>

      <table
        border="1"
        cellPadding="10"
        style={{ color: "blue", width: "100%", marginBottom: "100vh" }}
      >
        <thead>
          <tr>
            <th>Action</th>
            <th>Date</th>
            <th>Verified By</th>
            <th>Location</th>
            <th>QR Code ID</th>
            <th>Credits</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, index) => (
            <tr key={index}>
              <td>{entry.action}</td>
              <td>{entry.date}</td>
              <td>{entry.verifiedBy}</td>
              <td>{entry.location}</td>
              <td>{entry.qrCodeId}</td>
              <td>{entry.credits}</td>
              <td>{entry.notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CreditTable;
