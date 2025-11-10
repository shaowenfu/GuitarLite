type JianpuViewProps = {
  songTitle: string;
};

const NOTE_SEQUENCE = ["5", "5", "6", "5", "1'", "7", "5", "5", "6", "5", "2'", "1'"];

function JianpuView({ songTitle }: JianpuViewProps) {
  return (
    <section className="score-card" aria-label={`${songTitle} 简谱`}> 
      <header className="score-header">
        <p className="score-title">{songTitle}</p>
      </header>
      <div className="score-grid">
        {NOTE_SEQUENCE.map((note, index) => (
          <div className="score-cell" key={`${note}-${index}`}>
            <span className={`note-label ${index === 0 ? "accent" : ""}`}>{note}</span>
            <span className={`note-stem ${index === 0 ? "accent" : ""}`}>
              <span className="note-head" />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default JianpuView;
