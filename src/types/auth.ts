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

export type CookieName = 'session_token' | 'refresh_token' | 'state';
