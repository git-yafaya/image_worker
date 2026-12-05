export interface Env {
  IMAGE: R2Bucket;
  ADMIN?: string;
}

export interface AuthConfig {
  version: 1;
  envAdminHash: string;
  keySalt: string;
  keyHash: string;
  iterations: number;
  sessionEpoch: string;
  updatedAt: string;
}

export interface ImageListItem {
  key: string;
  name: string;
  size: number;
  uploaded: string;
  etag: string;
  contentType: string;
  url: string;
  thumbUrl: string;
}
