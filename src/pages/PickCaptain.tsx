import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function PickCaptain() {
  const { state: selectedPlayers } = useLocation();
  const navigate = useNavigate();

  const [captain, setCaptain] = useState(null);
  const [viceCaptain, setViceCaptain] = useState(null);

  const saveTeam = () => {
    if (!captain || !viceCaptain) return alert("Select both");
    localStorage.setItem(
      "myTeam",
      JSON.stringify({ selectedPlayers, captain, viceCaptain })
    );
    navigate("/teams");
  };

  return (
    <div className="p-4">
      <h2 className="font-bold text-xl mb-4">Pick Captain & Vice Captain</h2>

      {selectedPlayers.map((p: any) => (
        <div key={p.id} className="border p-2 mb-2 rounded">
          <p>{p.name}</p>

          <button onClick={() => setCaptain(p)}>Captain</button>
          <button onClick={() => setViceCaptain(p)}>Vice-Captain</button>
        </div>
      ))}

      <button
        onClick={saveTeam}
        className="w-full mt-5 bg-green-500 text-white p-3 rounded">
        Save Team
      </button>
    </div>
  );
}
