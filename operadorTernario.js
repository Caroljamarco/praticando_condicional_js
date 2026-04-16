// primeiro é o que vai antes da interrogação -> (avalia se é verdadeiro ou falso)(pode ser condicao ou uma expressao)
// depois o que vai depois da interrogação e -> (é o que vai ser executado se a condição for verdadeira)
//  por último o que vai depois dos dois pontos -> (é o que vai ser executado se a condição for falsa)

const nome = "";
nome ? saudar(nome) : saudar("Visistante");

function saudar(nome) {
  console.log(`Olá, ${nome}!`);
}

//Switch case
//no if else temos que ficar repetindo a variável que estamos comparando,
// no switch case não, ele compara o valor da variável com os casos definidos,
//  e executa o código do caso correspondente.

const avaliacao = 4;
switch (avaliacao) {
  case 5:
    console.log("avaliação ótima");
    break; // o break é importante para evitar que o código continue executando os próximos casos, mesmo que eles não sejam verdadeiros
  case 4:
    console.log("avaliação boa");
    break;
  case 3:
    console.log("avaliação neutra");
    break;
  default: // o default é opcional, ele é executado quando nenhum dos casos anteriores for verdadeiro
    console.log("avaliação baixa");
    break;
}
