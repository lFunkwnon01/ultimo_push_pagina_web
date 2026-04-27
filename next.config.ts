import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Genera sitio estático en out/ para despliegue en S3.
  // Si en el futuro se necesitan Server Components con lógica dinámica real,
  // migrar a un hosting con soporte Node.js (Vercel, EC2, etc.) y quitar esto.
  output: "export",
  trailingSlash: true,

  images: {
    // Requerido para static export: Next.js no puede optimizar imágenes sin servidor.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "ui-avatars.com" },
      { protocol: "https", hostname: "www.bpcc.org.pe" },
      { protocol: "https", hostname: "admin.bpcc.org.pe" },
    ],
  },

  // rewrites() no es compatible con output: "export".
  // El proxy /content/:path* → bpcc.org.pe debe configurarse en CloudFront
  // cuando sea necesario (CloudFront behavior con origin custom).

  async redirects() {
    return [
      {
        source: "/nosotros/rol",
        destination: "/nosotros",
        permanent: true,
      },
      {
        source: "/noticias-eventos",
        destination: "/noticias",
        permanent: true,
      },
      {
        source: "/noticias-eventos/:slug",
        destination: "/noticias",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
