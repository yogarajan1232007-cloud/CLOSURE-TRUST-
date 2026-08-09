const departments = [
  {
    rank: "#1",
    department: "Public Works",
    resolved: 324,
    total: 338,
    score: 96,
  },
  {
    rank: "#2",
    department: "Health",
    resolved: 280,
    total: 301,
    score: 93,
  },
  {
    rank: "#3",
    department: "Electricity",
    resolved: 261,
    total: 287,
    score: 91,
  },
  {
    rank: "#4",
    department: "Revenue",
    resolved: 229,
    total: 260,
    score: 88,
  },
  {
    rank: "#5",
    department: "Transport",
    resolved: 198,
    total: 236,
    score: 84,
  },
];

export default function DepartmentLeaderboardTable() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full">

        <thead className="border-b bg-white">
          <tr className="text-left text-lg font-semibold">
            <th className="px-8 py-6">Rank</th>
            <th>Department</th>
            <th>Resolved</th>
            <th>Total Complaints</th>
            <th className="pr-8">Trust Score</th>
          </tr>
        </thead>

        <tbody>
          {departments.map((dept) => (
            <tr
              key={dept.rank}
              className="border-b last:border-none"
            >
              <td className="px-8 py-6 font-bold">
                {dept.rank}
              </td>

              <td className="font-medium">
                {dept.department}
              </td>

              <td>{dept.resolved}</td>

              <td>{dept.total}</td>

              <td className="pr-8">
                <div className="flex items-center gap-4">

                  <div className="h-3 w-52 rounded-full bg-slate-200">
                    <div
                      className="h-3 rounded-full bg-sky-500"
                      style={{
                        width: `${dept.score}%`,
                      }}
                    />
                  </div>

                  <span className="font-bold">
                    {dept.score}%
                  </span>

                </div>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}