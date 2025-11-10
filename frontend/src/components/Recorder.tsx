import { useEffect, useRef, useState } from "react";

type RecorderProps = {
  currentSongTitle: string;
};

function Recorder({ currentSongTitle }: RecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const [statusMessage, setStatusMessage] = useState(`准备好即可开始录音 · ${currentSongTitle}`);

  const startRecording = async () => {
    if (isRecording) {
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      alert("当前浏览器不支持录音");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      setAudioUrl(null);

      recorder.ondataavailable = (event) => {
        if (event.data.size) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((track) => track.stop());
      };

      recorder.start();
      recorderRef.current = recorder;
      setIsRecording(true);
      setElapsedSeconds(0);
      setStatusMessage(`录制中 · ${currentSongTitle}`);
      timerRef.current = window.setInterval(() => {
        setElapsedSeconds((value) => value + 1);
      }, 1000);
    } catch (error) {
      console.error(error);
      alert("无法访问麦克风，请检查权限。");
      setStatusMessage("麦克风不可用");
    }
  };

  const stopRecording = () => {
    if (!recorderRef.current) {
      return;
    }

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }

    setIsRecording(false);
    setStatusMessage("录音已停止，可试听或重新录制");
  };

  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (recorderRef.current && recorderRef.current.state !== "inactive") {
        recorderRef.current.stop();
      }
    };
  }, []);

  useEffect(() => {
    if (!isRecording) {
      setStatusMessage(`准备好即可开始录音 · ${currentSongTitle}`);
    }
  }, [currentSongTitle, isRecording]);

  return (
    <section className="recorder-card" aria-labelledby="recorder-heading">
      <h3 id="recorder-heading">录音</h3>
      <div className="recorder-controls">
        <button type="button" onClick={startRecording} disabled={isRecording}>
          开始录音
        </button>
        <button type="button" className="secondary" onClick={stopRecording} disabled={!isRecording}>
          停止
        </button>
        <span>{elapsedSeconds}s</span>
      </div>
      <p className="muted">{statusMessage}</p>
      {audioUrl && (
        <div>
          <audio controls src={audioUrl} />
          <div className="recorder-actions">
            <a href={audioUrl} download="guitarlite-recording.webm">
              下载录音
            </a>
            <button
              type="button"
              className="secondary"
              onClick={() => {
                setAudioUrl(null);
                setStatusMessage("录音已清空，准备新的 take");
              }}
            >
              丢弃
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Recorder;
