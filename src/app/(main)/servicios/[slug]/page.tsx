import ServicioDetailClient from './ServicioDetailClient';

export function generateStaticParams() {
  return [
    { slug: 'estudio-de-mercado' },
    { slug: 'organizacion-de-eventos' },
    { slug: 'comercio-exterior' },
    { slug: 'asesoria-regulatoria' },
    { slug: 'networking-empresarial' },
  ];
}

export default async function ServicioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ServicioDetailClient slug={slug} />;
}
