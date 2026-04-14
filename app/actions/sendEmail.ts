'use server';

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

console.log('RESEND_API_KEY present:', !!process.env.RESEND_API_KEY);

export async function sendEmail(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !message) {
    return { error: 'Por favor, rellena todos los campos.' };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: 'Grupo COSIAM <onboarding@resend.dev>',
      to: "cosiamdevs@gmail.com",
      subject: `Nuevo mensaje de contacto de ${name}`,
      replyTo: email,
      html: `
        <h2>Nuevo mensaje de contacto</h2>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${message}</p>
      `,
    });

    if (error) {
      console.error('Resend Error Details:', JSON.stringify(error, null, 2));
      return { error: `Error de Resend: ${error.message || 'Error desconocido'}` };
    }

    return { success: '¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.' };
  } catch (err: any) {
    console.error('Catch Error:', err);
    return { error: 'Algo salió mal. Por favor, intentalo más tarde.' };
  }
}
