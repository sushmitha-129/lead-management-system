import { useState } from "react";
import API from "../api";

export default function LeadForm({ refresh }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    source: "Call",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/", form);
    setForm({ name: "", phone: "", source: "Call" });
    refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white shadow rounded">
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="border p-2 w-full mb-2"
      />
      <input
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        className="border p-2 w-full mb-2"
      />
      <select
        value={form.source}
        onChange={(e) => setForm({ ...form, source: e.target.value })}
        className="border p-2 w-full mb-2"
      >
        <option>Call</option>
        <option>WhatsApp</option>
        <option>Field</option>
      </select>

      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Add Lead
      </button>
    </form>
  );
}