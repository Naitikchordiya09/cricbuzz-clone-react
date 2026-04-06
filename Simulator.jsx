function Simulator({
  team1, team2, setTeam1, setTeam2,
  score1, score2, wickets1,
  playBall, teams
}) {
  return (
    <div style={{
      maxWidth:"500px",
      margin:"30px auto",
      background:"white",
      padding:"20px",
      borderRadius:"12px",
      boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
      textAlign:"center"
    }}>
      <h2>{team1} vs {team2}</h2>

      <div style={{ margin:"10px" }}>
        <select onChange={e => setTeam1(e.target.value)}>
          {teams.map(t => <option key={t}>{t}</option>)}
        </select>

        <select
          onChange={e => setTeam2(e.target.value)}
          style={{ marginLeft:"10px" }}
        >
          {teams.map(t => <option key={t}>{t}</option>)}
        </select>
      </div>

      <h2>{team1}: {score1}/{wickets1}</h2>
      <h2>{team2}: {score2}</h2>

      <button onClick={playBall}>
        Next Ball
      </button>
    </div>
  );
}

export default Simulator;