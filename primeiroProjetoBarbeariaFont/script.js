let carrinho = [];
let total = 0;

function adicionarCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    total += preco;
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById("listaCarrinho");
    lista.innerHTML = "";

    carrinho.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item.nome + " - R$ " + item.preco.toFixed(2);
        lista.appendChild(li);
    });

    document.getElementById("total").innerText =
        "Total: R$ " + total.toFixed(2);
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
    } else {
        alert("Compra finalizada com sucesso 💈");
        carrinho = [];
        total = 0;
        atualizarCarrinho();
    }
}

function agendar() {
    let nome = document.getElementById("nomeCliente").value;
    let servico = document.getElementById("servico").value;
    let data = document.getElementById("data").value;
    let hora = document.getElementById("hora").value;

    if (nome === "" || servico === "" || data === "" || hora === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let lista = document.getElementById("listaAgendamentos");

    let li = document.createElement("li");
    li.innerText =
        "👤 " + nome +
        " | ✂️ " + servico +
        " | 📅 " + data +
        " | ⏰ " + hora;

    lista.appendChild(li);

    alert("Agendamento realizado com sucesso! 💈");

    // Limpar campos
    document.getElementById("nomeCliente").value = "";
    document.getElementById("servico").value = "";
    document.getElementById("data").value = "";
    document.getElementById("hora").value = "";
}