type CarroOpcional = {
    modelo?: string, // o ? define que não é obrigatório
    ano?: number 
};

let carroOpcional: CarroOpcional ={ };

let carroTeste: Carro = {
    modelo: 'Fiat Uno',
    ano: 2012
};

function getModeloCarro(carro: Carro): string{
    return carro.modelo;
}

console.log(getModeloCarro(carroTeste).toUpperCase());
