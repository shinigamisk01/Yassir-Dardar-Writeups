(() => {
  const section=document.querySelector('#writeups');
  if(!section)return;
  const list=section.querySelector('.writeup-list');
  if(!list)return;
  const cards=[...list.querySelectorAll('.writeup-card')];
  cards.forEach(card=>{
    const words=Number(card.dataset.words);
    if(words){const time=document.createElement('small');time.textContent=Math.max(1,Math.ceil(words/220))+' min read';card.querySelector('.writeup-content')?.append(time);}
  });
  const tags=[...new Set(cards.flatMap(card=>[...card.querySelectorAll('.writeup-tags span')].map(tag=>tag.textContent.trim())))].sort();
  const controls=document.createElement('div');controls.className='notes-filter';
  controls.innerHTML='<label>Search writeups<input type="search" placeholder="Search title or topic"></label><label>Filter<select><option value="">All tags</option></select></label><span aria-live="polite"></span>';
  tags.forEach(tag=>{const option=document.createElement('option');option.value=tag;option.textContent=tag;controls.querySelector('select').append(option);});
  list.before(controls);
  const filter=()=>{const q=controls.querySelector('input').value.toLowerCase(),tag=controls.querySelector('select').value;let count=0;cards.forEach(card=>{const show=card.textContent.toLowerCase().includes(q)&&(!tag||[...card.querySelectorAll('.writeup-tags span')].some(s=>s.textContent.trim()===tag));card.hidden=!show;if(show)count++;});controls.querySelector('span').textContent=count+' shown';};
  controls.addEventListener('input',filter);filter();
})();
