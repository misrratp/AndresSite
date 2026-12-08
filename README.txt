MA CONSULTORES — SITIO COMPLETO V3

Diseño:
- Hero morado de pantalla completa con header transparente.
- Al desplazarse, la navegación pasa a fondo blanco y el logotipo vuelve a color.
- Servicios, sección para empresas, proceso, preguntas frecuentes y contacto.
- Animaciones de aparición al desplazarse, tarjetas flotantes y elementos gráficos.
- Diseño responsive para móviles y tablets, menú móvil desplegable.
- Respeta la preferencia de movimiento reducido del dispositivo.

Colores extraídos del logotipo:
#002C86 azul principal
#407FBE azul secundario
#071D49 azul profundo
El hero de entrada usa exclusivamente la identidad azul del logotipo; el encabezado cambia de transparente a blanco al desplazarse.

ARCHIVOS
index.html, styles.css, script.js, logo.webp.

IMPORTANTE ANTES DE PUBLICAR
1. Sustituye contacto@tudominio.com en index.html y script.js por el correo real.
2. El apartado “Empresas y aliados” contiene símbolos y nombres genéricos de muestra. Reemplázalos por nombres y logotipos reales solo si tienes autorización y la relación comercial es cierta. No se han inventado clientes.
3. Ajusta la descripción de servicios para que refleje exactamente los servicios que ofrece el despacho.
4. Los formularios abren el cliente de correo del visitante mediante mailto. No guardan solicitudes en una base de datos ni envían automáticamente. Para recepción web real se requiere backend o un servicio de formularios.
5. Abre index.html para probar. Para publicar, sube todos los archivos juntos a tu hosting.

V4 HEADER UPDATE
La barra superior ahora usa una sola fila horizontal continua: marca a la izquierda, navegación alineada en el centro y acción de contacto integrada al extremo derecho. Conserva la paleta azul de Andrés y Asociados; sobre el hero el header es transparente y al desplazarse pasa a blanco.

V6 VISUAL UPDATE
En el hero, una tarjeta representa el inicio de una empresa y la otra el crecimiento (indicador visual ilustrativo, no dato real). La sección introductoria ahora diferencia iniciar empresa, empresa en marcha y empresa en crecimiento, con ilustraciones ligeras y tipografía reajustada para escritorio y móvil.

V7 INTERACTIVE SERVICE EXPLAINERS
Cada tarjeta de Contabilidad, Asesoría Fiscal y Nómina abre un modal con animación tipo motion graphics, explicación breve y tres etapas. Funciona con clic, teclado y botón cerrar; en móvil se apila verticalmente. Son animaciones CSS/HTML, no un archivo de video real.

V8 — MINI COMERCIALES ANIMADOS
Las tarjetas de Contabilidad, Asesoría Fiscal y Nómina abren un mini comercial animado de aproximadamente 12 segundos.
Cada comercial tiene cuatro escenas narrativas con textos breves, ilustraciones animadas CSS, transiciones y barra de progreso:
- Contabilidad: movimientos -> organización -> reportes -> claridad.
- Asesoría fiscal: obligaciones -> fechas -> orientación -> confianza.
- Nómina: equipo -> organización -> revisión -> operación en orden.
El comercial se reproduce automáticamente al abrirlo y puede repetirse. Al terminar, queda visible la invitación de marca y el usuario puede consultar el servicio.
Las animaciones son gráficos web originales (HTML/CSS/JS), no video pregrabado. Se adaptan a pantallas móviles y respetan prefers-reduced-motion.

V9 — NARRACIÓN DE LOS MINI COMERCIALES
Se añadió narración en español para los cuatro momentos de cada comercial, con el nombre de marca Andrés y Asociados.
La narración usa la función de voz del navegador (Web Speech API / SpeechSynthesis). El sitio intenta seleccionar una voz es-MX y, si no existe, usa otra voz en español disponible. El timbre exacto depende del navegador, sistema operativo y voces instaladas; no es un archivo de voz grabado ni una voz idéntica en todos los dispositivos.
La voz se reproduce al abrir una tarjeta, cambia con cada escena y se detiene al cerrar el comercial. Incluye botón para activar/desactivar narración. La duración se amplió a 16 segundos para dar espacio a la locución.
La función requiere un navegador compatible y que el dispositivo permita sonido. No se añadió música de fondo para evitar mezclarla con la narración; puede integrarse una pista autorizada en una siguiente versión.

