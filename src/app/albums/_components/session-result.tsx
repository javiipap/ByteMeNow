'use client';

import { Context } from '@/app/albums/context';
import ImagePreview from '@/app/albums/_components/image-preview';
import { getPickerSessionAction } from '@/app/albums/actions';
import { useContext, useEffect, useState } from 'react';

function sorter<T extends Record<string, any>>(key: keyof T) {
  return function (lhs: T, rhs: T) {
    return new Date(lhs[key]).getTime() - new Date(rhs[key]).getTime();
  };
}

export default function SessionResult() {
  const context = useContext(Context) as Context;
  const [mediaItems, setMediaItems] =
    useState<Awaited<ReturnType<typeof getPickerSessionAction>>>();

  useEffect(() => {
    if (mediaItems) return;

    const recurrent = setInterval(async () => {
      if (!context.pickerSessionId) return;

      const items = await getPickerSessionAction(context.pickerSessionId);

      if (items) {
        setMediaItems(items);
        clearInterval(recurrent);
      }
    }, 3500);

    return () => {
      clearInterval(recurrent);
    };
  });

  return (
    <div className="relative">
      {!mediaItems && 'Esperando al usuario'}

      {mediaItems && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full">
          {mediaItems.toSorted(sorter('createTime')).map((item) => (
            <ImagePreview
              src={item.baseUrl}
              width={item.metadata.width}
              height={item.metadata.height}
              alt={item.filename}
              key={`image_preview-${item.filename}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
