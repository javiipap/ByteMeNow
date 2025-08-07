import { Tokens } from '@/types';

export const createUser = async (
  email: string,
  name: string,
  googleId: string,
  accesToken: string,
  expiresIn: number,
  refreshToken: string
) => {};

export const getTokens = async (userId: number) => {
  return {
    accessToken: '',
    refreshToken: '',
    expiresIn: 0,
  };
};

export const updateTokens = async (userId: number, tokens: Tokens) => {};
