// ============================================================
//  LISTADO GENERAL DE EJERCICIOS - JAVASCRIPT
// ============================================================

// ------------------------------------------------------------
// Ejercicio 1: Declarar una variable nombre y mostrarla
// ------------------------------------------------------------
let nombre = "Ana García";
console.log(nombre);


// ------------------------------------------------------------
// Ejercicio 2: Declarar dos variables a y b y mostrar su suma
// ------------------------------------------------------------
let a = 15;
let b = 27;
console.log("La suma es:", a + b);


// ------------------------------------------------------------
// Ejercicio 3: Declarar una variable edad e imprimir un mensaje
// ------------------------------------------------------------
let edad = 25;
console.log("Tengo " + edad + " años.");


// ------------------------------------------------------------
// Ejercicio 4: Convertir un número a cadena usando .toString()
// ------------------------------------------------------------
let numero = 42;
let cadena = numero.toString();
console.log(cadena);
console.log("Tipo:", typeof cadena);


// ------------------------------------------------------------
// Ejercicio 5: Declarar una constante PI y mostrar su valor
// ------------------------------------------------------------
const PI = 3.14159;
console.log("El valor de PI es:", PI);


// ------------------------------------------------------------
// Ejercicio 6: Calcular el área de un rectángulo (base × altura)
// ------------------------------------------------------------
let base = 8;
let altura = 5;
let area = base * altura;
console.log("El área es:", area);


// ------------------------------------------------------------
// Ejercicio 7: Calcular el residuo de una división usando %
// ------------------------------------------------------------
let dividendo = 17;
let divisor = 5;
let residuo = dividendo % divisor;
console.log("El residuo de 17 ÷ 5 es:", residuo);


// ------------------------------------------------------------
// Ejercicio 8: Incrementar una variable con ++
// ------------------------------------------------------------
let contador = 0;
console.log("Antes:", contador);
contador++;
console.log("Después:", contador);
contador++;
contador++;
console.log("Luego de 2 más:", contador);


// ------------------------------------------------------------
// Ejercicio 9: Comparar dos números usando operadores (>, <, ==)
// ------------------------------------------------------------
let x = 10;
let y = 20;
console.log("¿x > y?", x > y);
console.log("¿x < y?", x < y);
console.log("¿x == y?", x == y);


// ------------------------------------------------------------
// Ejercicio 10: Evaluar si un número es mayor que 10
// ------------------------------------------------------------
let num = 7;
if (num > 10) {
  console.log(num + " es mayor que 10");
} else {
  console.log(num + " NO es mayor que 10");
}


// ------------------------------------------------------------
// Ejercicio 11: Determinar si un número es par o impar
// ------------------------------------------------------------
let n = 14;
if (n % 2 === 0) {
  console.log(n + " es par");
} else {
  console.log(n + " es impar");
}


// ------------------------------------------------------------
// Ejercicio 12: Verificar si una persona es mayor de edad (≥ 18)
// ------------------------------------------------------------
let edadPersona = 17;
if (edadPersona >= 18) {
  console.log("Es mayor de edad");
} else {
  console.log("Es menor de edad");
}


// ------------------------------------------------------------
// Ejercicio 13: Comparar dos números usando if...else
// ------------------------------------------------------------
let p = 45;
let q = 30;
if (p > q) {
  console.log(p + " es mayor que " + q);
} else if (p < q) {
  console.log(p + " es menor que " + q);
} else {
  console.log("Son iguales");
}


// ------------------------------------------------------------
// Ejercicio 14: Clasificar una nota (0–20) como aprobado o desaprobado
// ------------------------------------------------------------
let nota = 13;
if (nota >= 11) {
  console.log("Nota:", nota, "→ APROBADO");
} else {
  console.log("Nota:", nota, "→ DESAPROBADO");
}


// ------------------------------------------------------------
// Ejercicio 15: Usar switch para mostrar el día de la semana
// ------------------------------------------------------------
let dia = 3;
switch (dia) {
  case 1: console.log("Lunes");     break;
  case 2: console.log("Martes");    break;
  case 3: console.log("Miércoles"); break;
  case 4: console.log("Jueves");    break;
  case 5: console.log("Viernes");   break;
  case 6: console.log("Sábado");    break;
  case 7: console.log("Domingo");   break;
  default: console.log("Día inválido");
}


// ------------------------------------------------------------
// Ejercicio 16: Imprimir números del 1 al 10 con for
// ------------------------------------------------------------
for (let i = 1; i <= 10; i++) {
  console.log(i);
}


// ------------------------------------------------------------
// Ejercicio 17: Sumar los números del 1 al 100
// ------------------------------------------------------------
let suma = 0;
for (let i = 1; i <= 100; i++) {
  suma += i;
}
console.log("La suma del 1 al 100 es:", suma);


// ------------------------------------------------------------
// Ejercicio 18: Mostrar la tabla de multiplicar de un número
// ------------------------------------------------------------
let tablaNum = 7;
for (let i = 1; i <= 10; i++) {
  console.log(tablaNum + " x " + i + " = " + (tablaNum * i));
}


// ------------------------------------------------------------
// Ejercicio 19: Contar del 10 al 1 usando while
// ------------------------------------------------------------
let count = 10;
while (count >= 1) {
  console.log(count);
  count--;
}


// ------------------------------------------------------------
// Ejercicio 20: Recorrer un arreglo e imprimir sus elementos
// ------------------------------------------------------------
let frutas = ["manzana", "pera", "uva", "mango", "kiwi"];
for (let i = 0; i < frutas.length; i++) {
  console.log(frutas[i]);
}
