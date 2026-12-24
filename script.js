const listaCriptomoedas = document.querySelector("#lista-criptomoedas");

listaCriptomoedas.innerHTML = "<li></li>"

const url = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=brl&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h"


async function buscarCriptomoedas() {
    const resposta = await fetch(url)

    const criptomoedas = await resposta.json()

    console.log(criptomoedas[0].name)
    console.log(criptomoedas[0].current_price)


}

buscarCriptomoedas()