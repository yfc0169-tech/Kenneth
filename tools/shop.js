// 星星商店：扭蛋贴纸、小装扮、奖励券（家长兑现）。两个孩子的 App 共用。
// 用法：SHOP.init({key, getStars, setStars, mascot:'css selector', who:'Kira'})
(function(){
const STK=[['🐶','小狗'],['🐱','小猫'],['🐰','小兔'],['🐼','熊猫'],['🦊','狐狸'],['🐸','青蛙'],['🐧','企鹅'],['🐨','考拉'],['🐯','老虎'],['🦁','狮子'],['🐷','小猪'],['🐵','猴子'],
 ['🐳','鲸鱼'],['🐙','章鱼'],['🦋','蝴蝶'],['🐞','瓢虫'],['🍓','草莓'],['🍉','西瓜'],['🍩','甜甜圈'],['🍦','冰淇淋'],['🧁','小蛋糕'],['🍭','棒棒糖'],['🚀','火箭'],['🚂','小火车'],
 ['⚽','足球'],['🎸','吉他'],['🌈','彩虹'],['⛄','雪人'],['🌻','向日葵'],['🍄','蘑菇'],['🦄','独角兽','rare'],['🐉','小龙','rare'],['🦖','恐龙','rare'],['👑','皇冠','rare'],['💎','钻石','rare'],['🏆','奖杯','rare']];
const HATS=[['🎀','蝴蝶结',30],['🧢','棒球帽',40],['🌸','小花',30],['🎩','魔术帽',80],['⭐','星星发卡',60],['👑','皇冠',120]];
const DEF_COUPONS=[['看动画片 15 分钟',60],['吃一个小零食',50],['晚睡 15 分钟',80],['选今天的晚饭菜',100],['买一本新书',200],['周末去公园玩',300]];
const GACHA=20;
let C,T;
const load=()=>{try{T=JSON.parse(localStorage.getItem(C.key))}catch(e){}T=T||{};T.stk=T.stk||{};T.hats=T.hats||[];T.hat=T.hat||'';T.cps=T.cps||DEF_COUPONS.map(([n,p])=>({n,p}));T.mine=T.mine||[]};
const save=()=>{try{localStorage.setItem(C.key,JSON.stringify(T))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=`.shop-ov{position:fixed;inset:0;z-index:999;background:rgba(40,30,80,.45);display:flex;align-items:center;justify-content:center;padding:12px;font-family:inherit}
.shop-box{background:#fff;border-radius:24px;width:min(760px,100%);max-height:94vh;overflow:auto;padding:18px 18px 22px;box-shadow:0 10px 0 rgba(0,0,0,.12)}
.shop-top{display:flex;align-items:center;gap:10px;margin-bottom:10px}.shop-top h2{flex:1;margin:0;font-size:24px}
.shop-st{background:#fff6cc;border-radius:999px;padding:6px 14px;font-weight:900;font-size:20px}
.shop-x{border:0;background:#eee;border-radius:999px;font-size:20px;width:44px;height:44px;cursor:pointer}
.shop-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px}
.shop-tabs button{border:3px solid #e5e0f5;background:#faf8ff;border-radius:14px;padding:10px 4px;font-size:16px;font-weight:800;cursor:pointer;color:#333}
.shop-tabs .on{background:#7c5cff;border-color:#7c5cff;color:#fff}
.shop-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:10px}
.shop-it{border:3px solid #eee;border-radius:16px;padding:10px 4px;text-align:center;background:#fff;font-size:14px;font-weight:700;color:#555}
.shop-it b{display:block;font-size:42px;line-height:1.2}.shop-it.no b{filter:grayscale(1) opacity(.25)}.shop-it.rare{border-color:#ffc83d;background:#fffbe8}
.shop-btn{border:0;border-radius:14px;background:#ff8a3d;color:#fff;font-weight:900;font-size:18px;padding:12px 20px;cursor:pointer;box-shadow:0 4px 0 #d9652a}
.shop-btn:disabled{background:#ccc;box-shadow:0 4px 0 #aaa}.shop-btn.sm{font-size:15px;padding:8px 12px}.shop-btn.gr{background:#2ec27e;box-shadow:0 4px 0 #1e9a60}.shop-btn.gy{background:#eee;color:#555;box-shadow:0 4px 0 #ccc}
.shop-c{text-align:center}.shop-row{display:flex;align-items:center;gap:10px;border:3px solid #f0ecfb;border-radius:16px;padding:10px 12px;margin-bottom:8px;font-size:18px;font-weight:700}
.shop-row span{flex:1}.shop-note{color:#777;font-size:14px;text-align:center;margin:10px 0}
.shop-cap{font-size:96px;display:inline-block;margin:10px 0}.shop-shake{animation:shopShake .5s 3}.shop-pop{animation:shopPop .6s}
@keyframes shopShake{0%,100%{transform:rotate(0)}25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}
@keyframes shopPop{0%{transform:scale(.2)}70%{transform:scale(1.25)}100%{transform:scale(1)}}
.shop-in{font-size:18px;padding:8px;border:2px solid #ddd;border-radius:10px;width:100%;box-sizing:border-box}
.shop-hatw{position:relative;display:inline-block;flex:none;line-height:0}.shop-hatw:has(.shop-hat){margin-top:calc(var(--hs,32px)*.45)}.shop-hat{position:absolute;left:50%;top:-6%;transform:translate(-50%,-55%);font-size:var(--hs,32px);line-height:1;pointer-events:none}
.shop-open{cursor:pointer;border:0;font-family:inherit}`;
function stars(){return C.getStars()}
function spend(n){if(stars()<n)return false;C.setStars(stars()-n);return true}
function hatOn(){document.querySelectorAll(C.mascot).forEach(m=>{let w=m.parentElement;if(!w.classList.contains('shop-hatw')){w=document.createElement('span');w.className='shop-hatw';m.replaceWith(w);w.appendChild(m)}
  let h=w.querySelector('.shop-hat');if(!T.hat){h&&h.remove();return}if(!h){h=document.createElement('span');h.className='shop-hat';w.appendChild(h)}
  if(h.textContent!==T.hat)h.textContent=T.hat;w.style.setProperty('--hs',Math.max(22,m.getBoundingClientRect().width*.42)+'px')})}
let ov,tab='gacha';
function open(t){tab=t||tab;ov=document.createElement('div');ov.className='shop-ov';ov.onclick=e=>{if(e.target===ov)close()};document.body.appendChild(ov);render()}
function close(){ov&&ov.remove();ov=null;C.refresh&&C.refresh();hatOn()}
function render(body){if(!ov)return;
  ov.innerHTML=`<div class="shop-box"><div class="shop-top"><h2>🎁 星星商店</h2><span class="shop-st">⭐ ${stars()}</span><button class="shop-x" id="shx" aria-label="关闭">✕</button></div>
  <div class="shop-tabs">${[['gacha','🥚 扭蛋'],['book','📒 贴纸册'],['hat','🎀 装扮'],['cp','🎟️ 奖励券']].map(([k,n])=>`<button data-t="${k}" class="${k===tab?'on':''}">${n}</button>`).join('')}</div><div id="shb"></div></div>`;
  ov.querySelector('#shx').onclick=close;ov.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;render()});
  const el=ov.querySelector('#shb');(body||VIEWS[tab])(el)}
const have=()=>STK.filter(s=>T.stk[s[0]]).length;
const VIEWS={
 gacha(el){const left=STK.filter(s=>!T.stk[s[0]]);
  el.innerHTML=`<div class="shop-c"><div class="shop-cap" id="cap">🥚</div><p style="font-size:18px;font-weight:800">${GACHA} 颗星星扭一次，扭出一张新贴纸！</p>
   <p class="shop-note">已经收集 ${have()} / ${STK.length} 张，金色的是稀有贴纸</p>
   ${left.length?`<button class="shop-btn" id="go" ${stars()<GACHA?'disabled':''}>扭一个（⭐${GACHA}）</button>${stars()<GACHA?`<p class="shop-note">还差 ${GACHA-stars()} 颗星星，去学习赚星星吧！</p>`:''}`:'<p style="font-size:20px">🎉 全部贴纸都收集齐了，太厉害了！</p>'}</div>`;
  const go=el.querySelector('#go');if(go)go.onclick=()=>{if(!spend(GACHA))return;go.disabled=true;
   const rare=left.filter(s=>s[2]),norm=left.filter(s=>!s[2]);const pool=(rare.length&&(Math.random()<.15||!norm.length))?rare:norm;const s=pool[Math.random()*pool.length|0];
   T.stk[s[0]]=Date.now();save();const cap=el.querySelector('#cap');cap.classList.add('shop-shake');
   setTimeout(()=>{render(e=>{e.innerHTML=`<div class="shop-c"><div class="shop-cap shop-pop">${s[0]}</div><p style="font-size:24px;font-weight:900">${s[2]?'✨ 稀有贴纸！':'新贴纸！'}${esc(s[1])}</p>
     <p class="shop-note">已经收集 ${have()} / ${STK.length} 张</p><button class="shop-btn" id="again">再扭一个</button> <button class="shop-btn gy" id="tobook">看贴纸册</button></div>`;
     e.querySelector('#again').onclick=()=>{tab='gacha';render()};e.querySelector('#tobook').onclick=()=>{tab='book';render()}})},1500)}},
 book(el){el.innerHTML=`<p class="shop-note">收集了 ${have()} / ${STK.length} 张</p><div class="shop-grid">${STK.map(s=>`<div class="shop-it ${T.stk[s[0]]?'':'no'} ${s[2]?'rare':''}"><b>${s[0]}</b>${T.stk[s[0]]?esc(s[1]):'？'}</div>`).join('')}</div>`},
 hat(el){el.innerHTML=`<p class="shop-note">买了以后，可以给${esc(C.pet||'小伙伴')}戴上！</p><div class="shop-grid">${HATS.map(([e,n,p])=>{const own=T.hats.includes(e),on=T.hat===e;
   return `<div class="shop-it"><b>${e}</b>${esc(n)}<div style="margin-top:6px">${own?`<button class="shop-btn sm ${on?'gy':'gr'}" data-w="${e}">${on?'摘下':'戴上'}</button>`:`<button class="shop-btn sm" data-b="${e}" ${stars()<p?'disabled':''}>⭐${p}</button>`}</div></div>`}).join('')}</div>`;
  el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const h=HATS.find(x=>x[0]===b.dataset.b);if(!spend(h[2]))return;T.hats.push(h[0]);T.hat=h[0];save();hatOn();render()});
  el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{T.hat=T.hat===b.dataset.w?'':b.dataset.w;save();hatOn();render()})},
 cp(el){const mine=T.mine.filter(m=>!m.used);
  el.innerHTML=`${mine.length?`<h3 style="margin:4px 0 8px">我的奖励券</h3>${mine.map((m,i)=>`<div class="shop-row" style="background:#fffbe8">🎟️<span>${esc(m.n)}</span><button class="shop-btn sm gr" data-u="${T.mine.indexOf(m)}">爸爸妈妈确认</button></div>`).join('')}<p class="shop-note">拿给爸爸妈妈看，兑现以后由爸爸妈妈点「确认」</p>`:''}
   <h3 style="margin:10px 0 8px">用星星换奖励</h3>${T.cps.map((c,i)=>`<div class="shop-row"><span>${esc(c.n)}</span><button class="shop-btn sm" data-c="${i}" ${stars()<c.p?'disabled':''}>⭐${c.p}</button></div>`).join('')}
   <p class="shop-c" style="margin-top:14px"><button class="shop-btn gy sm" id="par">👨‍👩‍👧 家长设置</button></p>`;
  el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=T.cps[b.dataset.c];render(e=>{e.innerHTML=`<div class="shop-c"><p style="font-size:22px;font-weight:800">用 ⭐${c.p} 换「${esc(c.n)}」吗？</p><button class="shop-btn" id="y">换！</button> <button class="shop-btn gy" id="n">再想想</button></div>`;
   e.querySelector('#n').onclick=()=>render();e.querySelector('#y').onclick=()=>{if(!spend(c.p))return;T.mine.push({n:c.n,t:Date.now()});save();render(e2=>{e2.innerHTML=`<div class="shop-c"><div class="shop-cap shop-pop">🎟️</div><p style="font-size:22px;font-weight:900">换到了「${esc(c.n)}」！</p><p class="shop-note">快拿给爸爸妈妈看吧</p><button class="shop-btn" id="ok">好的</button></div>`;e2.querySelector('#ok').onclick=()=>render()})}})});
  el.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>gate(()=>{T.mine[b.dataset.u].used=Date.now();save();render()}));
  el.querySelector('#par').onclick=()=>gate(parent)}};
