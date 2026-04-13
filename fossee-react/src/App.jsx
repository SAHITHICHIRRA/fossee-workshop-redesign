import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Statistics from "./components/Statistics";
import "./App.css";

function App() {
  const page = window.location.pathname;

  return (
    <div>
      <Navbar />
      {page === "/statistics" ? <Statistics /> : <Home />}
    </div>
  );
}

export default App;