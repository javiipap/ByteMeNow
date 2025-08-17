import SessionResult from '@/app/pick/[pickerSessionId]/_components/session-result';
import { getSession } from '@/use-cases';
import { getPickedMediaUseCase } from '@/use-cases/media';

export default async function Page({
  params,
}: {
  params: Promise<{ pickerSessionId: string }>;
}) {
  const { sub } = await getSession();
  const { pickerSessionId } = await params;
  const pickedMedia = await getPickedMediaUseCase(sub, pickerSessionId);

  return (
    <div className="">
      <SessionResult initialData={pickedMedia} />
    </div>
  );
}
