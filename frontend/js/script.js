const API_URL = "http://localhost:3000"

const btnCadastrar = document.getElementById("btnCadastrar")
const btnCancelar = document.getElementById("btnCancelar")
const modal = document.getElementById("modalCadastro")
const form = document.getElementById("formDisco")
const lista = document.getElementById("listarDiscos")
const mensagemVazia = document.getElementById("mensagemVazia")

let idEditando = null

btnCadastrar.addEventListener("click", () => {
    idEditando = null
    form.reset()
    modal.showModal()
})
btnCancelar.addEventListener("click", () => {
    modal.close()
})
modal.addEventListener("close", () => {
    idEditando = null
    form.reset()
})

async function carregarProdutos() {
    try {
        const resposta = await fetch(API_URL + '/listar')
        if (!resposta.ok) {
            throw new Error("Falha ao buscar discos")
        }
        const discos = await resposta.json()

        lista.innerHTML = ""

        if (discos.length === 0) {
            mensagemVazia.hidden = false
            return
        }

        mensagemVazia.hidden = true

        discos.forEach(disco => {
            criarCard(disco)
        })
    } catch (erro) {
        console.error("Erro ao carregar produtos: ", erro)
        alert("Não foi possível conectar ao servidor")
    }
}



form.addEventListener("submit", async (evento) => {
    evento.preventDefault()
    if (idEditando !== null) {
        await atualizarProduto(idEditando)
    } else {
        await cadastrarProduto()
    }
})

async function cadastrarProduto() {
    const novoDisco = {
        nome: document.getElementById("nome").value.trim(),
        categoria: document.getElementById("categoria").value.trim(),
        descricao: document.getElementById("descricao").value.trim(),
        marca: document.getElementById("marca").value.trim(),
        preco: Number(document.getElementById("preco").value),
        quantidade: Number(document.getElementById("quantidade").value),
        imagem_url: document.getElementById("imagem_url").value.trim(),
        data_lancamento: document.getElementById("data_lancamento").value.trim(),
        condicao: document.getElementById("condicao").value.trim(),
        destaque: document.getElementById("destaque").checked
    }
    try {
        const resposta = await fetch(API_URL + '/cadastrar', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoDisco)
        })
        if (resposta.ok) {
            form.reset()
            modal.close()
            carregarProtudos()
        } else {
            alert("Erro ao salvar produtos. Verifique DB")
        }
    } catch (erro) {
        console.error("Erro na requisição: ", erro)
        alert("Erro de conexão com o servidor")
    }
}

async function atualizarProduto(id) {
    const produtoAtualizado = {
        nome: document.getElementById("nome").value.trim(),
        categoria: document.getElementById("categoria").value.trim(),
        descricao: document.getElementById("descricao").value.trim(),
        marca: document.getElementById("marca").value.trim(),
        preco: Number(document.getElementById("preco").value),
        quantidade: Number(document.getElementById("quantidade").value),
        imagem_url: document.getElementById("imagem_url").value.trim(),
        data_lancamento: document.getElementById("data_lancamento").value.trim(),
        condicao: document.getElementById("condicao").value.trim(),
        destaque: document.getElementById("destaque").checked
    }
    try {
        const resposta = await fetch(API_URL + `/atualizar/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(produtoAtualizado)
        })
        if (resposta.ok) {
            modal.close()
            carregarProdutos()
        } else {
            alert("Erro ao atualizar produto. Verifique DB")
        }
    } catch (erro) {
        console.error("Erro na requisição: ", erro)
        alert("Erro de conexão com o servidor")
    }
}

async function deletarProduto(id) {
    try {
        const resposta = await fetch(API_URL + `/deletar/${id}`, {
            method: "DELETE"
        })
        if (resposta.ok) {
            carregarProdutos()
        } else {
            alert("Erro ao excluir produto.")
        }
    } catch (erro) {
        console.error("Erro na requisição: ", erro)
        alert("Erro de conexão com o servidor")
    }
}

function criarCard(produto) {
    const { id, nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque, data_cadastro } = produto

    const card = document.createElement("article")
    card.classList.add("card-disco")
    const capa = document.createElement("div")
    capa.classList.add("capa")
    const imagemCapa = document.createElement("img")
    imagemCapa.src = imagem_url
    capa.appendChild(imagemCapa)
    const info = document.createElement("div")
    info.classList.add("info-disco")
    const titulo = document.createElement("h3")
    titulo.textContent = nome
    titulo.classList.add("titulo")
    const nomeCategoria = document.createElement("p")
    nomeCategoria.textContent = "Categoria: " + categoria
    const nomeMarca = document.createElement("p")
    nomeMarca.textContent = "Marca: " + marca
    const valor = document.createElement("strong")
    valor.textContent = preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    valor.classList.add("valor")
    const descricaoProduto = document.createElement("p")
    descricaoDisco.textContent = "Descrição: " + descricao
    const dataLancamento = document.createElement("p")
    dataLancamento.textContent = "Data de Lançamento: " + data_lancamento
    const condicaoProduto = document.createElement("p")
    condicaoDisco.textContent = "Condição: " + condicao
    const destaqueProduto = document.createElement("p")
    destaqueDisco.textContent = "Destaque: " + (destaque ? "Sim" : "Não")
    const quantidadeProduto = document.createElement("p")
    quantidadeDisco.textContent = "Quantidade disponível: " + quantidade
    const datacadastro = document.createElement("p")
    datacadastro.textContent = "Data de Cadastro: " + data_cadastro

    const acoesCard = document.createElement("div")
    acoesCard.classList.add("acoes-card")

    const btnEditar = document.createElement("button")
    btnEditar.type = "button"
    btnEditar.classList.add("btn-editar")
    btnEditar.textContent = "Editar"
    btnEditar.addEventListener("click", () => {
        idEditando = id
        document.getElementById("nome").value = nome
        document.getElementById("categoria").value = categoria
        document.getElementById("marca").value = marca
        document.getElementById("imagem_url").value = imagem_url
        document.getElementById("preco").value = preco
        document.getElementById("quantidade").value = quantidade
        document.getElementById("descricao").value = descricao
        document.getElementById("data_lancamento").value = String(data_lancamento).slice(0, 10)
        document.getElementById("condicao").value = condicao
        document.getElementById("destaque").checked = destaque
        modal.showModal()
    })

    const btnExcluir = document.createElement("button")
    btnExcluir.type = "button"
    btnExcluir.classList.add("btn-excluir")
    btnExcluir.textContent = "Excluir"
    btnExcluir.addEventListener("click", () => deletarDisco(id))

    acoesCard.append(btnEditar, btnExcluir)
    info.append(titulo, nomeCategoria, nomeMarca, descricaoProduto, dataLancamento, condicaoProduto, destaqueProduto, quantidadeProduto, datacadastro, valor)
    card.append(capa, info, acoesCard)
    lista.append(card)
}
carregarDiscos()