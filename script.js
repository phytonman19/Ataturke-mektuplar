const lettersEl = document.getElementById('letters');
const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearBtn');
const titleInput = document.getElementById('letterTitle');
const textInput = document.getElementById('letterText');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');
const STORAGE_KEY = 'ataturk_letters_v1';

function loadLetters(){
  let raw = localStorage.getItem(STORAGE_KEY);
  if(!raw) return [];
  try{ return JSON.parse(raw) }catch(e){ return [] }
}

function saveLetters(arr){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}

function createCard(letter,index){
  const card = document.createElement('article');
  card.className = 'card frame';
  card.tabIndex = 0;
  card.dataset.index = index;

  const badge = document.createElement('div');
  badge.className = 'badge';
  badge.textContent = index + 1;

  const h = document.createElement('div');
  h.className = 'title';
  h.textContent = letter.title || ('Mektup ' + (index+1));

  const s = document.createElement('div');
  s.className = 'snippet';
  s.textContent = letter.text ? letter.text.replace(/\s+/g,' ').trim().slice(0,180) : '';

  card.appendChild(badge);
  card.appendChild(h);
  card.appendChild(s);

  function open(){
    modal.setAttribute('aria-hidden','false');
    modalTitle.textContent = letter.title || ('Mektup ' + (index+1));
    modalBody.textContent = letter.text || '';
    document.body.style.overflow = 'hidden';
  }
  card.addEventListener('click', open);
  card.addEventListener('keydown', (e)=>{ if(e.key==='Enter'||e.key===' ') open(); });

  return card;
}

function render(){
  lettersEl.innerHTML = '';
  const arr = loadLetters();
  if(arr.length===0){
    lettersEl.innerHTML = '<p class="hint" style="grid-column:1/-1">Henüz mektup yok. Sağdaki alana metninizi yapıştırıp "Mektubu Ekle" diyebilirsiniz.</p>';
    return;
  }
  arr.forEach((l,i)=>{lettersEl.appendChild(createCard(l,i));});
}

addBtn.addEventListener('click',()=>{
  const title = titleInput.value.trim();
  const text = textInput.value.trim();
  if(!text){alert('Mektup boş olamaz.'); return;}
  const arr = loadLetters();
  arr.unshift({title,text,created:Date.now()});
  saveLetters(arr);
  titleInput.value='';
  textInput.value='';
  render();
});

clearBtn.addEventListener('click',()=>{
  if(!confirm('Tüm mektupları silmek istediğine emin misin?')) return;
  localStorage.removeItem(STORAGE_KEY);
  render();
});

closeModal.addEventListener('click',()=>{modal.setAttribute('aria-hidden','true');document.body.style.overflow='';});
modal.addEventListener('click',(e)=>{if(e.target===modal){modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}});
document.addEventListener('keydown',(e)=>{if(e.key==='Escape'){modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}});

(function initDemo(){
  const arr = loadLetters();
  if(arr.length===0){
    const sample = {
      title:'Örnek Mektup',
      text:'Sevgili Mustafa Kemal Paşa,\n\nSiz rahat uyuyunuz Paşam. Bu, gençliğin size bir mektubudur. Bu, size istikbalden bir mektuptur. Bu, sizin kurduğunuz Cumhuriyet\'in eseridir.\n\n-Sevgiler Mert'
    };
    saveLetters([sample]);
  }
  render();
})();
