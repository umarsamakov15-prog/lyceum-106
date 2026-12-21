const menuButton=document.querySelector('.menu-toggle');
const navigation=document.getElementById('navigation');
menuButton?.addEventListener('click',()=>{
  const open=navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');
});
const directory=document.querySelector('.directory-menu');
document.addEventListener('click',event=>{
  if(directory?.open&&!directory.contains(event.target))directory.open=false;
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&directory?.open){directory.open=false;directory.querySelector('summary').focus()}
});
const dialog=document.getElementById('search-dialog');
const input=document.getElementById('search-input');
const results=document.getElementById('search-results');
function renderResults(){
  const normalize=value=>value.toLocaleLowerCase('ru').replaceAll('ё','е');
  const words=normalize(input.value.trim()).split(/\s+/).filter(Boolean);
  const matches=(window.SITE_INDEX||[]).filter(item=>words.every(word=>normalize(item.title+' '+(item.keywords||'')).includes(word)));
  results.replaceChildren();
  if(!matches.length){const p=document.createElement('p');p.textContent='Ничего не найдено. Попробуйте другой запрос.';results.append(p);return}
  matches.forEach(item=>{const a=document.createElement('a');a.href=item.url;a.textContent=item.title;results.append(a)});
}
document.querySelector('[data-search]')?.addEventListener('click',()=>{input.value='';renderResults();dialog.showModal();input.focus()});
document.querySelector('[data-close]')?.addEventListener('click',()=>dialog.close());
input?.addEventListener('input',renderResults);
dialog?.addEventListener('click',event=>{
  if(event.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  document.querySelectorAll('[data-category]').forEach(card=>{card.hidden=button.dataset.filter!=='Все'&&card.dataset.category!==button.dataset.filter});
}));
const largeButton=document.querySelector('[data-contrast]');
function setLarge(enabled){
  document.body.classList.toggle('large-text',enabled);
  if(largeButton){largeButton.setAttribute('aria-pressed',String(enabled));largeButton.textContent=enabled?'Обычный текст':'Крупный текст'}
}
try{setLarge(localStorage.getItem('lyceum-large')==='true')}catch{setLarge(false)}
largeButton?.addEventListener('click',()=>{
  const enabled=!document.body.classList.contains('large-text');setLarge(enabled);
  try{localStorage.setItem('lyceum-large',String(enabled))}catch{}
});

function readSaved(key,fallback){
  try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}
}
function writeSaved(key,value){
  try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}
}
const plannerForm=document.getElementById('planner-form');
if(plannerForm){
  const list=document.getElementById('planner-list');
  const status=document.getElementById('planner-status');
  const days=['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'];
  const saved=readSaved('lyceum-planner',[]);
  let entries=Array.isArray(saved)?saved.filter(e=>e&&days.includes(e.day)&&typeof e.time==='string'&&typeof e.task==='string'):[];
  function renderPlan(){
    list.replaceChildren();
    if(!entries.length){const p=document.createElement('p');p.className='sub';p.textContent='План пока пуст.';list.append(p);return}
    entries.sort((a,b)=>days.indexOf(a.day)-days.indexOf(b.day)||a.time.localeCompare(b.time));
    entries.forEach((entry,index)=>{
      const row=document.createElement('div');row.className='plan-row';
      const text=document.createElement('span');text.textContent=entry.day+' · '+entry.time+' — '+entry.task;
      const remove=document.createElement('button');remove.type='button';remove.className='filter';remove.textContent='Удалить';
      remove.setAttribute('aria-label','Удалить запись: '+entry.task);
      remove.addEventListener('click',()=>{entries.splice(index,1);savePlan();renderPlan()});
      row.append(text,remove);list.append(row);
    });
  }
  function savePlan(){status.textContent=writeSaved('lyceum-planner',entries)?'План сохранён.':'Хранилище недоступно. План сохранён до закрытия страницы.'}
  plannerForm.addEventListener('submit',event=>{
    event.preventDefault();
    const data=new FormData(plannerForm);
    const task=String(data.get('task')||'').trim();
    if(!task)return;
    entries.push({day:String(data.get('day')),time:String(data.get('time')),task});
    plannerForm.elements.task.value='';savePlan();renderPlan();
  });
  renderPlan();
}
const checks=[...document.querySelectorAll('[data-check]')];
if(checks.length){
  const saved=readSaved('lyceum-checklist',[]);
  checks.forEach((box,index)=>{
    box.checked=Array.isArray(saved)&&saved.includes(index);
    box.addEventListener('change',()=>writeSaved('lyceum-checklist',checks.flatMap((b,i)=>b.checked?[i]:[])));
  });
}
const compareA=document.querySelector('[data-compare="a"]');
const compareB=document.querySelector('[data-compare="b"]');
if(compareA&&compareB){
  const output=document.querySelector('.compare-results');
  compareB.selectedIndex=1;
  function renderComparison(){
    output.replaceChildren();
    [compareA,compareB].forEach(select=>{
      const option=select.selectedOptions[0];
      if(!option)return;
      const panel=document.createElement('article');panel.className='compare-item';
      const title=document.createElement('h3');title.textContent=option.textContent;
      const text=document.createElement('p');text.textContent=option.dataset.skills;
      const link=document.createElement('a');link.className='text-link';link.href=option.dataset.url;link.textContent='О направлении →';
      panel.append(title,text,link);output.append(panel);
    });
  }
  compareA.addEventListener('change',renderComparison);
  compareB.addEventListener('change',renderComparison);
  renderComparison();
}
