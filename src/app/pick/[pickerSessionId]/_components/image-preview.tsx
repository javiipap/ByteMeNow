'use client';

import { useState, useEffect, useContext } from 'react';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { getImageAction } from '@/app/pick/[pickerSessionId]/actions';
import { GlobalContext } from '@/utils/context';

export type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export default function ImagePreview({ src, alt, width, height }: Props) {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { session } = useContext(GlobalContext) as GlobalContext;

  useEffect(() => {
    let objectUrlRef: string | null = null;

    const fetchImageAndCreateUrl = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const blob = await getImageAction({
          baseUrl: src,
          width: 500,
          height: 500,
        });

        objectUrlRef = URL.createObjectURL(blob);
        setObjectUrl(objectUrlRef);
      } catch (err) {
        setError('No se pudo cargar la imagen.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchImageAndCreateUrl();

    return () => {
      if (objectUrlRef) {
        URL.revokeObjectURL(objectUrlRef);
      }
    };
  }, [src]);

  return (
    <div className="relative w-full aspect-square overflow-hidden rounded-lg shadow-lg">
      {!!error && <span className="text-sm text-gray-500">Error</span>}

      {isLoading ? (
        <Skeleton className="w-full h-full rounded-xl" />
      ) : (
        !!objectUrl && (
          <Image
            src={objectUrl}
            alt={alt}
            width={width}
            height={height}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )
      )}
    </div>
  );
}
