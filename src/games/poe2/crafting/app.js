const byId = id => document.getElementById(id);
const query = byId('query');
const item = byId('item');
const group = byId('group');
const detail = byId('detail');
const results = byId('results');
const db = 'https://poe2db.tw/ru/';
const reference = (slug, label) => `<a href="${db}${slug}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
const labels = keys => [...keys].map(key=>types[key]).join(', ');
const categories = [...new Set(recipes.map(recipe=>recipe.group))];
const restrictions = {
  w:'c0 c1 c44 c45 c157', a:'c6 c43 c158 c40', f:'c23', rn:'c46 c159', nb:'c160',
  wq:'c145 c146 c147 c148 c86 c87 c88 c39', ab:'c149 c150 c151 c152',
  nr:'c153 c154 c155 oil', j:'c156 c95 c42', rnb:'c41 c92 c93 c94 c97',
  m:'c96', t:'c37', wa:'c28 rune core', wrn:'o43 o44 o45'
};
const allowed = {};
for(const [keys,ids] of Object.entries(restrictions)) {
  for(const id of ids.split(' ')) allowed[id]=keys;
}
for(const [id,material] of Object.entries(materials)) {
  if(id.startsWith('k')) allowed[id]=Number(id.slice(1))<13 ? 'rn' : 'j';
  if(!material.bases?.length) continue;
  const bases=material.bases.join(' ');
  const patterns={
    w:/Weapon|Wand|Sceptre|Staff|Quarterstaff|Bow|Crossbow|Spear|Trap|Mace|Talisman/,
    a:/Armour|Boots|Gloves|Helmet|Shield|Focus/, q:/Quiver/,
    r:/Ring|Jewellery/, n:/Amulet|Jewellery/, b:/Belt/
  };
  allowed[id]=bases.includes('Equipment') ? gear :
    Object.keys(patterns).filter(key=>patterns[key].test(bases)).join('');
}
for(const [key,name] of Object.entries(types)) item.add(new Option(name,key));
for(const name of categories) group.add(new Option(name,name));
const normalize = text => text.toLowerCase().replaceAll('ё','е').replace(/[’']/g,'');
const icon = id => `<span class="icon"><img alt="" loading="lazy" src="https://cdn.poe2db.tw/image/Art/2DItems/${materials[id].icon}"></span>`;
document.addEventListener('error',event=>{
  if(event.target.matches?.('.icon img')) event.target.replaceWith('◆');
},true);
let scope='all';
let selected=recipes[0];
function compatible(recipe,id) {
  if(!item.value) return true;
  if(recipe.source==='The_Genesis_Tree') return id===({r:'Signet_Wombgift',n:'Ornate_Wombgift',b:'Banded_Wombgift'})[item.value];
  if(recipe.source==='Waystones') return item.value==='t' ? id==='c37' : id!=='c37';
  return !allowed[id] || allowed[id].includes(item.value);
}
function match(recipe) {
  if(scope==='league' && recipe.group!==league) return;
  if(scope==='base' && recipe.group===league) return;
  if(group.value && group.value!==recipe.group) return;
  if(item.value && !recipe.targets.includes(item.value)) return;
  const term=normalize(query.value.trim()).replace(/коррапт|коррапшн|коррупт/,'оскверн');
  const ids=recipe.ids.filter(id=>compatible(recipe,id));
  const exact=ids.filter(id=>{
    const m=materials[id];
    return normalize([m.name,m.ru,m.bases?.join(' ')].join(' ')).includes(term);
  });
  const body=[recipe.name,recipe.group,recipe.text,recipe.caution,...recipe.path].join(' ');
  if(!ids.length || (!exact.length && !normalize(body).includes(term))) return;
  return {recipe,ids:exact.length ? exact : ids};
}
function show(entry) {
  const {recipe,ids}=entry;
  selected=recipe;
  const isLeague=recipe.group===league;
  const head=isLeague ? 'Conquerors of Wraeclast' : recipe.group;
  const rows=ids.map(id=>{
    const m=materials[id];
    let hint=allowed[id] ? labels(allowed[id]) : '';
    if(m.bases) hint=m.bases.join(' · ');
    if(recipe.group===endgame && recipe.source==='Liquid_Emotions') hint='';
    const grade={c146:'Greater · 35+',c150:'Greater · 35+',c154:'Greater · 35+',c147:'Perfect · 50+',c151:'Perfect · 50+',c155:'Perfect · 50+'};
    return `<a class="material" href="${db}${m.slug}" target="_blank" rel="noopener noreferrer">
      ${icon(id)}<span><b>${m.name}</b><small>${m.ru || hint}</small></span>
      <span class="target">${grade[id] ? grade[id]+'<br>' : ''}${m.ru ? hint : ''}</span>↗</a>`;
  }).join('');
  const steps=recipe.path.map(step=>`<span>${step}</span>`).join('<i>→</i>');
  detail.innerHTML=`
    <div class="kicker">${head}</div>
    <h2>${recipe.name}</h2>
    <div class="flow">${steps}</div>
    <p>${recipe.text}</p>
    ${isLeague ? '<section id="bench"></section>' : ''}
    <aside>${recipe.caution}</aside>
    <div class="bar">${recipe.source==='Reforging_Bench' && recipe.targets.includes('j') ? 'Примеры компонентов' : 'Материалы'} <span>${ids.length}</span></div>
    ${rows}
    <p>${reference(recipe.source,'Подробнее на PoE2DB')}</p>
    <button class="back">↑ К списку способов</button>`;
  if(isLeague) setupBench(recipe,ids);
  detail.querySelector('.back').onclick=()=>results.querySelector('[aria-pressed=true]').focus();
}
function render() {
  const entries=recipes.map(match).filter(Boolean);
  byId('count').textContent=entries.length;
  const current=entries.find(entry=>entry.recipe===selected) || entries[0];
  results.replaceChildren();
  detail.hidden=!current;
  if(!current) {
    results.textContent='Совпадений нет. Измени запрос или сбрось фильтры.';
    return;
  }
  for(const entry of entries) {
    const {recipe,ids}=entry;
    const button=document.createElement('button');
    button.setAttribute('aria-pressed',String(entry===current));
    button.innerHTML=`${icon(ids[0])}<span><b>${recipe.name}</b><small>${recipe.group===league ? 'Лига · ' : ''}${recipe.path.at(-1)}</small></span><i>›</i>`;
    button.onclick=()=>{
      results.querySelector('[aria-pressed=true]').setAttribute('aria-pressed','false');
      button.setAttribute('aria-pressed','true');
      show(entry);
      if(matchMedia('(max-width: 760px)').matches) {
        detail.focus({preventScroll:true});
        detail.scrollIntoView();
      } else window.scrollTo({top:Math.min(scrollY,detail.offsetTop-20)});
    };
    results.append(button);
  }
  results.scrollTop=0;
  show(current);
}
function changeScope(value, target=null) {
  scope=value;
  for(const button of byId('scope').children) button.setAttribute('aria-pressed',String(button.value===scope));
  byId('paths').hidden=value!=='paths';
  byId('seasons').hidden=value!=='seasons';
  byId('farm').hidden=value!=='farm';
  byId('catalog').hidden=['paths','seasons','farm'].includes(value);
  byId('returnPath').hidden=!target;
  if(byId('catalog').hidden) return;
  group.value='';
  group.disabled=scope==='league';
  group.options[1].disabled=scope==='base';
  if(scope==='league') group.value=league;
  selected=target;
  render();
  if(target) {
    const active=results.querySelector('[aria-pressed=true]');
    results.scrollTop=active.getBoundingClientRect().top-results.getBoundingClientRect().top;
    if(matchMedia('(max-width: 760px)').matches) {
      window.scrollTo(0,detail.offsetTop-56);
    } else byId('scope').scrollIntoView();
    detail.focus({preventScroll:true});
  }
}
for(const button of byId('scope').children) button.onclick=()=>changeScope(button.value);
for(const control of [query,item,group]) control.oninput=()=>{selected=null;render();};
byId('clear').onclick=()=>{
  query.value='';
  item.value='';
  changeScope('all');
};
byId('refs').innerHTML=['Stackable_Currency','Forgemarks','Bloodmarks','Essence','Omens','Corrupted','Version_0.5.0','Version_1.0.0','Version_1.0.0B','Version_1.0.0C']
  .map(slug=>reference(slug,slug.replaceAll('_',' '))).join(' ') +
  '<a href="https://poe2crafting.com/guides/poe2-reforging-bench-forgemarks">PoE2 Crafting · метки ↗</a>' +
  '<a href="https://mobalytics.gg/poe-2/guides/vaal-corrupting">Mobalytics · осквернение ↗</a>';
let originButton, originScope;
function openRecipe(button,recipe) {
  originButton=button;
  originScope=scope;
  const destinations={farm:'к Атласу и фарму',seasons:'к обзору лиги',paths:'к маршруту'};
  byId('returnPath').textContent='← Вернуться '+destinations[scope];
  query.value='';
  item.value='';
  changeScope('all',recipe);
}
function drawRoute(index) {
  const route=routes[index];
  const goals=byId('goals');
  [...goals.children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
  const overview=route.steps.map(([title],i)=>
    `<button data-step="${i}">${title}</button>`).join(route.branches ? '' : '<span aria-hidden="true">→</span>');
  byId('route').classList.toggle('branches',Boolean(route.branches));
  byId('route').innerHTML=`<div class="road">${overview}</div><p>${route.intro}</p>`;
  route.steps.forEach(([title,description,options],i)=>{
    const step=document.createElement('section');
    step.tabIndex=-1;
    step.className='checkpoint';
    step.innerHTML=`<div><h2>${title}</h2><p>${description}</p></div><div class="choices"></div>`;
    for(const [id,label,explanation,targets] of options) {
      const recipe=recipes.find(r=>r.ids.includes(id) && (!targets || r.targets===targets));
      const button=document.createElement('button');
      button.innerHTML=`${icon(id)}<span><b>${label}</b><small>${explanation}</small></span><i>›</i>`;
      button.onclick=()=>openRecipe(button,recipe);
      step.querySelector('.choices').append(button);
    }
    byId('route').append(step);
    byId('route').querySelector(`[data-step="${i}"]`).onclick=()=>{
      step.focus({preventScroll:true});
      step.scrollIntoView({block:'center'});
    };
  });
}
routes.forEach((route,index)=>{
  const button=document.createElement('button');
  button.textContent=route.goal;
  button.onclick=()=>drawRoute(index);
  byId('goals').append(button);
});
byId('returnPath').onclick=()=>{
  changeScope(originScope);
  originButton.focus({preventScroll:true});
  originButton.scrollIntoView({block:'center'});
};
drawRoute(0);
const openLeague=initLeagues();
const openFarm=initFarm();
changeScope('paths');

function setupBench(recipe, ids) {
  const bench=byId('bench');
  const blood=recipe.source==='Bloodmarks';
  const upgrade=recipe.ids.includes('oil');
  bench.innerHTML=`
    <div class="bar">Пример перековки</div>
    <select aria-label="Материал перековки"></select>
    <div class="slots"></div>
    <div class="actions"><button class="forge">Перековать</button><button class="undo">Начать заново</button></div>
    <output aria-live="polite"></output>`;
  const select=bench.querySelector('select');
  const slots=bench.querySelector('.slots');
  const action=bench.querySelector('.forge');
  const summary=bench.querySelector('output');
  for(const id of ids) select.add(new Option(materials[id].name+' · '+labels(allowed[id]),id));
  const marked=new Map();
  let finished=false;
  function paint() {
    const jewel=select.value==='c156';
    const rows=jewel ? ['Префикс 1','Префикс 2','Суффикс 1','Суффикс 2'] :
      ['Префикс 1','Префикс 2','Префикс 3','Суффикс 1','Суффикс 2','Суффикс 3'];
    slots.replaceChildren();
    for(const name of rows) {
      const row=document.createElement('button');
      const id=marked.get(name);
      const locked=blood && name.startsWith('Префикс');
      const outcome=upgrade ? 'T3 → T2' : blood ? '◆ Bloodforged' : '◆ Новый мод · раскол';
      row.disabled=finished || locked;
      row.setAttribute('aria-pressed',String(Boolean(id)));
      const value=id ? (finished ? outcome : materials[id].name) : (upgrade ? 'T3' : 'Без изменений');
      row.innerHTML=`<small>${name}</small>${value}`;
      row.onclick=()=>{
        if(id) marked.delete(name);
        else {
          if(blood) marked.clear();
          marked.set(name,select.value);
        }
        paint();
      };
      slots.append(row);
    }
    action.disabled=finished || !marked.size;
    select.disabled=finished;
    summary.textContent=finished ?
      (upgrade ? 'Тир отмеченных свойств повышен на одну ступень.' : 'Закреплено свойств: '+marked.size+'. Новые метки теперь недоступны.') :
      (blood ? 'Выбери один суффикс для метки крови.' : 'Отметь свойства для перековки. Повторный клик снимает выбор в примере.');
  }
  select.onchange=()=>{
    if([...marked.values()].some(id=>allowed[id]!==allowed[select.value])) marked.clear();
    paint();
  };
  action.onclick=()=>{finished=true;paint();};
  bench.querySelector('.undo').onclick=()=>{finished=false;marked.clear();paint();};
  paint();
}
