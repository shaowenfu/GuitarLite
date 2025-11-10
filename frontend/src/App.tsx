import { useState } from "react";

import FingeringView from "./components/FingeringView";
import JianpuView from "./components/JianpuView";
import Metronome from "./components/Metronome";
import Recorder from "./components/Recorder";
import { SONG_LIBRARY } from "./data/songs";

const SONG = SONG_LIBRARY[0];

function App() {
  const [bpm, setBpm] = useState(SONG.defaultBpm);

  return (
    <div className="practice-shell">
      <main className="score-stack">
        <JianpuView songTitle={SONG.title} />
        <section className="tab-placeholder" aria-hidden>
          <div className="tab-grid" />
        </section>
      </main>

      <footer className="control-row">
        <FingeringView pattern={SONG.fingering} />
        <Metronome bpm={bpm} onBpmChange={setBpm} songTitle={SONG.title} defaultBpm={SONG.defaultBpm} />
        <Recorder currentSongTitle={SONG.title} />
      </footer>
    </div>
  );
}

export default App;
