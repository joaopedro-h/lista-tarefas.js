const input = document.getElementById("novaTarefa");
const botao = document.getElementById("botaoAdicionar");
const lista = document.getElementById("listaTarefas")

botao.addEventListener("click", adicionarTarefa);

input.addEventListener("keydown", function(event) { /* Adiciona possibilidade ao usuário de adicionar a tarefa apertando a tecla "Enter". */
    if (event.key === "Enter") {
        adicionarTarefa();
    }
});

document.addEventListener("DOMContentLoaded", carregarTarefas); /* Adicionado para carregar a lista de tarefas. */

function adicionarTarefa() {
    
    const textoTarefa = input.value; /* Variável textoTarefa foi criada para receber o valor do input */

    if (textoTarefa === "") {  
        alert("Digite uma tarefa..");
        return;
    }

    const li = document.createElement("li");  /* Criado o elemento "li" que irá ficar dentro do ul denominado como lista de tarefas (listaTarefas). */

    const span = document.createElement("span"); /* Criado o span que irá ficar dentro do "li", onde irá ficar a tarefa digitada pelo usuário. */
    span.textContent = textoTarefa;

    const botaoRemover = document.createElement("button"); /* Criado o botão de remover.*/
    botaoRemover.textContent = "❌";  /* Adiciona ao botao de remover o ícone de X. */

    botaoRemover.addEventListener("click", function () { /* Adicionado a função de remover ao botão de remoção. */
        li.remove();  /* Remove a lista criada. */
        salvarTarefas(); 
    });


    /* appendChild() significa adicionar um elemento dentro de outro elemento. */

    li.appendChild(span); /* span foi adicionado dentro de li. */
    li.appendChild(botaoRemover); /* botaoRemover foi adicionado dentro de li. */
    lista.appendChild(li); /* li foi adicionado dentro lista. (listaTarefas no HTML) */
    salvarTarefas();

    input.value = "";
}

function salvarTarefas() {  /* Função criada para salvar as tarefas do usuário. */
    
    const tarefas = [];  /* Criado uma variável com array para armazenar as tarefas. */

    document.querySelectorAll("#listaTarefas li span").forEach(span => { /* "querySelectorAll" seleciona todos os elementos span que estão dentro de li, e forEach percorre cada elementro encontrado,  para cada span o código dentro de {} é executado.*/
        tarefas.push(span.textContent); /* Aqui é adicionado o texto da tarefa para dentro do array. */

    });
    
    localStorage.setItem("tarefas", JSON.stringify(tarefas)); /*localStorage salva os dados no navegar e JSON.stringify transforma o array em string JSON. */
}

function carregarTarefas() {  /* Função criada para carregar as tarefas salvas do usuário. */
    
    const tarefas = JSON.parse(localStorage.getItem("tarefas")) || []; /* Pega as tarefas salvas no navegar ou se não existir nada salvo cria um array vazio. */
    /*Json.parse transforma o texto para array novamente. */

    tarefas.forEach(tarefa => {  /* Percorre cada item do array e executa o código dentro de {}. */

        const li = document.createElement("li"); /* Cria o "li". */

        const span = document.createElement("span"); /* Cria o "span" que será adicionado dentro de "li" */
        span.textContent = tarefa;
            
        const botaoRemover = document.createElement("button"); /* Cria o "botaoRemover" que será adicionado dentro de "li" */
        botaoRemover.textContent = "❌";  

        botaoRemover.addEventListener("click", function () { /* Toda vez que o botão de remover for clicado a tarefa será excluída. */
            li.remove();  
            salvarTarefas(); 
        });


        li.appendChild(span);  /* span foi adicionado dentro de li. */
        li.appendChild(botaoRemover);  /* botaoRemover foi adicionado dentro de li. */
        lista.appendChild(li);  /* li foi adicionado dentro lista. (listaTarefas no HTML) */

    });
}