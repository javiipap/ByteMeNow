'use client';

import { SessionJWT } from '@/types';
import React, { createContext, ReactNode } from 'react';

export type GlobalContext = {
  session: SessionJWT;
};

export const GlobalContext = createContext({});

export type Props = {
  children: ReactNode;
  session?: any;
};

export function GlobalContextProvider({ children, session }: Props) {
  return (
    <GlobalContext.Provider value={{ session }}>
      {children}
    </GlobalContext.Provider>
  );
}
