/*
Tienes un array con temperaturas en grados Celsius. Usa map para crear un nuevo 
array con esas mismas temperaturas convertidas a Fahrenheit con la fórmula F = 
C × 9/5 + 32. Muestra ambos arrays. 
*/

let temperaturasCelsius: number[] = [0, 20, 37, 100];
let temperaturasFahrenheit: number[] = temperaturasCelsius.map(c => c * 9 / 5 + 32);

console.log('Temperaturas en Celsius:', temperaturasCelsius);
console.log('Temperaturas en Fahrenheit:', temperaturasFahrenheit);