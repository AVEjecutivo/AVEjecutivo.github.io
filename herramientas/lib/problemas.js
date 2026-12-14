/**
 * problemas.js — las páginas de entrada por problema (/problema/<id>).
 *
 * Es dato puro. scripts/build-herramientas.mjs genera con esto una página por
 * problema: el problema dicho como lo diría el dueño, la herramienta que lo
 * resuelve, lo que pide y lo que entrega, la invitación al Panorama y una sola
 * petición (15 minutos). Cada correo, mensaje o anuncio enlaza a la página del
 * problema, no a la portada. Diseño: artefacto "Mapa de landings AVE" (08-12-2026).
 *
 * Reglas de texto: tú (decisión del 09-12-2026); la situación es el sujeto («la factura envejeció»),
 * nunca la persona; nada que la herramienta no haga (revisar contra su página).
 * `herramienta` es el id de lib/catalogo.js; `sigue`, la que se sugiere después.
 */
export const PROBLEMAS = [
  { id: "caja", herramienta: "flujo", sigue: "cobranza",
    titulo: "¿Cuánta plata voy a tener en tres meses?",
    bajada: "El saldo de hoy no avisa de la semana en que coinciden los sueldos, el arriendo y el IVA. Esta herramienta proyecta tu caja semana a semana por 13 semanas y te muestra la más estrecha antes de que llegue.",
    boton: "Ver mi caja, gratis",
    necesita: ["Registro de Ventas del SII", "Registro de Compras del SII", "La cartola del banco, que trae el saldo de hoy y descuenta lo ya pagado"],
    recibe: ["Tu caja semana a semana, por 13 semanas", "La semana más estrecha, a la vista", "La tabla en Excel o CSV"] },

  { id: "cobranza", herramienta: "cobranza", sigue: "flujo",
    titulo: "¿Quién me debe, y desde cuándo?",
    bajada: "En una planilla, una factura de 90 días se ve igual que una de 10. Esta herramienta ordena lo que te deben por cliente y por antigüedad, y deja redactado el correo de cobranza para que lo revises y lo envíes.",
    boton: "Ver mi cobranza, gratis",
    necesita: ["Registro de Ventas del SII", "La cartola del banco, que descuenta lo que ya te pagaron"],
    recibe: ["La deuda de cada cliente, por tramo de atraso", "Un correo de cobranza redactado para cada cliente", "La tabla en Excel o CSV"] },

  { id: "f29", herramienta: "f29", sigue: "radiografia",
    titulo: "¿Cuánto voy a pagar en el F29 este mes?",
    bajada: "El número suele aparecer recién cuando el contador lo calcula. Esta herramienta estima el IVA y el PPM del mes por separado, desde tus registros del SII, para que llegues a esa conversación sabiendo la cifra. Es una estimación: la declaración la sigue haciendo tu contador.",
    boton: "Estimar mi F29, gratis",
    necesita: ["Registro de Ventas del SII", "Registro de Compras del SII", "Tu régimen tributario (si no lo sabes, te lo dice tu contador)"],
    recibe: ["El IVA del mes, con el detalle de débito y crédito", "El PPM según tu régimen, por separado", "El detalle en Excel o CSV"] },

  { id: "gastos", herramienta: "gastos", sigue: "presupuesto",
    titulo: "¿En qué se nos va la plata?",
    bajada: "La cartola muestra cargos, no categorías. Esta herramienta clasifica cada movimiento (remuneraciones, impuestos, arriendo, proveedores) con reglas que ves y puedes cambiar, y te muestra cuál pesa más. No usa IA: la misma regla da siempre el mismo resultado.",
    boton: "Clasificar mis gastos, gratis",
    necesita: ["La cartola del banco o el Registro de Compras del SII"],
    recibe: ["Cada movimiento con su categoría", "Cuánto pesa cada categoría en el gasto", "La tabla en Excel o CSV"] },

  { id: "dependencia", herramienta: "radiografia", sigue: "cobranza",
    titulo: "¿De cuántos clientes depende mi venta?",
    bajada: "Cuando un solo cliente pesa demasiado, una factura atrasada se siente en toda la empresa. Esta herramienta muestra tus principales clientes y proveedores, cuánto de la venta está en pocas manos y cómo vienen los últimos meses.",
    boton: "Ver de quién dependo, gratis",
    necesita: ["Registro de Ventas del SII", "Registro de Compras del SII"],
    recibe: ["Tus principales clientes y proveedores, con su participación", "La evolución mensual de ventas y compras", "Las tablas en Excel o CSV"] },

  { id: "presupuesto", herramienta: "presupuesto", sigue: "flujo",
    titulo: "¿Cuánto puedo gastar el próximo año?",
    bajada: "Un presupuesto armado desde cero es una apuesta; uno armado desde tu propia historia es un punto de partida. Esta herramienta calcula tu promedio mensual de ventas y de cada gasto y arma los 12 meses en un Excel con fórmulas.",
    boton: "Armar mi presupuesto, gratis",
    necesita: ["Registro de Ventas del SII", "La cartola del banco o el Registro de Compras del SII"],
    recibe: ["Un Excel de 12 meses con fórmulas", "El crecimiento se cambia por línea y todo se recalcula"] }
];
