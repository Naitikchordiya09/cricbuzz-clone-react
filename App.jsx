
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Tabs from "./components/Tabs";
import MatchCard from "./components/MatchCard";
import Simulator from "./components/Simulator";
import Details from "./pages/Details";

function App() {
  const [matches, setMatches] = useState([]);
  const [tab, setTab] = useState("live");
  const [selectedMatch, setSelectedMatch] = useState(null);

  const [team1, setTeam1] = useState("MI");
  const [team2, setTeam2] = useState("CSK");
  const [score1, setScore1] = useState(0);
  const [score2, setScore2] = useState(0);
  const [wickets1, setWickets1] = useState(0);

  const teams = ["MI","CSK","RCB","KKR","SRH","DC","RR","PBKS","GT","LSG"];

  useEffect(() => {
    fetch("https://api.cricapi.com/v1/cricScore?apikey=8a3c74e6-c8d0-484d-b64a-40a9b026ea30")
      .then(res => res.json())
      .then(data => setMatches(data.data || []))
      .catch(() => setMatches([]));
  }, []);

  const filteredMatches = matches.filter(m => {
    if (tab === "live") return m.ms === "live";
    if (tab === "upcoming") return m.ms === "fixture";
    if (tab === "results") return m.ms === "result";
    return true;
  });

  const playBall = () => {
    const runs = [0,1,2,4,6,"W"];
    const r = runs[Math.floor(Math.random()*runs.length)];

    if (r === "W") setWickets1(w => w+1);
    else setScore1(s => s+r);
  };

  if (selectedMatch) {
    return <Details match={selectedMatch} goBack={() => setSelectedMatch(null)} />;
  }

  return (
    <div>
      <Header />
      <Tabs tab={tab} setTab={setTab} />

      {tab !== "simulator" && (
        <div style={{ maxWidth:"600px", margin:"auto" }}>
          {filteredMatches.map((m,i) => (
            <MatchCard key={i} match={m} onClick={setSelectedMatch} />
          ))}
        </div>
      )}

      {tab === "simulator" && (
        <Simulator
          team1={team1}
          team2={team2}
          setTeam1={setTeam1}
          setTeam2={setTeam2}
          score1={score1}
          score2={score2}
          wickets1={wickets1}
          playBall={playBall}
          teams={teams}
        />
      )}
    </div>
  );
}

export default App;






