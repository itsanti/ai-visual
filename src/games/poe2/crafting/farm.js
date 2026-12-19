const farmTrees = [
  {
    name:'Атлас', loot:'75 очков', color:'#efc27b',
    title:'Как прокачать общее дерево',
    progress:'Пройди первую башню, чтобы найти крепость Предтеч. Следуй заданиям крепости и закрывай карты со значком очков. На таких картах после босса активируй реле Предтеч.',
    action:'Для полной прокачки нужно 75 очков. Источников больше, поэтому сложные карты можно пропустить. В узлах с несколькими вариантами выбирай один бонус. Например, для города можно открыть дополнительный слот в примере ниже.',
    crafts:[['c37','Карты и таблички','Подготовь путевой камень и усили награды карты.']]
  },
  {
    name:'Ritual', loot:'Предзнаменования', color:'#ed8d80',
    title:'Ритуал · управление крафтом',
    progress:'Иди на запад в Caer Tarth. Проходи карты с ритуалами вокруг поселения и следуй заданиям до босса.',
    action:'Убей монстров у алтаря и победи их снова в ритуале. За дань выбери предзнаменование в списке наград. Дорогую награду можно отложить.',
    crafts:[['o8','Omen of Whittling','Сфера хаоса заменит свойство с наименьшим уровнем.'],['o17','Omen of Sinistral Exaltation','Сфера возвышения добавит префикс.']]
  },
  {
    name:'Temple', loot:'Валюта ваал', color:'#e6ab68',
    title:'Храм ваал · риск и качество',
    progress:'На северо-востоке найди Лира Ваал. Карты города дают очки Fate of the Vaal. Продвигайся по храму к Атзири.',
    action:'Табличка добавляет маяки ваал. Собери энергию, построй маршрут по комнатам и отправляйся за наградами в храм. Для повторного осквернения найди устройство Corruption Instiller и забери Architect’s Orb.',
    crafts:[['c43','Vaal Infusers','Подними качество выше обычного предела.'],['c34','Architect’s Orb','Повторно оскверни предмет с риском его потерять.']]
  },
  {
    name:'Expedition', loot:'Сплавы', color:'#e6d58a',
    title:'Экспедиция · руническая ковка',
    progress:'Пройди задания экспедиции и побеждай боссов морских экспедиций. Здесь действует отдельная схема начисления очков.',
    action:'Расставь взрывчатку у сундуков и рунных маркеров. Проверяй свойства реликтов до подрыва. Ищи сплавы и журналы для следующих экспедиций.',
    crafts:[['c120','Verisium Alloys','Замени случайное свойство заданным.'],['c114','Verisium','Используй на наковальне для рунической ковки.']]
  },
  {
    name:'Breach', loot:'Катализаторы', color:'#ce9cf3',
    title:'Разлом · украшения и самоцветы',
    progress:'На юге найди Monastery of the Keepers. Пройди окружающие карты с разломами, затем продолжай цепочку заданий.',
    action:'Сражайся с волнами монстров. Собирай Hiveblood и дары утробы для Древа генезиса. На дереве выбери ветви под нужные награды.',
    crafts:[['k0','Катализаторы','Усиль выбранную группу свойств качеством.'],['Signet_Wombgift','Wombgifts','Вырасти новую основу украшения на Древе генезиса.']]
  },
  {
    name:'Delirium', loot:'Эмоции', color:'#a9c5e1',
    title:'Делириум · амулеты и самоцветы',
    progress:'Двигайся на юго-запад к Withered Willow. Проходи карты с туманом вокруг ивы и выполняй задания Делириума.',
    action:'Пройди сквозь зеркало и убивай монстров в тумане, чтобы повысить уровень наград. Ищи жидкие эмоции и собирай осколки для Симулякра.',
    crafts:[['c52','Три эмоции для амулета','Зачаруй амулет значимым пассивным умением.'],['c62','Эмоции для самоцветов','Замени свойство. Для затерянных во времени нужны Ancient.']]
  },
  {
    name:'Abyss', loot:'Кости', color:'#abc77d',
    title:'Бездна · скрытые свойства',
    progress:'Следуй заданиям Бездны и закрывай большие трещины Атласа. Они ведут в глубины с боссом.',
    action:'Иди за трещиной и убивай монстров у провалов. Ищи кости под нужный тип предмета и особые предзнаменования Бездны.',
    crafts:[['c86','Кости Бездны','Добавь скрытое свойство и раскрой его в Колодце душ.'],['o42','Omen of Abyssal Echoes','Получи повторный выбор при раскрытии.']]
  }
];

