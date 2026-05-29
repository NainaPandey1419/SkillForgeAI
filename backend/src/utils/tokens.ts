import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '../config/env.js';

type TokenPayload = {
  sub: string;
  email: string;
  role: string;
};

const sign = (payload: TokenPayload, secret: string, expiresIn: string) =>
  jwt.sign(payload, secret, { expiresIn } as SignOptions);

export const createTokenPair = (payload: TokenPayload) => ({
  accessToken: sign(payload, env.JWT_ACCESS_SECRET, env.JWT_ACCESS_EXPIRES_IN),
  refreshToken: sign(payload, env.JWT_REFRESH_SECRET, env.JWT_REFRESH_EXPIRES_IN)
});

export const verifyAccessToken = (token: string) =>
  jwt.verify(token, env.JWT_ACCESS_SECRET) as TokenPayload;

export const verifyRefreshToken = (token: string) =>
  jwt.verify(token, env.JWT_REFRESH_SECRET) as TokenPayload;
