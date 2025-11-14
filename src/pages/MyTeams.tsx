export default function MyTeams() {
  const team = JSON.parse(localStorage.getItem("myTeam") || "{}");

  return (
    <div className="p-4">
      <h2 className="font-bold text-xl mb-3">My Teams</h2>

      {team.selectedPlayers ? (
        <div>
          <p>Players: {team.selectedPlayers.length}</p>
          <p>Captain: {team.captain?.name}</p>
          <p>Vice Captain: {team.viceCaptain?.name}</p>
        </div>
      ) : (
        <p>No team created.</p>
      )}
    </div>
  );
}
