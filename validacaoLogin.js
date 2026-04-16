function saudar(mensagem) {
  console.log(mensagem);
}

const usuario = "admin";
usuario ? saudar("Bem-vindo, admin!") : console.log("Acesso negado");
