export type UseCase = {
  slug: string;
  /** Short name for menus and links. */
  name: string;
  area: string;
  title: string;
  description: string;
  intro: string;
  today: string[];
  steps: { title: string; text: string }[];
  youNeed: string[];
  limits: string[];
  faqs: { q: string; a: string }[];
};

export const useCases: UseCase[] = [
  {
    slug: "automatizar-facturas-de-proveedores",
    name: "Facturas de proveedores",
    area: "Administración",
    title: "Automatizar las facturas de proveedores",
    description:
      "Las facturas llegan al correo, se leen solas y se registran en tu contabilidad. Tú solo revisas las dudosas. Precio cerrado y diagnóstico gratuito.",
    intro:
      "Cada mes llegan decenas de facturas por correo, en PDF, en fotos o en papel. Alguien las abre, copia el proveedor, la fecha, la base y el IVA, y las archiva. Es una faena que no aporta nada y en la que un número mal tecleado se paga en el cierre del trimestre.",
    today: [
      "Abrir cada correo, descargar el PDF y guardarlo en su carpeta.",
      "Teclear los datos de la factura en el programa de contabilidad.",
      "Buscar la que falta cuando llega el cierre o te la pide la gestoría.",
    ],
    steps: [
      {
        title: "Recogemos las facturas donde llegan",
        text: "Un buzón propio para facturas, el correo de administración o una carpeta compartida. No hace falta cambiar cómo te las mandan.",
      },
      {
        title: "Se leen los datos",
        text: "Proveedor, NIF, fecha, número, base, tipo de IVA y total. Cada dato se comprueba: que las cuentas cuadren y que el proveedor exista.",
      },
      {
        title: "Se registran donde trabajas",
        text: "En tu programa de contabilidad, en una hoja compartida o en el sistema que uséis, y el PDF queda archivado con un nombre que se encuentra.",
      },
      {
        title: "Tú revisas solo lo dudoso",
        text: "Si algo no cuadra o el proveedor es nuevo, te llega un aviso para validarlo. Lo demás no necesita que lo mires.",
      },
    ],
    youNeed: [
      "Que las facturas lleguen en digital (PDF o foto). Las de papel se pueden escanear con el móvil.",
      "Acceso al programa donde las registráis, o a una exportación que admita importar datos.",
    ],
    limits: [
      "Nada se registra sin control: las facturas dudosas siempre pasan por una persona.",
      "Si tu programa no permite conectarse ni importar, te lo diremos en el diagnóstico antes de presupuestar.",
    ],
    faqs: [
      {
        q: "¿Funciona con facturas de formatos muy distintos?",
        a: "Sí. No dependemos de una plantilla por proveedor: se leen los datos de cualquier factura y se comprueban. Las que no se leen con seguridad pasan a revisión.",
      },
      {
        q: "¿Mi gestoría tiene que cambiar algo?",
        a: "No. Puede seguir recibiendo la información como hasta ahora, solo que completa y ordenada a tiempo.",
      },
      {
        q: "¿Dónde quedan guardadas las facturas?",
        a: "Donde decidas: en tu propia nube o en tu programa de contabilidad. Los datos son tuyos y se alojan en la Unión Europea.",
      },
    ],
  },
  {
    slug: "automatizar-presupuestos",
    name: "Presupuestos",
    area: "Ventas",
    title: "Automatizar los presupuestos",
    description:
      "Rellenas un formulario y sale el presupuesto en PDF con tu imagen, se envía al cliente y el seguimiento queda programado. Precio cerrado y diagnóstico gratuito.",
    intro:
      "Hacer un presupuesto suele ser copiar el último, cambiar cuatro datos, revisar los precios y rezar para no dejarse una línea del anterior. Y después, acordarse de llamar al cliente. Cuando hay prisa, el presupuesto sale tarde o no se sigue, y se pierden ventas.",
    today: [
      "Copiar un presupuesto antiguo y cambiar los datos a mano.",
      "Buscar los precios actualizados en otra hoja o en el correo.",
      "Apuntar en algún sitio cuándo volver a llamar, y olvidarlo.",
    ],
    steps: [
      {
        title: "Un formulario con lo que importa",
        text: "Cliente, productos o servicios, cantidades y condiciones. Los precios salen de tu tarifa, siempre actualizada.",
      },
      {
        title: "El documento sale solo",
        text: "Un PDF con tu imagen, numerado, con impuestos y totales calculados, sin restos del presupuesto anterior.",
      },
      {
        title: "Se envía y se registra",
        text: "Le llega al cliente por correo y queda guardado con su estado: enviado, aceptado o rechazado.",
      },
      {
        title: "El seguimiento no se olvida",
        text: "Si el cliente no contesta en los días que elijas, te llega un recordatorio o sale un correo de seguimiento.",
      },
    ],
    youNeed: [
      "Tu tarifa de precios, aunque hoy esté en una hoja de cálculo.",
      "Un presupuesto de ejemplo con el diseño y las condiciones que usáis.",
    ],
    limits: [
      "Los presupuestos muy a medida, que dependen de una visita o de un cálculo técnico, siguen necesitando tu criterio: automatizamos el papeleo, no la decisión.",
      "Si ya tenéis un programa de gestión que hace presupuestos, primero miramos si basta con configurarlo bien.",
    ],
    faqs: [
      {
        q: "¿Puedo hacer el presupuesto desde el móvil?",
        a: "Sí. El formulario funciona en el móvil, así que puedes prepararlo en casa del cliente o en la obra.",
      },
      {
        q: "¿Se conecta con mi facturación?",
        a: "Si tu programa lo permite, un presupuesto aceptado puede convertirse en pedido o factura sin volver a teclearlo. Lo vemos en el diagnóstico.",
      },
      {
        q: "¿Y si cambio los precios?",
        a: "Cambias la tarifa en un solo sitio y todos los presupuestos nuevos salen con los precios nuevos.",
      },
    ],
  },
  {
    slug: "automatizar-informes",
    name: "Informes",
    area: "Dirección",
    title: "Automatizar los informes de la empresa",
    description:
      "Ventas, cobros y pedidos de la semana en tu correo cada lunes, con los mismos números para todos. Sin montar el informe a mano. Precio cerrado y diagnóstico gratuito.",
    intro:
      "El informe del lunes suele salir de juntar exportaciones de varios programas en una hoja de cálculo. Cuesta horas, cada persona lo hace un poco distinto y, cuando llega a la reunión, los números ya no coinciden con los de otro departamento.",
    today: [
      "Exportar datos de dos o tres programas y pegarlos en una hoja.",
      "Repasar fórmulas que alguien tocó sin querer.",
      "Discutir en la reunión qué número es el bueno.",
    ],
    steps: [
      {
        title: "Decidimos qué números importan",
        text: "Pocos y claros: ventas, cobros pendientes, pedidos, lo que de verdad miráis para decidir.",
      },
      {
        title: "Los datos se recogen solos",
        text: "Directamente de vuestros programas, sin exportar ni pegar. Siempre con la misma regla de cálculo.",
      },
      {
        title: "El informe llega cuando toca",
        text: "Al correo de cada persona, cada lunes o el día que elijáis, o en un panel que se consulta cuando haga falta.",
      },
      {
        title: "Avisos cuando algo se sale",
        text: "Si un cobro se retrasa o las ventas caen por debajo de lo normal, te enteras sin esperar al informe.",
      },
    ],
    youNeed: [
      "Acceso a los programas donde están los datos (contabilidad, ventas, tienda online…).",
      "El informe que hacéis hoy, aunque sea una hoja de cálculo, como punto de partida.",
    ],
    limits: [
      "Si un dato no está en ningún programa, primero hay que empezar a registrarlo: no inventamos números.",
      "Un informe con pocos indicadores bien elegidos sirve más que un panel con cincuenta gráficos.",
    ],
    faqs: [
      {
        q: "¿Necesito cambiar de programas?",
        a: "No. Trabajamos con los que ya usáis, siempre que permitan sacar los datos de alguna forma.",
      },
      {
        q: "¿Quién puede ver el informe?",
        a: "Quien decidas. Cada persona puede recibir solo la parte que le toca.",
      },
      {
        q: "¿Y si mañana quiero otro indicador?",
        a: "Se añade. Con el mantenimiento mensual, los ajustes pequeños como este están incluidos.",
      },
    ],
  },
  {
    slug: "de-excel-a-aplicacion-a-medida",
    name: "De Excel a una aplicación",
    area: "Software a medida",
    title: "Pasar de Excel a una aplicación a medida",
    description:
      "Cuando la hoja de cálculo se queda pequeña: una aplicación sencilla, con permisos, historial y acceso desde el móvil, hecha para cómo trabaja tu empresa. Precio cerrado.",
    intro:
      "Muchas empresas funcionan con una hoja de cálculo que empezó siendo útil y hoy es crítica: pedidos, clientes, obras, turnos. Pero solo una persona sabe tocarla, hay cinco copias distintas y un error de fórmula puede costar caro. No siempre hace falta un programa grande: a menudo basta con convertir esa hoja en una aplicación sencilla.",
    today: [
      "Varias versiones del mismo archivo, y nadie sabe cuál es la buena.",
      "Fórmulas que se rompen cuando alguien inserta una fila.",
      "Sin saber quién cambió qué ni cuándo.",
    ],
    steps: [
      {
        title: "Entendemos tu hoja",
        text: "Qué datos guarda, quién la usa y para qué. A menudo la mitad de las columnas sobran y otras faltan.",
      },
      {
        title: "Diseñamos la aplicación mínima",
        text: "Las pantallas justas para lo que hacéis hoy, con permisos por persona y validaciones que evitan errores.",
      },
      {
        title: "Migramos tus datos",
        text: "Lo que hay en la hoja pasa a la aplicación, revisado. Nadie empieza desde cero.",
      },
      {
        title: "Se usa desde cualquier sitio",
        text: "Desde el ordenador o el móvil, con historial de cambios y copias de seguridad automáticas.",
      },
    ],
    youNeed: [
      "La hoja de cálculo actual y 30 minutos para contarnos cómo la usáis.",
      "Una persona de tu equipo que pueda probar las entregas cada semana.",
    ],
    limits: [
      "Si existe un programa estándar que resuelve lo mismo a buen precio, te lo diremos: no siempre compensa hacerlo a medida.",
      "Empezamos por lo imprescindible. Las mejoras llegan después, cuando la aplicación ya se usa.",
    ],
    faqs: [
      {
        q: "¿Podré seguir exportando a Excel?",
        a: "Sí. La aplicación puede exportar los datos a una hoja de cálculo cuando lo necesites.",
      },
      {
        q: "¿De quién es la aplicación?",
        a: "Tuya. El código y los datos son de tu empresa, y te entregamos todo lo necesario para que no dependas de nosotros.",
      },
      {
        q: "¿Cuánto tarda?",
        a: "Depende de lo que haga la hoja. En el diagnóstico te damos plazo y precio cerrado por escrito antes de empezar.",
      },
    ],
  },
];

export const getUseCase = (slug: string) =>
  useCases.find((u) => u.slug === slug);
