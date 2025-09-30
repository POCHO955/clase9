const numeros=[10,20,30,40,50];

console.table(numeros);

const meses=new Array('marzo','septiembre','noviembre');

console.table(meses);

const deTodo= ['que tal',20,null,true,{nombre:'juan',trabajo:'programador'},[1,2,3]];
console.log(deTodo[5][1]);

//Modificamos los valores de un arreglo
numeros[1]=80;
console.log(numeros);

meses.push('abril');
console.log(meses);

meses.pop();
console.log(meses);

meses.shift();
console.log(meses);

meses.unshift("enero");
console.log(meses);

for(i=0; i<meses.length;i++){
    console.log(meses[i]);
}


numeros.splice(2,0,100);
console.log(numeros);

//Imprimir el primer y el ultimo día de la semana
const días = ["lunes","martes","miercoles","jueves","viernes","sabado","domingo"];  
let primer = días[0];
let ultimo = días[días.length -1];

console.log(ultimo);
console.log(primer);
