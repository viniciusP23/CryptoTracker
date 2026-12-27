const listaCriptomoedas = document.querySelector("#lista-criptomoedas");
const totalCriptoMoedas = document.getElementById("total-criptomoedas");
const url = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=brl&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h"

async function buscarCriptomoedas() {
    const resposta = await fetch(url);

    const criptomoedas = await resposta.json();

    listaCriptomoedas.innerHTML = ""

    const formatarMoeda = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    criptomoedas.forEach((moeda) => {
        let precoFormatado  = formatarMoeda.format(moeda.current_price);
        let variacao = moeda.price_change_percentage_24h ?? 0;
        let variacaoFormatada = variacao.toFixed(2);
        let sinal = Math.sign(variacaoFormatada) === 1 ? "+" : "";
        let corVariacao = Math.sign(variacaoFormatada) > 0 ? "valorizacao" : "desvalorizacao"
        
        let item = `

            <li>
                <div>
                    <img class="img-currency" src="${moeda.image}">
                    <h3>${moeda.name}</h3>
                    <span>${moeda.symbol}</span>
                </div>
                <div> 
                    <p>${precoFormatado}</p>
                    <p class="${corVariacao}">${sinal} ${variacaoFormatada}%</p>
                </div>
            </li>
            
        `
        listaCriptomoedas.innerHTML += item
        totalCriptoMoedas.textContent = criptomoedas.length
        
    });


}

buscarCriptomoedas();