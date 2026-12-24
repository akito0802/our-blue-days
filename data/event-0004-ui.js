/* EVENT 0004 — integration draft. Keep legacy UI/state and prior events intact. */
function installEvent0004(){
 const E=globalThis.OBD_EVENT0004_CORE;
 if(!E||!E.catalog.length)return;
 const APPROVED=globalThis.OBD_EVENT0004_APPROVED, DETAIL=globalThis.OBD_EVENT0004_DETAIL, M=globalThis.OBD_EVENT0004_MEMORY;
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
 if(raw.status==='completed'){if(a.status!=='result'||v.elapsed<a.minute)throw Error('EVENT 0004 完了状態が不正です');a.status='completed';a.phase='completed';a.delivered=raw.delivered===true;if(M){a.replays=M.normalizeReplays(a,raw.replays);if(raw.homeLog&&M.homeRestore(raw.homeLog))a.homeLog=raw.homeLog.slice();}}
 else if(v.elapsed!==a.at||v.location!=='entrance')throw Error('EVENT 0004 進行状態が不正です');
 v.event0004=a;return v};
 function deliver(s){const a=s?.event0004;if(a?.status!=='completed'||a.delivered||s.location!=='home'||!s.phone.contacts.includes('misaki'))return false;if(a.schema>=2&&(!s.npcs.misaki||s.npcs.misaki.location||!['home','rest'].includes(s.npcs.misaki.activity)||Math.floor(s.elapsed/DAY)!==0))return false;
 const line=a.ending===14?'今日は一緒に帰れなかったけど、また明日ね。':a.ending===11||a.ending===12?'今日は少し気になったことがあったけど、また落ち着いて話そうね。':a.agreement?'今日はありがとう！ 話したいときに相談し合おうね。':a.promise?'今日はありがとう！ 明日の待ち合わせ、また相談しようね。':'今日はお疲れ！ 明日もよろしくね。';
 phonePush(s,'misaki','npc',line,s.elapsed);a.delivered=true;remember(s.npcs.misaki,s.elapsed,'入学式当日の帰宅後の連絡','player');return true;}
 function finish(a){if(storageBusy||active()!==a||a.status!=='result')return;
 const s=state,r=s.relations.misaki.player,rev=s.relations.player.misaki;
 // Apply only earned deltas to legacy relation model; preserve pre-existing values.
 for(const k of ['affection','friendship','trust'])r[k]=clamp(r[k]+a.stats[k]-E.initial[k]);r.met=rev.met=true;
 const loc=route[a.stage];a.status='completed';a.phase='completed';a.delivered=false;
 if(s.elapsed<a.minute)tick(s,a.minute-s.elapsed);
 s.location=loc;s.visited=[...new Set([...s.visited,...route.slice(0,a.stage+1)])];
 setNPCPlan(person(),s.npcs.misaki,s.elapsed,false);
 remember(s.npcs.misaki,s.elapsed,TITLE+'：'+E.ends[a.ending],'player');
 if(a.agreement)remember(s.npcs.misaki,s.elapsed,'約束：'+a.agreement.text,'player');else if(a.promise)remember(s.npcs.misaki,s.elapsed,'明日以降の約束について話した。','player');
 s.speaker='ナレーション';s.dialogue='美咲との下校イベントが終わった。';tab='action';collect(s);save(true);render();}
 let rendered=false,artKey='',spriteKey='';
 function choose(k,v){if(storageBusy||pendingCut)return;const a=active();if(!a)return;const from=a.history.length;if(!E.act(a,k,v))return;if(a.history.length>from)state.walkTurnStart=from;playSfx();save(true);draw()}
 function draw(){const a=active();if(!a)return;cancelCut();e1CleanupPro();showGame();audioStop();rendered=true;$('nav').hidden=true;
 const p=$('panel'),art=$('sceneArt'),sprite=$('scenePerson'),place=route[a.stage],env=environment(a.minute),last=a.history.at(-1);
 $('game').classList.add('obd-event0001');document.body.classList.toggle('large',state.settings.largeText);
 $('date').textContent='2027年4月7日（水）';$('grade').textContent='高校1年・放課後';$('clock').textContent=String(Math.floor(a.minute/60)).padStart(2,'0')+':'+String(a.minute%60).padStart(2,'0');$('weatherInfo').textContent=WEATHER[env.weather]||'';$('place').textContent=E.places[a.stage];$('status').textContent='';$('dialogue').onclick=null;$('dialogue').style.fontStyle='';
 const key=place+':'+env.light+':'+env.weather;if(artKey!==key||art.dataset.e4!=='yes'){const cfg=talkSetting(place,env);paintScene(art,place,a.minute,state.settings.effects,cfg?'assets/backgrounds/dialogue/'+cfg.file+'.webp':null);art.dataset.e4='yes';artKey=key;}
 const face=last?.kind==='compliment'||/照れ|頬を赤/.test(last?.cue||'')?'shy':last?.kind==='hurt'||/真剣|不安|心配|笑顔が消/.test(last?.cue||'')?'serious':last?.kind==='kind'||last?.kind==='nostalgia'||/明るい笑顔|満面|懐かし/.test(last?.cue||'')?'laugh':'neutral';
 const idx=Math.max(0,faceChoices('misaki').findIndex(f=>f.key===face));if(spriteKey!==String(idx)||!sprite.firstChild){sprite.replaceChildren(castImage(person(),idx,false,false,'uniform',true));spriteKey=String(idx)}
 p.replaceChildren();head(p,TITLE,'EVENT 0004｜'+E.places[a.stage]);
 $('speaker').textContent=last?.type==='silence'?'ナレーション':'桜庭美咲';$('dialogue').textContent=last?.type==='silence'?'二人はしばらく、静かに並んで歩いた。':last?.line||APPROVED?.openingIntro.reply||'お疲れ！ 高校初日、どうだった？';
 const ctl=(label,k,v)=>btn(label,()=>choose(k,v),'choice');
 if(a.phase==='opening'){p.append(node('p',APPROVED?.openingIntro.narration||'放課後の昇降口。美咲が小走りで近づき、後ろから肩を軽く叩いた。'));E.openings.forEach((o,i)=>p.append(ctl(o[0],'opening',i)))}
 else if(a.phase==='invite'){if(last?.cue)p.append(node('small',last.cue));if(a.schema>=3&&a.opening===21&&!a.evidence.waitAnswered){p.append(node('p','準備にかかる時間を伝えよう。'));for(const min of [1,3])if(a.minute+min<=1110)p.append(ctl(min+'分待ってもらう','wait',min));p.append(ctl('今すぐ一緒に帰る','invite',true),ctl('今日は別々に帰る','invite',false));}else{if(a.schema!==4&&![3,4,5,6,15,16,18].includes(a.opening)&&!(a.schema>=3&&a.evidence.waitAnswered))$('dialogue').textContent+='　ねえ、一緒に帰ろうよ！';p.append(ctl('一緒に帰る','invite',true),ctl('今日は別々に帰る','invite',false));}}
 else if(a.phase==='walk'){if(last?.type==='silence')p.append(node('p','（二人はしばらく黙って歩いた。）'));
 const topics=E.available(a);if(a.schema>=3)p.append(node('small','花風のロンド｜第1章'));else if(a.schema===2)p.append(node('small','旧開発版の記録を継続しています。'));for(const special of [false,true]){const list=topics.filter(t=>t.special===special);if(!list.length)continue;const d=node('details',undefined,'card');d.open=!special;d.append(node('summary',(special?'特殊会話':'通常会話')+'（'+list.length+'）'));for(const t of list)d.append(ctl((t.source==='provisional'?'［仮］':'')+t.title+'：'+t.line,'topic',t));p.append(d)}if(a.schema>=2&&a.evidence.joke&&!a.conflict&&!a.seen.includes('hurtJoke'))p.append(ctl(a.schema>=3?'冗談を言い過ぎる':'［仮］冗談を言い過ぎる','hurtJoke',null));if(a.schema>=3&&a.conflict&&a.evidence.hurtJoke&&!a.seen.includes('clarify'))p.append(ctl('誤解について落ち着いて話す','clarify',null));if(a.schema>=2&&a.conflict&&a.evidence.apologyAcknowledged)p.append(ctl(a.schema>=3?'謝罪の受け入れを確認する':'［仮］謝罪の受け入れを確認する','repair',null));if(a.schema===4)p.append(ctl('別れの挨拶をする','farewell',null));p.append(ctl('黙って歩く','silence',null),ctl('ここで別れる','leave',null))}
 else if(a.phase==='dialogue'){const t=E.catalog.find(t=>t.id===a.cursor.id);p.append(node('h3',t.title),node('small','会話 '+a.cursor.round+' / 5'));if(a.cursor.round===2){[t.pairs[2],...t.alternatives].forEach((pair,i)=>p.append(ctl(pair[0],'next',i)));}else p.append(ctl('次へ','next',0));p.append(ctl('この話題を終える','stopTopic',null),ctl('ここで別れる','leave',null));}
 else if(a.phase==='closing'){p.append(node('h3',E.ends[a.ending]),ctl('次へ','closeNext',null));if(a.schema===4)p.append(ctl('会話をここで終える','stopFarewell',null));}
 else if(a.status==='result'){p.append(node('h3',E.ends[a.ending]),node('p','総合評価：'+E.rank(a)));if(a.schema>=2){p.append(node('p',APPROVED.endings[a.ending].epilogue));const detail=node('details',undefined,'card');detail.append(node('summary','心理・印象の詳細'));for(const x of DETAIL.psychology)detail.append(node('p',x.name+' '+a.psychology[x.id]));for(const x of DETAIL.impressions)detail.append(node('p',x.name+' '+x.initial+' → '+a.impressions[x.id]));p.append(detail);}const d=node('details',undefined,'card');d.append(node('summary','関係値の詳細'));const labels=['好感度','信頼','親密','友情','潜在恋愛','恋心の自覚','安心','警戒','独占','嫉妬','関心','関係変化不安','思い出愛着','恋愛積極性','精神依存'];Object.keys(E.initial).forEach((k,i)=>d.append(node('p',labels[i]+' '+E.initial[k]+' → '+a.stats[k])));p.append(d,btn(typeof firstDayRouteApplies==='function'&&firstDayRouteApplies(state)?'帰宅の案内へ進む':'自由行動へ戻る',()=>finish(a),'primary'))}
 const history=node('details',undefined,'card');history.append(node('summary','会話履歴'));for(const row of a.history){if(row.player)history.append(node('p','僕：'+row.player));if(row.line)history.append(node('p','美咲：'+row.line));}p.append(history,btn('途中セーブ',()=>save(true)),btn('タイトルへ（保存）',async()=>{await save(true);show('title')}));p.scrollTop=0;
 if(last?.player){
  const turns=[],from=Number.isInteger(state.walkTurnStart)?Math.max(0,state.walkTurnStart):a.history.length-1;
  for(const row of a.history.slice(from)){
   if(row.player)turns.push(playerTurn(row.player));
   if(row!==last&&row.line)turns.push({speaker:'桜庭美咲',line:row.line});
  }
  presentTurns('e4:'+a.history.length,turns);
 }
 }
 const baseRender=render;
 render=function(){if(state&&!proActive()&&!e1Active()&&!['active','result'].includes(state.event0002?.status)&&!['active','result'].includes(state.event0003?.status)){
 if(['entrance','gate'].includes(state.location)&&begin(state))save(true);
 if(active()){draw();return}
 if(state.event0004?.status==='completed'&&state.location==='home'&&!state.event0004.delivered&&state.phone.contacts.includes('misaki')){if(deliver(state))save(true)}
 }if(rendered){rendered=false;artKey='';spriteKey='';$('game').classList.remove('obd-event0001');$('sceneArt').dataset.e4='';$('sceneArt').dataset.key='';$('sceneArt').dataset.mobKey='';$('scenePerson').dataset.key='';$('scenePerson').replaceChildren();$('dialogue').onclick=null;$('nav').hidden=false}return baseRender()};
 const basePanel=renderPanel;renderPanel=function(){if(active())return draw();return basePanel()};
 let replaySession=null,replayOwner=null;
 function replayPanel(main,d){
 if(replayOwner!==main){replaySession=null;replayOwner=main;}
 if(!replaySession){d.append(btn('別の分岐を回想する（開発版）',()=>{replaySession=M.startReplay(main);renderPanel()}));return;}
 const a=replaySession,last=a.history.at(-1);
 const ctl=(label,k,v=null)=>btn(label,()=>{if(!storageBusy&&E.act(a,k,v))renderPanel()},'choice');
 d.append(node('h3','回想モード｜本編とは分離'),node('small',E.places[a.stage]),node('p',last?.player||''),node('p',last?.type==='silence'?'二人はしばらく、静かに並んで歩いた。':last?.line||APPROVED.openingIntro.reply));
 if(a.phase==='opening')E.openings.forEach((o,i)=>d.append(ctl(o[0],'opening',i)));
 else if(a.phase==='invite'){if(a.schema>=3&&a.opening===21&&!a.evidence.waitAnswered){for(const min of [1,3])if(a.minute+min<=1110)d.append(ctl(min+'分待ってもらう','wait',min));}d.append(ctl('一緒に帰る','invite',true),ctl('今日は別々に帰る','invite',false));}
 else if(a.phase==='walk'){for(const t of E.available(a))d.append(ctl((t.source==='provisional'?'［仮］':'')+t.title,'topic',t));if(a.schema>=2&&a.evidence.joke&&!a.conflict&&!a.seen.includes('hurtJoke'))d.append(ctl(a.schema>=3?'冗談を言い過ぎる':'［仮］冗談を言い過ぎる','hurtJoke'));if(a.schema>=3&&a.conflict&&a.evidence.hurtJoke&&!a.seen.includes('clarify'))d.append(ctl('誤解について落ち着いて話す','clarify'));if(a.schema>=2&&a.conflict&&a.evidence.apologyAcknowledged)d.append(ctl(a.schema>=3?'謝罪の受け入れを確認する':'［仮］謝罪の受け入れを確認する','repair'));if(a.schema===4)d.append(ctl('別れの挨拶をする','farewell'));d.append(ctl('黙って歩く','silence'),ctl('ここで別れる','leave'));}
 else if(a.phase==='dialogue'){const t=E.catalog.find(t=>t.id===a.cursor.id);if(a.cursor.round===2)[t.pairs[2],...t.alternatives].forEach((pair,i)=>d.append(ctl(pair[0],'next',i)));else d.append(ctl('次へ','next',0));d.append(ctl('この話題を終える','stopTopic'),ctl('ここで別れる','leave'));}
 else if(a.phase==='closing'){d.append(ctl('次へ','closeNext'));if(a.schema===4)d.append(ctl('会話をここで終える','stopFarewell'));}
 else if(a.status==='result')d.append(node('h3',E.ends[a.ending]),btn('回想の発見を図鑑に登録',()=>{M.archiveReplay(main,a);replaySession=null;save(true);renderPanel()},'primary'));
 d.append(btn('回想を終了（本編に反映しない）',()=>{replaySession=null;renderPanel()}));
 }
 const baseCollection=renderCollection;
 renderCollection=function(p){baseCollection(p);const a=state.event0004;if(a?.status!=='completed')return;const d=node('details',undefined,'card');d.append(node('summary','EVENT 0004｜花風のロンド｜桜庭美咲'));
 if(M){const ids=M.collection(a,a.replays);d.append(node('small','到達済みの結末：'+ids.filter(x=>x.startsWith('e:')).length+' / 15'));for(let i=0;i<15;i++)d.append(node('small','ED '+String(i+1).padStart(2,'0')+'｜'+(ids.includes('e:'+i)?E.ends[i]:'未解放')));const inspected=M.inspect(a);if(inspected){const log=node('details',undefined,'card');log.append(node('summary','本編の記憶（'+inspected.records.length+'件）'));for(const m of inspected.records){log.append(node('small',m.place+'｜重要度 '+m.importance+'｜'+(M.recallable(m,state.elapsed)?'想起対象':'履歴のみ')+(m.source==='provisional'?'｜仮台詞':'')));for(const r of m.lines){if(r.player)log.append(node('p','僕：'+r.player));if(r.reply)log.append(node('p','美咲：'+r.reply));}}d.append(log);}replayPanel(a,d);}
 else for(const row of a.history){if(row.player)d.append(node('p','僕：'+row.player));if(row.line)d.append(node('p','美咲：'+row.line));}
 d.open=!!replaySession;p.append(d)};
 const homeCtx=s=>({playerHome:s.location==='home',misakiHome:!!s.npcs.misaki&&!s.npcs.misaki.location&&['home','rest'].includes(s.npcs.misaki.activity),contact:s.phone.contacts.includes('misaki'),day:Math.floor(s.elapsed/DAY),busy:s.finished||s.phone.appointments.some(x=>x.status==='active')});
 const basePhone=renderPhone;
 renderPhone=function(p){basePhone(p);const a=state.event0004;if(!M||!a||phoneScreen!=='contacts'||phoneId!=='misaki'||!M.homeEligible(a,homeCtx(state)))return;const cursor=M.homeRestore(a.homeLog||[]);if(!cursor||cursor.status!=='active')return;
 const t=E.catalog.find(x=>x.id==='s40'),d=node('div',undefined,'card');d.append(node('h3','帰宅後も今日の会話を思い返す'));
 const send=choice=>{if(storageBusy||!M.homeEligible(a,homeCtx(state)))return;const c=M.homeRestore(a.homeLog||[]);if(c?.round===2&&choice===1&&!a.topics.some(id=>/^n(1[1-9]|20)$/.test(id)||/^s0[1-8]$/.test(id)||id==='s27'))return;const next=DETAIL.dialogueStep(c,choice);if(!next)return;const line=next.history.at(-1);a.homeLog=[...(a.homeLog||[]),choice];phonePush(state,'misaki','player',line.player);phonePush(state,'misaki','npc',line.reply);save(true);renderPanel();};
 if(cursor.round===2)[t.pairs[2],...t.alternatives].forEach((pair,i)=>{if(i!==1||a.topics.some(id=>/^n(1[1-9]|20)$/.test(id)||/^s0[1-8]$/.test(id)||id==='s27'))d.append(btn(pair[0],()=>send(i),'choice'))});else d.append(btn(t.pairs[cursor.round][0],()=>send(0),'choice'));
 d.append(node('small','返信は任意。続きは同じ日の帰宅中に選べます。'));p.append(d);
 };
 const baseReply=personalReply;personalReply=function(s,id,topic,out,rec){out=baseReply(s,id,topic,out,rec);const a=s.event0004;if(id==='misaki'&&a?.status==='completed'&&Math.floor(s.elapsed/DAY)===1&&topic==='greet'&&out.result!=='negative'){out.reply=a.ending===11||a.ending===12?'おはよう。昨日のこと、また話せたらいいな。':a.promise?'おはよう！ 昨日の約束、覚えてるよ。':'おはよう！ 昨日はお疲れ。今日もよろしくね。'}return out};
}
