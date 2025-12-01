export interface TranscriptionRequest {
  audioUrl: string;
  language: string
}

export interface TranscriptionResponse {
  status: string;
  data: {
    id: string;
    message?: string;
    transcription?: string;
  };
}

export interface Transcription {
  _id: string;
  audioUrl: string;
  transcription: string;
  source?: string;
  createdAt: string;
}

export interface TranscriptionsResponse {
  status: string;
  count: number;
  items: Transcription[];
}

export interface AzureTranscriptionRequest  extends TranscriptionRequest{}

