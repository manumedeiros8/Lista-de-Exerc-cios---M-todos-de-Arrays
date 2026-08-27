let produtos = [
    "Maçã",
    "Banana",
    "Laranja",
    "Uva",
    "Manga",
    "Abacaxi"
];

// Verificar se "Uva" existe
let existeUva = produtos.includes("Uva");
console.log("Uva existe?", existeUva);

// Descobrir a posição da "Uva"
let posicaoUva = produtos.indexOf("Uva");
console.log("Posição da Uva:", posicaoUva);

// Criar uma cópia parcial
let copiaParcial = produtos.slice(1, 4);
console.log("Cópia parcial:", copiaParcial);

// Remover "Uva"
produtos.splice(3, 1);
console.log("Lista sem Uva:", produtos);

// Transformar a lista em texto
let listaTexto = produtos.join(", ");
console.log("Lista em texto:", listaTexto);
