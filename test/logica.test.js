// Ejecutar con:  node test/logica.test.js
const assert = require("assert");
const { mensajePedido, platosDe, platoDelDia, precioConDescuento } = require("../js/logica.js");

const platos = [
  { id: "bandera", categoria: "almuerzos", nombre: "La bandera dominicana", precio: 395 },
  { id: "mangu", categoria: "desayunos", nombre: "Mangú con los tres golpes", precio: 375 },
  { id: "coco", categoria: "bebidas", nombre: "Agua de coco", precio: 100, agotado: true },
];
const porDia = { lunes: "bandera", martes: "coco", miercoles: "no-existe" };

assert.strictEqual(mensajePedido(platos[1]), "Hola, quiero pedir: Mangú con los tres golpes");
assert.deepStrictEqual(platosDe(platos, "almuerzos").map((p) => p.id), ["bandera"]);
assert.strictEqual(platoDelDia(platos, porDia, new Date(2026, 11, 14)).id, "bandera", "14 dic 2026 es lunes");
assert.strictEqual(platoDelDia(platos, porDia, new Date(2026, 11, 15)), null, "agotado no sale");
assert.strictEqual(platoDelDia(platos, porDia, new Date(2026, 11, 16)), null, "id que no existe");
assert.strictEqual(platoDelDia(platos, porDia, new Date(2026, 11, 13)), null, "día sin plato");
assert.strictEqual(precioConDescuento(395, 15), 335, "395 - 15% = 335.75 → 335");
assert.strictEqual(precioConDescuento(395, 0), 395);

console.log("logica: OK");
