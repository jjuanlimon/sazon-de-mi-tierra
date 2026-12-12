// Lógica del menú sin depender de la página, para poder probarla con Node.

const DIAS = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];

function mensajePedido(plato) {
  return `Hola, quiero pedir: ${plato.nombre}`;
}

function platosDe(platos, categoria) {
  return platos.filter((p) => p.categoria === categoria);
}

// Plato del día según el día de la semana; si el id no existe o está agotado, no hay.
function platoDelDia(platos, porDia, fecha) {
  const id = porDia[DIAS[fecha.getDay()]];
  const plato = platos.find((p) => p.id === id);
  return plato && !plato.agotado ? plato : null;
}

// Precio con descuento, redondeado a múltiplos de 5 pesos.
function precioConDescuento(precio, porciento) {
  if (!(porciento > 0)) return precio;
  return Math.round((precio * (1 - porciento / 100)) / 5) * 5;
}

if (typeof module !== "undefined") module.exports = { DIAS, mensajePedido, platosDe, platoDelDia, precioConDescuento };
