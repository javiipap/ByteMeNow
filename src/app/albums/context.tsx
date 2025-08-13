'use client';

import { SessionJWT } from '@/types';
import { GlobalContext } from '@/utils/context';
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from 'react';

export type Context = {
  pickerSessionId?: string;
  setPickerSessionId: Dispatch<SetStateAction<string | undefined>>;
  mediaItemsSet: boolean;
  session: SessionJWT;
};

export type Props = {
  children: ReactNode;
};

export const Context = createContext({});

export default function ContextProvider({ children }: Props) {
  const [pickerSessionId, setPickerSessionId] = useState<string>();
  const { session } = useContext(GlobalContext) as GlobalContext;

  return (
    <Context.Provider value={{ pickerSessionId, setPickerSessionId, session }}>
      {children}
    </Context.Provider>
  );
}
