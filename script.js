function pedir(produto, saborId, tamanhoId) {
      let sabor = document.getElementById(saborId)?.value || "";
      let tamanho = document.getElementById(tamanhoId)?.value || "";

      let numero = "556281641791"; 

      let mensagem = `Olá! Gostaria de fazer um pedido 😊
Produto: ${produto}
Sabor: ${sabor}
Tamanho: ${tamanho}`;

      let url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
      window.open(url, '_blank');
 }
  