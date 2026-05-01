import API from "../api";

export default function LeadCard({ lead, refresh }) {
  const updateStatus = async (status) => {
    await API.put(`/${lead.id}`, { status });
    refresh();
  };

  const deleteLead = async () => {
    await API.delete(`/${lead.id}`);
    refresh();
  };

  return (
    <div className="lead-card">
      <div>
        <h3>{lead.name}</h3>
        <p>{lead.phone}</p>
        <p>{lead.source}</p>
      </div>

      <div>
        <span className={`status ${
          lead.status === "Interested"
            ? "interested"
            : lead.status === "Converted"
            ? "converted"
            : "not"
        }`}>
          {lead.status}
        </span>

        <br />

        <select
          value={lead.status}
          onChange={(e) => updateStatus(e.target.value)}
        >
          <option>Interested</option>
          <option>Not Interested</option>
          <option>Converted</option>
        </select>

        <br />

        <button className="delete" onClick={deleteLead}>
          Delete
        </button>
      </div>
    </div>
  );
}