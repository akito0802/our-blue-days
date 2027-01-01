/* EVENT 0013 isolated presentation. Existing assets only; no new character art. */
(function(root){
'use strict';
const TITLE='琥珀のカンタービレ',PALETTE={brown:'#BA9270',espresso:'#49362B',milk:'#F5E9D8',caramel:'#D8B99C',sage:'#A3B49A',rose:'#E4C7B8'};
const assets={background:'assets/backgrounds/dialogue/cafe.webp',work:'assets/characters/mashiro.webp',worried:'assets/characters/expressions/mashiro.webp',free:'assets/characters/free/mashiro.webp',reactions:'assets/characters/reactions/mashiro.webp',casual:'assets/characters/casual/mashiro.webp',summer:'assets/characters/summer/mashiro.webp',gestures:'assets/characters/gestures/mashiro.webp'};
const verifiedPaths=Object.values(assets);
// Exact atlas frame bounds reused from index.html. Negative top is clipped to image bounds.
const frames={free:{neutral:[1254,1254,173,0,326,1254],worried:[1254,1254,783,0,327,1254]},reactions:{laugh:[1536,1024,142,0,272,1024],shy:[1536,1024,637,0,272,1024],surprise:[1536,1024,1133,0,272,1024]}};
const tones=['warm','friendly','trust','neutral','quiet','boundary'];
function faceFor(psych={},reaction=6){
 if(psych['警戒心']>=60||psych['不快感']>=50||reaction===9)return 'worried';
 if(reaction===5)return 'shy';if(reaction===7)return 'surprise';
 if(psych['安心感']>=55||reaction===0)return 'laugh';return 'neutral';
}
function sprite(working,face){
 if(working)return {path:face==='worried'?assets.worried:assets.work,frame:null,face:face==='worried'?'worried':'neutral',fallback:face!=='neutral'&&face!=='worried'};
 if(frames.reactions[face])return {path:assets.reactions,frame:frames.reactions[face],face};
 const f=frames.free[face]||frames.free.neutral;return {path:assets.free,frame:f,face:frames.free[face]?face:'neutral'};
}
function resultModel(ending,result){
 if(!ending||!/^ED(?:0[1-9]|[12][0-9]|30)$/.test(ending.id)||typeof ending.title!=='string'||typeof ending.line!=='string')return null;
 const n=Number(ending.id.slice(2)),score=typeof result?.score==='number'&&Number.isFinite(result.score)&&result.score>=0&&result.score<=100?result.score:null;
 const rank=score===null?'保留':score>=90?'S':score>=75?'A':score>=60?'B':score>=40?'C':score>=20?'D':'E';
 return {id:ending.id,title:ending.title,line:ending.line,tone:tones[Math.floor((n-1)/5)],score,rank,endingBand:ending.rankBand};
}
function node(doc,tag,cls,txt){const el=doc.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el}
function art(doc,spec){
 const holder=node(doc,'div','e13-portrait');const img=node(doc,'img','e13-portrait-img');img.alt='橘真白（'+spec.face+'）';img.decoding='async';
 if(spec.frame){const [w,h,x,y,fw,fh]=spec.frame;holder.style.aspectRatio=fw+'/'+fh;img.classList.add('e13-atlas');img.style.width=w/fw*100+'%';img.style.height=h/fh*100+'%';img.style.left=-x/fw*100+'%';img.style.top=-y/fh*100+'%'}
 img.addEventListener('error',()=>{holder.replaceChildren(node(doc,'span','e13-art-fallback','橘 真白'));holder.dataset.assetError='true'},{once:true});img.src=spec.path;holder.append(img);return holder;
}
function makeScene(doc,working,face){
 const scene=node(doc,'div','e13-scene');const bg=node(doc,'img','e13-backdrop');bg.alt='';bg.decoding='async';bg.addEventListener('error',()=>{bg.remove();scene.dataset.assetError='true'},{once:true});bg.src=assets.background;scene.append(bg,art(doc,sprite(working,face)));return scene;
}
function render(container,model,handlers={}){
 const doc=container.ownerDocument;const shell=node(doc,'section','e13-shell');shell.dataset.phase=model.phase;const header=node(doc,'div','e13-brand');header.append(node(doc,'span',null,'OUR BLUE DAYS'),node(doc,'span',null,'EVENT 0013'));shell.append(header);
 const ending=model.phase==='result'?resultModel(model.ending,model.result):null;
 if(model.phase==='result'&&!ending)throw Error('invalid ending');
 if(ending)shell.dataset.tone=ending.tone;
 const title=node(doc,'h1','e13-title',TITLE);shell.append(title,node(doc,'p','e13-subtitle','橘 真白 · 2027.04.24 14:00 · カフェ'));
 shell.append(makeScene(doc,model.working!==false,ending&&ending.tone==='boundary'?'worried':faceFor(model.psychology,model.reaction)));
 const content=node(doc,'div','e13-content');
 if(ending){content.append(node(doc,'p','e13-kicker',ending.id+' · ENDING'),node(doc,'h2','e13-ending',ending.title));const rank=node(doc,'p','e13-rank',ending.score===null?'総合評価：保留':'総合評価：'+ending.score+'点 / '+ending.rank);content.append(rank,node(doc,'p','e13-speaker','橘 真白'),node(doc,'p','e13-line',ending.line));}
 else if(model.phase==='title'){content.append(node(doc,'p','e13-kicker','FIRST ENCOUNTER'),node(doc,'h2','e13-ending','午後のカフェ、新しい出会い。'),node(doc,'p','e13-line','料理と仕事、そして思いやり。何気ない一杯から、少しずつ始まる物語。'));}
 else{if(model.playerLine){content.append(node(doc,'p','e13-speaker',model.playerName||'主人公'),node(doc,'p','e13-player-line',model.playerLine));}if(model.line){content.append(node(doc,'p','e13-speaker',model.speakerName||'橘 真白'),node(doc,'p','e13-line',model.line));}}
 const actions=node(doc,'div','e13-actions');
 const add=(label,fn)=>{if(typeof fn!=='function')return;const b=node(doc,'button','e13-button',label);b.type='button';b.addEventListener('click',fn);actions.append(b)};
 if(model.phase==='title')add('イベントを開始',handlers.start);
 else if(ending)add('終了する',handlers.finish);
 else for(const c of model.choices||[])add(c.label,c.onClick);
 content.append(actions);shell.append(content);container.replaceChildren(shell);return shell;
}
const api={TITLE,PALETTE,assets,verifiedPaths,faceFor,sprite,resultModel,render};
root.OBDEvent13Presentation=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
