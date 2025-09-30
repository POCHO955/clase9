//3. Solicita al usuario las temperaturas de tres días y muestra cuál fue la más alta
    import readline from 'readline'
const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
  });

    let temperaturas = [];
    rl.question('Ingresa la temperatura del primer día: ', (temp1) => {
        temperaturas[0] = parseFloat(temp1);
        rl.question("Ingresa la temperatura del segundo día: ", (temp2) => {
            temperaturas[1] = parseFloat(temp2);
            rl.question("Ingresa la temperatura del tercer día: ", (temp3) => {
                temperaturas[2] = parseFloat(temp3);
                let max = Math.max(temperaturas[0], temperaturas[1], temperaturas[2]);
                console.log(`La temperatura más alta es: ${max}`);
                rl.close();
            });
        });
    });