V10 — RETOQUE VISUAL Y VOZ
Se refinó el hero, la jerarquía tipográfica, los estados hover de las tarjetas, las sombras, los detalles de movimiento y el comportamiento responsive. La tarjeta posterior del hero ahora comunica el inicio de una empresa con pasos concretos; el indicador porcentual del panel está marcado como ilustrativo.
La narración del navegador queda apagada por defecto para evitar que la voz robótica se reproduzca automáticamente. El usuario puede activar manualmente la voz disponible en su dispositivo desde el botón "Voz de prueba". Para una locución realmente natural y consistente, conectar HeyGen y generar audios finales con una voz profesional en español; después se integrarán como archivos de audio en cada comercial.
Marca de los comerciales y cierres: Andrés y Asociados.

V11 — REFINAMIENTO PROFESIONAL SEGÚN REFERENCIAS
Se corrigió la composición de la sección de empresas: órbita, panel financiero y distintivo MA ahora se superponen en una misma composición centrada en lugar de ocupar filas separadas del grid. Se aumentó el panel y se añadió una jerarquía visual más clara.
Se reconstruyeron los pasos "Así trabajamos" como tres tarjetas editoriales con mejor tamaño tipográfico, espaciado y estados hover. La sección de preguntas frecuentes ahora usa paneles individuales, preguntas más legibles y estados abiertos más claros. Los tamaños y espaciados tienen ajustes específicos para móvil.
Narración: la voz del navegador sigue siendo una voz instalada en el dispositivo, no una locución humana ni una voz neural. Se ajustó el selector para priorizar voces en español de México y nombres que indiquen Natural/Neural/Online/Enhanced cuando estén disponibles; se aceleró el ritmo a 1.12 y se mejoró la entonación. La narración se mantiene apagada inicialmente y se activa manualmente. La calidad final depende de las voces instaladas en el navegador. Para una voz profesional homogénea se requiere generar locuciones externas y añadir los archivos de audio al proyecto.

V12 — HEADER RESTAURADO + NARRACIÓN AUTOMÁTICA
Se restauró y reforzó la navegación de dos estados: al inicio se integra visualmente con el hero azul mediante fondo azul translúcido, desenfoque, borde sutil y logo blanco; al desplazarse, cambia suavemente a una barra blanca sólida con logo original y enlaces azul marino. Incluye ajustes para el menú móvil.
Los mini comerciales ahora activan la narración automáticamente al abrir una tarjeta. Se mantiene el control manual para silenciar/activar. El código intenta seleccionar una voz disponible en español de México con preferencia por voces etiquetadas Natural/Neural/Online/Enhanced. El navegador y el sistema operativo determinan qué voces están disponibles y su calidad; no se garantiza una voz neural profesional en todos los equipos.

V13 — IDENTIDAD, UBICACIÓN Y CONTACTO DIRECTO
Se sustituyeron todas las referencias visibles a MA/MA Consultores por Andrés y Asociados o A&A, y se reemplazó el logotipo MA por un wordmark tipográfico para evitar que siga apareciendo la marca anterior.
La barra superior vuelve al comportamiento solicitado: azul corporativo sólido y texto blanco al inicio, luego transición suave a fondo blanco con texto azul oscuro al desplazarse.
Se añadió la sección "Encuéntranos" con dirección, teléfono, botón de llamada, WhatsApp, horario compartido por el cliente (martes 9:00 a.m.–7:00 p.m.), mapa de Google y accesos sociales.
El teléfono usado en botones de llamada y WhatsApp es +52 983 120 0694, según la información proporcionada por el cliente. Los formularios y el registro rápido ahora preparan un mensaje de WhatsApp en lugar de enviar a una dirección de correo de ejemplo.
El icono de Facebook abre una búsqueda de Andrés y Asociados en Facebook porque no se proporcionó ni se pudo verificar una URL de página oficial concreta. Sustituir ese href por la URL directa de la página oficial cuando el cliente la comparta.

