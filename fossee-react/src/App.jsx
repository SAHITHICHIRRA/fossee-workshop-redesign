import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Statistics from "./components/Statistics";
import ProfileStats from "./components/ProfileStats";
import "./App.css";

function App() {
  const page = window.location.pathname;

  return (
    <div>
      <Navbar />
      {page === "/statistics" && <Statistics />}
      {page === "/profile" && <ProfileStats />}
      {page !== "/statistics" && page !== "/profile" && <Home />}
    </div>
  );
}

export default App;