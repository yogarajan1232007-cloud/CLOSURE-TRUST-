import LeaderboardHeader from "@/components/leaderboard/LeaderboardHeader";
import WardTrustChart from "@/components/leaderboard/WardTrustChart";
import WardLeaderboardTable from "@/components/leaderboard/WardLeaderboardTable";

export default function Leaderboard() {
  return (
    <main className="mx-auto max-w-7xl space-y-8 py-10">
      <LeaderboardHeader />

      <WardTrustChart />

      <WardLeaderboardTable />
    </main>
  );
}