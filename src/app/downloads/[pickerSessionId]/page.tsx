'use client';

import { Progress } from '@/components/ui/progress';
import { useParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function DownloadPickerSession() {
  // Carga inicial de los datos desde el servidor
  const { pickerSessionId } = useParams();
  const [downloadedCount, setDownloadedCount] = useState<number>();
  const total = useRef(0);

  const eventSource = useRef<EventSource | null>(null);

  useEffect(() => {
    eventSource.current = new EventSource(
      `http://localhost:3000/api/download-progress/${pickerSessionId}`
    );

    eventSource.current.onmessage = function (event) {
      const info = JSON.parse(event.data);
      setDownloadedCount(info.downloaded);

      console.log(info);
    };

    // Log connection error
    eventSource.current.onerror = function (event) {
      console.log('Error occurred:', event);
    };
  }, []);

  return (
    <div className="">
      <span>{pickerSessionId}</span>

      {downloadedCount !== undefined && (
        <Progress
          value={(downloadedCount / total.current) * 100}
          className="w-[60%]"
        />
      )}
    </div>
  );
}
