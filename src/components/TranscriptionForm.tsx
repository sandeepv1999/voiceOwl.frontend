import { useState } from 'react';
import { useMutation, useQueryClient } from 'react-query';
import { transcriptionAPI } from '../services/api';
import { TranscriptionRequest, AzureTranscriptionRequest } from '../types/api.types';

interface TranscriptionFormProps {
  onSuccess?: (id: string) => void;
}

export const TranscriptionForm: React.FC<TranscriptionFormProps> = ({ onSuccess }) => {
  const [audioUrl, setAudioUrl] = useState('');
  const [language, setLanguage] = useState('en-US');
  const [useAzure, setUseAzure] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const queryClient = useQueryClient();

  // Regular transcription mutation
  const transcriptionMutation = useMutation(
    (data: TranscriptionRequest) => transcriptionAPI.createTranscription(data),
    {
      onSuccess: (response) => {
        setAudioUrl('');
        setError(null);
        queryClient.invalidateQueries('transcriptions');
        if (onSuccess) onSuccess(response.data.id);
      },
      onError: (err: any) => {
        setError(err.response?.data?.message || 'Failed to create transcription');
      },
    }
  );

  // Azure transcription mutation
  const azureMutation = useMutation(
    (data: AzureTranscriptionRequest) => transcriptionAPI.createAzureTranscription(data),
    {
      onSuccess: (response) => {
        setAudioUrl('');
        setError(null);
        queryClient.invalidateQueries('transcriptions');
        if (onSuccess) onSuccess(response.data.id);
      },
      onError: (err: any) => {
        setError(err.response?.data?.message || 'Failed to create Azure transcription');
      },
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!audioUrl.trim()) {
      setError('Please enter an audio URL');
      return;
    }

    useAzure
      ? azureMutation.mutate({ audioUrl, language })
      : transcriptionMutation.mutate({ audioUrl, language });
  };

  const isLoading = transcriptionMutation.isLoading || azureMutation.isLoading;

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Create Transcription</h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Audio URL */}
        <div>
          <label htmlFor="audioUrl" className="block text-sm font-medium text-gray-700 mb-2">
            Audio URL
          </label>
          <input
            type="url"
            id="audioUrl"
            value={audioUrl}
            onChange={(e) => setAudioUrl(e.target.value)}
            placeholder="https://example.com/sample.mp3"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            disabled={isLoading}
          />
        </div>

        {/* Use Azure checkbox */}
        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={useAzure}
            onChange={(e) => setUseAzure(e.target.checked)}
            className="h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
            disabled={isLoading}
          />
          <span className="text-gray-700 font-medium">Use Azure Speech Service</span>
        </div>

        {/* Language selection */}
        {/* {useAzure && ( */}
          <div>
            <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-2">
              Language
            </label>
            <select
              id="language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              disabled={isLoading}
            >
              <option value="en-US">English (US)</option>
              <option value="fr-FR">French (France)</option>
              <option value="es-ES">Spanish (Spain)</option>
            </select>
          </div>
        {/* )} */}

        {/* Error message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Submit button */}
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 rounded-lg font-semibold text-white transition-colors ${
            isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {isLoading ? 'Processing...' : 'Create Transcription'}
        </button>
      </form>

      {/* Success message */}
      {(transcriptionMutation.isSuccess || azureMutation.isSuccess) && (
        <div className="mt-5 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg text-sm">
          Transcription created successfully! ID:{' '}
          {(transcriptionMutation.data || azureMutation.data)?.data.id}
        </div>
      )}
    </div>
  );
};
