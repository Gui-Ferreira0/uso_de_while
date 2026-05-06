let saldo = 1000;
while (saldo > 0) {
    alert("Se tem: R$ " + saldo.toFixed(2) + " de saldo");
    let saque = parseFloat(prompt("Digite o valor do saque: "));
    if (isNaN(saque) || saque <= 0) {
        alert("Digita um valor válido mano ");
        continue;
    }
    while (saque > saldo) {
        saque = parseFloat(prompt("Saldo insuficiente pobre, Digite um novo valor: "));
    }
    saldo -= saque;
    alert("Saque realizado com sucesso meu mano");
}
alert("Saldo zerado ou negativo, lhe falta grana. Encerrando...");