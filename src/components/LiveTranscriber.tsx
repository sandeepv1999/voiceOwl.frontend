import { useRef, useState } from "react";

export function VoiceStream() {
  const wsRef = useRef<WebSocket | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);

  // Track speaking status (VAD)
  const speakingRef = useRef(false);
  let silenceFrames = 0;

  const startRecording = async () => {
    setMessages([]);
    setIsRecording(true);

    // --- 1️⃣ WebSocket connection ---
    wsRef.current = new WebSocket("ws://localhost:3002/ws");

    wsRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setMessages((prev) => [...prev, data.partial]);
    };

    // --- 2️⃣ Microphone access ---
    mediaStreamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });

    // --- 3️⃣ Audio processing pipeline ---
    audioContextRef.current = new AudioContext();
    const source = audioContextRef.current.createMediaStreamSource(mediaStreamRef.current);


    
    processorRef.current = audioContextRef.current.createScriptProcessor(2048, 1, 1);

    processorRef.current.onaudioprocess = (event) => {
      if (!wsRef.current || wsRef.current.readyState !== 1) return;

      const floatSamples = event.inputBuffer.getChannelData(0);

      // --- 4️⃣ Silence Detection (VAD) ---
      let maxVolume = 0;
      for (let i = 0; i < floatSamples.length; i++) {
        maxVolume = Math.max(maxVolume, Math.abs(floatSamples[i]));
      }

      const SILENCE_THRESHOLD = 0.015; // increase to 0.02 if still sensitive
      const SILENCE_FRAMES_LIMIT = 8; // stop speaking after 8 silent frames

      if (maxVolume < SILENCE_THRESHOLD) {
        silenceFrames++;

        if (silenceFrames >= SILENCE_FRAMES_LIMIT) {
          speakingRef.current = false;
        }

        return;
      }

      // User is speaking
      silenceFrames = 0;

      if (!speakingRef.current) {
        speakingRef.current = true;
        console.log("🎤 User started speaking");
      }

      // --- 5️⃣ Convert Float → 16-bit PCM ---
      const pcm = new Int16Array(floatSamples.length);
      for (let i = 0; i < floatSamples.length; i++) {
        pcm[i] = floatSamples[i] * 32767;
      }

      // --- 6️⃣ Send only while speaking ---
      if (speakingRef.current) {
        wsRef.current.send(pcm);
      }
    };

    source.connect(processorRef.current);
    processorRef.current.connect(audioContextRef.current.destination);
  };

  const stopRecording = () => {
    setIsRecording(false);

    wsRef.current?.close();
    wsRef.current = null;

    processorRef.current?.disconnect();
    audioContextRef.current?.close();

    mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-10">
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">Realtime Voice Streaming</h2>

      {!isRecording ? (
        <button
          onClick={startRecording}
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
        >
          🎤 Start Streaming
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="px-6 py-3 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
        >
          ⛔ Stop Streaming
        </button>
      )}

      <div className="mt-6 bg-gray-100 p-4 rounded-lg h-40 overflow-y-scroll">
        {messages.map((m, i) => (
          <p key={i} className="text-gray-700 text-sm">
            {m}
          </p>
        ))}
      </div>
    </div>
  );
}
