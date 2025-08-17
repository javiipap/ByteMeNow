'use client';

import { SessionJWT } from '@/types';
import { GlobalContext } from '@/utils/context';
import { createContext, ReactNode, useContext } from 'react';

export type Context = {
  mediaItemsSet: boolean;
  session: SessionJWT;
};

export type Props = {
  children: ReactNode;
};

export const Context = createContext({});

export default function ContextProvider({ children }: Props) {
  const { session } = useContext(GlobalContext) as GlobalContext;

  return <Context.Provider value={{ session }}>{children}</Context.Provider>;
}
