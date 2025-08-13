'use client';

import { Context } from '@/app/albums/context';
import { createPickerSessionAction } from '@/app/albums/actions';
import { Button } from '@/components/ui/button';
import { useContext, useRef } from 'react';

export default function StartSession() {
  const linkRef = useRef<HTMLAnchorElement>(null);

  const { setPickerSessionId } = useContext(Context) as Context;

  const onClick = async () => {
    if (!linkRef.current) return;

    const { id, uri } = await createPickerSessionAction();
    setPickerSessionId(id);

    linkRef.current.href = uri;
    linkRef.current.click();
  };

  return (
    <div className="">
      <Button onClick={onClick}>Start</Button>
      <a ref={linkRef} className="hidden" target="_blank"></a>
    </div>
  );
}
