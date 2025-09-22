// 1) Três objetos literais representando estudantes
const estudante1 = {
  nome: "Ana",
  cursoId: 1,
  notas: [8.0, 7.5, 9.0],
  mensagem: ""
};

const estudante2 = {
  nome: "Bruno",
  cursoId: 2,
  notas: [6.0, 5.5, 6.5],
  mensagem: ""
};

const estudante3 = {
  nome: "Camila",
  cursoId: 3,
  notas: [4.0, 3.5, 4.5],
  mensagem: ""
};

// 2) Lista de cursos (array de objetos)
const cursos = [
  { id: 1, nome: "Desenvolvimento Web" },
  { id: 2, nome: "Ciência de Dados" },
  { id: 3, nome: "Inteligência Artificial" }
];

// Lista de estudantes (para iterar)
const estudantes = [estudante1, estudante2, estudante3];
// mediaEstudante: recebe um estudante e retorna a média das notas
function mediaEstudante(estudante) {
  // soma diretamente os três elementos do array, sem loops
  const [n1, n2, n3] = estudante.notas;
  return (n1 + n2 + n3) / 3;
}
// estiloAprendizado: função anônima atribuída a uma constante
const estiloAprendizado = function(estudante) {
  const media = mediaEstudante(estudante);
  if (media >= 7) {
    return "Exploradora confiante.";
  } else if (media >= 5 && media < 7) {
    return "Brilha como aprendiz.";
  } else {
    return "Desbravando a programação.";
  }
};
// estiloAprendizadoArrow: versão arrow da função anterior
const estiloAprendizadoArrow = (estudante) => {
  const media = mediaEstudante(estudante);
  return media >= 7 ? "Exploradora confiante."
       : media >= 5 ? "Brilha como aprendiz."
       : "Desbravando a programação.";
};
// função utilitária para obter o nome do curso a partir do cursoId, usando switch
function nomeCursoPorId(id) {
  switch (id) {
    case 1:
      return "Desenvolvimento Web";
    case 2:
      return "Ciência de Dados";
    case 3:
      return "Inteligência Artificial";
    default:
      return "Curso Desconhecido";
  }
}
