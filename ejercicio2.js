//2. Solicitar al usuario tres números y calcula el promedio
import readline from 'readline'
const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
  });
  
  let numeros = [];
  rl.question('Ingresa la primera nota: ', (nota1) => {
      numeros[0] = parseFloat(nota1);
      rl.question("Ingresa la segunda nota: ", (nota2) => {
          numeros[1] = parseFloat(nota2);
          rl.question("Ingresa la tercera nota: ", (nota3) => {
              numeros[2] = parseFloat(nota3);
              let max = Math.max(numeros[0], numeros[1], numeros[2]); // esto mismo se usara para el ejercicio de temperaturas
              console.log(`La nota más alta es: ${max}`);
              let promedio = (numeros[0] + numeros[1] + numeros[2]) / 3;
              console.log(`El promedio es: ${promedio.toFixed(2)}`);
              rl.close();
          });
      });
  });