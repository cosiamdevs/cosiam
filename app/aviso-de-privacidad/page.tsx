"use client";
import React from "react";

const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-16 rounded-[40px] shadow-sm border border-slate-100">
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-8 tracking-tight">
          Declaración de protección de datos
        </h1>
        
        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            La protección de sus datos personales es importante para nosotros. Por ello, a continuación le informamos sobre el tipo de datos relativos a su visita que se utilizan y los fines para los que se hace. Si todavía tiene alguna pregunta sobre el tratamiento de sus datos personales, no dude en ponerse en contacto con nuestro responsable de protección de datos.
          </p>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Información general</h2>
            <p className="text-slate-600 mb-4">
              El término datos personales se define en el RGPD. En consecuencia, se trata de cualquier información relativa a una persona física identificada o identificable ("sujeto de datos"). Una persona física identificable es aquella que puede ser identificada, directa o indirectamente, en particular por referencia a un identificador como un nombre, un número de identificación, datos de localización, un identificador en línea o a uno o más factores específicos de la identidad física, fisiológica, genética, mental, económica, cultural o social de esa persona física. Por ejemplo, esto incluye su nombre real, su dirección, número de teléfono o su fecha de nacimiento.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Contacto</h2>
            <p className="text-slate-600 mb-4">
              Puede ponerse en contacto con nosotros a través de nuestra dirección de correo electrónico o mediante los distintos campos de contacto. Naturalmente, sólo utilizaremos los datos personales que se nos transmitan de este modo para el fin para el que nos los haya facilitado al ponerse en contacto con nosotros.
            </p>
            <p className="text-slate-600 mb-4">
              Utilizamos esta información para especificar su consulta y para poder gestionar mejor su caso. Esta información se proporciona únicamente de forma voluntaria con su consentimiento. Cuando se trata de información sobre métodos de comunicación (como la dirección de correo electrónico o el número de teléfono), usted también consiente que nos pongamos en contacto con usted a través de ese método de comunicación para responder a su consulta.
            </p>
            <p className="text-slate-600 mb-6">
              Por supuesto, puede retirar su consentimiento en cualquier momento con efecto futuro. Para ello, póngase en contacto con nuestro responsable de protección de datos, cuyos datos de contacto encontrará a continuación.
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="min-w-full text-sm text-left text-slate-500 border-collapse">
                <thead className="text-xs text-slate-700 uppercase bg-slate-100 font-bold">
                  <tr>
                    <th className="px-4 py-3 border border-slate-200">Datos</th>
                    <th className="px-4 py-3 border border-slate-200">Finalidad del tratamiento</th>
                    <th className="px-4 py-3 border border-slate-200">Base jurídica del tratamiento</th>
                    <th className="px-4 py-3 border border-slate-200">Duración del almacenamiento</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr>
                    <td className="px-4 py-3 border border-slate-200">Nombre / Apellidos</td>
                    <td className="px-4 py-3 border border-slate-200">Dirección</td>
                    <td className="px-4 py-3 border border-slate-200">Consentimiento/inicio/ejecución contractual</td>
                    <td className="px-4 py-3 border border-slate-200">Hasta que se alcance el objetivo / fin de la documentación</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 border border-slate-200">Mensaje</td>
                    <td className="px-4 py-3 border border-slate-200">Respuesta al asunto</td>
                    <td className="px-4 py-3 border border-slate-200">Obligación de documentación</td>
                    <td className="px-4 py-3 border border-slate-200">Hasta que se logre el propósito</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 border border-slate-200">Función / Empresa</td>
                    <td className="px-4 py-3 border border-slate-200">Mejora de la tramitación</td>
                    <td className="px-4 py-3 border border-slate-200">Consentimiento/ejecución contractual</td>
                    <td className="px-4 py-3 border border-slate-200">Hasta que se alcance el objetivo</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 border border-slate-200">Email / Teléfono</td>
                    <td className="px-4 py-3 border border-slate-200">Respuesta al asunto</td>
                    <td className="px-4 py-3 border border-slate-200">Consentimiento/ejecución contractual</td>
                    <td className="px-4 py-3 border border-slate-200">Hasta que se logre el objetivo</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 border border-slate-200">Dirección (empresa)</td>
                    <td className="px-4 py-3 border border-slate-200">Mejora de la tramitación</td>
                    <td className="px-4 py-3 border border-slate-200">Consentimiento/ejecución contractual</td>
                    <td className="px-4 py-3 border border-slate-200">Hasta que se alcance el objetivo</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Transferencia de datos</h2>
            <p className="text-slate-600 mb-4">
              Los datos no se transferirán a terceros para fines distintos de los indicados. Sólo transferiremos sus datos personales a terceros si usted ha dado su consentimiento expreso, o si la transferencia es necesaria por obligaciones legales o contractuales.
            </p>
            <p className="text-slate-600 mb-4 italic">
              Las transmisiones de datos fuera de la Unión Europea no suelen beneficiarse de las elevadas normas europeas de protección de datos...
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600">
              <li>Sus datos personales podrían ser procesados más allá del propósito real.</li>
              <li>Podría no ejercer plenamente sus derechos de acceso o rectificación.</li>
              <li>Riesgo de que el tratamiento no cumpla plenamente los requisitos del RGPD.</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Seguridad de los datos</h2>
            <p className="text-slate-600 mb-4">
              Hemos tomado amplias precauciones de seguridad técnica y operativa para proteger sus datos contra la manipulación accidental o intencionada, la pérdida, la destrucción o el acceso de personas no autorizadas. Nuestros procedimientos de seguridad se revisan regularmente y se adaptan al progreso tecnológico.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Google Analytics</h2>
            <p className="text-slate-600 mb-4">
              Este sitio web utiliza Google Analytics, un servicio de análisis web prestado por Google Inc. Google Analytics utiliza "cookies" para ayudar al sitio web a analizar el uso que hacen los usuarios del mismo.
            </p>
            <p className="text-slate-600 mb-4 underline pointer">
              <a href="https://policies.google.com/?hl=de" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-red-700">Más información sobre privacidad de Google</a>
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Sus derechos como interesado</h2>
            <p className="text-slate-600 mb-4">
              Cada sujeto de datos tiene derecho a acceder (Art. 15 RGPD), rectificación (Art. 16 RGPD), supresión (Art. 17 RGPD), restricción del procesamiento (Art. 18 RGPD), oposición (Art. 21 RGPD) y portabilidad de datos (Art. 20 RGPD).
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Revocación y Oposición</h2>
            <p className="text-slate-600 mb-4 font-medium">
              Cualquier consentimiento para el tratamiento de datos personales que nos haya dado puede ser revocado en cualquier momento con efecto futuro.
            </p>
            <p className="text-slate-600">
              Usted tiene derecho a oponerse al tratamiento de los datos personales con fines de marketing directo en cualquier momento de conformidad con el artículo 21, apartado 2, del RGPD.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Enlaces y Modificaciones</h2>
            <p className="text-slate-600 mb-4">
              Nuestras páginas web pueden contener enlaces a otros proveedores. No tenemos control sobre el cumplimiento de la normativa de protección de datos por parte de terceros.
            </p>
            <p className="text-slate-600">
              Nos reservamos el derecho de modificar esta declaración de privacidad en cualquier momento.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
