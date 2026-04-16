//Op condicional e switch case

//verificar se estudante recebera bonus na nota
//estudante recebem bonus se a nota for 8 ou acima e se tiverem no maximo 2 faltas.

const nome = "Carol";
const nota = 8;
const faltas = 2;

const recebeBonus =
  nota >= 8 && faltas <= 2
    ? `${nome} recebe bonus`
    : `${nome} não recebe bonus`;

console.log(recebeBonus);

// criar um fluxo que identifica o tipo de pessoa usuária e comunica de acordo.
// ex: pessoa usuária free tem acesso limitado ao app
//     pessoa usuária premium tem acesso a todas as funções
//     pessoa usuária super premium tem acesso total e bônus especiais

user = "premium";
switch (user) {
  case "free":
    console.logo("Acesso limitado ao app");
    break;
  case "premium":
    console.log("Tem acesso a todas as funções");
    break;
  case "super premium":
    console.log("Tem acesso total e bônus especiais");
    break;
  default:
    console.log("Tipo de usuário desconhecido");
}
