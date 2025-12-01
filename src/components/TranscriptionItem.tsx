import { Transcription } from "../types/api.types";

interface TranscriptionItemProps {
  transcription: Transcription;
}

export const TranscriptionItem: React.FC<TranscriptionItemProps> = ({
  transcription,
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getSourceBadgeColor = (source?: string) => {
    switch (source) {
      case "azure":
        return "bg-purple-100 text-purple-800";
      case "mock":
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span
              className={`px-2 py-1 rounded text-xs font-semibold ${getSourceBadgeColor(
                transcription.source
              )}`}
            >
              {transcription.source?.toUpperCase() || "MOCK"}
            </span>
            <span className="text-xs text-gray-500">
              ID: {transcription._id}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Audio URL
          </h3>
          <a
            href={transcription.audioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 text-sm break-all"
          >
            {transcription.audioUrl}
          </a>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Transcription
        </h3>
        <p className="text-gray-700 bg-gray-50 p-3 rounded-md border border-gray-200">
          {transcription.transcription}
        </p>
      </div>

      <div className="text-xs text-gray-500">
        Created: {formatDate(transcription.createdAt)}
      </div>
    </div>
  );
};
