import axios from "axios";
import {
  TranscriptionRequest,
  TranscriptionResponse,
  TranscriptionsResponse,
  AzureTranscriptionRequest,
} from "../types/api.types";
import { API_BASE_URL } from "../constant";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const transcriptionAPI = {
  /**
   * Create a new transcription
   */
  createTranscription: async (
    data: TranscriptionRequest
  ): Promise<TranscriptionResponse> => {
    const response = await apiClient.post<TranscriptionResponse>(
      "/transcription",
      data
    );
    return response.data;
  },

  /**
   * Get recent transcriptions (last 30 days)
   */
  getTranscriptions: async (): Promise<TranscriptionsResponse> => {
    const response = await apiClient.get<TranscriptionsResponse>(
      "/transcriptions"
    );
    return response.data;
  },

  /**
   * Create an Azure transcription
   */
  createAzureTranscription: async (
    data: AzureTranscriptionRequest
  ): Promise<TranscriptionResponse> => {
    const response = await apiClient.post<TranscriptionResponse>(
      "/azure-transcription",
      data
    );
    return response.data;
  },
};

export default apiClient;
