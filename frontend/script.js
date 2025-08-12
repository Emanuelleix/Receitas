// URL do backend (quando rodar localmente)
const API_BASE = "http://localhost:3000";

/* Inicializações */
document.getElementById('ano').textContent = new Date().getFullYear();

/* Função para montar um card de receita */
function createCard(recipe){
  const div = document.createElement('div');
  div.className = 'card';
  div.innerHTML = `
    <img src="${recipe.image || 'https://via.placeholder.com/800x600?text=Sem+imagem'}" alt="${escapeHtml(recipe.title)}" />
    <div class="card-body">
      <div class="title">${escapeHtml(recipe.title)}</div>
      <div class="desc">${escapeHtml(recipe.short_description || '')}</div>
    </div>
  `;
  div.addEventListener('click', ()=> openRecipe(recipe.id));
  return div;
}

/* Fetch de todas as receitas (ou com query) */
async function fetchRecipes(q){
  try{
    const url = new URL(API_BASE + '/recipes');
    if(q) url.searchParams.set('search', q);
    const res = await fetch(url);
    const data = await res.json();
    return data;
  }catch(err){
    console.error("Erro ao buscar receitas:", err);
    return [];
  }
}

/* Exibir lista */
async function showRecipes(q){
  const cardsEl = document.getElementById('cards');
  cardsEl.innerHTML = '<div class="card placeholder">Carregando...</div>';
  const list = await fetchRecipes(q);
  cardsEl.innerHTML = '';
  if(list.length === 0){
    cardsEl.innerHTML = `<div class="card placeholder"><div class="card-body"><div class="title">Nenhuma receita encontrada</div></div></div>`;
    return;
  }
  list.forEach(r => cardsEl.appendChild(createCard(r)));
}

/* Abrir modal ou página de receita: por enquanto vai alert com id (você pode criar página /modal depois) */
function openRecipe(id){
  // futuramente: abrir uma modal ou página recipe.html?id=...
  window.location.href = `recipe.html?id=${id}`; // placeholder (você pode criar)
}

/* Busca em tempo real */
const searchBar = document.getElementById('searchBar');
let searchTimer = null;
searchBar.addEventListener('input', (e)=>{
  clearTimeout(searchTimer);
  searchTimer = setTimeout(()=> {
    const q = e.target.value.trim();
    showRecipes(q);
  }, 250);
});

/* Util: escapar HTML simples */
function escapeHtml(s){
  if(!s) return '';
  return s.replaceAll('&','&amp;')
          .replaceAll('<','&lt;')
          .replaceAll('>','&gt;')
          .replaceAll('"','&quot;')
          .replaceAll("'","&#039;");
}

/* Carrega ao iniciar */
showRecipes();