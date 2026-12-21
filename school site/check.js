const fs=require('node:fs');
const path=require('node:path');
const files=fs.readdirSync('.').filter(f=>f.endsWith('.html'));
let errors=0,links=0;
for(const file of files){
  const html=fs.readFileSync(file,'utf8');
  const ids=new Set();
  for(const match of html.matchAll(/\bid="([^"]+)"/g)){
    if(ids.has(match[1])){console.error(file,'Повтор ID:',match[1]);errors++}
    ids.add(match[1]);
  }
  for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const target=match[1];
    if(/^(https?:|mailto:|tel:)/.test(target))continue;
    if(target.startsWith('#')){
      if(!ids.has(target.slice(1))){console.error(file,'Нет якоря:',target);errors++}
      continue;
    }
    links++;
    if(!fs.existsSync(path.join('.',target))){console.error(file,'→',target);errors++}
  }
  if(!html.includes('<main ')||!html.includes('lang="ru"')){console.error('Некорректная страница',file);errors++}
  if(!/<title>[^<]+<\/title>/.test(html)){console.error('Нет заголовка',file);errors++}
}
for(const section of require('./section-content.js')){
  if(!files.includes(section.id+'.html')){console.error('Нет раздела',section.id);errors++}
}
console.log(`Страниц: ${files.length}. Локальных ссылок и ресурсов: ${links}. Ошибок: ${errors}.`);
process.exitCode=errors?1:0;
