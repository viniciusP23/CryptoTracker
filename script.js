const listaCriptomoedas = document.querySelector("#lista-criptomoedas");
const totalCriptoMoedas = document.getElementById("total-criptomoedas");
const precoBitcoin = document.getElementById("preco-bitcoin");
const precoEthereum = document.getElementById("preco-ethereum");
const mensagemErro = document.getElementById("mensagem-erro");
const btnAtualizar = document.getElementById("btn-atualizar");
const pesquisaCripto = document.getElementById("pesquisa-cripto");
const ordenarCripto = document.getElementById("ordenar-cripto");
let criptomoedasDados = [];
let criptomoedasFiltradas = [];
let escolhaOrdenacao = "";


const url = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=brl&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h"

const formatarMoeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

async function buscarCriptomoedas() {
    try {
        listaCriptomoedas.textContent = "Carregando criptomoedas...";
        btnAtualizar.disabled = true;

        const resposta = await fetch(url);
        criptomoedasDados = await resposta.json();

        criptomoedasFiltradas = [...criptomoedasDados];

        if (!resposta.ok) {
            throw new Error("Não foi possível buscar as criptomoedas.");
        }

        listaCriptomoedas.innerHTML = "";
        mensagemErro.textContent = "";

        const bitcoin = criptomoedasDados.find(moeda => moeda.id === "bitcoin");
        const ethereum = criptomoedasDados.find(moeda => moeda.id === "ethereum");


        totalCriptoMoedas.textContent = criptomoedasDados.length;
        precoBitcoin.textContent = formatarMoeda.format(bitcoin.current_price);
        precoEthereum.textContent = formatarMoeda.format(ethereum.current_price);

        renderizarCriptomoedas(criptomoedasDados);

    } catch (error) {
        listaCriptomoedas.innerHTML = "";
        mensagemErro.textContent = "Não foi possível carregar as criptomoedas. Tente novamente.";
        console.log("Ocorreu um erro:", error);
    } finally {
        btnAtualizar.disabled = false;
    }
}

function renderizarCriptomoedas(dados) {
    listaCriptomoedas.innerHTML = "";

    if (dados.length === 0) {
        return listaCriptomoedas.textContent = "Nenhuma criptomoeda encontrada.";
    }

    dados.forEach((moeda) => {
        let precoFormatado = formatarMoeda.format(moeda.current_price);
        let variacao = moeda.price_change_percentage_24h ?? 0;
        let variacaoFormatada = variacao.toFixed(2);
        let sinal = Math.sign(variacaoFormatada) === 1 ? "+" : "";
        let corVariacao = Math.sign(variacaoFormatada) > 0 ? "valorizacao" : "desvalorizacao";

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
        listaCriptomoedas.innerHTML += item;
    });
}

function ordenarCriptomoedas(dados, escolha) {
    const criptomoedasOrdenadas = [...dados];

    if (escolha === "menor") {
        criptomoedasOrdenadas.sort((valorA, valorB) =>
            valorA.current_price - valorB.current_price
        );
    } else if (escolha === "maior") {
        criptomoedasOrdenadas.sort((valorA, valorB) =>
            valorB.current_price - valorA.current_price
        );
    }

    renderizarCriptomoedas(criptomoedasOrdenadas);
}

pesquisaCripto.addEventListener("input", (event) => {
    let textoPesquisa = event.target.value.toLowerCase();

    criptomoedasFiltradas = criptomoedasDados.filter(moeda =>
        moeda.name.toLowerCase().includes(textoPesquisa) ||
        moeda.symbol.toLowerCase().includes(textoPesquisa)
    );

    ordenarCriptomoedas(criptomoedasFiltradas, escolhaOrdenacao);
});

ordenarCripto.addEventListener("change", (event) => {
    escolhaOrdenacao = event.target.value;

    ordenarCriptomoedas(criptomoedasFiltradas, escolhaOrdenacao);
});

btnAtualizar.addEventListener("click", () => {
    buscarCriptomoedas();
});

buscarCriptomoedas();