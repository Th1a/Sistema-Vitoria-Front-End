export const SERVICOS_STUDIO = [
  "Alongamento em fibra de vidro natural",
  "Alongamento Encapsulado",
  "Troca de formato",
  "Banho de gel",
  "Banho de gel encapsulado",
  "Banho em fibra de vidro",
  "Esmaltação em gel",
  "Blindagem",
  "Manicures",
  "Spa dos pés"
];

// Simulação do banco de dados em memória (substituir por fetch futuramente)
let clientes = [
  { id: 1, nome: "Ana Clara Silva", telefone: "(31) 99999-1111" },
  { id: 2, nome: "Beatriz Souza", telefone: "(31) 98888-2222" }
];

let agendamentos = [];

export function listarClientes() {
  return clientes;
}

export function buscarClientePorTexto(texto) {
  const termo = texto.trim().toLowerCase();
  return clientes.find(
    c => `${c.nome} - ${c.telefone}`.toLowerCase() === termo ||
         c.nome.toLowerCase() === termo
  ) || null;
}

export function listarAgendamentosAtivosPorData(dataISO) {
  return agendamentos
    .filter(a => a.data === dataISO && a.status !== "cancelado")
    .sort((a, b) => a.hora.localeCompare(b.hora));
}

export function criarAgendamento(dados) {
  const novo = {
    id: Date.now(),
    ...dados,
    status: "confirmado"
  };
  agendamentos.push(novo);
  return novo;
}

export function atualizarAgendamento(id, dados) {
  const index = agendamentos.findIndex(a => String(a.id) === String(id));
  if (index !== -1) {
    agendamentos[index] = {
      ...agendamentos[index],
      ...dados,
      status: "confirmado"
    };
    return agendamentos[index];
  }
  return null;
}

export function excluirAgendamento(id) {
  agendamentos = agendamentos.filter(a => String(a.id) !== String(id));
}