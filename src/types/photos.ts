export type MediaMetadataBase<T> = {
  width: number;
  height: number;
  cameraMake: string;
  cameraModel: string;
} & T;

export type PhotoMedia = MediaMetadataBase<{
  photo: {
    focalLength: number;
    apertureFNumber: number;
    isoEquivalent: number;
    exposureTime: string;
  };
}>;

export type ProcessingStatus =
  | 'UNSPECIFIED'
  | 'PROCESSING'
  | 'READY'
  | 'FAILED';

export type VideoMedia = MediaMetadataBase<{
  video: {
    fps: number;
    processingStatus: ProcessingStatus;
  };
}>;

export type MediaFile = {
  baseUrl: string;
  mimeType: string;
  filename: string;
  mediaFileMetadata: PhotoMedia | VideoMedia;
};

export type MediaType = 'PHOTO' | 'VIDEO' | 'TYPE_UNSPECIFIED';

export type PickedMediaItem = {
  id: string;
  createTime: string;
  type: MediaType;
  mediaFile: MediaFile;
};

export type ListResponse<T> = {
  mediaItems: T[];
  nextPageToken: string;
};

type PollingConfig = {
  pollInterval: string;
  timeoutIn: string;
};

export type PickerConfig = {
  maxItemCount: string;
};

export type RawPickerSession = {
  id: string;
  pickerUri: string;
  pollingConfig: PollingConfig;
  expireTime: string;
  pickingConfig: PickerConfig;
  mediaItemsSet: boolean;
};

export type PickerSessionStatus = 'OPEN' | 'ENDED' | 'DOWNLOADED';
