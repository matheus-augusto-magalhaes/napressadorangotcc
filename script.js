let carrinho = [];
let total = 0;

function adicionarAoCarrinho(nome, preco, descricao) {
    // Adiciona o item ao carrinho
    carrinho.push({ nome, preco, descricao });

    // Atualiza a lista no carrinho
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const listaCarrinho = document.getElementById("itensCarrinho");
    const totalCarrinho = document.getElementById("totalCarrinho");

    // Limpar a lista antes de adicionar os itens
    listaCarrinho.innerHTML = '';

    // Adiciona os itens do carrinho
    carrinho.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `${item.nome} - R$ ${item.preco.toFixed(2)} <button onclick="removerDoCarrinho(${index})">Remover</button>`;
        listaCarrinho.appendChild(li);
    });

    // Calcula o total
    total = carrinho.reduce((acc, item) => acc + item.preco, 0);
    totalCarrinho.textContent = total.toFixed(2);
}

function removerDoCarrinho(index) {
    // Remove item do carrinho
    carrinho.splice(index, 1);

    // Atualiza o carrinho
    atualizarCarrinho();
}

function finalizarPedido() {
    if (carrinho.length === 0) {
        alert('O carrinho está vazio!');
        return;
    }
    
    alert(`Pedido finalizado!\nTotal: R$ ${total.toFixed(2)}`);
    carrinho = []; // Limpa o carrinho
    atualizarCarrinho(); // Atualiza a exibição
}

