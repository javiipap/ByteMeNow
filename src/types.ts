export interface ContributorInfo {
  profilePictureBaseUrl: string;
  displayName: string;
}

export interface MediaMetadataBase {
  creationTime: string;
  width: string;
  height: string;
}

interface PhotoMetadata {
  cameraMake: string;
  cameraModel: string;
  focalLength: number;
  apertureFNumber: number;
  isoEquivalent: number;
  exposureTime: string;
}

type VideoProcessingStatus = 'UNSPECIFIED' | 'PROCESSING' | 'READY' | 'FAILED';

interface VideoMetadata {
  cameraMake: string;
  cameraModel: string;
  fps: number;
  status: VideoProcessingStatus;
}

interface PhotoMedia extends MediaMetadataBase {
  photo: PhotoMetadata;
  video?: never;
}

interface VideoMedia extends MediaMetadataBase {
  video: VideoMetadata;
  photo?: never;
}

export interface MediaItem {
  id: string;
  description: string;
  productUrl: string;
  baseUrl: string;
  mimeType: string;
  mediaMetadata: PhotoMedia | VideoMedia;
  contributorInfo: ContributorInfo;
  filename: string;
}

interface ShareInfo {
  sharedAlbumOptions: {
    isCollaborative: boolean;
    isCommentable: boolean;
  };
  shareableUrl: string;
  shareToken: string;
  isJoined: boolean;
  isOwned: boolean;
  isJoinable: boolean;
}

export interface Album {
  id: string;
  title: string;
  productUrl: string;
  isWriteable: boolean;
  shareInfo: ShareInfo;
  mediaItemsCount: string;
  coverPhotoBaseUrl: string;
  coverPhotoMediaItemId: string;
}

export type ListResponse<T> = {
  albums: T[];
  nextPageToken: string;
};

export interface GoogleTokenResponse {
  access_token: string;
  id_token: string;
  expires_in: number;
  refresh_token: string;
  refresh_token_expires_in: number;
  scope: string;
  token_type: string;
}

export interface IdToken {
  iss: string;
  azp: string;
  aud: string;
  sub: string;
  email: string;
  email_verified: boolean;
  at_hash: string;
  name: string;
  picture: string;
  given_name: string;
  family_name: string;
  iat: number;
  exp: number;
}

export interface Session {
  state?: string;
  accessToken?: string;
  refreshToken?: string;
}

export interface Tokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}
