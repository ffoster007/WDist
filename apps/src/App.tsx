import { HashRouter } from "react-router";
import { AppRoutes } from "./AppRoutes";
import "./styles/App.css";

function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  );
}

export default App;
