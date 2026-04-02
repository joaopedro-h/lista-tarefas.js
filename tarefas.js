const input = document.getElementById("novaTarefa");
const botao = document.getElementById("botaoAdicionar");
const lista = document.getElementById("listaTarefas")

botao.addEventListener("click", adicionarTarefa);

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
    });

    
    /* appendChild() significa adicionar um elemento dentro de outro elemento. */

    li.appendChild(span); /* span foi adicionado dentro de li. */
    li.appendChild(botaoRemover); /* botaoRemover foi adicionado dentro de li. */
    lista.appendChild(li); /* li foi adicionado dentro lista. (listaTarefas no HTML) */

    input.value = "";
}