// Each step points to a source tree and a material in the recipe catalogue.
const farmPlans=[
  {
    goal:'Амулет с пассивкой',
    intro:'Собери основу с бонусами к здоровью, усили их катализаторами и добавь значимое умение. Если амулет уже готов, отметь первые два пункта.',
    steps:[
      [4,'Ornate_Wombgift','Ornate Wombgift','Основа амулета','Выбери Ornate в Breeding Program. Потрать дар и Hiveblood на Древе генезиса. Проверь свойства полученного амулета перед затратами на качество.'],
      [4,'k0','Flesh Catalyst','Качество для здоровья','Ищи катализаторы на Древе генезиса. Используй Flesh, если на амулете есть свойства здоровья. Смена типа качества заменит старый бонус.'],
      [5,'c52','Три нужные эмоции','Зачарование амулета','Сначала найди пассивное умение на дереве персонажа и выпиши его комбинацию. В тумане собирай именно эти эмоции. Сверь результат в окне пропитки.']
    ]
  },
  {
    goal:'Кольцо с префиксом',
    intro:'Найди редкое кольцо со свободным префиксом. Понадобится ещё сфера возвышения. Предзнаменование определит сторону добавления, но само свойство останется случайным.',
    steps:[
      [4,'Signet_Wombgift','Signet Wombgift','Основа кольца','Выбери Signet в Breeding Program. Вырасти кольцо на Древе генезиса. Если префиксы заняты, отложи предзнаменование до смены основы.'],
      [1,'o17','Sinistral Exaltation','Добавление префикса','Ищи предзнаменование среди наград алтаря. Сохрани дань на покупку или отсрочку. Активируй его перед применением сферы возвышения.']
    ]
  },
  {
    goal:'Самоцвет на здоровье',
    jewel:true,
    intro:'Для обычного редкого самоцвета сначала подбери свойство через эмоцию, затем усили свойства здоровья. Если нужное свойство уже выпало, пропусти замену.',
    steps:[
      [5,'c52','Эмоция под свойство','Замена случайного свойства','Проверь эффект эмоции на своём типе самоцвета. Для обычной основы не бери Ancient. Замена может убрать ценное свойство.'],
      [4,'k13','Refined Flesh Catalyst','Качество самоцвета','Ищи на Древе генезиса именно Refined. Обычный Flesh предназначен для украшений. Перед применением проверь, что на самоцвете осталось свойство здоровья.']
    ]
  },
  {
    goal:'Скрытое свойство брони',
    intro:'Подготовь редкую броню со свободным местом для свойства Бездны. Для второго выбора при раскрытии понадобится отдельное предзнаменование.',
    steps:[
      [6,'c91','Ancient Rib','Кость для брони','Зачищай провалы и глубины Бездны. Ищи Rib, а не Jawbone для оружия. Ancient задаёт минимум уровня свойства 40.'],
      [6,'o42','Abyssal Echoes','Повторный выбор','Ищи предзнаменование именно в Бездне. Активируй его до раскрытия в Колодце душ, если хочешь иметь возможность обновить варианты.']
    ]
  },
  {
    goal:'Кольцо с Runic Ward',
    intro:'На редком кольце нужно заменить один префикс, сохранив суффиксы. Убедись, что под удаление не попадёт незаменимый префикс.',
    steps:[
      [3,'c120','Runic Alloy','Рунический оберег','В экспедициях прокладывай цепочку взрывов через реликты и рунных монстров. До подрыва проверь, что можешь убить усиленных врагов. Найди сплав для кольца.'],
      [1,'o40','Sinistral Crystallisation','Защита суффиксов','Купи предзнаменование за дань у алтаря. Активируй перед применением сплава. Удаляемый префикс выбирается случайно.']
    ]
  },
  {
    goal:'Качество кольца выше 20%',
    intro:'Для готового кольца со свойствами здоровья. Сначала заверши обычный крафт, затем реши, стоит ли дополнительное качество риска осквернения.',
    steps:[
      [4,'k0','Flesh Catalyst','Качество от 20%','Собирай катализаторы на Древе генезиса. Доведи качество кольца до 20% или выше. Если тип качества уже подходит, сохрани его.'],
      [2,'c46','Vaal Catalysing Infuser','Повышение сверх лимита','Заряди маяки и исследуй наградные комнаты храма. Для украшений нужен Catalysing. Каждая попытка может осквернить предмет и закрыть обычный крафт.']
    ]
  }
];

