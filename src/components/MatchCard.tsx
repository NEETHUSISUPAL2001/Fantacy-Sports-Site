export default function MatchCard({ match, onClick }) {
  return (
    <div
      className="border p-3 rounded mb-3 cursor-pointer hover:bg-gray-100"
      onClick={onClick}>
      <p>
        {match.team1} vs {match.team2}
      </p>
      <p className="text-sm text-gray-500">{match.date}</p>
    </div>
  );
}
