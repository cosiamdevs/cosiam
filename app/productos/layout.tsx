import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catálogo de Productos",
  description: "Explora nuestra amplia gama de refacciones originales y equipos industriales para la gastronomía. Marcas líderes como Rational, Lincoln y más.",
  openGraph: {
    title: "Productos y Refacciones Originales | Grupo COSIAM",
    description: "Venta de refacciones y equipamiento industrial para cocinas profesionales.",
  },
};

export default function ProductosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
