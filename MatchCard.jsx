function MatchCard({ match, onClick }) {
  return (
    <div
      onClick={() => onClick(match)}
      style={{
        background:"white",
        padding:"18px",
        marginBottom:"15px",
        borderRadius:"15px",
        cursor:"pointer",
        boxShadow:"0 4px 12px rgba(0,0,0,0.1)"
      }}
    >
      <span style={{
        color: match.ms === "live" ? "red" :
               match.ms === "result" ? "green" : "orange",
        fontWeight:"bold"
      }}>
        {match.ms === "live" ? "LIVE" :
         match.ms === "result" ? "RESULT" : "UPCOMING"}
      </span>

      <div style={{
        display:"flex",
        justifyContent:"center",
        gap:"10px",
        fontSize:"20px",
        fontWeight:"bold",
        marginTop:"10px"
      }}>
        <span>{match.t1}</span>
        <span style={{ color:"#999" }}>vs</span>
        <span>{match.t2}</span>
      </div>

      <div style={{ textAlign:"center", marginTop:"10px" }}>
        {match.score ? (
          <strong>{match.score}</strong>
        ) : (
          <span>
            {match.dateTimeGMT
              ? new Date(match.dateTimeGMT).toLocaleString()
              : "TBD"}
          </span>
        )}
      </div>

      <p style={{
        textAlign:"center",
        marginTop:"8px",
        color:"#555"
      }}>
        {match.status}
      </p>
    </div>
  );
}

export default MatchCard;