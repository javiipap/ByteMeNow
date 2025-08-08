export interface ContributorInfo {
  profilePictureBaseUrl: string;
  displayName: string;
}

export type MediaMetadataBase<T> = {
  creationTime: string;
  width: string;
  height: string;
} & T;

type PhotoMetadata = {
  cameraMake: string;
  cameraModel: string;
  focalLength: number;
  apertureFNumber: number;
  isoEquivalent: number;
  exposureTime: string;
};

type VideoProcessingStatus = 'UNSPECIFIED' | 'PROCESSING' | 'READY' | 'FAILED';

type VideoMetadata = {
  cameraMake: string;
  cameraModel: string;
  fps: number;
  status: VideoProcessingStatus;
};

type PhotoMedia = MediaMetadataBase<{
  photo: PhotoMetadata;
  video?: never;
}>;

type VideoMedia = MediaMetadataBase<{
  video: VideoMetadata;
  photo?: never;
}>;

export type MediaItem = {
  id: string;
  description: string;
  productUrl: string;
  baseUrl: string;
  mimeType: string;
  mediaMetadata: PhotoMedia | VideoMedia;
  contributorInfo: ContributorInfo;
  filename: string;
};

type ShareInfo = {
  sharedAlbumOptions: {
    isCollaborative: boolean;
    isCommentable: boolean;
  };
  shareableUrl: string;
  shareToken: string;
  isJoined: boolean;
  isOwned: boolean;
  isJoinable: boolean;
};

export type Album = {
  id: string;
  title: string;
  productUrl: string;
  isWriteable: boolean;
  shareInfo: ShareInfo;
  mediaItemsCount: string;
  coverPhotoBaseUrl: string;
  coverPhotoMediaItemId: string;
};

export type ListResponse<T> = {
  albums: T[];
  nextPageToken: string;
};

export type GoogleTokenResponse = {
  access_token: string;
  id_token: string;
  expires_in: number;
  refresh_token: string;
  refresh_token_expires_in: number;
  scope: string;
  token_type: string;
};

export type IdToken = {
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
};

export type Tokens = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
};

export type JWTBaseClaims<T> = {
  exp: Date;
  iat: number;
  aud: string;
} & T;

export type SessionPayload = {
  sub: string;
  email: string;
  name: string;
};

export type RefreshPayload = {
  jti: string;
  version: number;
};

export type SessionJWT = JWTBaseClaims<SessionPayload>;
export type RefreshJWT = JWTBaseClaims<RefreshPayload>;
