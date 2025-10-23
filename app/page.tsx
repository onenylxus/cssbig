'use client';

import { useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Input from './(components)/Input';
import Button from './(components)/Button';

export default function Home() {
  const router = useRouter();

  const widthRef = useRef<HTMLInputElement>(null);
  const heightRef = useRef<HTMLInputElement>(null);
  const backgroundRef = useRef<HTMLInputElement>(null);

  const onClick = useCallback(() => {
    const width = widthRef.current?.value?.trim();
    const height = heightRef.current?.value?.trim();
    const background = backgroundRef.current?.value?.trim();

    if (!width || !height || !background) return;
    router.push(`/${width}/${height}/${encodeURIComponent(background)}`);
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center bg-background min-h-[100vh]">
      <h1 className="text-3xl font-bold text-foreground mb-6">
        CSS Background Image Generator
      </h1>
      <div className="flex flex-row gap-4 w-full max-w-[80vh] justify-center">
        <Input
          ref={widthRef}
          type="number"
          placeholder="width"
          className="w-24"
        />
        <Input
          ref={heightRef}
          type="number"
          placeholder="height"
          className="w-24"
        />
        <Input
          ref={backgroundRef}
          type="text"
          placeholder="background"
          className="flex-1 min-w-[16rem]"
        />
        <Button type="button" onClick={onClick}>
          Generate
        </Button>
      </div>
    </div>
  );
}
