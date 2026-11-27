# 🚀 Milhão Cósmico

## Descrição
Jogo de perguntas e respostas inspirado no Show do Milhão. São 10 perguntas com prêmios fictícios até R$ 1.000.000. Quem erra perde o prêmio; quem para leva o que acumulou.

## Tema e tecnologias
- Tema: espaço, ciência e natureza
- Tecnologias: HTML, CSS e JavaScript

## Etapas de desenvolvimento
1. Planejamento do nome, tema, cores e telas
2. Criação do HTML e do CSS
3. Consumo da API e lógica do jogo
4. Testes
5. Publicação no GitHub Pages

## API utilizada
[Open Trivia DB](https://opentdb.com/), usada para obter as perguntas e alternativas (em inglês).

### Como a API é consultada e como os dados são usados
1. Ao clicar em "Começar", a função `buscarPerguntas()` usa `fetch()` com `async` e `await`.
2. A resposta é convertida com `resposta.json()`.
3. De cada item são usados `question`, `correct_answer` e `incorrect_answers`.
4. Os textos são decodificados com `decodeURIComponent()` e as alternativas são embaralhadas.
5. O jogo mostra a pergunta, compara o clique com a resposta correta e atualiza o prêmio.

## Como o jogo funciona
Tela inicial, depois as perguntas e, no fim, o resultado com acertos e prêmio.

## Uso de Inteligência Artificial
- Ferramenta: Claude (Anthropic)
- Principais prompts:
  - Envio dos vídeos com os enunciados das atividades
  - "Tem como vc me mandar os códigos e as partes de cada"
- Contribuição: explicou a atividade e gerou a primeira versão do HTML, CSS, JavaScript e deste README.
- Minhas alterações: (ESCREVA o que você mudou ou testou)

## Como executar
Baixe os arquivos, deixe todos na mesma pasta e abra o `index.html` no navegador (precisa de internet).

## Link do jogo publicado
https://matheusryuta.github.io/milhao-cosmico/
