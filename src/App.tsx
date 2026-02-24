import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { Navigation } from "./components/Navigation";
import AppsDiscovery from "./pages/AppsDiscovery";
import AppsInventory from "./pages/AppsInventory";
import Settings from "./pages/Settings";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigation />}>
        <Route index element={<Navigate to={"/apps-discovery"} replace />} />
        <Route path="/apps-discovery" element={<AppsDiscovery />} />
        <Route path="/apps-inventory" element={<AppsInventory />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
