
let soma = 0;
let preco = Number(prompt("fala o preço ai (0 pra sair daqui):"));

while (preco !== 0) {
    soma += preco;
    preco = Number(prompt("Digite mais um preço (0 se já tiver passado todos):"));
}

alert("Cara ficou: R$ " + soma.toFixed(2) + " Beleza?");


