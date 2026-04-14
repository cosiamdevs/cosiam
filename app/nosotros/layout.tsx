import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Conoce a Grupo COSIAM, una empresa líder en servicios industriales gastronómicos en México. Comprometidos con la excelencia y la satisfacción del cliente.",
  openGraph: {
    title: "Sobre Grupo COSIAM | Nuestra Historia y Valores",
    description: "Expertos en mantenimiento industrial con trayectoria y personal especializado.",
  },
};

export default function NosotrosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
