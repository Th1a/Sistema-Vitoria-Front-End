import { HORARIOS_ATENDIMENTO, gerarEstruturaMes } from "./calendario.js";
import { SERVICOS_STUDIO, listarClientes, listarAgendamentosAtivosPorData } from "./agendamento.js";

export function inicializarSelectsEDatalist() {
  const selectServico = document.getElementById("selectServico");
  if (selectServico) {
    selectServico.innerHTML = '<option value="" disabled selected>ESCOLHA O SERVIÇO</option>';
    SERVICOS_STUDIO.forEach(servico => {
      const opt = document.createElement("option");
      opt.value = servico;
      opt.textContent = servico;
      selectServico.appendChild(opt);
    });
  }

  const datalist = document.getElementById("listaClientes");
  if (datalist) {
    datalist.innerHTML = "";
    listarClientes().forEach(c => {
      const opt = document.createElement("option");
      opt.value = `${c.nome} - ${c.telefone}`;
      datalist.appendChild(opt);
    });
  }
}

export function renderizarCalendario(dataAtual) {
  const gridDias = document.getElementById("gridDias");
  const mesAnoTitulo = document.getElementById("mesAnoTitulo");
  gridDias.innerHTML = "";

  const ano = dataAtual.getFullYear();
  const mes = dataAtual.getMonth();
  const nomeMesAno = dataAtual.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  mesAnoTitulo.textContent = nomeMesAno.replace(" de ", " ");

  const { primeiroDiaSemana, dias } = gerarEstruturaMes(ano, mes);

  for (let i = 0; i < primeiroDiaSemana; i++) {
    const vazio = document.createElement("div");
    vazio.className = "dia-celula vazio";
    gridDias.appendChild(vazio);
  }

  dias.forEach(({ dia, dataISO, nomeFeriado, desabilitado }) => {
    const btnDia = document.createElement("button");
    btnDia.type = "button";
    btnDia.className = "dia-celula";

    if (nomeFeriado) {
      btnDia.classList.add("feriado");
      btnDia.title = `Feriado: ${nomeFeriado}`;
    }

    if (desabilitado) {
      btnDia.disabled = true;
    }

    const spanNum = document.createElement("span");
    spanNum.className = "dia-numero";
    spanNum.textContent = dia;
    btnDia.appendChild(spanNum);

    if (nomeFeriado) {
      const tagFeriado = document.createElement("span");
      tagFeriado.className = "feriado-tag";
      tagFeriado.textContent = nomeFeriado;
      btnDia.appendChild(tagFeriado);
    }

    const agsDoDia = listarAgendamentosAtivosPorData(dataISO);
    if (agsDoDia.length > 0) {
      const badge = document.createElement("span");
      badge.className = "qtd-badge";
      badge.textContent = `${agsDoDia.length} agend.`;
      btnDia.appendChild(badge);
    }

    btnDia.addEventListener("click", () => {
      abrirModalDia(dataISO, dia, nomeMesAno, nomeFeriado);
    });

    gridDias.appendChild(btnDia);
  });
}

export function abrirModalDia(dataISO, dia, nomeMesAno, nomeFeriado) {
  const modalDia = document.getElementById("modalDia");
  const tituloModal = document.getElementById("tituloModalDia");
  const listaHorarios = document.getElementById("listaHorarios");
  const inputCliente = document.getElementById("inputCliente");
  const selectHora = document.getElementById("selectHora");
  const selectServico = document.getElementById("selectServico");
  const inputDataISO = document.getElementById("dataSelecionadaISO");
  const inputId = document.getElementById("agendamentoIdSelecionado");

  tituloModal.textContent = nomeFeriado
    ? `Dia ${dia} de ${nomeMesAno} (${nomeFeriado})`
    : `Dia ${dia} de ${nomeMesAno}`;

  inputDataISO.value = dataISO;
  limparCamposFormulario();

  const agsDoDia = listarAgendamentosAtivosPorData(dataISO);

  listaHorarios.innerHTML = "";
  agsDoDia.forEach(ag => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "item-agenda";
    item.innerHTML = `
      <span>
        <strong class="item-hora">${ag.hora}</strong> 
        <strong>${ag.clienteNome}</strong> &bull; ${ag.servico}
      </span>
      <span class="status-tag status-${ag.status}">${ag.status.toUpperCase()}</span>
    `;

    item.addEventListener("click", () => {
      inputId.value = ag.id;
      inputCliente.value = ag.clienteNome;
      selectHora.value = ag.hora;
      selectServico.value = ag.servico;
      definirCamposTravados(true);
    });

    listaHorarios.appendChild(item);
  });

  const horasOcupadas = agsDoDia.map(a => a.hora);
  selectHora.innerHTML = '<option value="" disabled selected>DE 08 AS 17</option>';

  HORARIOS_ATENDIMENTO.forEach(hora => {
    const opt = document.createElement("option");
    opt.value = hora;
    const ocupado = horasOcupadas.includes(hora);
    opt.textContent = ocupado ? `${hora} (Ocupado)` : hora;
    selectHora.appendChild(opt);
  });

  modalDia.classList.add("aberto");
}

export function fecharModal(idModal) {
  document.getElementById(idModal)?.classList.remove("aberto");
}

export function definirCamposTravados(travado) {
  document.getElementById("inputCliente").disabled = travado;
  document.getElementById("selectHora").disabled = travado;
  document.getElementById("selectServico").disabled = travado;
}

export function limparCamposFormulario() {
  document.getElementById("agendamentoIdSelecionado").value = "";
  document.getElementById("inputCliente").value = "";
  document.getElementById("selectHora").value = "";
  document.getElementById("selectServico").value = "";
  definirCamposTravados(false);
}