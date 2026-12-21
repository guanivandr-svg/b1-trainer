
const fs=require('fs'), vm=require('vm');
const src=fs.readFileSync('/Users/andrei/B1Trainer/web/data.js','utf8');
const ctx={}; vm.createContext(ctx);
vm.runInContext(src+'\n;this.__d={COURSE};', ctx);
const {COURSE}=ctx.__d;
let total=0, problems=[], types={};
const n=s=>String(s).toLowerCase().replace(/[.,!?;:]/g,'').replace(/\s+/g,' ').trim();
for (const L of COURSE.lessons) {
  if (!L.cheat && (!L.algorithm || L.algorithm.length<3)) problems.push(L.id+' нет алгоритма');
  if (!L.cheat && (!L.theory || !L.theory.length)) problems.push(L.id+' нет теории');
  const seen = new Set();
  for (const [i,it] of (L.items||[]).entries()) {
    total++; types[it.t]=(types[it.t]||0)+1;
    const t=L.id+'#'+i;
    if (!it.why || it.why.length < 40) problems.push(t+' короткое объяснение');
    if (!it.rule) problems.push(t+' нет rule');
    const q = it.q || '';
    if (seen.has(q)) problems.push(t+' дубль условия: '+q);
    seen.add(q);
    if (it.t==='choice'||it.t==='gap'||it.t==='translate'||it.t==='transform'||it.t==='error') {
      if (it.t==='choice') { if (typeof it.a!=='number'||it.a<0||it.a>=it.opts.length) problems.push(t+' плохой индекс'); }
      else if (!Array.isArray(it.a)||!it.a.length) problems.push(t+' нет ответов');
    } else if (it.t==='judge') {
      if (typeof it.a!=='boolean') problems.push(t+' judge без boolean');
    } else if (it.t==='sort') {
      if (!Array.isArray(it.cats)||it.cats.length<2) problems.push(t+' sort без cats');
      else if (typeof it.a!=='number'||it.a<0||it.a>=it.cats.length) problems.push(t+' sort плохой индекс');
    } else if (it.t==='multi') {
      if (!Array.isArray(it.a)||!it.a.length) problems.push(t+' multi без ответов');
      else if (it.a.some(x=>x<0||x>=it.opts.length)) problems.push(t+' multi индекс вне opts');
      else if (new Set(it.a).size!==it.a.length) problems.push(t+' multi дубли в ответе');
      if (!Array.isArray(it.opts)||it.opts.length<3) problems.push(t+' multi мало вариантов');
    } else if (it.t==='order') {
      if (n(it.words.join(' '))!==n(it.a)) problems.push(t+' порядок не совпадает');
      if (!it.ru) problems.push(t+' нет ru');
    } else problems.push(t+' неизвестный тип '+it.t);
  }
}
// распределение по урокам
COURSE.lessons.forEach(L=>{ if(!L.cheat) console.log(L.id, (L.items||[]).length); });
console.log('ВСЕГО заданий:', total);
console.log('по типам:', JSON.stringify(types));
console.log(problems.length ? 'ПРОБЛЕМЫ:\n'+problems.join('\n') : 'OK: структура в порядке');
