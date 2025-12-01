import { useQuery } from 'react-query';
import { transcriptionAPI } from '../services/api';
import { TranscriptionItem } from './TranscriptionItem';

export const TranscriptionList: React.FC = () => {
  const { data, isLoading, error, refetch } = useQuery(
    'transcriptions',
    () => transcriptionAPI.getTranscriptions(),
    {
      refetchInterval: 30000, // Refetch every 30 seconds
    }
  );

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-600">Loading transcriptions...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
          <p className="font-semibold">Error loading transcriptions</p>
          <p className="text-sm mt-1">
            {(error as any)?.response?.data?.message || 'Failed to fetch transcriptions'}
          </p>
          <button
            onClick={() => refetch()}
            className="mt-3 text-sm underline hover:no-underline"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }
  const transcriptions = data?.items || [];
  const itemsCount = data?.count
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Recent Transcriptions
          {itemsCount as number > 0 && (
            <span className="ml-2 text-lg font-normal text-gray-500">
              ({itemsCount} from last 30 days)
            </span>
          )}
        </h2>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Refresh
        </button>
      </div>

      {transcriptions.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg mb-2">No transcriptions found</p>
          <p className="text-sm">Create your first transcription using the form above.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {transcriptions.map((transcription) => (
            <TranscriptionItem key={transcription._id} transcription={transcription} />
          ))}
        </div>
      )}
    </div>
  );
};

