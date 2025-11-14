import { useEffect, useState } from "react";
import { fetchMatches } from "../api/matches";
import MatchCard from "../components/MatchCard";
import { useNavigate } from "react-router-dom";

export default function UpcomingMatches() {
  const [matches, setMatches] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMatches().then(setMatches);
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-3">Upcoming Matches</h2>
      {matches.map((m: any) => (
        <MatchCard
          key={m.match_id}
          match={m}
          onClick={() => navigate(`/pick/${m.match_id}`)}
        />
      ))}
    </div>
  );
}
