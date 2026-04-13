import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: "20px" }}>
        <h1>Welcome to FOSSEE Workshops</h1>
        <p>Use the navigation above to explore workshops.</p>
      </main>
    </div>
  );
}

export default App;