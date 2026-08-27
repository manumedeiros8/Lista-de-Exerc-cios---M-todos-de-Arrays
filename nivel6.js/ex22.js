let playlist = [
    "Shape of You",
    "Blinding Lights",
    "Perfect",
    "Levitating",
    "Believer",
    "Counting Stars",
    "As It Was",
    "Flowers"
];

let musicaProcurada = "Perfect";

// 1. Verificar se uma música está na playlist usando includes()
console.log(`"${musicaProcurada}" está na playlist?`, playlist.includes(musicaProcurada));

// 2. Descobrir a posição usando indexOf()
let posicao = playlist.indexOf(musicaProcurada);
console.log(`Posição de "${musicaProcurada}":`, posicao);

// 3. Criar uma seleção de músicas usando slice() (3 primeiras)
let selecao = playlist.slice(0, 3);
console.log("Seleção (Slice):", selecao);

// 4. Remover uma música usando splice() ("Believer")
let posRemover = playlist.indexOf("Believer");
if (posRemover !== -1) {
    playlist.splice(posRemover, 1);
}

// 5. Ordenar a playlist com sort()
playlist.sort();

// 6. Inverter a playlist com reverse()
playlist.reverse();

// 7. Exibir a playlist final usando join()
console.log("\n--- PLAYLIST FINAL ---");
console.log(playlist.join("\n"));
