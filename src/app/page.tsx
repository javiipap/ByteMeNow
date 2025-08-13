'use client';

import { SessionJWT } from '@/types';
import { GlobalContext } from '@/utils/context';
import { useContext } from 'react';

export default function Home() {
  const { session } = useContext(GlobalContext) as { session: SessionJWT };

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main>Welcome!! {session.name} </main>
    </div>
  );
}
