export default function SelectedInfo({ count, credits }) {
  return (
    <div className="flex justify-between p-2 bg-gray-100 rounded">
      <p>Selected: {count}/11</p>
      <p>Credits Left: {credits}</p>
    </div>
  );
}
