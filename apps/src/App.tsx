import { ActivityBar } from "./components/activitybar/page";
import "./styles/App.css";

function App() {
  return (
    <main className="container">
        <ActivityBar activeTab="files" onSelect={(tab) => console.log(`Selected tab: ${tab}`)} />
    </main>
  );
}

export default App;
