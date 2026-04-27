'use client';

import Link from 'next/link';
import Image from 'next/image';

interface ConstructionViewProps {
  title?: string;
}

export default function ConstructionView({ title = 'Página en construcción' }: ConstructionViewProps) {
  return (
    <div
      className="flex flex-col w-full min-h-screen items-center justify-center font-sans bg-white text-brand-dark px-6"
      style={{ background: 'linear-gradient(135deg, #f8faff 0%, #ffffff 60%, #eef3ff 100%)' }}
    >
      <div className="flex flex-col items-center text-center max-w-xl gap-8">

        <Link href="/" className="mb-2">
          <Image
            src="/assets/logotipo_white.png"
            alt="BritCham Peru"
            width={200}
            height={50}
            className="object-contain"
            style={{
              filter: 'brightness(0) saturate(100%) invert(14%) sepia(95%) saturate(2000%) hue-rotate(210deg) brightness(80%)',
            }}
          />
        </Link>

        <div
          className="w-16 h-1 rounded-full"
          style={{ background: 'linear-gradient(90deg, #003399, #0051F2)' }}
        />

        <div className="flex flex-col gap-3">
          <h1
            className="font-bold leading-tight"
            style={{ fontSize: 'clamp(26px, 4vw, 42px)', color: '#003399' }}
          >
            {title}
          </h1>
          <p className="text-gray-500 leading-relaxed" style={{ fontSize: 'clamp(14px, 1.2vw, 17px)' }}>
            Estamos trabajando para ofrecerle la mejor experiencia.
            <br />
            Esta sección estará disponible muy pronto.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-sm text-white font-bold text-sm uppercase tracking-widest transition-opacity hover:opacity-90"
          style={{ background: 'linear-gradient(90deg, #003399 33%, #0051F2 73%)' }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
          Volver al inicio
        </Link>

      </div>
    </div>
  );
}
