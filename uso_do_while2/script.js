
let soma = 0;
let contador = 0;
let nota = Number(prompt("Digite uma nota (negativo para sair):"));
while (nota >= 0) {
    if (nota <= 10) {
        soma += nota;
        contador++;
    } else {
        alert("Digite uma nota válida entre 0 e 10.");
    }
    nota = Number(prompt("Digite outra nota (negativo para sair):"));
}
if (contador > 0) {
    alert("Média: " + (soma / contador).toFixed(2));
} else {
    alert("Nenhuma nota válida foi digitada.");
}



