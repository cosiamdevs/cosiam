import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nuestros Servicios",
  description: "Especialistas en la industria gastronómica y mantenimiento industrial. Mantenimiento preventivo, correctivo, instalación de equipos y pólizas de servicio.",
  openGraph: {
    title: "Servicios Industriales Gastronómicos | Grupo COSIAM",
    description: "Soluciones de mantenimiento para cocinas industriales, refrigeración y extracción.",
  },
};

export default function ServiciosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
