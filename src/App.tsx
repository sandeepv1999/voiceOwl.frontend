import { VoiceStream } from './components/LiveTranscriber';
import { TranscriptionForm } from './components/TranscriptionForm';
import { TranscriptionList } from './components/TranscriptionList';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 via-white to-indigo-50 font-sans">
      {/* Header */}
      <header className="bg-indigo-600 shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center">
          <h1 className="text-4xl font-extrabold text-white">VoiceOwl</h1>
          <p className="mt-2 text-indigo-200 text-lg">Audio Transcription Service</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-10">
        {/* Transcription Form */}
        <section className="bg-white shadow-lg rounded-xl p-8 hover:shadow-2xl transition-shadow">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Transcribe Audio</h2>
          <TranscriptionForm />
        </section>

        <section className="bg-white shadow-lg rounded-xl p-8 hover:shadow-2xl transition-shadow">
          <VoiceStream />
        </section>

        {/* Recent Transcriptions */}
        <section className="bg-white shadow-lg rounded-xl p-8 hover:shadow-2xl transition-shadow">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Recent Transcriptions</h2>
          <TranscriptionList />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 border-t border-gray-300 mt-16 py-6">
        <p className="text-center text-gray-500 text-sm">
          VoiceOwl API - Built with Node.js, TypeScript, React & MongoDB
        </p>
      </footer>
    </div>
    
  );
}

export default App;
