import {
  Trophy,
  Medal,
  Award,
} from "lucide-react";

const topDepartments = [
  {
    rank: "#1",
    department: "Public Works",
    score: 96,
    icon: Trophy,
    iconColor: "text-yellow-500",
  },
  {
    rank: "#2",
    department: "Health",
    score: 93,
    icon: Medal,
    iconColor: "text-slate-400",
  },
  {
    rank: "#3",
    department: "Electricity",
    score: 91,
    icon: Award,
    iconColor: "text-orange-500",
  },
];

export default function TopDepartmentCards() {
  return (
    <div className="grid grid-cols-3 gap-8 mb-10">
      {topDepartments.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.rank}
            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
          >
            <div className="flex justify-between items-center">

              <div>
                <p className="text-slate-500 font-medium">
                  Rank {item.rank}
                </p>

                <h2 className="mt-4 text-4xl font-bold">
                  {item.department}
                </h2>

                <p className="mt-5 text-slate-500">
                  Trust Score
                </p>

                <h1 className="text-6xl font-bold text-sky-600">
                  {item.score}%
                </h1>
              </div>

              <Icon
                size={60}
                className={item.iconColor}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}