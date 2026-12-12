import {Routes, Route} from "react-router-dom";
import TableauDeBord from "./pages/TableauDeBord";
import Chambres from "./pages/Chambres";
import Clients from "./pages/Clients";
import Reservations from "./pages/Reservations";
import Planning from "./pages/Planning";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<TableauDeBord />} />
      <Route path="/chambres" element={<Chambres />} />
      <Route path="/clients" element={<Clients />} />
      <Route path="/reservations" element={<Reservations />} />
      <Route path="/planning" element={<Planning />} />
    </Routes>
  );
}
