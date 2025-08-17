import StartSession from '@/app/pick/start-session';
import { getSession } from '@/use-cases';

export default async function Albums() {
  const session = await getSession();

  return (
    <div className="font-sans">
      <main>
        <h1>Welcome!! {session.name}</h1>
        <StartSession />
      </main>
    </div>
  );
}
