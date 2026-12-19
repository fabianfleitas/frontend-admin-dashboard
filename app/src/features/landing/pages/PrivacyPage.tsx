// Página pública /privacidad.
// La redacción debe mantenerse sincronizada con student-module/src/content/legal.ts (misma versión y fecha de vigencia: v1.1, 8 de diciembre de 2026).
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { CONTACTO_EMAIL } from '@/lib/contacto'

// Correo de contacto con fallback si VITE_CONTACTO_EMAIL no está definido.
const CONTACTO = CONTACTO_EMAIL || 'privacidad@voxia.com.py'

const SECTIONS = [
  {
    id: 'objeto',
    title: '1. Objeto y alcance',
    body: [
      'La presente Política de Privacidad describe cómo Voxia trata los datos personales en el marco del servicio de gestión documental y asistencia académica por voz y texto basado en recuperación de información (RAG).',
      'Voxia es operada desde Asunción, República del Paraguay. Esta Política se aplica a los usuarios institucionales (administradores, personal de secretaría y estudiantes), a los solicitantes de acceso y a las personas que interactúan con el sitio público.',
      'Respecto de los datos de la comunidad educativa, de las conversaciones y de los documentos cargados, la institución contratante es la responsable del tratamiento y Voxia actúa como encargada. Respecto de los datos de cuenta de los administradores, de los prospectos, de la facturación y de la seguridad de la plataforma, Voxia es responsable del tratamiento.',
      'El tratamiento se realiza conforme a la Ley N.º 7593/2025 «De Protección de Datos Personales», a la Ley N.º 1969/2002 de comercio electrónico, a la Ley N.º 1328/98 de derecho de autor, a la Ley N.º 4868/2013 de firma electrónica y a las demás normas que resulten aplicables.',
    ],
  },
  {
    id: 'responsable',
    title: '2. Responsable y canales de contacto',
    body: [
      'El responsable del servicio es Fabian Fleitas, RUC 5547344-0, con domicilio en Asunción, República del Paraguay. Voxia es el nombre comercial de la plataforma.',
      `Para consultas, solicitudes o ejercicio de derechos vinculados con esta Política, el canal habilitado es ${CONTACTO}. Cuando la solicitud se refiera a datos de la comunidad educativa, la institución contratante es el primer canal de atención y coordina con Voxia lo que corresponda.`,
      'Las instituciones pueden designar un referente de privacidad para canalizar solicitudes, incidentes y consultas de sus usuarios.',
    ],
  },
  {
    id: 'datos',
    title: '3. Datos personales tratados',
    body: [
      'Voxia trata únicamente los datos necesarios para prestar el servicio. Según la funcionalidad utilizada, pueden tratarse las siguientes categorías:',
    ],
    list: [
      '- Datos de identificación y cuenta: nombre y apellido, correo electrónico, identificador institucional del estudiante o del funcionario, rol o tipo de miembro, institución a la que pertenece y estado de la cuenta.',
      '- Credenciales de acceso: gestionadas mediante autenticación delegada. Las contraseñas se almacenan cifradas por el proveedor de autenticación y Voxia no accede a ellas en texto claro.',
      '- Documentos e información institucional: archivos PDF, versiones, metadatos, categorías y fragmentos indexados. Estos documentos pueden contener datos personales de terceros, y la institución declara contar con la base legal correspondiente para cargarlos.',
      '- Consultas e interacciones: preguntas, respuestas generadas, fuentes documentales utilizadas, historial de conversaciones, calificaciones de utilidad, comentarios y derivaciones a secretaría.',
      '- Audio y voz: grabaciones originales enviadas por el usuario, transcripciones, respuestas sintetizadas y metadatos asociados. El audio se trata solo cuando el usuario otorga su consentimiento previo.',
      '- Datos técnicos y de auditoría: dirección IP, fecha y hora, identificadores de sesión, eventos de acceso, registros de auditoría, métricas de uso y datos del dispositivo o navegador.',
      '- Datos de facturación: datos de la institución y de su contacto, plan contratado, importes, estado de la suscripción y comprobantes. El procesamiento de tarjetas lo realiza el proveedor de pagos; Voxia no almacena números completos de tarjeta ni códigos de seguridad.',
      'Voxia no solicita datos sensibles como salud, origen étnico, convicciones religiosas, datos biométricos o vida sexual. Los usuarios no deben ingresar este tipo de información en el asistente ni en los documentos, salvo que exista una habilitación legal específica y las medidas de protección correspondientes.',
    ],
  },
  {
    id: 'finalidades',
    title: '4. Finalidades y bases jurídicas',
    body: [
      'Los datos se tratan para las siguientes finalidades:',
    ],
    list: [
      '- Prestar el servicio contratado: autenticar usuarios, resolver consultas, recuperar información documental, generar respuestas y mantener el historial. Base: ejecución del contrato.',
      '- Procesar audio y generar respuestas de voz. Base: ejecución del contrato y consentimiento del titular para el envío de audio a proveedores externos.',
      '- Gestionar cuentas, membresías, permisos y solicitudes de acceso. Base: ejecución del contrato y consentimiento del solicitante.',
      '- Mantener la seguridad, la trazabilidad y la auditoría del sistema, prevenir fraudes y usos indebidos. Base: interés legítimo y obligaciones legales.',
      '- Facturar, cobrar y gestionar la suscripción. Base: ejecución del contrato y obligaciones legales.',
      '- Atender consultas y ejercer derechos. Base: obligación legal.',
      '- Elaborar estadísticas, métricas e indicadores con datos agregados o anonimizados para mejorar el servicio. Base: interés legítimo, sin reidentificación de los titulares.',
      'Los datos no se utilizan para finalidades incompatibles con las aquí informadas ni para publicidad de terceros.',
    ],
  },
  {
    id: 'anonimizacion',
    title: '5. Anonimización y servicios de inteligencia artificial',
    body: [
      'Antes de enviar consultas a proveedores externos de inteligencia artificial, Voxia aplica un middleware de privacidad que detecta y enmascara datos de identificación personal, como nombres, documentos, correos, teléfonos y direcciones.',
      'Para reconstruir la respuesta, el sistema conserva un mapeo temporal entre los valores enmascarados y sus originales. Ese mapeo se almacena de forma restringida y expira conforme al plazo configurado, que por defecto es de 90 días y puede ser ajustado por la institución.',
      'Los proveedores externos reciben el contenido enmascarado y no acceden a los datos de identificación directa cuando la política de privacidad está activa. Voxia no utiliza los datos de las instituciones para entrenar modelos de inteligencia artificial y procura que sus proveedores mantengan condiciones equivalentes.',
      'La anonimización es una medida de reducción de riesgo y no una garantía absoluta. Por ese motivo, los usuarios deben evitar ingresar datos sensibles o información que no resulte necesaria para la consulta académica.',
    ],
  },
  {
    id: 'conservacion',
    title: '6. Conservación de los datos',
    body: [
      'Los datos se conservan únicamente durante el tiempo necesario para cumplir las finalidades informadas o mientras exista una obligación legal o contractual que lo justifique.',
    ],
    list: [
      '- Cuenta y membresía: durante la vigencia de la relación institucional y los plazos legales aplicables.',
      '- Conversaciones e historial: mientras la cuenta permanezca activa o hasta que el titular o la institución soliciten su supresión, salvo obligación legal o académica de conservación. Ocultar una conversación no implica su borrado físico.',
      '- Audio y transcripciones: durante el tiempo necesario para la transcripción, la síntesis y la trazabilidad de la interacción; luego se eliminan o se conservan asociados al historial según la configuración institucional.',
      '- Mapeo de anonimización: hasta 90 días por defecto, o el plazo menor que configure la institución.',
      '- Auditoría y seguridad: durante el plazo necesario para la trazabilidad, la prevención de incidentes y el cumplimiento de obligaciones legales.',
      '- Facturación y comprobantes: durante los plazos legales y contables aplicables.',
      'Al vencer el plazo, los datos se eliminan, anonimizan, bloquean o inutilizan de forma segura, según corresponda.',
    ],
  },
  {
    id: 'comunicacion',
    title: '7. Comunicación de datos y encargados del tratamiento',
    body: [
      'Voxia no vende ni cede datos personales. Para operar el servicio se apoya en proveedores que actúan como encargados o subencargados, con obligaciones contractuales de confidencialidad y seguridad:',
    ],
    list: [
      '- Supabase: autenticación, base de datos y almacenamiento de archivos y audios.',
      '- OpenRouter y OpenAI: transcripción de voz, síntesis de voz, generación de respuestas y embeddings, siempre sobre contenido enmascarado cuando la política de privacidad está activa.',
      '- Stripe: procesamiento de pagos y gestión de suscripciones.',
      '- Proveedores de correo e infraestructura: notificaciones, hosting, respaldo y monitoreo.',
      'Algunos proveedores pueden estar ubicados fuera del Paraguay, por lo que puede existir transferencia internacional de datos. En esos casos Voxia adopta garantías contractuales y técnicas razonables para mantener un nivel de protección adecuado.',
      'Los datos también podrán comunicarse cuando exista una obligación legal, una orden de autoridad competente o cuando sea necesario para ejercer o defender derechos.',
    ],
  },
  {
    id: 'seguridad',
    title: '8. Seguridad de la información',
    body: [
      'Voxia implementa medidas técnicas y organizativas razonables para proteger los datos personales contra el acceso no autorizado, la pérdida, la alteración, la destrucción o la divulgación indebida. Entre otras:',
    ],
    list: [
      '- Autenticación mediante tokens y verificación de identidad en cada solicitud.',
      '- Control de accesos por roles y permisos institucionales.',
      '- Aislamiento de la información por institución.',
      '- Cifrado de credenciales y comunicaciones mediante HTTPS.',
      '- Registros de auditoría y monitoreo de eventos.',
      '- Copias de respaldo y procedimientos de recuperación.',
      '- Minimización de datos y revisión de accesos.',
      'Ante un incidente de seguridad que afecte datos personales, Voxia notificará a la institución afectada y a las autoridades cuando corresponda, adoptando las medidas de contención y mitigación necesarias.',
      'El acceso a las conversaciones está limitado al personal autorizado de la institución (administración y secretaría) para fines de supervisión, soporte, control de calidad y atención de escalamientos. Las conversaciones de una institución no son accesibles para otra.',
      'Cada usuario es responsable de mantener la confidencialidad de sus credenciales y de notificar cualquier uso no autorizado de su cuenta.',
    ],
  },
  {
    id: 'derechos',
    title: '9. Derechos del titular',
    body: [
      'Los titulares pueden ejercer los derechos reconocidos por la Ley N.º 7593/2025, entre ellos:',
    ],
    list: [
      '- Acceder a sus datos personales y conocer las finalidades del tratamiento.',
      '- Solicitar la rectificación o actualización de datos inexactos o incompletos.',
      '- Solicitar la supresión de sus datos cuando corresponda.',
      '- Oponerse al tratamiento en los supuestos previstos por la ley.',
      '- Solicitar la portabilidad cuando resulte aplicable.',
      '- Revocar el consentimiento cuando el tratamiento se base en este y la revocación sea legalmente procedente.',
      'Las solicitudes pueden presentarse ante la institución contratante o al correo de contacto de Voxia. Para proteger la confidencialidad, se podrá solicitar la acreditación de identidad. La respuesta se emitirá dentro de los plazos legales aplicables.',
      'El titular también puede presentar un reclamo ante la autoridad de control competente en materia de protección de datos personales.',
    ],
  },
  {
    id: 'cookies',
    title: '10. Cookies y almacenamiento local',
    body: [
      'Voxia utiliza únicamente almacenamiento técnico necesario para el funcionamiento del servicio: mantener la sesión autenticada, recordar la aceptación del consentimiento de voz y conservar la versión de los documentos legales aceptada.',
      'No se utilizan cookies de publicidad, perfilado comercial ni herramientas de analítica de terceros. El navegador permite bloquear o eliminar el almacenamiento local, aunque ello puede afectar el inicio de sesión o la experiencia de uso.',
    ],
  },
  {
    id: 'menores',
    title: '11. Menores de edad',
    body: [
      'El servicio está destinado a personas mayores de edad o a estudiantes que cuenten con la autorización y supervisión que exija la institución. Cuando se trate de menores, la institución es responsable de obtener las autorizaciones que correspondan.',
      'Si Voxia toma conocimiento de datos de menores tratados sin base legal, adoptará las medidas necesarias para su eliminación o regularización.',
    ],
  },
  {
    id: 'actualizaciones',
    title: '12. Actualizaciones de la Política',
    body: [
      'Esta Política puede actualizarse por cambios normativos, funcionales o tecnológicos. La versión vigente se publica en esta página con su fecha de última actualización.',
      'Los cambios sustanciales se comunicarán dentro del sistema o por el canal institucional acordado. El uso continuado del servicio después de una actualización implica el conocimiento de la nueva versión.',
    ],
  },
  {
    id: 'contacto',
    title: '13. Contacto',
    body: [
      `Para consultas sobre esta Política o sobre el tratamiento de datos personales, escribí a ${CONTACTO}.`,
      'Para asuntos vinculados con una institución en particular, el canal principal es el referente de privacidad o el área administrativa de esa institución.',
    ],
  },
  {
    id: 'aceptacion',
    title: '14. Aceptación',
    body: [
      'El uso del sistema implica que el usuario ha sido informado sobre esta Política de Privacidad. Cuando el tratamiento requiera consentimiento, este se solicitará de forma previa, libre, específica, informada e inequívoca.',
      'El consentimiento para el envío de audio a proveedores externos es independiente y puede rechazarse sin impedir el uso del asistente por texto.',
    ],
  },
]

