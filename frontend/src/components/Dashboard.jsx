export default function Dashboard({ leads }) {
  const total = leads.length;
  const interested = leads.filter(l => l.status === "Interested").length;
  const notInterested = leads.filter(l => l.status === "Not Interested").length;
  const converted = leads.filter(l => l.status === "Converted").length;

  return (
    <div className="dashboard">
      <div className="card">
        <p>Total</p>
        <h2 className="blue">{total}</h2>
      </div>

      <div className="card">
        <p>Interested</p>
        <h2 className="yellow">{interested}</h2>
      </div>

      <div className="card">
        <p>Not Interested</p>
        <h2 className="red">{notInterested}</h2>
      </div>

      <div className="card">
        <p>Converted</p>
        <h2 className="green">{converted}</h2>
      </div>
    </div>
  );
}