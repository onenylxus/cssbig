'use client';

import { CSSProperties, Usable, use, useRef } from 'react';
import { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import { useRouter } from 'next/navigation';
import html2canvas from 'html2canvas';
import { sleep } from '@/lib/utils';
import Button from '@/app/(components)/Button';

interface Params {
  width: string;
  height: string;
  background: string;
}

interface PageProps {
  params: Usable<Params>;
}

export default function Page(props: PageProps) {
  const router = useRouter();
  const { width, height, background } = use(props.params);
  const boxRef = useRef<HTMLDivElement>(null);
  const [shrink, setShrink] = useState(1);

  const w = parseInt(width, 10);
  const h = parseInt(height, 10);

  let bg: string = background;
  try {
    bg = decodeURIComponent(background);
  } catch {}

  useEffect(() => {
    const handleResize = () => {
      const padding = 48;
      const maxW = window.innerWidth - padding * 2;
      const maxH = window.innerHeight - padding * 2;
      const scaleW = maxW / w;
      const scaleH = maxH / h;
      const scale = Math.min(1, scaleW, scaleH);
      setShrink(scale);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [w, h]);

  const style: CSSProperties = {
    width: w * shrink,
    height: h * shrink,
    background: bg,
    position: 'relative',
    borderRadius: 8,
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'width 0.2s, height 0.2s',
  };

  const handleDownload = async () => {
    if (!boxRef.current) return;

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (bg.startsWith('linear-gradient') || bg.startsWith('radial-gradient')) {
      const off = document.createElement('div');
      off.style.width = `${w}px`;
      off.style.height = `${h}px`;
      off.style.background = bg;
      off.style.position = 'fixed';
      off.style.left = '-9999px';

      document.body.appendChild(off);
      await sleep(50);

      try {
        const offCanvas = await html2canvas(off, {
          backgroundColor: null,
          width: w,
          height: h,
        });
        ctx.drawImage(offCanvas, 0, 0);
      } catch {
        ctx.fillStyle = '#ccc';
        ctx.fillRect(0, 0, w, h);
      }

      document.body.removeChild(off);
    } else {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
    }

    const link = document.createElement('a');
    link.download = `cssbig-${w}x${h}-${bg}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0 || w > 4000 || h > 4000) {
    return notFound();
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <Button
        onClick={() => router.push('/')}
        className="absolute top-4 left-4 px-4 py-2 text-white border-none rounded transition-colors"
      >
        Back
      </Button>

      <div
        ref={boxRef}
        style={style}
        title="Click to download image"
        onClick={handleDownload}
        className="relative rounded-lg shadow-md overflow-hidden cursor-pointer"
      >
        <span className="absolute top-2 right-3 text-sm text-white bg-black/25 rounded px-2 py-0.5 z-20 pointer-events-none font-medium">
          {`${w} x ${h}${shrink < 1 ? ` (1/${(1 / shrink).toFixed(1)})` : ''}`}
        </span>
      </div>
    </div>
  );
}
