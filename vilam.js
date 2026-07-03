const conteudo = document.getElementById("conteudo");

async function carregarVilas() {

    conteudo.innerHTML = "<h2>Carregando vilas...</h2>";

    try {

        const resposta = await fetch("https://dattebayo-api.onrender.com/villages");

        const dados = await resposta.json();

        const vilas = dados.villages;

        conteudo.innerHTML = `
            <div class="cards" id="cardsVilas"></div>
        `;

        const cards = document.getElementById("cardsVilas");

        vilas.forEach(vila => {

            cards.innerHTML += `
                <div class="card vila-card">

                    <h2>${vila.name}</h2>
                </div>
            `;

        });

    } catch (erro) {

        conteudo.innerHTML = "<h2>Erro ao carregar as vilas.</h2>";

        console.error(erro);

    }

}

// Carrega automaticamente quando a página abrir
window.onload = carregarVilas;
