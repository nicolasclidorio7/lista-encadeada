# Projeto: Lista Simplesmente Encadeada (Linked List)

Um projeto simples e visual desenvolvido com **HTML, CSS e JavaScript puro** para demonstrar o funcionamento de Estruturas de Dados Ligadas na prática.

## Como executar
1. Extraia todos os arquivos desta pasta `.zip`.
2. Dê um duplo clique no arquivo `index.html` para abri-lo em qualquer navegador.

## O que está implementado (`script.js`)
- **`class Node`**: Representa cada elemento com `value` (dado) e `next` (referência para o próximo nó).
- **`class LinkedList`**:
  - `insertAtStart(value)` — Insere um nó no início (`O(1)`).
  - `insertAtEnd(value)` — Percorre até o último nó e insere no fim (`O(n)`).
  - `removeFromStart()` — Remove o nó atual do `head` (`O(1)`).
  - `removeFromEnd()` — Remove o último nó da lista (`O(n)`).
  - `search(value)` — Percorre os ponteiros `next` buscando um valor.
