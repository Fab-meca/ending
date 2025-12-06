const formCep = document.getElementById("formCep");

if (formCep) {
    formCep.addEventListener("submit", async (e) => {
        e.preventDefault();

        const cep = document.getElementById("campoCep").value;
        const div = document.getElementById("resultadoCep");

        try {
            const r = await fetch(`https://brasilapi.com.br/api/cep/v1/${cep}`);

            if (!r.ok) {
                throw new Error("CEP inválido ou não encontrado.");
            }

            const dados = await r.json();

            div.innerHTML = `
                Rua: ${dados.street}<br>
                Bairro: ${dados.neighborhood}<br>
                Cidade: ${dados.city}<br>
                Estado: ${dados.state}
            `;
        } catch (erro) {
            div.innerHTML = "Erro: " + erro.message;
        }
    });
}

async function carregarSWAPI() {
    const div = document.getElementById("swapi");
    try {
        const r = await fetch("https://swapi.dev/api/people/1/");
        if (!r.ok) throw new Error();
        const dados = await r.json();
        div.innerHTML = `Nome: ${dados.name}`;
    } catch {
        div.innerHTML = "Erro ao carregar.";
    }
}

async function carregarJSON() {
    const div = document.getElementById("json");
    try {
        const r = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        if (!r.ok) throw new Error();
        const dados = await r.json();
        div.innerHTML = `
            Título: ${dados.title}<br>
            Conteúdo: ${dados.body}
        `;
    } catch {
        div.innerHTML = "Erro ao carregar.";
    }
}

async function carregarFIPE() {
    const div = document.getElementById("fipe");
    try {
        const r = await fetch("https://parallelum.com.br/fipe/api/v1/carros/marcas");
        if (!r.ok) throw new Error();
        const marcas = await r.json();

        div.innerHTML = marcas.slice(0, 5).map(m => m.nome).join("<br>");
    } catch {
        div.innerHTML = "Erro ao carregar.";
    }
}

if (document.getElementById("swapi")) {
    carregarSWAPI();
    carregarJSON();
    carregarFIPE();
}
