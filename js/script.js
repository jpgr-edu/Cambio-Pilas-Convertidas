function converter() {
    let valor = Number(document.getElementById("valor").value);
    let origem = document.getElementById("origem").value;
    let destino = document.getElementById("destino").value;

    let resultado = document.getElementById("resultado");
    let lista = document.getElementById("lista");

    lista.innerHTML = "";
    resultado.innerHTML = "";

    if (valor <= 0) {
        resultado.innerHTML = "Informe um valor maior que zero!";
        return;
    }

    if (origem === destino) {
        resultado.innerHTML = "A moeda de origem não pode ser igual à moeda de destino!";
        return;
    }

    const taxas = {
        "BRL-USD": 0.18,
        "BRL-EUR": 0.16,
        "USD-BRL": 5.50,
        "USD-EUR": 0.90,
        "EUR-BRL": 6.10,
        "EUR-USD": 1.10
    };

    let chave = `${origem}-${destino}`;
    let taxa = taxas[chave];

    let convertido = valor * taxa;

    resultado.innerHTML = `${valor} ${origem} = ${convertido.toFixed(2)} ${destino}`;

    for (let i = 1; i <= 10; i++) {
        let linha = i * taxa;
        lista.innerHTML += `<p>${i} ${origem} = ${linha.toFixed(2)} ${destino}</p>`;
    }
}

// ALTERA O FUNDO PELA MOEDA ESCOLHIDA
document.getElementById("origem").addEventListener("change", function () {
    let moeda = this.value;
    let fundo = document.body;

    if (moeda === "BRL") {
        fundo.style.backgroundImage = "url('img/brbrasil.webp')";
    } else if (moeda === "USD") {
        fundo.style.backgroundImage = "url('img/usd.webp')";
    } else if (moeda === "EUR") {
        fundo.style.backgroundImage = "url('img/europeia.jpg')";
    }

    fundo.style.backgroundSize = "cover";
    fundo.style.backgroundRepeat = "no-repeat";
    fundo.style.backgroundPosition = "center";
});
