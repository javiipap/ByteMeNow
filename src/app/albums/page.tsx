import SessionResult from '@/app/albums/_components/session-result';
import StartSession from '@/app/albums/_components/start-session';
import { getSession } from '@/use-cases';
import ContextProvider from '@/app/albums/context';

export default async function Albums() {
  const session = await getSession();

  return (
    <div className="font-sans">
      <main>
        <h1>Welcome!! {session.name}</h1>
        <ContextProvider>
          <StartSession />
          <SessionResult />
        </ContextProvider>
      </main>
    </div>
  );
}
