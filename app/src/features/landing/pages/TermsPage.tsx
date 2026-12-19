// Página pública /terminos.
// La redacción debe mantenerse sincronizada con student-module/src/content/legal.ts (misma versión y fecha de vigencia: v1.1, 8 de diciembre de 2026).
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { CONTACTO_EMAIL } from '@/lib/contacto'

// Correo de contacto con fallback si VITE_CONTACTO_EMAIL no está definido.
const CONTACTO = CONTACTO_EMAIL || 'privacidad@voxia.com.py'

const SECTIONS = [
  {
    id: 'objeto',
    title: '1. Objeto y aceptación',
    body: [
      'Los presentes Términos y Condiciones regulan el acceso y uso de Voxia, plataforma de gestión documental y asistencia académica por voz y texto basada en recuperación de información (RAG).',
      'El servicio es prestado por Fabian Fleitas, RUC 5547344-0, con domicilio en Asunción, República del Paraguay. Voxia es el nombre comercial de la plataforma.',
      'Al acceder o utilizar el servicio, el usuario declara haber leído, comprendido y aceptado estos Términos y Condiciones, así como la Política de Privacidad, que forma parte integrante de este documento. Si el usuario actúa en representación de una institución, declara contar con autorización suficiente para aceptarlos en su nombre.',
      'Si no está de acuerdo con estas condiciones, debe abstenerse de utilizar el servicio.',
    ],
  },
  {
    id: 'definiciones',
    title: '2. Definiciones',
    body: [
      'Servicio: la plataforma Voxia, sus módulos web, APIs, paneles administrativos y funcionalidades de voz y texto.',
      'Institución: la persona jurídica que contrata o utiliza el servicio para su comunidad educativa.',
      'Usuario: toda persona con una cuenta habilitada, incluidos administradores, personal de secretaría y estudiantes.',
      'Contenido institucional: documentos, reglamentos, procedimientos, datos y demás materiales que la institución carga o pone a disposición del servicio.',
      'Respuesta generada: el texto o audio producido automáticamente por el sistema a partir de la consulta del usuario y del contenido institucional recuperado.',
    ],
  },
  {
    id: 'servicio',
    title: '3. Descripción del servicio',
    body: [
      'Voxia permite consultar información institucional mediante preguntas escritas o por voz, recuperar fragmentos de documentos y generar respuestas con indicación de fuentes. También ofrece historial de conversaciones, métricas, auditoría, gestión documental y derivación a secretaría.',
      'Las respuestas se generan de forma automática y pueden contener errores, omisiones o interpretaciones imprecisas. No constituyen asesoramiento legal, académico, médico ni de ninguna otra profesión regulada, y no reemplazan la información oficial ni la atención humana cuando esta resulte necesaria.',
      'El servicio se presta sobre una base institucional. No existe registro público: la habilitación de cuentas y la asignación de perfiles son decisiones de la institución contratante.',
    ],
  },
  {
    id: 'cuentas',
    title: '4. Cuentas, acceso y membresías',
    body: [
      'El acceso se gestiona mediante autenticación segura. Cada usuario pertenece a una institución y tiene un tipo de miembro (administrador, secretaría o estudiante) que determina los permisos disponibles.',
      'La información de una institución está aislada del resto. Ningún usuario puede acceder a documentos, conversaciones o datos de otra institución, salvo en los supuestos expresamente previstos y autorizados.',
      'El usuario es responsable de mantener la confidencialidad de sus credenciales y de toda la actividad realizada con su cuenta. Debe notificar de inmediato cualquier uso no autorizado o sospecha de compromiso.',
      'La institución es responsable de alta, baja y modificación de sus usuarios, así como de verificar que mantengan la condición que justifica su acceso.',
    ],
  },
  {
    id: 'uso',
    title: '5. Uso permitido',
    body: [
      'El servicio debe utilizarse exclusivamente para fines institucionales legítimos y de conformidad con la legislación vigente. En particular, el usuario se compromete a:',
    ],
    list: [
      '- Proporcionar información veraz y actualizada cuando sea requerida.',
      '- Utilizar el sistema de forma responsable y de buena fe.',
      '- Mantener la confidencialidad de sus credenciales de acceso.',
      '- Respetar los derechos de terceros y la normativa aplicable.',
      '- Utilizar el contenido institucional solo dentro del alcance autorizado por su institución.',
      '- Informar a la institución o a Voxia sobre errores, incidentes o respuestas que puedan resultar riesgosas.',
    ],
  },
  {
    id: 'prohibiciones',
    title: '6. Usos prohibidos',
    body: ['Queda prohibido al usuario:'],
    list: [
      '- Utilizar el servicio con fines ilícitos o contrarios al ordenamiento jurídico.',
      '- Acceder o intentar acceder sin autorización a información, cuentas, servicios o funcionalidades restringidas.',
      '- Acceder a datos de otra institución o eludir el aislamiento institucional.',
      '- Alterar, destruir, dañar o afectar el funcionamiento del sistema.',
      '- Introducir software malicioso, virus o cualquier mecanismo destinado a comprometer la seguridad.',
      '- Suplantar la identidad de otras personas o compartir credenciales de uso personal.',
      '- Cargar documentos que infrinjan derechos de terceros o que contengan datos personales sensibles sin la debida autorización.',
      '- Realizar pruebas automatizadas, extracción masiva de datos o usos que degraden la disponibilidad del servicio.',
      '- Utilizar el servicio para actividades fraudulentas o que vulneren derechos de terceros.',
    ],
  },
  {
    id: 'propiedad',
    title: '7. Contenido institucional y propiedad intelectual',
    body: [
      'Los documentos y demás contenidos cargados por una institución siguen siendo de su exclusiva titularidad. Al cargarlos, la institución otorga a Voxia una licencia limitada, no exclusiva y revocable para almacenarlos, indexarlos, procesarlos técnicamente y ponerlos a disposición de sus usuarios dentro del servicio.',
      'La institución declara y garantiza que cuenta con los derechos y autorizaciones necesarios para cargar ese contenido y para permitir su tratamiento conforme a estos Términos y a la Política de Privacidad.',
      'El software, el código fuente, la arquitectura, las interfaces, los diseños, la documentación técnica, las marcas y los demás componentes de Voxia son propiedad de Voxia o de sus licenciantes y están protegidos por la legislación sobre propiedad intelectual.',
      'El uso del servicio no implica cesión de derechos de propiedad intelectual sobre ninguno de sus componentes, salvo autorización expresa y por escrito.',
    ],
  },
  {
    id: 'privacidad',
    title: '8. Protección de datos personales',
    body: [
      'El tratamiento de datos personales se rige por la Política de Privacidad de Voxia, disponible en /privacidad, y por la Ley N.º 7593/2025 «De Protección de Datos Personales».',
      'La institución es responsable de los datos de su comunidad y de los documentos que carga, así como de contar con la base legal correspondiente. Voxia actúa como encargada respecto de esos datos y como responsable respecto de la información de cuenta de administradores, prospectos, facturación y seguridad.',
      'El envío de audio a proveedores externos requiere consentimiento previo y específico del usuario, quien puede rechazarlo y continuar utilizando el asistente por texto.',
      'Las consultas se anonimizan antes de enviarse a proveedores externos de inteligencia artificial cuando la política de privacidad está activa. Los datos no se utilizan para entrenar modelos.',
    ],
  },
  {
    id: 'disponibilidad',
    title: '9. Disponibilidad, mantenimiento y suspensión',
    body: [
      'El servicio puede experimentar interrupciones temporales por mantenimiento, actualizaciones, pruebas, fallas técnicas o causas ajenas al control de Voxia. Salvo acuerdo expreso en contrario, no se garantiza disponibilidad permanente ni continuidad ininterrumpida.',
      'Voxia puede suspender o restringir el acceso, total o parcialmente, cuando detecte acciones que comprometan la seguridad, integridad, disponibilidad o correcto funcionamiento del servicio, cuando exista un incumplimiento de estos Términos o cuando se encuentre pendiente el pago de la suscripción.',
      'Cuando sea posible, la suspensión se comunicará con antelación razonable y se restablecerá el acceso una vez superada la causa.',
    ],
  },
  {
    id: 'pagos',
    title: '10. Planes, precios, pagos y suscripciones',
    body: [
      'Los importes publicados en el sitio son valores de referencia por tramo de usuarios e incluyen, cuando se indica, la implementación inicial y las integraciones institucionales. No constituyen una oferta firme ni precios de mercado definitivos.',
      'El precio aplicable se determina según el alcance contratado, las integraciones requeridas y el consumo de servicios de inteligencia artificial, y se formaliza antes de habilitar el acceso.',
      'Los pagos y suscripciones se procesan a través del proveedor de pagos Stripe, cuyos términos también resultan aplicables. La cancelación o reactivación se realiza desde el portal de pago institucional y la vigencia se mantiene según el periodo contratado.',
      'El incumplimiento de pago puede limitar el acceso hasta regularizar la situación, sin perjuicio de las acciones que correspondan.',
    ],
  },
  {
    id: 'responsabilidad',
    title: '11. Limitación de responsabilidad',
    body: [
      'El servicio se presta «tal cual» y «según disponibilidad». Voxia no garantiza que el sistema esté libre de errores, que las respuestas sean completas o exactas, ni que resulte adecuado para un uso distinto del informado.',
      'La institución y los usuarios son responsables de validar la información antes de tomar decisiones basadas en las respuestas del asistente, especialmente cuando involucren derechos, plazos o trámites académicos.',
      'En la medida permitida por la ley, Voxia no será responsable por daños indirectos, lucro cesante, pérdida de datos derivada de un uso indebido o decisiones adoptadas exclusivamente a partir de una respuesta generada.',
      'Nada en estos Términos limita responsabilidades que no puedan limitarse conforme a la legislación aplicable.',
    ],
  },
  {
    id: 'modificaciones',
    title: '12. Modificaciones',
    body: [
      'Voxia puede modificar estos Términos para reflejar cambios funcionales, tecnológicos o normativos. La versión vigente se publica en esta página con su fecha de actualización.',
      'Los cambios sustanciales se comunicarán dentro del sistema o por el canal institucional acordado. El uso continuado del servicio después de una actualización implica la aceptación de la nueva versión.',
    ],
  },
  {
    id: 'legislacion',
    title: '13. Legislación aplicable y jurisdicción',
    body: [
      'Estos Términos se interpretan y rigen conforme a la legislación de la República del Paraguay, en particular la normativa sobre protección de datos personales, comercio electrónico, firma electrónica, propiedad intelectual y demás disposiciones aplicables.',
      'Cualquier controversia se someterá a los tribunales competentes de la ciudad de Asunción, sin perjuicio de los derechos que asistan a los consumidores o usuarios conforme a la ley.',
    ],
  },
  {
    id: 'contacto',
    title: '14. Contacto',
    body: [
      `Para consultas sobre estos Términos, sobre la privacidad o sobre el funcionamiento del servicio, escribí a ${CONTACTO}.`,
      'Titular del servicio: Fabian Fleitas · RUC 5547344-0 · Asunción, República del Paraguay.',
      'Para asuntos operativos de una institución, el canal principal es el administrador o referente designado por esa institución.',
    ],
  },
]

/** Renderiza los términos y condiciones por secciones; no modificar los textos sin actualizar student-module. */
export function TermsPage() {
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
            Términos y condiciones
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
            onClick={() => (window.location.href = '/privacidad')}
          >
            Ver política de privacidad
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