const farmBonuses={
  1:['Tempting Offers','Один дополнительный переброс наград у алтаря. Сначала оставь дань на покупку.'],
  2:['Stolen Authority','На 35% больше медальонов для развития храма. Это помогает строить маршрут по комнатам.'],
  3:['Steady Development','Выбери дополнительный взрыв для охвата сундуков или реликт веризия для усиления экспедиции.'],
  4:['Diverse Control','По два дополнительных очка на каждую утробу Древа генезиса. Настрой награды дерева перед расходом даров.'],
  5:['I know your childhood fears...','На 25% больше жидких эмоций с монстров. У найденных эмоций есть 20% шанс оказаться Ancient.'],
  6:['Rotting Bones','На 25% повышает шанс найти древнюю валюту Бездны. Бонус относится к костям, а не к предзнаменованиям.']
};

function initFarm() {
  const wheel=byId('atlasWheel');
  const guide=byId('farmGuide');
  const city=byId('cityBonus');
  const slots=[];
  let capacity=2;
  function addOverviews(container,tree) {
    seasons.forEach(({name,tree:source=name},index)=>{
      if(source!==tree) return;
      const link=document.createElement('button');
      link.textContent='← Обзор · '+name;
      link.onclick=()=>openLeague(index);
      container.append(link);
    });
  }
  addOverviews(byId('armyFarm').querySelector('.overview-links'),null);
  const nodes=farmTrees.map(({name,loot,color},i)=>{
    const node=document.createElement('button');
    node.style.setProperty('--tone',color);
    node.innerHTML=`<b>${name}</b><small>${loot}</small>`;
    node.onclick=()=>inspect(i);
    wheel.append(node);
    return node;
  });

  function inspect(i) {
    nodes.forEach((node,j)=>node.setAttribute('aria-pressed',String(i===j)));
    const tree=farmTrees[i];
    const path=i ? ['Задания и карты','Очки '+tree.name,'Бонусы механики'] :
      ['Первая башня','Крепость','75 очков'];
    guide.innerHTML=`<h3 tabindex="-1">${tree.title}</h3>
      <div class="overview-links"></div>
      <div class="farm-path">${path.map(label=>`<span>${label}</span>`).join('<i>→</i>')}</div>
      <div class="kicker">Откуда очки</div><p>${tree.progress}</p>
      <div class="kicker">${i?'Как добыть материалы':'Куда вложить'}</div><p>${tree.action}</p>
      <div class="choices"></div><button class="try-map"></button>`;
    addOverviews(guide.querySelector('.overview-links'),tree.name);
    for(const [id,title,body] of tree.crafts) {
      const button=document.createElement('button');
      button.innerHTML=`${icon(id)}<span><b>${title}</b><small>${body}</small></span><i>›</i>`;
      button.onclick=()=>openRecipe(button,recipes.find(r=>r.ids.includes(id)));
      guide.querySelector('.choices').append(button);
    }
    const index=i ? farmPlans.findIndex(plan=>plan.steps.some(([source])=>source===i)) : active;
    const jump=guide.querySelector('.try-map');
    jump.textContent=i ? 'План фарма · '+farmPlans[index].goal+' ↓' : 'К планам фарма ↓';
    jump.onclick=()=>{
      if(i) chooseGoal(index);
      goals.children[active].focus({preventScroll:true});
      byId('mapDevice').scrollIntoView();
    };
  }

  const goals=byId('farmGoals');
  const inventory=farmPlans.map(plan=>plan.steps.map(()=>false));
  let active=0, recommended=[];
  farmPlans.forEach(({goal},index)=>{
    const button=document.createElement('button');
    button.textContent=goal;
    button.onclick=()=>chooseGoal(index);
    goals.append(button);
  });

  function chooseGoal(index) {
    active=index;
    [...goals.children].forEach((button,j)=>button.setAttribute('aria-pressed',String(j===index)));
    const plan=farmPlans[index];
    byId('planIntro').textContent=plan.intro;
    const list=byId('supplies');
    list.replaceChildren();
    plan.steps.forEach(([source,id,name,tip],j)=>{
      const row=document.createElement('div');
      row.innerHTML=`<label><input type="checkbox" aria-label="Уже есть · ${name}"></label>
        <button>${icon(id)}<span><b>${name}</b><small>${farmTrees[source].name} · ${tip}</small></span><i>›</i></button>`;
      const check=row.querySelector('input');
      check.checked=inventory[index][j];
      check.onchange=()=>{
        inventory[index][j]=check.checked;
        update();
      };
      const button=row.querySelector('button');
      const recipeId=id==='o40'?'c120':id;
      const target=id==='c52' ? (plan.jewel?'j':'n') : null;
      button.onclick=()=>openRecipe(button,recipes.find(r=>r.ids.includes(recipeId) && (!target || r.targets===target)));
      list.append(row);
    });
    update();
  }

  for(let n=0;n<4;n++) {
    const label=document.createElement('label');
    label.textContent='Табличка '+(n+1);
    const slot=document.createElement('select');
    slot.add(new Option('Пусто'));
    for(const tree of farmTrees.slice(1)) slot.add(new Option(tree.name));
    slot.onchange=compare;
    label.append(slot);
    byId('tablets').append(label);
    slots.push(slot);
  }

  function compare() {
    const chosen=slots.filter(slot=>!slot.disabled && slot.selectedIndex).map(slot=>slot.selectedIndex);
    const skipped=recommended.filter(i=>!chosen.includes(i));
    const extra=[...new Set(chosen)].filter(i=>!recommended.includes(i));
    const names=ids=>ids.map(i=>farmTrees[i].name).join(', ');
    const notes=[];
    if(skipped.length) notes.push('Без своей таблички остаются '+names(skipped)+'.');
    else if(recommended.length) notes.push('Все нужные механики включены.');
    if(extra.length) notes.push(names(extra)+' не нужны для оставшихся материалов.');
    if(chosen.length>new Set(chosen).size) notes.push('Повторы увеличивают число или масштаб встреч. Так нельзя гарантировать больше конкретных материалов.');
    notes.push(chosen.length<Math.max(3,capacity+Number(city.checked)) ?
      'Пустые или закрытые слоты оставляют шанс случайных встреч.' :
      'Дополнительных случайных встреч из пула табличек не будет.');
    byId('comparison').textContent=notes.join(' ');
  }

  function update() {
    const limit=capacity+Number(city.checked);
    for(const button of byId('waystone').children) button.setAttribute('aria-pressed',String(+button.value===capacity));
    slots.forEach((slot,n)=>{
      slot.disabled=n>=limit;
      slot.parentElement.hidden=slot.disabled;
    });
    const steps=farmPlans[active].steps;
    const missing=steps.filter((_,j)=>!inventory[active][j]);
    recommended=[...new Set(missing.map(([source])=>source))];
    const current=recommended.slice(0,limit);
    const later=recommended.slice(limit);
    const result=byId('farmResult');
    const badges=current.map(i=>`<span style="color:${farmTrees[i].color}">${farmTrees[i].name}</span>`).join(' + ');
    const remaining=limit-current.length;
    result.innerHTML=missing.length ? `
      <div class="kicker">Следующая карта · ${current.length} из ${limit} слотов</div>
      <div class="farm-badges">${badges}</div>
      ${later.length?`Сначала собери материалы из ${farmTrees[current[0]].name} (${missing.filter(([i])=>i===current[0]).map(step=>step[2]).join(', ')}). Затем переключись на ${farmTrees[later[0]].name}. С двумя слотами можно совместить обе механики.`:
        remaining?'Остальные слоты можно оставить пустыми и сэкономить заряды. Для большего числа или масштаба встреч повтори нужную табличку.':
        'По одной табличке на каждый нужный источник. После удачной находки отметь материал, чтобы пересчитать план.'}`:
      '<div class="kicker">Всё собрано</div><p>Открой рецепты из списка и проверь требования к предмету перед применением.</p>';
    byId('farmSteps').innerHTML=recommended.map(i=>{
      const [node,effect]=farmBonuses[i];
      return `<section><div class="kicker">${current.includes(i)?'Сейчас':'Затем'} · ${farmTrees[i].name}</div>
        ${missing.filter(([source])=>source===i).map(([,id,name,,body])=>`<h3>${name}</h3><p>${body}</p>`).join('')}
        <div class="farm-passive"><small>Полезный узел Атласа</small><b>${node}</b>${effect}</div></section>`;
    }).join('');
    compare();
  }
  byId('usePlan').onclick=()=>{
    slots.forEach((slot,j)=>slot.selectedIndex=slot.disabled?0:recommended[j] || 0);
    compare();
  };
  for(const button of byId('waystone').children) button.onclick=()=>{
    capacity=+button.value;
    update();
  };
  city.onchange=update;
  chooseGoal(0);
  inspect(0);
  return tree=>{
    changeScope('farm');
    let target=byId('armyFarm');
    if(tree!==null) {
      inspect(farmTrees.findIndex(t=>t.name===tree));
      target=guide.querySelector('h3');
    }
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  };
}
