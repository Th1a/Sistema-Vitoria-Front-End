export const BLOQUEAR_FERIADOS = false; // Mude para true se quiser desabilitar o clique no feriado

export const FERIADOS_FIXOS = {
  "01-01": "Confraternização Universal",
  "04-21": "Tiradentes",
  "05-01": "Dia do Trabalho",
  "09-07": "Independência do Brasil",
  "10-12": "N. Sra. Aparecida",
  "11-02": "Finados",
  "11-15": "Proclamação da República",
  "11-20": "Consciência Negra",
  "12-25": "Natal"
};

export const FERIADOS_MOVEIS = {
  "2027-02-08": "Carnaval (Segunda)",
  "2027-02-09": "Carnaval (Terça)",
  "2027-02-10": "Quarta-feira de Cinzas",
  "2027-03-26": "Sexta-feira Santa",
  "2027-03-28": "Páscoa",
  "2027-05-27": "Corpus Christi"
};

export const HORARIOS_ATENDIMENTO = [
  "08:00", "09:00", "10:00", "11:00", "12:00",
  "13:00", "14:00", "15:00", "16:00", "17:00"
];

export function obterFeriado(ano, mes, dia) {
  const mesStr = String(mes + 1).padStart(2, "0");
  const diaStr = String(dia).padStart(2, "0");

  const chaveFixa = `${mesStr}-${diaStr}`;
  const chaveCompleta = `${ano}-${mesStr}-${diaStr}`;

  return FERIADOS_MOVEIS[chaveCompleta] || FERIADOS_FIXOS[chaveFixa] || null;
}

export function gerarEstruturaMes(ano, mes) {
  const primeiroDiaSemana = new Date(ano, mes, 1).getDay();
  const totalDiasMes = new Date(ano, mes + 1, 0).getDate();
  const dias = [];

  for (let dia = 1; dia <= totalDiasMes; dia++) {
    const dataObj = new Date(ano, mes, dia);
    const diaSemana = dataObj.getDay();
    const isFechadoSemana = diaSemana === 0 || diaSemana === 1;
    const nomeFeriado = obterFeriado(ano, mes, dia);
    const dataISO = `${ano}-${String(mes + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;

    dias.push({
      dia,
      dataISO,
      nomeFeriado,
      desabilitado: isFechadoSemana || (Boolean(nomeFeriado) && BLOQUEAR_FERIADOS)
    });
  }

  return { primeiroDiaSemana, dias };
}