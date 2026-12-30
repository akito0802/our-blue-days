import {Howl,Howler} from 'howler';import {volume,makeWav,makeAmbientWav,audioProfile,mixDefaults,parseMix,scenePreset} from './audio.js';
const el=id=>document.getElementById(id),status=el('status');let bgm,sfx,ambient,muted=false;const urls=new Map();
function sound(buffer,loop,id,label){const url=URL.createObjectURL(new Blob([buffer],{type:'audio/wav'}));const h=new Howl({src:[url],format:['wav'],loop,volume:volume(el(id).value),onplay:()=>status.textContent=label,onloaderror:()=>status.textContent='音源を読み込めません',onplayerror:()=>status.textContent='音声再生に失敗。再生ボタンを押し直してください。'});urls.set(h,url);return h;}
function release(h){if(!h)return;h.unload();const url=urls.get(h);if(url)URL.revokeObjectURL(url);urls.delete(h);}
function stop(){bgm?.stop();sfx?.stop();ambient?.stop();status.textContent='停止中';}
el('profile').onchange=()=>{release(bgm);bgm=undefined;status.textContent='テーマ選択：'+audioProfile(el('profile').value).label+'（再生ボタンで開始）';};
el('play').onclick=()=>{const p=audioProfile(el('profile').value);bgm??=sound(makeWav(p.notes,p.seconds),true,'music','BGM再生中：'+p.label);if(!bgm.playing())bgm.play();};
el('musicStop').onclick=()=>{bgm?.stop();status.textContent='BGM停止';};
el('stop').onclick=stop;
el('applyScene').onclick=()=>{const preset=scenePreset(el('scenePreset').value);if(!preset){status.textContent='場面設定が不正です';return;}stop();release(bgm);release(ambient);bgm=ambient=undefined;el('profile').value=preset.profile;el('ambience').value=preset.ambience;status.textContent=preset.label+'を適用しました（再生ボタンで開始）';};
el('effect').onclick=()=>{sfx??=sound(makeWav([523.25,783.99],.13),false,'sfx','効果音再生');sfx.stop();sfx.play();};
el('ambience').onchange=()=>{release(ambient);ambient=undefined;status.textContent='環境音を選択しました';};
el('ambientPlay').onclick=()=>{const kind=el('ambience').value;if(kind==='off'){status.textContent='環境音を選択してください';return;}ambient??=sound(makeAmbientWav(kind),true,'ambientVolume','環境音再生中：'+(kind==='rain'?'雨':'風'));if(!ambient.playing())ambient.play();};
el('ambientStop').onclick=()=>{ambient?.stop();status.textContent='環境音停止';};
el('music').oninput=e=>bgm?.volume(volume(e.target.value));el('sfx').oninput=e=>sfx?.volume(volume(e.target.value));el('ambientVolume').oninput=e=>ambient?.volume(volume(e.target.value));
el('master').oninput=e=>Howler.volume(volume(e.target.value));
const mixKey='our-blue-days-audio-lab-mix-v1';function applyMix(values){for(const [id,value] of Object.entries(values)){el(id).value=String(value);el(id).dispatchEvent(new Event('input'));}}el('saveMix').onclick=()=>{try{const volumes=Object.fromEntries(Object.keys(mixDefaults).map(k=>[k,Number(el(k).value)]));const raw=JSON.stringify({version:1,volumes});parseMix(raw);localStorage.setItem(mixKey,raw);status.textContent='音量設定を保存しました';}catch{status.textContent='音量設定を保存できません';}};el('loadMix').onclick=()=>{try{const raw=localStorage.getItem(mixKey);if(raw===null){status.textContent='保存された音量設定はありません';return;}const values=parseMix(raw);applyMix(values);status.textContent='保存した音量設定を読み込みました';}catch{status.textContent='音量設定を読み込めません。現在の音量は変更していません。';}};el('resetMix').onclick=()=>{applyMix(mixDefaults);status.textContent='音量を初期値に戻しました';};
el('mute').onclick=()=>{muted=!muted;Howler.mute(muted);el('mute').setAttribute('aria-pressed',String(muted));el('mute').textContent=muted?'ミュート解除':'ミュート';};
function suspend(){bgm?.pause();ambient?.pause();sfx?.stop();status.textContent='バックグラウンドで一時停止';}
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();});
addEventListener('pagehide',e=>{if(e.persisted){suspend();return;}for(const h of [...urls.keys()])release(h);bgm=sfx=ambient=undefined;});
addEventListener('pageshow',e=>{if(e.persisted){status.textContent='再生ボタンで再開してください（自動再生なし）';}});
