//solicitar al usuario tres nombre para guardarlos en un arreglo e imprimirlos por consola

  import readline from 'readline'
const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
  });
    
 const nombres = [];
 rl.question('Ingresa un primer nombre: ', (nombre1) => {
     nombres.push(nombre1);


     rl.question("Ingresa un segundo nombre:", (nombre2) => {
         nombres.push(nombre2);

         rl.question("Ingresa un tercer nombre:", (nombre3) => {
             nombres.push(nombre3);

             console.log("los nombres ingresados son:");

             console.log("primer nombre:", nombres[0]);
             console.log("segundo nombre:", nombres[1]);
             console.log("tercer nombre:",nombres[2]);

             rl.close();
         })
     })
 })

