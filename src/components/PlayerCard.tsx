export default function PlayerCard({ player, selected, onToggle }) {
  return (
    <div
      onClick={onToggle}
      className={`border p-2 rounded cursor-pointer ${
        selected ? "bg-green-200" : ""
      }`}>
      <p className="font-semibold">{player.name}</p>
      <p className="text-sm">{player.role}</p>
      <p className="text-sm">{player.credit} credits</p>
    </div>
  );
}
