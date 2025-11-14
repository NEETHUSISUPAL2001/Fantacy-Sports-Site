import { useEffect, useState } from "react";
import { fetchPlayers } from "../api/players";
import PlayerCard from "../components/PlayerCard";
import SelectedInfo from "../components/SelectedInfo";
import { useNavigate } from "react-router-dom";

export default function PickPlayers() {
  const [players, setPlayers] = useState([]);
  const [selected, setSelected] = useState([]);
  const [creditsLeft, setCreditsLeft] = useState(100);
  const navigate = useNavigate();

  const MAX_PLAYERS = 11;

  useEffect(() => {
    fetchPlayers().then(setPlayers);
  }, []);

  const togglePlayer = (player: any) => {
    const exists = selected.find((p) => p.id === player.id);

    if (exists) {
      // remove player
      setSelected(selected.filter((p) => p.id !== player.id));
      setCreditsLeft(creditsLeft + player.credit);
    } else {
      if (selected.length === MAX_PLAYERS)
        return alert("Max 11 players allowed");
      if (creditsLeft < player.credit) return alert("Not enough credits");

      setSelected([...selected, player]);
      setCreditsLeft(creditsLeft - player.credit);
    }
  };

  return (
    <div className="p-4">
      <SelectedInfo count={selected.length} credits={creditsLeft} />

      <div className="grid grid-cols-2 gap-3 mt-4">
        {players.map((p: any) => (
          <PlayerCard
            key={p.id}
            player={p}
            selected={selected.some((s) => s.id === p.id)}
            onToggle={() => togglePlayer(p)}
          />
        ))}
      </div>

      {selected.length === 11 && (
        <button
          onClick={() => navigate("/captain", { state: selected })}
          className="w-full mt-5 bg-blue-500 text-white p-3 rounded">
          Choose Captain & Vice-Captain
        </button>
      )}
    </div>
  );
}
