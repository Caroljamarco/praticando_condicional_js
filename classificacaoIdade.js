/*Se a pessoa tiver menos de 12 anos, ela deve ser classificada como "Infantil".
Se a pessoa tiver 12 anos ou mais, mas menos de 18 anos, ela deve ser classificada como "Juvenil".
Se a pessoa tiver 18 anos ou mais, ela deve ser classificada como "Adulto".
*/
const idade = 18;

if (idade <= 12) {
  console.log("Infantil");
} else if (idade >= 12 && idade < 18) {
  console.log("Juvenil");
} else {
  console.log("Adulto");
}