/** Renderiza la política de privacidad por secciones; no modificar los textos sin actualizar student-module. */
export function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-canvas">
      <header className="border-b border-line-subtle bg-surface-raised">
        <div className="mx-auto flex h-16 max-w-4xl items-center px-6">
          <Button
            variant="ghost"
            size="sm"
            className="text-text-secondary hover:text-text-primary"
            onClick={() => (window.location.href = '/')}
          >
            <ArrowLeft size={16} aria-hidden />
            Volver al inicio
          </Button>
        </div>
      </header>
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-12">
        <section className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-text-primary">
            Política de privacidad
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            Versión 1.1 · Última actualización: 8 de diciembre de 2026
          </p>
        </section>

        {SECTIONS.map((section) => (
          <section key={section.id} className="border-b border-line-subtle py-6 first:border-t">
            <h2 className="text-base font-semibold text-text-primary">{section.title}</h2>
            <div className="mt-3 space-y-3">
              {section.body.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed text-text-secondary">
                  {paragraph}
                </p>
              ))}
              {section.list && (
                <ul className="space-y-1.5 pl-4">
                  {section.list.map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-text-secondary">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            variant="secondary"
            size="md"
            className="border-line-default bg-surface-raised text-text-primary hover:bg-surface-sunken"
            onClick={() => (window.location.href = '/terminos')}
          >
            Ver términos y condiciones
          </Button>
          <Button
            variant="secondary"
            size="md"
            className="border-line-default bg-surface-raised text-text-primary hover:bg-surface-sunken"
            onClick={() => (window.location.href = '/')}
          >
            <ArrowLeft size={16} aria-hidden />
            Volver al inicio
          </Button>
        </div>
      </main>
    </div>
  )
}
