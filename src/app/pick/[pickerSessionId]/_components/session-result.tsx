'use client';

import ImagePreview from '@/app/pick/[pickerSessionId]/_components/image-preview';
import {
  getPickedMediaItemsAction,
  storePickedMediaItemsAction,
} from '@/app/pick/[pickerSessionId]/actions';
import { Button } from '@/components/ui/button';
import { PickerSessionWithMedia } from '@/db/schema';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

function sorter<T extends Record<string, any>>(key: keyof T) {
  return function (lhs: T, rhs: T) {
    return new Date(lhs[key]).getTime() - new Date(rhs[key]).getTime();
  };
}

export type Props = {
  initialData: null | PickerSessionWithMedia;
};

export default function SessionResult({ initialData }: Props) {
  const { pickerSessionId } = useParams() as { pickerSessionId: string };
  const [mediaItems, setMediaItems] = useState(initialData);
  const router = useRouter();

  console.log(initialData);

  const downloadPickerSession = async () => {
    await storePickedMediaItemsAction(pickerSessionId);

    toast('Se ha iniciado la descarga', {
      action: {
        label: 'Ver',
        onClick: () => router.push(`/downloads/${pickerSessionId}`),
      },
    });
  };

  useEffect(() => {
    if (mediaItems) return;

    const fetchMediaItems = setInterval(async () => {
      const items = await getPickedMediaItemsAction(pickerSessionId);

      if (items) {
        setMediaItems(items);
        clearInterval(fetchMediaItems);
      }
    }, 3500);

    return () => {
      clearInterval(fetchMediaItems);
    };
  });

  return (
    <div className="relative">
      {!mediaItems && 'Esperando al usuario'}

      {mediaItems && (
        <>
          <span>{mediaItems.media.length} elementos</span>
          <Button onClick={downloadPickerSession}>Descargar</Button>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full">
            {mediaItems.media.toSorted(sorter('createTime')).map((item) => (
              <ImagePreview
                src={item.baseUrl}
                width={item.metadata.width}
                height={item.metadata.height}
                alt={item.filename}
                key={`image_preview-${item.filename}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
