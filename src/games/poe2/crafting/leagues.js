// Newest first. The first entry opens by default and represents the current league.
const seasons = [
  {
    name:'Conquerors of Wraeclast', version:'1.0.0c',
    intro:'Собери армию вместе с Варриком, захвати первые укрепления и останови пробуждение Владыки крови. После кампании твои войска смогут и штурмовать замки, и проходить карты без тебя.',
    stages:[
      ['Кампания','Собери припасы','В каждой области ищи охраняемые тайники. Забери припасы и вернись к Варрику за заданием. Среди более чем 70 точек интереса есть места найма и особые миссии.'],
      ['Перед боем','Расставь отряды','Подбери бойцов под состав противника. Проверь описание цели — для некоторых штурмов нужно осадное орудие. Когда армии сойдутся, прорвись в тыл и устрани опасных бойцов.'],
      ['Эндгейм','Построй крепость','Выбери одну из трёх фракций. От неё зависят облик крепости и доступные войска. На аванпостах Атласа ищи ветеранов и элиту — их сила выше на 50% и 100% соответственно.']
    ],
    heading:'Куда направить армию',
    options:[
      ['Нужны материалы','Штурмуй замки','После победы загляни в сокровищницу за золотом, предметами и материалами перековки. В конце миссии эндгейма владелец карты также получает тайник с золотом на пополнение армии.'],
      ['Нужно открыть карты','Отправь командира','Выдай командиру войска и путевые камни. Отряд проходит карты Атласа в реальном времени и собирает добычу. Если походы остановились, проверь запас войск.'],
      ['Пройден сюжет эндгейма','Воюй за фракцию','Вместе с другими игроками борись за более чем 100 замков. Владения фракции дают точки старта в Атласе, бонусы к редкости находок и доступ к особым картам.']
    ],
    reward:'За 2, 4, 6 и 8 испытаний лиги ты поэтапно получишь части комплекта доспехов Lordsworn.',
    crafting:[
      ['c148','В начале кампании · Sanguar','Подними тир нужного свойства на предмете уровня до 35 включительно.'],
      ['c145','Вместо слабого свойства · Forgemarks','Замени свойство случайным расколотым. Поставь все метки до раскрытия на верстаке.'],
      ['c157','Особый суффикс · Bloodvials','Замени суффикс меткой крови для свойства Bloodforged. На предмет помещается одна такая метка.']
    ],
    sources:[
      ['GGG · Содержание лиги','https://pathofexile2.com/community/post/683'],
      ['GGG · Изменения 1.0.0c','https://pathofexile2.com/community/post/12865']
    ]
  },
  {
    name:'Fate of the Vaal', version:'0.4.0',
    intro:'В этой лиге ты сам строил маршрут через Лира Ваал — храм царицы Атзири. От расположения комнат зависели сложность боёв и добыча.',
    stages:[
      ['Рэкласт','Заряди маяки','У древних устройств ваал побеждай поражённых скверной монстров. Их жертвы питают устройства и открывают путь в храм.'],
      ['План храма','Соедини комнаты','Трать накопленную энергию на расширение храма. Размещай совместимые комнаты рядом, чтобы повысить их уровень и улучшить награды.'],
      ['Экспедиция','Пройди маршрут','Собери валюту и снаряжение в построенных залах. Для следующего расширения снова заряди маяки в Рэкласте.']
    ],
    reward:'Для охоты за боссами проложи путь к Архитектору и открой покои Атзири. Здесь описана версия храма времён лиги 0.4.',
    sources:[
      ['GGG · The Last of the Druids','https://pathofexile2.com/druids'],
      ['PoE2DB · Версия 0.4.0','https://poe2db.tw/us/Version_0.4.0']
    ]
  }
];

function initLeagues() {
  const picker=byId('season');
  const guide=byId('seasonGuide');
  seasons.forEach(({name,version},i)=>picker.add(new Option(name+' · '+version,i)));
  function cards(entries,ordered=false) {
    return `<div class="season-grid ${ordered?'sequence':''}">${entries.map(([phase,title,body],i)=>
      `<section><div class="kicker">${ordered?'0'+(i+1)+' · ':''}${phase}</div>
        <h3>${title}</h3><p>${body}</p></section>`).join('')}</div>`;
  }
  function showSeason() {
    const {name,version,intro,stages,heading,options,reward,crafting,sources}=seasons[picker.value];
    guide.innerHTML=`<article>
      <div class="kicker">${picker.selectedIndex===0?'Текущая лига':'Архив'} · ${version}</div>
      <h2>${name}</h2><p class="season-intro">${intro}</p>
      ${cards(stages,true)}
      ${options?`<h3>${heading}</h3>${cards(options)}`:''}
      <p class="season-reward">${reward}</p>
      ${crafting?'<h3>Как использовать добычу</h3><div class="choices"></div>':''}
      <div class="season-links">${sources.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`).join('')}</div>
    </article>`;
    for(const [id,title,body] of crafting || []) {
      const button=document.createElement('button');
      button.innerHTML=`${icon(id)}<span><b>${title}</b><small>${body}</small></span><i>›</i>`;
      button.onclick=()=>openRecipe(button,recipes.find(recipe=>recipe.ids.includes(id)));
      guide.querySelector('.choices').append(button);
    }
  }
  picker.onchange=showSeason;
  showSeason();
}
