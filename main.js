
const nombre = prompt("¡Hola! ¿Cómo te llamas?");
const producto = prompt("¿Qué quieres pedir?");
const textoCantidad = prompt("¿Cuántas unidades quieres?");
const textoPrecio = prompt("¿Cuál es el precio de cada una?");


const cantidad = parseInt(textoCantidad);
const precio = parseFloat(textoPrecio);


const subtotal = cantidad * precio;
const propina = subtotal * 10 / 100;
const total = subtotal + propina;


const resumen =
  "Gracias, " + nombre + ". " +
  "Pedido: " + producto + " x " + cantidad + ". " +
  "Subtotal: $" + subtotal + ". " +
  "Propina sugerida (10 %): $" + propina + ". " +
  "Total: $" + total + ".";


console.log(resumen);
alert(resumen);

