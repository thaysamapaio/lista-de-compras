const mensagemListaVazia = document.querySelector(".mensagem-lista-vazia");

function verificarListaVazia(listaDeCompras){
    // Seleciona todos os elements <li> da lista
    // de compras e retorna um array
    const ItemDaLista = listaDeCompras.querySelectorAll("li");
    // Se não houver nenhum <li> na lista (lista vazia)
    if (ItemDaLista.lenght === 0){
        //exibe a mensagem de lista vazia
        mensagemListaVazia.style.display = "block";
    }else{
        // "none" Esconde a mensagem
        mensagemListaVazia.style.display = "none";
    }
}

//Exporta a função para ser usada em outro arquivo js
export default verificarListaVazia;
