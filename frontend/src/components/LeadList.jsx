import LeadCard from "./LeadCard";

export default function LeadList({ leads, refresh }) {
  return (
    <div className="mt-4">
      {leads.length === 0 ? (
        <p className="text-gray-500">No leads found</p>
      ) : (
        leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} refresh={refresh} />
        ))
      )}
    </div>
  );
}