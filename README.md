# VoiceOwl Frontend

A modern React frontend for the VoiceOwl audio transcription service. Built with React, TypeScript, Vite, and Tailwind CSS.

## 🚀 Features

- **Transcription Form** - Submit audio URLs for transcription
- **Azure Integration** - Support for Azure Speech Service with multiple languages
- **Transcription List** - View all transcriptions from the last 30 days
- **Real-time Updates** - Auto-refresh transcription list
- **Error Handling** - Comprehensive error messages and loading states
- **Modern UI** - Clean, responsive design with Tailwind CSS

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- VoiceOwl API running on `http://localhost:3000`

## 🛠️ Installation

1. Navigate to the frontend directory:

```bash
cd voiceOwl.frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file (optional, defaults to localhost):

```env
VITE_API_URL=http://localhost:3000/api
```

## 🏃 Running the Application

### Development Mode

```bash
npm run dev
```

The application will start on `http://localhost:3000` (or the next available port).

### Production Build

```bash
npm run build
npm run preview
```

## 📁 Code Structure

```
voiceOwl.frontend/
├── src/
│   ├── components/         # React components
│   │   ├── TranscriptionForm.tsx
│   │   ├── TranscriptionList.tsx
│   │   └── TranscriptionItem.tsx
│   ├── services/          # API service layer
│   │   └── api.ts
│   ├── types/             # TypeScript types
│   │   └── api.types.ts
│   ├── App.tsx            # Main app component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🎨 Features

### Transcription Form

- Input field for audio URL
- Option to use Azure Speech Service
- Language selection for Azure transcriptions
- Real-time validation and error messages
- Loading states during processing

### Transcription List

- Displays all transcriptions from the last 30 days
- Auto-refreshes every 30 seconds
- Manual refresh button
- Empty state messaging
- Error handling with retry option

### Transcription Item

- Shows transcription ID, audio URL, and transcription text
- Source badge (MOCK/AZURE)
- Formatted creation date
- Clickable audio URL links

## 🔧 Configuration

The frontend is configured to proxy API requests to the backend. Update `vite.config.ts` if your API runs on a different port or host.

## 📝 Environment Variables

| Variable       | Description     | Default                     |
| -------------- | --------------- | --------------------------- |
| `VITE_API_URL` | Backend API URL | `http://localhost:3002/api` |

## 🚀 Production Deployment

1. Build the application:

```bash
npm run build
```

2. The `dist` folder contains the production-ready static files.

3. Deploy to your preferred hosting service (Vercel, Netlify, AWS S3, etc.).

## 🤝 Contributing

This is an evaluation project. For production use, consider:

- Adding authentication
- Implementing WebSocket for real-time updates
- Adding unit tests
- Improving accessibility
- Adding internationalization (i18n)

## 📄 License

ISC
