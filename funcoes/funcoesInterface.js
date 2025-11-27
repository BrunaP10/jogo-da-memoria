// Funcão para mostrar o tabuleiro no console

export function mostrarTabuleiro(tabuleiro, reveladas) { // Mostrar o tabuleiro no console
  console.log("\n== TABULEIRO ==\n");

  for (let linha = 0; linha < tabuleiro.length; linha += 4) { // Percorre as 4 linhas
    let textoLinha = "";

    for (let coluna = linha; coluna < linha + 4; coluna++) { // Percorre as 4 colunas

      if (reveladas[coluna]) { // Se a carta estiver revelada
        textoLinha += `[${tabuleiro[coluna]}] `.padEnd(6); // Mostra o emoji
      } else {
        textoLinha += `[${coluna + 1}] `.padEnd(6); // Mostra o número da posição
      }
    }

    console.log(textoLinha);
  }

  console.log("\nEscolha um número de 1 a 16:");
}

export const mensagemParEncontrado = "Par encontrado! 🎉";
export const mensagemErro = "Não é um par. Tente novamente! ❌";
export const mensagemInvalida = "Entrada inválida. Por favor, escolha números entre 1 e 16 que ainda não foram revelados. ⚠️";
export const mensagemVitoria = "Parabéns! Você venceu o jogo! 🏆";
export const mensagemDerrota = "Você cometeu 5 erros seguidos. Game Over! 💀";