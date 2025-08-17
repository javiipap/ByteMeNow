export type ProgressStatus =
  | 'pending'
  | 'in_progress'
  | 'completed'
  | 'failed'
  | 'paused'
  | 'canceled';

export type DownloadTask = {
  pickerSessionId: string;
  userId: string;
  status: ProgressStatus;
  downloaded: number;
  total: number;
};
