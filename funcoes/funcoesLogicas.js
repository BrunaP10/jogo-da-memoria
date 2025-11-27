// Funções principais do jogo da memória
 
// Função para embaralhar um array
export function embaralhar(array) { 
  for (let i = array.length - 1; i > 0; i--) { // Percorrer de trás para frente
    const numAleatorio = Math.floor(Math.random() * (i + 1)); // Gerar índice aleatório
    [array[i], array[numAleatorio]] = [array[numAleatorio], array[i]]; // Trocar elementos
  }
  return array; 
}

// Criar tabuleiro com pares embaralhados
export function criarTabuleiro(colecaoEmojis) { 
  const selecionados = colecaoEmojis.slice(0, 8); 
  const pares = [...selecionados, ...selecionados]; // duplicar -- Criar pares
  return embaralhar(pares); 
}

// Verificar se duas posições formam um par
export function verificarPar(tabuleiro, pos1, pos2) { 
  return tabuleiro[pos1] === tabuleiro[pos2]; // Comparar os emojis nas posições
}

// Verificar se todas as cartas foram reveladas
export function verificarVitoria(reveladas) { 
  return !reveladas.includes(false); // Retorna true se não houver mais cartas falsas (não reveladas)
}

// Verificar se o jogador cometeu 5 erros seguidos
export function verificarDerrota(errosSeguidos) { 
  return errosSeguidos >= 5; // Retorna true se os erros seguidos forem 5 ou mais
}
