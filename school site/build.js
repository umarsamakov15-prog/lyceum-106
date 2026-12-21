const fs=require('node:fs');
require('./campus-art.js');
const sections=require('./section-content.js');
const programContent=require('./program-content.js');
const articleContent=require('./article-content.js');
const examples=require('./section-examples.js');
const paths={
  home:['index.html','Главная'], programs:['programs.html','Направления'],
  admission:['admission.html','Поступление'], about:['about.html','О лицее'],
  news:['news.html','Новости'], docs:['documents.html','Документы'],
  contacts:['contacts.html','Контакты'], faq:['faq.html','Вопросы и ответы']
};
for(const section of sections)paths[section.id]=[section.id+'.html',section.title];
const groups=['Поступление','Учёба','Карьера','Сообщество','Учреждение'];
const groupLinks={
 'Поступление':['admission','applicants','programs','choosing','admission-docs','admission-steps','parents','faq'],
 'Учёба':['students','schedule','library','resources','projects','practice'],
 'Карьера':['career','practice','projects'],
 'Сообщество':['life','events','news','safety'],
 'Учреждение':['about','teachers','docs','accessibility','about-site','contacts']
};
const icons={
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  book:'<path d="M12 6c-3-3-7-3-10-2v14c4-1 7 0 10 3 3-3 6-4 10-3V4c-3-1-7-1-10 2zm0 0v15"/>',
  cap:'<path d="m2 9 10-5 10 5-10 5zM6 11v6c4 4 8 4 12 0v-6m4-2v8"/>',
  file:'<path d="M6 2h9l5 5v15H6zM15 2v6h5M9 12h8m-8 4h8"/>',
  building:'<path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-5h6v5M8 10h2m4 0h2m-8 3h2m4 0h2"/>',
  code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>',
  bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-8z"/>',
  tool:'<path d="M15 4a6 6 0 0 0-6 8L3 18l3 3 7-7a6 6 0 0 0 7-8l-4 4-3-3z"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18m-14 4h3m4 0h3"/>',
  people:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-3a7 7 0 0 1 14 0v3m1-17a4 4 0 0 1 0 8m2 2a6 6 0 0 1 3 5v2"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  logo:'<path d="M2 8 12 3l10 5-10 5z" fill="currentColor" stroke="none"/><path d="M5 12v5l7 4 7-4v-5M22 9v7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>'
};
const icon=(key)=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${icons[key]||icons.file}</svg>`;
const brand=()=>`<a class="brand" href="index.html"><span class="brand-symbol">${icon('logo')}</span><span class="brand-name">Лицей №106<small>ПРОФЕССИОНАЛЬНЫЙ</small></span></a>`;
const link=(key,label,cls='text-link')=>`<a class="${cls}" href="${paths[key][0]}">${label||paths[key][1]} →</a>`;
const head=(title,sub,key,label)=>`<div class="section-head"><div><h2>${title}</h2>${sub?`<p class="sub">${sub}</p>`:''}</div>${key?link(key,label||'Смотреть всё'):''}</div>`;
function layout(key,body,title=paths[key][1],description='Информационный сайт профессионального лицея №106'){
  let nav=['home','programs','admission','about','news'].map(k=>`<a href="${paths[k][0]}" ${key===k?'aria-current="page"':''}>${paths[k][1]}</a>`).join('');
  const directory=groups.map(group=>`<div><h3>${group}</h3>${groupLinks[group].map(k=>`<a href="${paths[k][0]}" ${key===k?'aria-current="page"':''}>${paths[k][1]}</a>`).join('')}</div>`).join('');
  return `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${description}"><title>${title} | Лицей №106</title><link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="site.css"><script defer src="search-index.js"></script><script defer src="site.js"></script></head>
