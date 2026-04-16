const domingo = 0;
const segunda_feira = 1;
const terca_feira = 2;
const quarta_feira = 3;
const quinta_feira = 4;
const sexta_feira = 5;
const sabado = 6;

const dia = 3;

switch (dia) {
  case domingo:
  case sabado:
    console.log("A loja estará aberta em horário especial");
    break;
  case segunda_feira:
  case terca_feira:
  case quarta_feira:
  case quinta_feira:
  case sexta_feira:
    console.log("A loja estará aberta em horário normal");
    break;
  default:
    console.log("Dia inválido");
    break;
}