function gate(ok){const a=12+Math.random()*80|0,b=12+Math.random()*80|0;
  render(e=>{e.innerHTML=`<div class="shop-c"><p style="font-size:18px;font-weight:800">这一步请爸爸妈妈来做</p><p style="font-size:30px;font-weight:900">${a} × ${b} = ?</p>
   <input class="shop-in" id="ga" inputmode="numeric" style="max-width:200px;text-align:center"><p><button class="shop-btn" id="gok">确定</button> <button class="shop-btn gy" id="gno">取消</button></p><p class="shop-note" id="gm"></p></div>`;
   e.querySelector('#gno').onclick=()=>render();e.querySelector('#gok').onclick=()=>{if(+e.querySelector('#ga').value===a*b)ok();else e.querySelector('#gm').textContent='不对哦，再算一算'}})}
function parent(){render(e=>{e.innerHTML=`<h3 style="margin:4px 0">家长设置：奖励券</h3><p class="shop-note">可以改名字和需要的星星数，也可以加新的</p>
  ${T.cps.map((c,i)=>`<div class="shop-row"><input class="shop-in" data-n="${i}" value="${esc(c.n)}"><input class="shop-in" data-p="${i}" value="${c.p}" inputmode="numeric" style="width:90px"><button class="shop-btn sm gy" data-d="${i}">删</button></div>`).join('')}
  <p class="shop-c"><button class="shop-btn sm gy" id="add">＋ 加一个</button></p>
  <h3 style="margin:14px 0 4px">奖励星星</h3><p class="shop-c">${[5,10,20,50].map(n=>`<button class="shop-btn sm gr" data-g="${n}">+${n}⭐</button>`).join(' ')}</p><p class="shop-note" id="gm">现在有 ⭐${stars()}</p>
  ${T.mine.some(m=>m.used)?`<h3 style="margin:14px 0 4px">已经兑现的奖励券</h3>${T.mine.filter(m=>m.used).slice(-8).reverse().map(m=>`<div class="shop-note" style="text-align:left">✅ ${esc(m.n)}　${new Date(m.used).toLocaleDateString()}</div>`).join('')}`:''}
  <p class="shop-c" style="margin-top:14px"><button class="shop-btn" id="sv">保存</button></p>`;
  const rd=()=>{e.querySelectorAll('[data-n]').forEach(x=>{T.cps[x.dataset.n].n=x.value.trim()||'奖励'});e.querySelectorAll('[data-p]').forEach(x=>{T.cps[x.dataset.p].p=Math.max(1,parseInt(x.value)||1)})};
  e.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{rd();T.cps.splice(+b.dataset.d,1);save();parent()});
  e.querySelector('#add').onclick=()=>{rd();T.cps.push({n:'新的奖励',p:100});save();parent()};
  e.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{C.setStars(stars()+ +b.dataset.g);e.querySelector('#gm').textContent=`现在有 ⭐${stars()}`;ov.querySelector('.shop-st').textContent=`⭐ ${stars()}`});
  e.querySelector('#sv').onclick=()=>{rd();save();tab='cp';render()}})}
window.SHOP={init(cfg){C=cfg;load();const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  new MutationObserver(()=>hatOn()).observe(document.body,{childList:true,subtree:true});hatOn()},open,close};
})();
