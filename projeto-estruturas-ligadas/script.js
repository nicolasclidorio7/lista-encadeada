// Classe que representa cada Nó (Node) da Estrutura Ligada
class Node {
    constructor(value) {
        this.value = value; // Dado armazenado
        this.next = null;   // Ponteiro/Referência para o próximo nó
    }
}

// Classe que gerencia a Lista Simplesmente Encadeada
class LinkedList {
    constructor() {
        this.head = null; // Primeiro nó da lista
        this.size = 0;    // Quantidade de elementos
    }

    // Inserir no início da lista (O(1))
    insertAtStart(value) {
        const newNode = new Node(value);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
    }

    // Inserir no final da lista (O(n))
    insertAtEnd(value) {
        const newNode = new Node(value);
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next !== null) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
    }

    // Remover do início da lista (O(1))
    removeFromStart() {
        if (!this.head) return null;
        const removedValue = this.head.value;
        this.head = this.head.next;
        this.size--;
        return removedValue;
    }

    // Remover do final da lista (O(n))
    removeFromEnd() {
        if (!this.head) return null;
        if (!this.head.next) {
            const removedValue = this.head.value;
            this.head = null;
            this.size--;
            return removedValue;
        }

        let current = this.head;
        let previous = null;
        while (current.next !== null) {
            previous = current;
            current = current.next;
        }
        previous.next = null;
        this.size--;
        return current.value;
    }

    // Buscar índice de um valor (O(n))
    search(value) {
        let current = this.head;
        let index = 0;
        while (current !== null) {
            if (current.value === value) {
                return index;
            }
            current = current.next;
            index++;
        }
        return -1;
    }

    // Limpar toda a lista
    clear() {
        this.head = null;
        this.size = 0;
    }
}

// --- Controle da Interface (DOM) ---
const list = new LinkedList();

// Valores iniciais para demonstração
list.insertAtEnd("10");
list.insertAtEnd("20");
list.insertAtEnd("30");

const inputEl = document.getElementById("nodeValue");
const containerEl = document.getElementById("linkedListContainer");
const statusEl = document.getElementById("statusMessage");
const sizeEl = document.getElementById("listSize");
const headEl = document.getElementById("headValue");

function setStatus(msg, type = "info") {
    statusEl.textContent = msg;
    statusEl.className = "status";
    if (type === "error") statusEl.classList.add("error");
    if (type === "success") statusEl.classList.add("success");
}

function renderList(highlightIndex = -1) {
    containerEl.innerHTML = "";
    sizeEl.textContent = list.size;
    headEl.textContent = list.head ? list.head.value : "null";

    let current = list.head;
    let index = 0;

    while (current !== null) {
        const wrapper = document.createElement("div");
        wrapper.className = "node-wrapper";

        const nodeBox = document.createElement("div");
        nodeBox.className = "node";
        if (index === highlightIndex) {
            nodeBox.classList.add("highlight");
        }

        const dataDiv = document.createElement("div");
        dataDiv.className = "node-data";
        dataDiv.textContent = current.value;

        const nextDiv = document.createElement("div");
        nextDiv.className = "node-next";
        nextDiv.textContent = current.next ? "next" : "null";

        nodeBox.appendChild(dataDiv);
        nodeBox.appendChild(nextDiv);

        const arrow = document.createElement("span");
        arrow.className = "arrow";
        arrow.innerHTML = "&rarr;";

        wrapper.appendChild(nodeBox);
        wrapper.appendChild(arrow);
        containerEl.appendChild(wrapper);

        current = current.next;
        index++;
    }

    // Nó final NULL
    const nullDiv = document.createElement("div");
    nullDiv.className = "null-node";
    nullDiv.textContent = "NULL";
    containerEl.appendChild(nullDiv);
}

// Eventos dos Botões
document.getElementById("btnAddStart").addEventListener("click", () => {
    const val = inputEl.value.trim();
    if (!val) return setStatus("Digite um valor antes de inserir!", "error");
    list.insertAtStart(val);
    inputEl.value = "";
    renderList(0);
    setStatus(`Nó "${val}" inserido no início (novo Head).`, "success");
});

document.getElementById("btnAddEnd").addEventListener("click", () => {
    const val = inputEl.value.trim();
    if (!val) return setStatus("Digite um valor antes de inserir!", "error");
    list.insertAtEnd(val);
    inputEl.value = "";
    renderList(list.size - 1);
    setStatus(`Nó "${val}" inserido no final da lista.`, "success");
});

document.getElementById("btnRemoveStart").addEventListener("click", () => {
    const removed = list.removeFromStart();
    if (removed === null) return setStatus("A lista já está vazia!", "error");
    renderList();
    setStatus(`Nó "${removed}" removido do início.`, "info");
});

document.getElementById("btnRemoveEnd").addEventListener("click", () => {
    const removed = list.removeFromEnd();
    if (removed === null) return setStatus("A lista já está vazia!", "error");
    renderList();
    setStatus(`Nó "${removed}" removido do final.`, "info");
});

document.getElementById("btnSearch").addEventListener("click", () => {
    const val = inputEl.value.trim();
    if (!val) return setStatus("Digite um valor para buscar!", "error");
    const index = list.search(val);
    if (index === -1) {
        renderList();
        setStatus(`Valor "${val}" não encontrado na lista.`, "error");
    } else {
        renderList(index);
        setStatus(`Valor "${val}" encontrado na posição (índice) ${index}!`, "success");
    }
});

document.getElementById("btnClear").addEventListener("click", () => {
    list.clear();
    renderList();
    setStatus("Lista limpa! Head agora aponta para null.", "info");
});

// Permitir apertar Enter para inserir no fim
inputEl.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        document.getElementById("btnAddEnd").click();
    }
});

// Renderização inicial
renderList();
