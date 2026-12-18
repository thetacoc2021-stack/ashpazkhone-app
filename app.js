const ingredients=[['🥩','گوشت'],['🍗','مرغ'],['🥚','تخم‌مرغ'],['🍅','گوجه فرنگی'],['🧅','پیاز'],['🧀','پنیر'],['🥔','سیب‌زمینی'],['🍄','قارچ'],['🍚','برنج']];
const foods=[['کباب تابه‌ای','گوشت، پیاز، گوجه فرنگی','🍖'],['املت گوجه فرنگی','تخم‌مرغ، گوجه فرنگی، پیاز','🍳'],['خوراک مرغ و قارچ','مرغ، قارچ، پیاز، خامه','🍗'],['ماکارونی','ماکارونی، گوشت، سس گوجه','🍝'],['سوپ قارچ','قارچ، شیر، خامه، هویج','🍲']];
const saved=[['لازانیا','ورقه لازانیا، گوشت، پیاز، گوجه فرنگی','🍝'],['قیمه','گوشت، لپه، پیاز، لیمو عمانی','🍛'],['لوبیا پلو','برنج، لوبیا سبز، گوشت','🍚'],['مرغ زعفرانی','مرغ، زعفران، پیاز، کره','🍗'],['سالاد سزار','کاهو، مرغ، پنیر پارمزان','🥗']];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function renderChips(){ $('#ingredientChips').innerHTML=ingredients.map((x,i)=>`<button class="chip ${[3,4].includes(i)?'selected':''}" data-i="${i}">${x[0]} ${x[1]}</button>`).join(''); $$('.chip').forEach(b=>b.onclick=()=>b.classList.toggle('selected')); }
function row(item,save=false){return `<article class="food-row"><div class="thumb">${item[2]}</div><div class="food-info"><b>${item[0]}</b><small>${item[1]}</small></div>${save?'<span class="arrow">⋮</span>':'<span class="arrow">›</span>'}</article>`}
function renderResults(){ $('#resultList').innerHTML=foods.slice(0,3).map(x=>row(x)).join(''); }
function renderSaved(list=saved){$('#savedList').innerHTML=list.map(x=>row(x,true)).join('');}
function switchView(view){$$('.page').forEach(p=>p.classList.toggle('active',p.id===view+'Page'));$$('.tab').forEach(t=>t.classList.toggle('active',t.dataset.view===view));window.scrollTo({top:0,behavior:'smooth'});}
$$('[data-view]').forEach(x=>x.onclick=()=>switchView(x.dataset.view));
$('#searchInput').addEventListener('input',e=>renderSaved(saved.filter(x=>x[0].includes(e.target.value))));
$('#addBtn').onclick=()=>{saved.unshift(['غذای جدید','مواد اولیه را اضافه کنید','🥘']);renderSaved();showToast('غذای جدید به لیست اضافه شد ✓')};
$('#recommendBtn').onclick=()=>{showToast('پیشنهادها بر اساس مواد شما به‌روز شد ✨');renderResults()};
$$('#modeOptions button').forEach(b=>b.onclick=()=>{$$('#modeOptions button').forEach(x=>x.classList.remove('chosen'));b.classList.add('chosen');document.body.classList.toggle('dark',b.dataset.mode==='dark')});
$$('#colorOptions .color').forEach(b=>b.onclick=()=>{$$('#colorOptions .color').forEach(x=>x.classList.remove('chosen'));b.classList.add('chosen');const colors={green:'#0ca647',blue:'#2c80df',red:'#e53e46',yellow:'#d8a400'};document.documentElement.style.setProperty('--accent',colors[b.dataset.color])});
function showToast(t){$('#toast').textContent=t;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),2200)}
renderChips();renderResults();renderSaved();
