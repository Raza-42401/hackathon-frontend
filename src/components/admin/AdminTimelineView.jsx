"use client";

const mockTimeline = [
  { date: "2025-10-10", type: "BP", value: "130/80" },
  { date: "2025-10-12", type: "Sugar", value: "95" },
  { date: "2025-10-15", type: "Report", value: "Blood Test.pdf" },
];

export default function TimelineView() {
  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-2xl font-bold mb-6">Medical Timeline</h1>
      <div className="space-y-4">
        {mockTimeline.map((item, index) => (
          <div key={index} className="bg-white p-4 rounded-xl shadow-md flex justify-between">
            <span>{item.date}</span>
            <span>{item.type}</span>
            <span>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
