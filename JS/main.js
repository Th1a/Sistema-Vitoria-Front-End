import {
  buscarClientePorTexto,
  criarAgendamento,
  atualizarAgendamento,
  excluirAgendamento
} from "./agendamento.js";

import {
  inicializarSelectsEDatalist,
  renderizarCalendario,
  fecharModal,
  definirCamposTravados,
  limparCamposFormulario
} from "./telaManipularAgendamento.js";

let dataAtual = new Date(2026, 11, 1); // Dezembro 2026

// Navegação do calendário
document.getElementById("btnMesAnterior").addEventListener("click", () => {
  dataAtual.setMonth(dataAtual.getMonth() - 1);
  renderizarCalendario(dataAtual);
});

document.getElementById("btnMesProximo").addEventListener("click", () => {
  dataAtual.setMonth(dataAtual.getMonth() + 1);
  renderizarCalendario(dataAtual);
});

// Botão CONFIRMAR (Salvar novo ou atualizar existente)
document.getElementById("formAgendamentoDia").addEventListener("submit", (e) => {
  e.preventDefault();

  const dataISO = document.getElementById("dataSelecionadaISO").value;
  const idExistente = document.getElementById("agendamentoIdSelecionado").value;
  const clienteTexto = document.getElementById("inputCliente").value.trim();
  const hora = document.getElementById("selectHora").value;
  const servico = document.getElementById("selectServico").value;

  if (!clienteTexto || !hora || !servico) {
    alert("Preencha a cliente, o horário e o serviço antes de confirmar.");
    return;
  }

  const clienteEncontrado = buscarClientePorTexto(clienteTexto);

  const payload = {
    data: dataISO,
    hora,
    servico,
    clienteId: clienteEncontrado ? clienteEncontrado.id : null,
    clienteNome: clienteEncontrado ? clienteEncontrado.nome : clienteTexto
  };

  if (idExistente) {
    atualizarAgendamento(idExistente, payload);
  } else {
    criarAgendamento(payload);
  }

  renderizarCalendario(dataAtual);
  fecharModal("modalDia");
});

// Botão MODIFICAR
document.getElementById("btnModificarDia").addEventListener("click", () => {
  definirCamposTravados(false);
  document.getElementById("inputCliente").focus();
});

// Botão APAGAR
document.getElementById("btnApagarDia").addEventListener("click", () => {
  const idExistente = document.getElementById("agendamentoIdSelecionado").value;

  if (idExistente) {
    excluirAgendamento(idExistente);
    renderizarCalendario(dataAtual);
    fecharModal("modalDia");
  } else {
    limparCamposFormulario();
  }
});

// Fechar modais
document.querySelectorAll("[data-fechar]").forEach(btn => {
  btn.addEventListener("click", () => fecharModal(btn.dataset.fechar));
});

// Inicialização da página
inicializarSelectsEDatalist();
renderizarCalendario(dataAtual);