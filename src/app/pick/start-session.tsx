'use client';

import { createPickerSessionAction } from '@/app/pick/actions';
import { Button } from '@/components/ui/button';
import { useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function StartSession() {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const router = useRouter();

  const onClick = async () => {
    if (!linkRef.current) return;

    const { id, uri } = await createPickerSessionAction();

    linkRef.current.href = uri;
    linkRef.current.click();

    router.push(`/pick/${id}`);
  };

  return (
    <div className="">
      <Button onClick={onClick}>Start</Button>
      <a ref={linkRef} className="hidden" target="_blank"></a>
    </div>
  );
}