V14 — CTA AL FORMULARIO + HEADER SIN CORTE + REDES
El bloque "Da el primer paso" del hero ahora es un CTA que lleva directamente al formulario completo inferior (#contacto), en lugar de pedir un correo en un formulario rápido independiente. Se eliminó el listener del formulario rápido que ya no existe.
La barra superior vuelve a ser transparente sobre el hero: al ser fixed, deja ver exactamente el mismo fondo azul degradado del hero detrás, sin una franja, borde ni cambio de tono. Al bajar, conserva la transición a fondo blanco con navegación oscura.
Se quitó el icono de WhatsApp de "Síguenos". WhatsApp sigue disponible en el bloque de contacto directo, como pidió el usuario.

V15 — LOGOTIPO OFICIAL Y SERVICIOS PRINCIPALES
Se integró el archivo de logotipo proporcionado por el usuario en la barra superior. El logotipo se muestra en blanco sobre el fondo azul del hero y recupera sus colores azules originales cuando la barra cambia a blanco al desplazarse.
En la sección introductoria, el bloque de tarjetas ilustrativas de etapas empresariales se sustituyó por "Nuestros principales servicios": Actualización o trámite del RFC, Facturación electrónica y Acompañamiento gerencial. Cada servicio tiene un icono vectorial, descripción breve y enlace al formulario de contacto. El diseño tiene tres columnas en escritorio y tarjetas apiladas en móvil.
Se eliminó el enlace de WhatsApp del HTML de la sección "Síguenos"; ahí queda únicamente Facebook. WhatsApp sigue disponible en la sección de contacto directo.

V16 — AVISO DE PRIVACIDAD, NAVEGACIÓN Y REDISEÑO DE AYUDA
Se añadió aviso-privacidad.html como página independiente y accesible desde el enlace "Aviso de privacidad" al final del pie de página. Incluye responsable/domicilio, categorías de datos, finalidades, medios de obtención, transferencias, derechos ARCO, seguridad, conservación y cambios.
IMPORTANTE: el aviso está marcado como borrador de publicación. Antes de ponerlo en producción, Andrés y Asociados debe confirmar su denominación o razón social legal, designar un correo/canal formal de privacidad y validar finalidades, transferencias, conservación y procedimientos reales. No se inventaron datos de contacto adicionales.
Se reorganizó la barra superior con destinos únicos: Servicios (#servicios), Empresas (#empresas), Nosotros (#nosotros), Aliados (#aliados), Cómo trabajamos (#proceso), Encuéntranos (#encuentranos) y Contacto directo (#contacto). Se asignó ID a la sección de proceso y se verificó que no existan IDs duplicados ni enlaces internos rotos. El CTA de contacto va al formulario, no a la ubicación.
Se rediseñó el bloque de preguntas frecuentes como una sección de fondo azul profundo con halos, titulares claros y tarjetas blancas, para que se sienta como un ambiente visual distinto. Se actualizó el titular a "Tu tranquilidad empieza con respuestas."

V18 — LOGOTIPO EN ILUSTRACIÓN Y PIE DE PÁGINA + SECCIÓN NOSOTROS
Se sustituyó el distintivo tipográfico "A&A ✳" de la ilustración de empresas por el logotipo oficial suministrado (logo.webp). También se reemplazó el texto del pie de página por el logotipo oficial, con versión blanca para conservar contraste sobre el fondo oscuro.
Se creó una sección independiente "Nosotros" con presentación general del despacho, enfoque de atención, valores de servicio y enlace a contacto. La navegación principal y el pie de página dirigen a esta sección mediante #nosotros. El bloque introductorio anterior conserva su propio ID (#propuesta).
Se verificaron los IDs del HTML: no hay duplicados ni enlaces internos rotos.

V19 — ORDEN DEL MENÚ SEGÚN EL RECORRIDO DE LA PÁGINA
La barra superior ahora sigue el orden de las secciones de arriba hacia abajo: Propuesta (#propuesta), Nosotros (#nosotros), Servicios (#servicios-principales), Empresas (#empresas), Aliados (#aliados), Cómo trabajamos (#proceso), Preguntas (#ayuda), Encuéntranos (#encuentranos) y Contacto directo (#contacto).
Se compactaron los espacios y tamaños de navegación en escritorio y en resoluciones intermedias para que los enlaces mantengan proporción. Se verificó que no haya IDs duplicados ni anclas internas rotas.

V20 — ORDEN CORRECTO DE LA BARRA SUPERIOR (SEGÚN INDICACIÓN DEL CLIENTE)
La navegación quedó en este orden: Servicios (#servicios-principales), Nosotros (#nosotros), Propuesta (#servicios), Empresas (#empresas), Aliados (#aliados), Cómo trabajamos (#proceso), Preguntas (#ayuda), Encuéntranos (#encuentranos) y Contacto directo (#contacto).
El enlace "Propuesta" lleva a la sección titulada "Lo que necesitas, en un mismo lugar." Los destinos se verificaron y no hay anclas internas rotas ni IDs duplicados.

V21 — AJUSTES DE CONVERSIÓN, MÓVIL Y ESPACIADO
Se incorporó un botón flotante de WhatsApp fijo y accesible desde cualquier sección, usando el número +52 983 120 0694 ya proporcionado por el cliente. El botón permanece compacto en móviles.
Se afinó el ritmo vertical de las secciones para reducir espacios excesivos sin eliminar el aire visual: en escritorio se usa una separación cercana a 88px y en móvil alrededor de 64–66px, con ajustes puntuales en contacto y ubicación.
Se reforzó el responsive móvil: tarjetas de servicios más compactas, formulario con campos táctiles de 16px y altura mínima, mapa ajustado, tarjetas y paneles con menos padding y WhatsApp flotante adaptativo.
Se aclaró el formulario: el botón ahora dice "Continuar por WhatsApp". La validación nativa verifica los campos requeridos; al continuar, abre WhatsApp con los datos y muestra un mensaje de estado con enlace alternativo si el navegador bloquea la ventana. El formulario no guarda ni envía datos por servidor; la persona debe revisar y enviar el mensaje dentro de WhatsApp. Se corrigió el texto que decía erróneamente que preparaba un correo.
Se comprobó que el HTML no tenga IDs duplicados ni enlaces internos rotos.


ACTUALIZACIÓN V22 — FORMULARIO POR CORREO
El formulario ya no abre WhatsApp. Está preparado para enviar las solicitudes por correo mediante FormSubmit.
En script.js, cambiar CONTACT_EMAIL por el correo real de la empresa cuando tengan su dominio:
const CONTACT_EMAIL = 'contacto@andresyasociados.com';
Después de colocar el correo real, realizar la verificación inicial que FormSubmit envía a esa bandeja.
Importante: el correo provisional actual es solo un marcador de posición y no debe usarse para recibir solicitudes reales.
La web debe publicarse con conexión a internet para que el envío funcione.

La versión V22 incorpora ajustes responsivos adicionales para móviles, incluyendo pantallas estrechas, controles táctiles, formulario y prevención de desbordamientos horizontales.


ACTUALIZACIÓN V23 — CORRECCIÓN DEL MENÚ MÓVIL
Se reforzó la interacción del menú: el botón hamburguesa tiene prioridad de capa y área táctil fija; abre/cierra alternando su estado, actualiza aria-label y aria-expanded, cierra al elegir un enlace, al pulsar Escape, al tocar fuera o al volver a escritorio.


VERSIÓN V25 — ACABADO INSTITUCIONAL
Se ajustó el lenguaje del sitio para proyectar un despacho contable tradicional, formal y profesional.
Se retiró la cuadrícula de logotipos de aliados de muestra y el enlace correspondiente hasta contar con aliados reales y autorización para mostrar sus marcas.
El indicador numérico ilustrativo del panel principal se sustituyó por una presentación institucional sin cifras de rendimiento.
Se corrigió una respuesta de preguntas frecuentes que contenía una nota interna de edición.

ANTES DE PUBLICAR:
1. Sustituir CONTACT_EMAIL en script.js por el correo real de la empresa y completar la verificación de FormSubmit. El correo actual es provisional y no recibe solicitudes.
2. Confirmar los servicios, alcances y especialidades que efectivamente ofrece el despacho.
3. Confirmar el horario de atención; actualmente solo se muestra el martes de 9:00 a.m. a 7:00 p.m.
4. Sustituir el enlace de búsqueda de Facebook por la URL oficial de la página, si existe.
5. Revisar el aviso de privacidad con los datos reales del responsable y los medios de contacto.
6. Probar el formulario después de configurar el correo; verificar que el mensaje llegue y que el visitante reciba confirmación.
7. Revisar el sitio en un celular real y en escritorio antes de publicarlo.


VERSIÓN V26 — RESTAURACIÓN DE ALIADOS
Se restauró la sección institucional "Aliados" y su enlace en la navegación, manteniendo intacta la sección "Empresas".
Los tres espacios de aliados son marcadores provisionales, no representan empresas reales ni relaciones comerciales confirmadas. Sustituirlos por nombres y logotipos autorizados cuando se confirmen los aliados reales, o eliminar los espacios que no se utilicen.


VERSIÓN V27 — COMPOSICIÓN ORIGINAL DE ALIADOS
Se recuperó el diseño editorial de la sección mostrado por el usuario: encabezado con título grande a la izquierda, descripción a la derecha, tarjetas blancas de logotipo en una fila y nota aclaratoria inferior. Se redujo la cuadrícula a tres espacios de muestra y se conservó una distribución horizontal de tres tarjetas también en móvil.


VERSIÓN V28 — PULIDO FINAL MÓVIL
Se mejoró la navegación a secciones con encabezado fijo, el área táctil del botón de menú, el desplazamiento del menú y la presentación de contacto en móviles.
En teléfonos de hasta 430 px, las tarjetas de dirección, teléfono, WhatsApp y horario se presentan en una sola columna para evitar textos apretados. En móviles más anchos conservan dos columnas.
Se ajustaron mapa, formulario, campos, pie de página y áreas seguras de iPhone.
Nota: el distintivo "Powered by Netlify" observado en las capturas no está incluido en los archivos HTML/CSS/JS del sitio. Parece ser una superposición de la plataforma o del entorno de publicación; debe revisarse desde la configuración de Netlify/publicación, no ocultarse con CSS del sitio.
