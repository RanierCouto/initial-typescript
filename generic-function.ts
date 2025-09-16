function toJSON(object: any){
    return JSON.stringify(object);
}

function fromJSON<T>(jsonText: string){
    return JSON.parse(jsonText) as T;
}

const carroTeste2: Carro = {
    modelo: 'Fusca',
    ano: 1980
}

const carroJSON: string = '{"modelo":"Fusca", "ano":1980}';

console.log(toJSON(carroTeste2));
// Acessar os objetos dentro do JSON passando o tipo Carro e a função recebe um tipo genérico
console.log(fromJSON<Carro>(carroJSON).ano); 