
const API = "http://localhost:3000/api";

// Função para realizar requisições HTTP
async function requisicao(rota, metodo = "GET", dados = null) {
    const opcoes = {
        method: metodo,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (dados !== null) {
        opcoes.body = JSON.stringify(dados);
    }

    const resposta = await fetch(`${API}/${rota}`, opcoes);

    if (!resposta.ok) {
        throw new Error(`Erro HTTP: ${resposta.status}`);
    }

    const texto = await resposta.text();
    return texto ? JSON.parse(texto) : null;
}

// Exibir mensagens
function mensagem(texto, erro = false) {
    const elemento = document.getElementById("mensagem");
    elemento.textContent = texto;
    elemento.style.color = erro ? "red" : "green";
}

// Executar operações e tratar erros
async function executar(operacao) {
    try {
        await operacao();
    } catch (erro) {
        mensagem(erro.message, true);
    }
}

// Criar botão
function criarBotao(texto, classe, acao) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = texto;
    botao.className = classe;
    botao.onclick = () => executar(acao);
    return botao;
}

// Criar informações de um registro
function adicionarCampo(elemento, texto) {
    const p = document.createElement("p");
    p.textContent = texto;
    elemento.appendChild(p);
}

// ======================================
// MÓDULO TASKS
// ======================================

// GET - Listar tarefas
async function listarTarefas() {
    const tarefas = await requisicao("tasks");
    const lista = document.getElementById("task-list");

    lista.replaceChildren();

    tarefas.forEach(tarefa => {
        const item = document.createElement("div");
        item.className = "item";

        adicionarCampo(item, `ID: ${tarefa.id}`);
        adicionarCampo(item, `Descrição: ${tarefa.descricao}`);
        adicionarCampo(item, `Início: ${tarefa.inicio}`);
        adicionarCampo(item, `Fim: ${tarefa.fim}`);
        adicionarCampo(item, `Status: ${tarefa.status}`);

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        acoes.append(
            criarBotao("Editar", "editar",
                () => editarTarefa(tarefa.id)),
            criarBotao("Alterar status", "status",
                () => alterarStatusTarefa(tarefa.id)),
            criarBotao("Excluir", "excluir",
                () => excluirTarefa(tarefa.id))
        );

        item.appendChild(acoes);
        lista.appendChild(item);
    });
}

// POST - Cadastrar tarefa
document.getElementById("task-form")
    .addEventListener("submit", evento => {
        evento.preventDefault();

        executar(async () => {
            const dados = {
                descricao: document.getElementById("task-descricao").value,
                inicio: Number(document.getElementById("task-inicio").value),
                fim: Number(document.getElementById("task-fim").value)
            };

            await requisicao("tasks", "POST", dados);

            evento.target.reset();
            await listarTarefas();
            mensagem("Tarefa cadastrada com sucesso!");
        });
    });

// PUT - Editar tarefa
async function editarTarefa(id) {
    const tarefa = await requisicao(`tasks/${id}`);

    const descricao = prompt("Nova descrição:", tarefa.descricao);
    if (descricao === null) return;

    const inicio = prompt("Novo início:", tarefa.inicio);
    if (inicio === null) return;

    const fim = prompt("Novo fim:", tarefa.fim);
    if (fim === null) return;

    if (!descricao.trim() || !inicio.trim() || !fim.trim() ||
        !Number.isFinite(Number(inicio)) ||
        !Number.isFinite(Number(fim))) {
        throw new Error("Preencha os campos corretamente.");
    }

    await requisicao(`tasks/${id}`, "PUT", {
        descricao,
        inicio: Number(inicio),
        fim: Number(fim),
        status: tarefa.status
    });

    await listarTarefas();
    mensagem("Tarefa atualizada com sucesso!");
}

// PATCH - Alterar status
async function alterarStatusTarefa(id) {
    const tarefa = await requisicao(`tasks/${id}`);

    const status = tarefa.status === "concluida"
        ? "pendente"
        : "concluida";

    await requisicao(`tasks/${id}`, "PATCH", { status });

    await listarTarefas();
    mensagem("Status da tarefa atualizado!");
}

// DELETE - Excluir tarefa
async function excluirTarefa(id) {
    if (!confirm("Deseja excluir esta tarefa?")) return;

    await requisicao(`tasks/${id}`, "DELETE");

    await listarTarefas();
    mensagem("Tarefa excluída com sucesso!");
}

// ======================================
// MÓDULO PROJECTS
// ======================================

// GET - Listar projetos
async function listarProjetos() {
    const projetos = await requisicao("projects");
    const lista = document.getElementById("project-list");

    lista.replaceChildren();

    projetos.forEach(projeto => {
        const item = document.createElement("div");
        item.className = "item";

        adicionarCampo(item, `ID: ${projeto.id}`);
        adicionarCampo(item, `Nome: ${projeto.nome}`);
        adicionarCampo(item, `Descrição: ${projeto.descricao}`);
        adicionarCampo(item, `Status: ${projeto.status}`);

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        acoes.append(
            criarBotao("Editar", "editar",
                () => editarProjeto(projeto.id)),
            criarBotao("Alterar status", "status",
                () => alterarStatusProjeto(projeto.id)),
            criarBotao("Excluir", "excluir",
                () => excluirProjeto(projeto.id))
        );

        item.appendChild(acoes);
        lista.appendChild(item);
    });
}

// POST - Cadastrar projeto
document.getElementById("project-form")
    .addEventListener("submit", evento => {
        evento.preventDefault();

        executar(async () => {
            const dados = {
                nome: document.getElementById("project-nome").value,
                descricao: document.getElementById("project-descricao").value,
                status: document.getElementById("project-status").value
            };

            await requisicao("projects", "POST", dados);

            evento.target.reset();
            await listarProjetos();
            mensagem("Projeto cadastrado com sucesso!");
        });
    });

// PUT - Editar projeto
async function editarProjeto(id) {
    const projeto = await requisicao(`projects/${id}`);

    const nome = prompt("Novo nome:", projeto.nome);
    if (nome === null) return;

    const descricao = prompt("Nova descrição:", projeto.descricao);
    if (descricao === null) return;

    if (!nome.trim() || !descricao.trim()) {
        throw new Error("Preencha os campos corretamente.");
    }

    await requisicao(`projects/${id}`, "PUT", {
        nome,
        descricao,
        status: projeto.status
    });

    await listarProjetos();
    mensagem("Projeto atualizado com sucesso!");
}

// PATCH - Alterar status
async function alterarStatusProjeto(id) {
    const projeto = await requisicao(`projects/${id}`);

    const status = prompt(
        "Novo status: pendente, em desenvolvimento ou concluido",
        projeto.status
    );

    if (status === null) return;

    if (!["pendente", "em desenvolvimento", "concluido"].includes(status)) {
        throw new Error("Status inválido.");
    }

    await requisicao(`projects/${id}`, "PATCH", { status });

    await listarProjetos();
    mensagem("Status do projeto atualizado!");
}

// DELETE - Excluir projeto
async function excluirProjeto(id) {
    if (!confirm("Deseja excluir este projeto?")) return;

    await requisicao(`projects/${id}`, "DELETE");

    await listarProjetos();
    mensagem("Projeto excluído com sucesso!");
}

// Botões de atualização
document.getElementById("atualizar-tarefas")
    .addEventListener("click", () => executar(listarTarefas));

document.getElementById("atualizar-projetos")
    .addEventListener("click", () => executar(listarProjetos));

// Carregar os registros ao abrir a página
executar(listarTarefas);
executar(listarProjetos);