<body><a class="skip" href="#main">К содержанию</a>
<header class="top"><div class="shell header">${brand()}<nav class="nav" id="navigation" aria-label="Основная навигация">${nav}<details class="directory-menu"><summary>Все разделы <span aria-hidden="true">⌄</span></summary><div class="directory-pop">${directory}</div></details></nav>
<div class="tools"><button class="square" data-search aria-label="Поиск по сайту">${icon('search')}</button><a class="btn apply" href="admission.html">Абитуриенту</a><button class="square menu-toggle" aria-label="Открыть меню" aria-controls="navigation" aria-expanded="false">${icon('menu')}</button></div></div></header>
<main class="shell" id="main">${body}</main>
<footer><div class="shell"><div class="footer-grid">${brand()}<div class="footer-links"><a href="about-site.html">Карта сайта</a><a href="documents.html">Документы</a><a href="contacts.html">Контакты</a><a href="faq.html">Вопросы и ответы</a><a href="accessibility.html">Доступная среда</a><button class="filter" data-contrast>Крупный текст</button></div></div><div class="copyright">Профессиональный лицей №106 · Учебный информационный сайт</div></div></footer>
<dialog id="search-dialog" aria-labelledby="search-title"><div class="dialog-head"><h2 id="search-title">Поиск по сайту</h2><button class="square" data-close aria-label="Закрыть">${icon('close')}</button></div><input type="search" id="search-input" placeholder="Например, поступление" aria-label="Поисковый запрос"><div class="results" id="search-results" aria-live="polite"></div></dialog>
</body></html>`;
}
const intro=(key,title,desc)=>`<div class="bread"><a href="index.html">Главная</a><span> / </span><span>${paths[key][1]}</span></div><div class="page-intro"><span class="pill"><span class="dot"></span>Лицей №106</span><h1>${title}</h1><p>${desc}</p></div>`;
const card=(i,t,d,href,label='Подробнее',n='')=>`<article class="card"><span class="card-icon">${icon(i)}</span>${n?`<span class="card-number">${n}</span>`:''}<h3>${t}</h3><p>${d}</p><a class="text-link" href="${href}">${label} →</a></article>`;
const programs=[
 ['it','code','Информационные технологии','Цифровые системы, основы программирования и компьютерные сети.','Цифровые'],
 ['electric','bolt','Электротехника','Электрические цепи, оборудование и основы технического обслуживания.','Технические'],
 ['mechanic','tool','Механика и обработка материалов','Техническое черчение, материалы и работа с оборудованием.','Технические'],
 ['systems','building','Компьютерные системы','Устройство компьютеров, диагностика и обслуживание систем.','Цифровые'],
 ['design','book','Цифровой дизайн','Основы визуальной коммуникации и создание цифровых материалов.','Цифровые'],
 ['automation','bolt','Автоматизация','Основы управления техническими процессами и устройствами.','Технические']
];
const programCards=(items)=>items.map(([id,i,t,d,cat],n)=>`<article class="card" data-category="${cat}"><span class="card-icon">${icon(i)}</span><span class="card-number">${cat.toUpperCase()}</span><h3>${t}</h3><p>${d}</p><a class="text-link" href="program-${id}.html">О направлении →</a></article>`).join('');
const stories=[
 ['open-day','calendar','День открытых дверей','Как подготовиться к знакомству с лицеем','Подготовьте вопросы о программах, практике и условиях поступления. Дату и формат мероприятия необходимо уточнить у организаторов.'],
 ['projects','code','Учебные проекты','Как превратить знания в практический результат','Учебный проект помогает объединить теорию и практику. Начните с задачи, определите результат и распределите роли в команде.'],
 ['skills','people','Профессиональные навыки','Что развивает обучение в мастерских','Практические занятия помогают освоить рабочие процессы, научиться планировать задачи и соблюдать правила безопасности.']
];
const newsCards=(items)=>items.map(([id,i,t,d])=>`<article class="card news-card"><div class="news-art">${icon(i)}</div><div class="news-body"><span class="card-number">ПОЛЕЗНЫЙ МАТЕРИАЛ</span><h3>${t}</h3><p>${d}</p><a class="text-link" href="article-${id}.html">Читать →</a></div></article>`).join('');
const home=`<div class="hero"><div class="hero-copy"><span class="pill"><span class="dot"></span>Профессиональное образование</span><h1>Профессиональный<br>лицей №106</h1><p>Знания, практика и профессиональные навыки. Найди своё направление и начни путь к будущей профессии.</p><div class="actions"><a class="btn" href="admission.html">Как поступить →</a><a class="btn ghost" href="programs.html">Выбрать направление</a></div></div><img class="hero-art" src="campus.svg" fetchpriority="high" width="600" height="460" alt="Стилизованная архитектурная иллюстрация учебного корпуса"></div>
<section class="section">${head('Быстрый переход','Всё необходимое для знакомства с лицеем')}<div class="cards quick">
${card('cap','Поступление','Этапы приёма и подготовка документов.','admission.html','О поступлении')}
${card('book','Направления','Выбери интересную область обучения.','programs.html','Все направления')}
${card('file','Документы','Материалы и памятки для абитуриента.','documents.html','Открыть раздел')}
${card('building','О лицее','Учебная среда и профессиональная подготовка.','about.html','Узнать больше')}
</div></section>
<section class="section">${head('Направления обучения','Примеры областей профессиональной подготовки','programs')}<div class="cards">${programCards(programs.slice(0,3))}</div></section>
<section class="section">${head('Новости и материалы','Полезная информация для будущих студентов','news')}<div class="cards">${newsCards(stories)}</div></section>
<section class="section">${head('Для студентов','Инструменты для учёбы и профессионального развития','students','Раздел студентам')}<div class="cards">
${card('calendar','Планировщик недели','Составьте собственный план занятий и сохраните его в браузере.','schedule.html','Открыть планировщик')}
${card('book','Учебная библиотека','Подборка открытых образовательных ресурсов и справочников.','library.html','Открыть библиотеку')}
${card('code','Проектная работа','Пошаговое руководство по подготовке учебного проекта.','projects.html','Изучить руководство')}</div></section>
<section class="section">${head('Разделы сайта','Выберите интересующую тему','about-site','Вся карта сайта')}<div class="topic-grid">${groups.map((g,n)=>`<div class="topic-box"><span class="card-number">0${n+1}</span><h3>${g}</h3>${groupLinks[g].map(k=>link(k,paths[k][1])).join('')}</div>`).join('')}</div></section>`;
const admission=`${intro('admission','Поступление в лицей','Пошаговая памятка для будущих студентов. Сроки и условия приёма уточняйте в приёмной комиссии.')}
<div class="prose"><h2>Порядок действий</h2><ol class="steps"><li><div><strong>Выберите направление</strong><br>Изучите <a class="text-link" href="programs.html">области обучения</a> и требования к выбранной программе.</div></li><li><div><strong>Уточните условия</strong><br>Узнайте сроки, способ подачи заявления и правила приёма.</div></li><li><div><strong>Подготовьте документы</strong><br>Сверьте комплект с официальным перечнем приёмной комиссии.</div></li><li><div><strong>Подайте заявление</strong><br>Следуйте инструкции комиссии и сохраните подтверждение подачи.</div></li><li><div><strong>Проверьте результат</strong><br>Уточните порядок публикации результатов и дальнейшие действия.</div></li></ol>
<div class="panel"><h3>Перед подачей заявления</h3><p>Скачайте памятку для самостоятельной проверки. Она содержит вопросы для уточнения и не заменяет официальный перечень документов.</p><a class="btn" href="admission-checklist.txt" download>Скачать памятку ↓</a></div>
<div class="panel"><h3>Подробные материалы</h3><div class="related-links">${link('choosing','Выбор профессии')}${link('admission-docs','Подготовка документов')}${link('admission-steps','Этапы поступления')}${link('applicants','Личный чек-лист')}${link('faq','Частые вопросы')}</div></div></div>`;
const about=`${intro('about','О лицее','Профессиональный лицей №106 — образовательное учреждение, ориентированное на профессиональную подготовку.')}
<div class="cards">${card('book','Обучение','Теоретическая подготовка помогает сформировать основу профессиональных знаний.','programs.html','Направления')}${card('tool','Практика','Практические задания помогают применять знания при решении профессиональных задач.','article-skills.html','О навыках')}${card('people','Будущим студентам','Информация о подготовке к поступлению и выборе направления.','admission.html','Поступление')}</div>
<div class="panel prose section"><h2>Информация об учреждении</h2><p>Этот сайт подготовлен как учебный проект. Официальные сведения об учредителе, адресе, руководстве и реализуемых программах необходимо дополнить после проверки.</p>${link('contacts','Контактная информация')}</div>`;
const compareOptions=programs.map(([id,i,t])=>`<option value="${id}" data-skills="${programContent[id].skills}" data-url="program-${id}.html">${t}</option>`).join('');
const programPage=`${intro('programs','Направления обучения','Обзор примеров профессиональных направлений. Наличие конкретных программ уточняйте в приёмной комиссии.')}
<div class="filters" aria-label="Фильтр направлений"><button class="filter" data-filter="Все" aria-pressed="true">Все</button><button class="filter" data-filter="Цифровые" aria-pressed="false">Цифровые</button><button class="filter" data-filter="Технические" aria-pressed="false">Технические</button></div><div class="cards">${programCards(programs)}</div>
<section class="panel section workspace-tool" id="compare"><h2>Сравнить направления</h2><p class="sub">Выберите два направления, чтобы сравнить развиваемые навыки.</p>
<div class="tool-form"><label>Первое направление<select data-compare="a">${compareOptions}</select></label><label>Второе направление<select data-compare="b">${compareOptions}</select></label></div>
<div class="compare-results" aria-live="polite"></div></section>`;
const questions=[
 ['Какие направления доступны?','На странице направлений представлены примеры. Актуальный перечень программ нужно уточнить в приёмной комиссии.'],
 ['Какие документы нужны?','Обычно требуется заявление и документ об образовании. Точный перечень, форму и дополнительные требования уточните у комиссии.'],
 ['Когда начинается приём?','Даты зависят от действующих правил приёма. Запросите актуальный график у приёмной комиссии.'],
 ['Можно ли подать заявление онлайн?','Способ подачи зависит от учреждения и действующего порядка приёма. Уточните доступные официальные каналы подачи.'],
 ['Как узнать о зачислении?','Уточните у комиссии, где публикуются результаты и когда необходимо предоставить оригиналы документов.']
];
const pages={
 home,programs:programPage,admission,about,
 news:`${intro('news','Новости и материалы','Подборка полезных материалов об обучении и знакомстве с лицеем.')}<div class="cards">${newsCards(stories)}</div>`,
 docs:`${intro('docs','Документы и памятки','Материалы для подготовки к поступлению и учебным заданиям. Официальные документы учреждения необходимо добавить после проверки.')}
 <div class="cards">${[
 ['file','Памятка абитуриента','Проверочный список перед подачей заявления.','admission-checklist.txt'],
 ['code','Паспорт проекта','Шаблон для цели, этапов и критериев учебного проекта.','project-template.txt'],
 ['tool','Отчёт по практике','Структура отчёта с разделами для задания, результата и выводов.','practice-report-template.txt'],
 ['calendar','План недели','Текстовый шаблон для занятий и самостоятельной работы.','weekly-study-template.txt']
 ].map(([i,t,d,url])=>`<article class="card"><span class="card-icon">${icon(i)}</span><span class="card-number">ШАБЛОН · TXT</span><h3>${t}</h3><p>${d}</p><a class="text-link" href="${url}" download>Скачать ↓</a></article>`).join('')}</div>
 <div class="panel">${link('admission','Порядок поступления')} · ${link('students','Материалы студентам')}</div>`,
 contacts:`${intro('contacts','Контакты','Раздел контактной информации профессионального лицея №106.')}<div class="prose"><div class="panel"><h3>Контактные данные уточняются</h3><p>Адрес, телефон и электронная почта не указаны в исходных материалах. Перед публикацией сайта добавьте проверенные контакты учреждения.</p></div>${link('faq','Вопросы и ответы')}</div>`,
 faq:`${intro('faq','Вопросы и ответы','Ответы на распространённые вопросы о подготовке к поступлению.')}<div class="prose">${questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}${link('admission','Как поступить')}</div>`
};
// Keep the existing contact page unchanged.
for(const [key,body] of Object.entries(pages)){
 if(key!=='contacts')fs.writeFileSync(paths[key][0],layout(key,body));
}
const planner=`<section class="panel workspace-tool"><h2>Мой план недели</h2><p>Записи сохраняются только в текущем браузере.</p>
<form id="planner-form" class="tool-form">
<label>День<select name="day" required><option>Понедельник</option><option>Вторник</option><option>Среда</option><option>Четверг</option><option>Пятница</option><option>Суббота</option><option>Воскресенье</option></select></label>
<label>Время<input name="time" type="time" required></label>
<label class="wide">Занятие или задача<input name="task" maxlength="120" required placeholder="Например, подготовить конспект"></label>
<button class="btn" type="submit">Добавить в план</button></form>
<div id="planner-list" aria-live="polite"></div><p class="sub" id="planner-status" role="status"></p></section>`;
const checklist=`<section class="panel workspace-tool"><h2>Личный чек-лист</h2><p>Отмечайте выполненные действия. Отметки сохраняются в браузере.</p>
<div class="checklist" data-checklist>${['Выбрать интересующее направление','Уточнить сроки приёма','Получить официальный перечень документов','Проверить комплект документов','Уточнить способ подачи заявления'].map((t,i)=>`<label><input type="checkbox" data-check="${i}"> ${t}</label>`).join('')}</div></section>`;
function directoryBody(){
 return `<div class="topic-grid">${groups.map(g=>`<section class="topic-box"><h2>${g}</h2>${groupLinks[g].map(k=>link(k,paths[k][1])).join('')}</section>`).join('')}</div>
 <div class="panel"><h2>Направления</h2><div class="topic-grid">${programs.map(([id,i,t])=>`<a class="text-link" href="program-${id}.html">${t} →</a>`).join('')}</div></div>`;
}
for(const s of sections){
 const related=s.related?`<aside class="related"><h2>По теме</h2>${s.related.map(k=>link(k,paths[k][1])).join('')}</aside>`:'';
 const groupNav=`<aside class="section-sidebar" aria-label="Разделы темы"><span class="card-number">${s.group.toUpperCase()}</span>${groupLinks[s.group].map(k=>`<a href="${paths[k][0]}" ${s.id===k?'aria-current="page"':''}>${paths[k][1]}</a>`).join('')}</aside>`;
 let content=s.tool==='directory'?directoryBody():`<div class="reading-layout">${groupNav}<div class="reading-content">
 ${s.sections.map(([t,d])=>`<section class="panel"><h2>${t}</h2><p>${d}</p></section>`).join('')}
 ${s.resources?`<div class="resource-list">${s.resources.map(([t,url,d])=>`<article class="panel"><h3>${t}</h3><p>${d}</p><a class="text-link" href="${url}" target="_blank" rel="noopener noreferrer">Открыть ресурс ↗</a></article>`).join('')}</div>`:''}
 ${s.tool==='planner'?planner:''}${s.tool==='checklist'?checklist:''}
 ${examples[s.id]?`<section class="example-box"><span class="card-number">ПРАКТИЧЕСКИЙ ПРИМЕР</span><h2>${examples[s.id][0]}</h2><p>${examples[s.id][1]}</p></section>`:''}${related}</div></div>`;
 fs.writeFileSync(paths[s.id][0],layout(s.id,intro(s.id,s.title,s.lead)+content));
}
for(const [id,i,t,d,cat] of programs){
 const detail=programContent[id];
 const body=`${intro('programs',t,d)}<div class="reading-layout"><aside class="section-sidebar"><span class="card-number">НАПРАВЛЕНИЯ</span>${programs.map(([pid,pi,pt])=>`<a href="program-${pid}.html" ${pid===id?'aria-current="page"':''}>${pt}</a>`).join('')}</aside>
 <div class="reading-content"><section class="panel"><h2>Основные темы</h2><p>Примеры тем для знакомства с областью. Содержание конкретной программы уточняйте в лицее.</p><ul>${detail.topics.map(t=>`<li>${t}</li>`).join('')}</ul></section>
 <section class="panel"><h2>Пример учебного проекта</h2><p>${detail.project}</p></section>
 <section class="panel"><h2>Какие навыки развиваются</h2><p>${detail.skills}</p></section>
 <section class="panel"><h2>Как подготовиться</h2><p>${detail.prep}</p></section>
 <div class="actions">${link('admission','Поступление','btn')}${link('programs','Все направления','btn ghost')}</div></div></div>`;
 fs.writeFileSync(`program-${id}.html`,layout('programs',body,t));
}
for(const [id,i,t,d,bodyText] of stories){
 const body=`${intro('news',t,d)}<article class="prose"><div class="panel"><span class="card-number">ПОЛЕЗНЫЙ МАТЕРИАЛ</span><p>${bodyText}</p></div>
 ${articleContent[id].map(([heading,paragraph])=>`<section class="panel"><h2>${heading}</h2><p>${paragraph}</p></section>`).join('')}
 ${link('news','Все материалы')}</article>`;
 fs.writeFileSync(`article-${id}.html`,layout('news',body,t));
}
const search=[...Object.values(paths).map(([url,title])=>({url,title,keywords:sections.find(s=>s.id+'.html'===url)?.lead||''})),...programs.map(([id,i,title,description,category])=>({url:`program-${id}.html`,title,keywords:description+' '+category})),...stories.map(([id,i,title,description])=>({url:`article-${id}.html`,title,keywords:description}))];
fs.writeFileSync('search-index.js','window.SITE_INDEX='+JSON.stringify(search)+';');
console.log('Страницы сайта созданы.');
