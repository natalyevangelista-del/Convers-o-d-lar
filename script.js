function converter() {
    let reais = Number(document.getElementById("reais").value);
    let cotacao = Number(document.getElementById("cotacao").value);

    if (cotacao === 0) {
        document.getElementById("resultado").innerHTML = "Cotação inválida";
        return;
    }

    let dolar = reais / cotacao;

    document.getElementById("resultado").innerHTML =
        "Valor em dólares: $ " + dolar.toFixed(2);
}