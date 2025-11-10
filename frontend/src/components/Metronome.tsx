import { useEffect, useRef, useState } from "react";

type MetronomeProps = {
  bpm: number;
  onBpmChange: (value: number) => void;
  songTitle: string;
  defaultBpm: number;
};

const clampBpm = (value: number) => Math.max(20, Math.min(240, value));

const TIME_SIGNATURES = ["2/4", "3/4", "4/4"];

function Metronome({ bpm, onBpmChange, songTitle, defaultBpm }: MetronomeProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [tickState, setTickState] = useState(false);
  const [timeSignature, setTimeSignature] = useState("4/4");
  const intervalRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!isRunning) {
      clearLoop();
      setTickState(false);
      return;
    }

    const safeBpm = clampBpm(bpm);
    const msPerBeat = Math.max(250, Math.min(3000, Math.round(60_000 / safeBpm)));
    intervalRef.current = window.setInterval(() => {
      setTickState((prev) => {
        const next = !prev;
        triggerClick(next);
        return next;
      });
    }, msPerBeat);

    return () => clearLoop();
  }, [bpm, isRunning]);

  const clearLoop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const triggerClick = (isAccent: boolean) => {
    if (typeof window === "undefined") {
      return;
    }

    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }

    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.frequency.value = isAccent ? 1100 : 750;
    gain.gain.value = 0.25;

    const now = ctx.currentTime;
    oscillator.start(now);
    oscillator.stop(now + 0.05);
  };

  const toggleMetronome = async () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }
    await audioContextRef.current.resume();
    setIsRunning((prev) => !prev);
  };

  return (
    <section className="metronome-card" aria-labelledby="metronome-heading">
      <h3 id="metronome-heading">节拍器 · {songTitle}</h3>
      <div className="metronome-controls">
        <div className="metronome-slider">
          <span>BPM {bpm}</span>
          <input
            type="range"
            min={20}
            max={240}
            value={bpm}
            onChange={(event) => onBpmChange(clampBpm(Number(event.target.value)))}
          />
        </div>
        <input
          type="number"
          min={20}
          max={240}
          value={bpm}
          onChange={(event) => {
            const value = Number(event.target.value);
            if (Number.isNaN(value)) {
              return;
            }
            onBpmChange(clampBpm(value));
          }}
        />
      </div>

      <div className="time-signatures">
        {TIME_SIGNATURES.map((sig) => (
          <button
            type="button"
            key={sig}
            className={sig === timeSignature ? "active" : ""}
            onClick={() => setTimeSignature(sig)}
          >
            {sig}
          </button>
        ))}
      </div>

      <div className="metronome-actions">
        <button type="button" onClick={toggleMetronome}>
          {isRunning ? "停止" : "开始"}
        </button>
        <button
          type="button"
          className="secondary"
          onClick={() => onBpmChange(defaultBpm)}
          disabled={bpm === defaultBpm}
        >
          默认 {defaultBpm}
        </button>
        <div className={`metronome-indicator ${isRunning ? "active" : ""}`} />
      </div>
      <p className="muted">提示：点击开始后保持节拍，完成后再录音。</p>
    </section>
  );
}

export default Metronome;
