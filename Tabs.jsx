function Tabs({ tab, setTab }) {
  const tabs = ["live","upcoming","results","simulator"];

  return (
    <div style={{
      display:"flex",
      justifyContent:"center",
      gap:"15px",
      padding:"15px",
      background:"white"
    }}>
      {tabs.map(t => (
        <button
          key={t}
          onClick={() => setTab(t)}
          style={{
            background: tab===t ? "#009270" : "#e5e7eb",
            color: tab===t ? "white" : "#333",
            border:"none",
            padding:"10px 18px",
            borderRadius:"25px",
            fontWeight:"bold",
            cursor:"pointer"
          }}
        >
          {t.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default Tabs;