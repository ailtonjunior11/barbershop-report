// Array para armazenar os registros dos clientes do dia
let registros = [];

// Seleciona os elementos do HTML que vamos manipular
const form = document.getElementById("registro-form");
const listaClientes = document.getElementById("lista-clientes");
const totalDia = document.getElementById("total-dia");

// Função para atualizar a lista de clientes na tela
function atualizarLista() {
  // Limpa a lista antes de atualizar
  listaClientes.innerHTML = "";
  // Para cada registro, cria um item na lista
  registros.forEach((registro) => {
    const item = document.createElement("li");
    item.textContent = `${registro.cliente} | ${
      registro.servico
    } | R$ ${new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(registro.valor)}`;
    listaClientes.appendChild(item); // Adiciona o item à lista
  });
}

// Função para calcular o total arrecadado no dia
function calcularTotal() {
  // Soma todos os valores dos registros
  const total = registros.reduce((soma, registro) => soma + registro.valor, 0);
  // Atualiza o valor na tela
  totalDia.textContent = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(total);
}

// Adiciona um evento ao formulário para registrar os dados
form.addEventListener("submit", function (event) {
  event.preventDefault(); // Evita que a página recarregue

  // Pega os valores dos campos do formulário
  const cliente = document.getElementById("cliente").value;
  const servico = document.getElementById("servico").value;
  const valor = parseFloat(document.getElementById("valor").value);

  // Cria um objeto com os dados do registro
  const registro = { cliente, servico, valor };

  // Adiciona o registro ao array
  registros.push(registro);

  // Atualiza a lista e o total na tela
  atualizarLista();
  calcularTotal();

  // Limpa os campos do formulário para o próximo registro
  form.reset();
});
