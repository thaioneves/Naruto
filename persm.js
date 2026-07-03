const conteudo = document.getElementById("conteudo");

let paginaAtual = 1;

// Botão da página Personagens
window.onload = iniciarLista;

async function iniciarLista() {

    paginaAtual = 1;

    conteudo.innerHTML = `
        <div class="cards"></div>

        <div style="text-align:center; margin:30px;">
            <button id="carregarMais">Carregar mais</button>
        </div>
    `;

    document
        .getElementById("carregarMais")
        .addEventListener("click", carregarMais);

    carregarMais();
}

async function carregarMais() {

    const botao = document.getElementById("carregarMais");

    botao.disabled = true;
    botao.textContent = "Carregando...";

    try {

        const resposta = await fetch(
            `https://dattebayo-api.onrender.com/characters?page=${paginaAtual}`
        );

        const dados = await resposta.json();

        const cards = document.querySelector(".cards");

        if (!dados.characters || dados.characters.length === 0) {
            botao.textContent = "Todos os personagens foram carregados";
            botao.disabled = true;
            return;
        }

        dados.characters.forEach(personagem => {

            cards.innerHTML += `
                <div class="card">

                    <img
                        src="${personagem.images[0] || 'https://placehold.co/300x400?text=Sem+Imagem'}"
                        alt="${personagem.name} "
                    >

                    <h3>${personagem.name}</h3>

                    <p><strong>ID:</strong> ${personagem.id}</p>
                    <p><strong>Clã:</strong> ${personagem.personal.clan}</p>
                    <p><strong>Debut:</strong> ${personagem.debut.manga}</p>

                </div>
            `;
        });

        paginaAtual++;

        botao.disabled = false;
        botao.textContent = "Carregar mais";

    } catch (erro) {

        console.error(erro);

        botao.textContent = "Erro ao carregar";
    }
}