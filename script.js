// Seleciona o container onde os cards serão exibidos.
let cardContainer = document.querySelector(".card-container"); 
// Seleciona o campo de input para a busca.
let campobusca = document.querySelector("header input");
// Array para armazenar os dados carregados do arquivo JSON.
let dados = [];

// Função assíncrona para buscar e filtrar os dados.
async function iniciarBusca() {
   // Se os dados ainda não foram carregados, busca do arquivo JSON.
   if (dados.length === 0){
      try {
         let resposta = await fetch("data.json"); 
         dados = await resposta.json();
      } catch (error) {
         console.log("Falha ao buscar dados",error);
         return; // Interrompe a execução se houver erro
      }
   }
   // Obtém o termo de busca do campo de input e converte para minúsculas.
   const termoBusca = campobusca.value.toLowerCase();
   // Filtra os dados com base no termo de busca.
   const dadosFiltrados = dados.filter(dado => 
      // Verifica se o nome ou a descrição do item incluem o termo de busca.
      dado.nome.toLowerCase().includes(termoBusca) || 
      dado.descricao.toLowerCase().includes(termoBusca)
   );

   // Chama a função para renderizar os cards com os dados filtrados.
   renderizarCards(dadosFiltrados);

}

// Função para renderizar os cards na página.
function renderizarCards(dados) {
  // Limpa o container de cards antes de adicionar os novos.
  cardContainer.innerHTML = ""; 
  // Itera sobre cada item dos dados fornecidos.
  for (let dado of dados) {
   // Cria um novo elemento <article> para representar o card.
   let article = document.createElement("article");
   article.classList.add("card");
   // Define o conteúdo HTML do card com os dados do item.
   article.innerHTML = `
   <h2>${dado.nome}</h2>
   <p>${dado.data_criacao}</p>
   <p>${dado.descricao}</p>
   <a href="${dado.link}" target="_blank">Saiba mais</a> 
   `
   // Adiciona o card recém-criado ao container.
   cardContainer.appendChild(article);
  
  }


} 