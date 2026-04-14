import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Ponte en contacto con Grupo COSIAM. Estamos listos para atender tus necesidades técnicas de mantenimiento industrial y equipamiento.",
  openGraph: {
    title: "Contáctanos | Grupo COSIAM",
    description: "Asesoría técnica y soporte de emergencia 24/7 para tu industria.",
  },
};

export default function ContactoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
