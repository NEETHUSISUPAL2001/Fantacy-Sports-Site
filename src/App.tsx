import { BrowserRouter, Routes, Route } from "react-router-dom";
import UpcomingMatches from "./pages/UpcomingMatches";
import PickPlayers from "./pages/PickPlayers";
import PickCaptain from "./pages/PickCaptain";
import MyTeams from "./pages/MyTeams";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UpcomingMatches />} />
        <Route path="/pick/:matchId" element={<PickPlayers />} />
        <Route path="/captain" element={<PickCaptain />} />
        <Route path="/teams" element={<MyTeams />} />
      </Routes>
    </BrowserRouter>
  );
}
