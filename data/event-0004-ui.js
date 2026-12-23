/* EVENT 0004 — integration draft. Keep legacy UI/state and prior events intact. */
function installEvent0004(){
 const E=globalThis.OBD_EVENT0004_CORE;
 if(!E||!E.catalog.length)return;
 const APPROVED=globalThis.OBD_EVENT0004_APPROVED, DETAIL=globalThis.OBD_EVENT0004_DETAIL;
 const TITLE='花風のロンド',route=['entrance','gate','promenade','residentialstreet','residentialstreet'];
 const busy=s=>s.finished||s.phone.appointments.some(x=>x.status==='active')||s.school?.seatStory?.active||s.complex?.q008?.active||s.complex?.q009?.active||q10(s).active;
 const eligible=s=>!!s&&!s.event0004&&s.event0003?.status==='completed'&&s.elapsed>=900&&s.elapsed<=1110&&WORLD.places[s.location]?.kind==='school'&&!busy(s);
 const active=()=>state?.event0004&&['active','result'].includes(state.event0004.status)?state.event0004:null;
 const person=()=>PEOPLE.find(x=>x.id==='misaki');
 function begin(s){if(!eligible(s))return false;s.event0004=E.blank(s.elapsed);s.location='entrance';s.visited=[...new Set([...s.visited,'entrance'])];return true}
 const baseTravel=travel;
 travel=function(s,to){if(to==='home'&&eligible(s))return begin(s);const ok=baseTravel(s,to);if(ok)deliver(s);return ok};
 const baseValidate=validate;
 validate=function(s){const raw=s.event0004,v=baseValidate(s);if(!raw)return v;const a=E.restore(raw);if(!a)throw Error('EVENT 0004 保存内容が不正です');
 if(raw.status==='completed'){if(a.status!=='result'||v.elapsed<a.minute)throw Error('EVENT 0004 完了状態が不正です');a.status='completed';a.phase='completed';a.delivered=raw.delivered===true;}
 else if(v.elapsed!==a.at||v.location!=='entrance')throw Error('EVENT 0004 進行状態が不正です');
 v.event0004=a;return v};
 function deliver(s){const a=s?.event0004;if(a?.status!=='completed'||a.delivered||s.location!=='home'||!s.phone.contacts.includes('misaki'))return;
 const line=a.ending===14?'今日は一緒に帰れなかったけど、また明日ね。':a.ending===11||a.ending===12?'今日は少し気になったことがあったけど、また落ち着いて話そうね。':a.promise?'今日はありがとう！ 明日の待ち合わせ、また相談しようね。':'今日はお疲れ！ 明日もよろしくね。';
 phonePush(s,'misaki','npc',line,s.elapsed);a.delivered=true;remember(s.npcs.misaki,s.elapsed,'入学式当日の帰宅後の連絡','player');}
 function finish(a){if(storageBusy||active()!==a||a.status!=='result')return;
 const s=state,r=s.relations.misaki.player,rev=s.relations.player.misaki;
 // Apply only earned deltas to legacy relation model; preserve pre-existing values.
 for(const k of ['affection','friendship','trust'])r[k]=clamp(r[k]+a.stats[k]-E.initial[k]);r.met=rev.met=true;
 const loc=route[a.stage];a.status='completed';a.phase='completed';a.delivered=false;
 if(s.elapsed<a.minute)tick(s,a.minute-s.elapsed);
 s.location=loc;s.visited=[...new Set([...s.visited,...route.slice(0,a.stage+1)])];
 setNPCPlan(person(),s.npcs.misaki,s.elapsed,false);
 remember(s.npcs.misaki,s.elapsed,TITLE+'：'+E.ends[a.ending],'player');
 if(a.promise)remember(s.npcs.misaki,s.elapsed,'明日以降の約束について話した。','player');
 s.speaker='ナレーション';s.dialogue='美咲との下校イベントが終わった。';tab='action';collect(s);save(true);render();}
 let rendered=false,artKey='',spriteKey='';
 function choose(k,v){if(storageBusy||pendingCut)return;const a=active();if(!a||!E.act(a,k,v))return;playSfx();save(true);draw()}
 function draw(){const a=active();if(!a)return;cancelCut();e1CleanupPro();showGame();audioStop();rendered=true;$('nav').hidden=true;
 const p=$('panel'),art=$('sceneArt'),sprite=$('scenePerson'),place=route[a.stage],env=environment(a.minute),last=a.history.at(-1);
 $('game').classList.add('obd-event0001');document.body.classList.toggle('large',state.settings.largeText);
 $('date').textContent='2027年4月7日（水）';$('grade').textContent='高校1年・放課後';$('clock').textContent=String(Math.floor(a.minute/60)).padStart(2,'0')+':'+String(a.minute%60).padStart(2,'0');$('weatherInfo').textContent=WEATHER[env.weather]||'';$('place').textContent=E.places[a.stage];$('status').textContent='';$('dialogue').onclick=null;$('dialogue').style.fontStyle='';
 const key=place+':'+env.light+':'+env.weather;if(artKey!==key||art.dataset.e4!=='yes'){const cfg=talkSetting(place,env);paintScene(art,place,a.minute,state.settings.effects,cfg?'assets/backgrounds/dialogue/'+cfg.file+'.webp':null);art.dataset.e4='yes';artKey=key;}
 const face=last?.kind==='compliment'||/照れ|頬を赤/.test(last?.cue||'')?'shy':last?.kind==='hurt'||/真剣|不安|心配|笑顔が消/.test(last?.cue||'')?'serious':last?.kind==='kind'||last?.kind==='nostalgia'||/明るい笑顔|満面|懐かし/.test(last?.cue||'')?'laugh':'neutral';
 const idx=Math.max(0,faceChoices('misaki').findIndex(f=>f.key===face));if(spriteKey!==String(idx)||!sprite.firstChild){sprite.replaceChildren(castImage(person(),idx,false,false,'uniform',true));spriteKey=String(idx)}
 p.replaceChildren();head(p,TITLE,'EVENT 0004｜'+E.places[a.stage]);
 $('speaker').textContent='桜庭美咲';$('dialogue').textContent=last?.line||APPROVED?.openingIntro.reply||'お疲れ！ 高校初日、どうだった？';
 const ctl=(label,k,v)=>btn(label,()=>choose(k,v),'choice');
 if(a.phase==='opening'){p.append(node('p',APPROVED?.openingIntro.narration||'放課後の昇降口。美咲が小走りで近づき、後ろから肩を軽く叩いた。'));E.openings.forEach((o,i)=>p.append(ctl(o[0],'opening',i)))}
 else if(a.phase==='invite'){if(last?.player)p.append(node('p','僕：'+last.player));if(last?.cue)p.append(node('small',last.cue));p.append(node('p','美咲：「ねえ、一緒に帰ろうよ！」'),ctl('一緒に帰る','invite',true),ctl('今日は別々に帰る','invite',false))}
 else if(a.phase==='walk'){if(last?.player)p.append(node('p','僕：'+last.player));if(last?.type==='silence')p.append(node('p','（二人はしばらく黙って歩いた。）'));
 const topics=E.available(a);if(a.schema===2)p.append(node('small','開発確認版：未復元の台詞は仮素材として表示。正式版ではありません。'));for(const special of [false,true]){const list=topics.filter(t=>t.special===special);if(!list.length)continue;const d=node('details',undefined,'card');d.open=!special;d.append(node('summary',(special?'特殊会話':'通常会話')+'（'+list.length+'）'));for(const t of list)d.append(ctl((t.source==='provisional'?'［仮］':'')+t.title+'：'+t.line,'topic',t));p.append(d)}p.append(ctl('黙って歩く','silence',null),ctl('ここで別れる','leave',null))}
 else if(a.phase==='dialogue'){const t=E.catalog.find(t=>t.id===a.cursor.id);p.append(node('h3',t.title),node('p','僕：'+last.player),node('small','会話 '+a.cursor.round+' / 5'));if(a.cursor.round===2){[t.pairs[2],...t.alternatives].forEach((pair,i)=>p.append(ctl(pair[0],'next',i)));}else p.append(ctl('次へ','next',0));p.append(ctl('この話題を終える','stopTopic',null),ctl('ここで別れる','leave',null));}
 else if(a.phase==='closing'){p.append(node('h3',E.ends[a.ending]),node('p','僕：'+last.player),ctl('次へ','closeNext',null));}
 else if(a.status==='result'){p.append(node('h3',E.ends[a.ending]),node('p','総合評価：'+E.rank(a)));if(a.schema===2){if(last?.type==='ending'&&last.player)p.append(node('p','僕：'+last.player));p.append(node('p',APPROVED.endings[a.ending].epilogue));const detail=node('details',undefined,'card');detail.append(node('summary','心理・印象の詳細'));for(const x of DETAIL.psychology)detail.append(node('p',x.name+' '+a.psychology[x.id]));for(const x of DETAIL.impressions)detail.append(node('p',x.name+' '+x.initial+' → '+a.impressions[x.id]));p.append(detail);}const d=node('details',undefined,'card');d.append(node('summary','関係値の詳細'));const labels=['好感度','信頼','親密','友情','潜在恋愛','恋心の自覚','安心','警戒','独占','嫉妬','関心','関係変化不安','思い出愛着','恋愛積極性','精神依存'];Object.keys(E.initial).forEach((k,i)=>d.append(node('p',labels[i]+' '+E.initial[k]+' → '+a.stats[k])));p.append(d,btn('自由行動へ戻る',()=>finish(a),'primary'))}
 const history=node('details',undefined,'card');history.append(node('summary','会話履歴'));for(const row of a.history){if(row.player)history.append(node('p','僕：'+row.player));if(row.line)history.append(node('p','美咲：'+row.line));}p.append(history,btn('途中セーブ',()=>save(true)),btn('タイトルへ（保存）',async()=>{await save(true);show('title')}));p.scrollTop=0;
 }
 const baseRender=render;
 render=function(){if(state&&!proActive()&&!e1Active()&&!['active','result'].includes(state.event0002?.status)&&!['active','result'].includes(state.event0003?.status)){
 if(['entrance','gate'].includes(state.location)&&begin(state))save(true);
 if(active()){draw();return}
 if(state.event0004?.status==='completed'&&state.location==='home'&&!state.event0004.delivered&&state.phone.contacts.includes('misaki')){deliver(state);save(true)}
 }if(rendered){rendered=false;artKey='';spriteKey='';$('game').classList.remove('obd-event0001');$('sceneArt').dataset.e4='';$('sceneArt').dataset.key='';$('sceneArt').dataset.mobKey='';$('scenePerson').dataset.key='';$('scenePerson').replaceChildren();$('dialogue').onclick=null;$('nav').hidden=false}return baseRender()};
 const basePanel=renderPanel;renderPanel=function(){if(active())return draw();return basePanel()};
 const baseCollection=renderCollection;renderCollection=function(p){baseCollection(p);const a=state.event0004;if(a?.status!=='completed')return;const d=node('details',undefined,'card');d.append(node('summary','EVENT 0004｜花風のロンド｜桜庭美咲・'+E.ends[a.ending]),node('small','到達済みの結末：1 / 15（このセーブ）'));for(const row of a.history){if(row.player)d.append(node('p','僕：'+row.player));if(row.line)d.append(node('p','美咲：'+row.line))}p.append(d)};
 const baseReply=personalReply;personalReply=function(s,id,topic,out,rec){out=baseReply(s,id,topic,out,rec);const a=s.event0004;if(id==='misaki'&&a?.status==='completed'&&Math.floor(s.elapsed/DAY)===1&&topic==='greet'&&out.result!=='negative'){out.reply=a.ending===11||a.ending===12?'おはよう。昨日のこと、また話せたらいいな。':a.promise?'おはよう！ 昨日の約束、覚えてるよ。':'おはよう！ 昨日はお疲れ。今日もよろしくね。'}return out};
}
