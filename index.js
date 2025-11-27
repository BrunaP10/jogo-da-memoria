import readlineSync from "readline-sync";

import colecaoEmojis from "./dados/colecaoEmojis.js";
import { 
    criarTabuleiro, 
    verificarPar, 
    verificarVitoria, 
    verificarDerrota 
} from "./funcoes/funcoesLogicas.js";

import { 
    mostrarTabuleiro,
    mensagemParEncontrado,
    mensagemErro,
    mensagemInvalida,
    mensagemVitoria,
    mensagemDerrota
} from "./funcoes/funcoesInterface.js";


const tabuleiro = criarTabuleiro(colecaoEmojis); // Criar tabuleiro embaralhado
const reveladas = Array(tabuleiro.length).fill(false); // Array para controlar cartas reveladas 

let errosSeguidos = 0; 



// Loop principal do jogo
while (true) {
    console.clear(); 
    mostrarTabuleiro(tabuleiro, reveladas);    

    // --- Primeira escolha ---
    const entrada1 = Number(readlineSync.question("Primeira escolha: ")) - 1; 
    if (!entradaValida(entrada1)) {
        console.log(mensagemInvalida);
        readlineSync.question("Pressione Enter para continuar...");
        continue;
    }

    reveladas[entrada1] = true;
    console.clear();
    mostrarTabuleiro(tabuleiro, reveladas);

    // --- Segunda escolha ---
    const entrada2 = Number(readlineSync.question("Segunda escolha: ")) - 1;
    if (!entradaValida(entrada2) || entrada1 === entrada2) {
        console.log(mensagemInvalida);
        reveladas[entrada1] = false;
        readlineSync.question("Pressione Enter para continuar...");
        continue;
    }

    reveladas[entrada2] = true;
    console.clear();
    mostrarTabuleiro(tabuleiro, reveladas);

    // --- Verificação de par ---
    if (verificarPar(tabuleiro, entrada1, entrada2)) {
        console.log(mensagemParEncontrado);
        errosSeguidos = 0;
    } else {
        console.log(mensagemErro);
        errosSeguidos++;

        // Esconde novamente se não for par
        reveladas[entrada1] = false;
        reveladas[entrada2] = false;
    }

    // Pausa para o jogador ver o resultado antes de limpar a tela
    readlineSync.question("Pressione Enter para continuar...");

    // --- Verifica vitória ou derrota ---
    if (verificarVitoria(reveladas)) {
        console.clear();
        mostrarTabuleiro(tabuleiro, reveladas);
        console.log(mensagemVitoria);
        break;
    }
    if (verificarDerrota(errosSeguidos)) {
        console.clear();
        mostrarTabuleiro(tabuleiro, reveladas);
        console.log(mensagemDerrota);
        break;
    }
}

function entradaValida(entrada) { // Função para validar entrada do jogador
    return (
        Number.isInteger(entrada) && // Verificar se é um número inteiro
        entrada >= 0 && // Verificar se está no intervalo
        entrada < tabuleiro.length && // Verificar se está no intervalo
        !reveladas[entrada] // Verificar se a carta ainda não foi revelada
    );
}
