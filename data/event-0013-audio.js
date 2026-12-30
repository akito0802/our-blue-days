/* EVENT 0013 — 琥珀のカンタービレ. Original 60-bar composition.
 * 4/4, Eb major, quarter=82. 0 extends the preceding note to the next onset.
 * Synthesized piano, plucked wood bass, brush noise percussion, bowed strings.
 * Standalone preview player; production audio adapter is a separate stage. */
(function(root){
'use strict';
const raw=[[51,"M7",67,0,70,0,72,70,67,0],[48,"m7",63,0,67,69,70,0,67,0],[44,"M7",65,0,67,0,68,70,72,0],[46,"7",74,0,72,70,65,0,67,0],[51,"M7",67,70,75,0,74,72,70,0],[43,"m7",67,0,70,0,74,72,70,0],[44,"M7",68,0,72,70,67,0,65,0],[46,"7",65,67,70,0,74,0,70,0],[51,"M7",75,0,74,72,70,0,67,0],[48,"m7",67,70,72,0,70,67,63,0],[41,"m7",65,0,68,70,72,0,68,0],[46,"7",74,72,70,0,65,67,70,0],[43,"m7",70,0,74,75,77,0,75,0],[48,"m7",72,0,67,70,72,0,75,0],[44,"M7",77,75,72,0,68,70,72,0],[46,"7",74,0,72,70,68,65,70,0],[51,"M7",75,0,79,77,75,74,72,0],[48,"m7",70,72,75,0,72,70,67,0],[41,"m7",68,0,72,75,77,0,75,0],[46,"7",74,0,70,72,74,77,74,0],[43,"m7",70,74,77,0,75,74,70,0],[48,"m7",72,0,75,74,72,70,67,0],[44,"M7",68,72,75,0,72,70,68,0],[46,"7",65,67,70,74,75,74,70,0],[48,"m7",79,0,77,75,72,0,70,0],[43,"m7",74,0,77,75,70,74,77,0],[44,"M7",80,0,79,75,72,75,79,0],[51,"M7",82,0,79,77,75,0,72,0],[41,"m7",77,80,84,0,82,80,77,0],[46,"7",74,77,80,0,77,74,72,0],[43,"m7",79,77,74,0,70,72,74,0],[48,"m7",75,0,79,82,84,0,82,0],[44,"M7",80,79,75,0,72,75,80,0],[51,"M7",79,0,77,75,74,72,70,0],[41,"m7",72,75,77,0,80,77,75,0],[46,"7",74,0,77,80,82,80,77,0],[43,"m7",79,0,77,74,70,72,74,0],[48,"m7",75,79,82,0,79,75,72,0],[44,"M7",80,0,79,75,72,70,68,0],[46,"7",74,72,70,0,65,67,70,0],[51,"M7",75,0,74,72,70,0,67,0],[48,"m7",67,70,72,0,75,72,70,0],[41,"m7",65,68,72,0,75,72,68,0],[46,"7",74,72,70,0,68,65,70,0],[43,"m7",70,0,74,77,75,74,70,0],[48,"m7",72,0,75,70,67,0,70,0],[44,"M7",68,72,75,0,77,75,72,0],[46,"7",74,0,72,70,65,0,70,0],[51,"M7",75,0,79,77,75,0,74,0],[48,"m7",72,0,70,67,63,67,70,0],[44,"M7",68,0,72,75,72,70,68,0],[46,"7",65,0,70,74,72,70,67,0],[51,"M7",67,0,70,0,75,0,74,0],[48,"m7",72,0,70,0,67,0,63,0],[44,"M7",68,0,72,0,70,0,68,0],[43,"m7",67,0,70,0,74,0,70,0],[41,"m7",65,0,68,0,72,0,68,0],[46,"7",74,0,72,0,70,0,65,0],[51,"M7",67,0,70,0,75,0,70,0],[51,"M7",67,0,63,0,0,0,0,0]];
const bpm=82,stepSeconds=30/bpm,totalSteps=480,seconds=totalSteps*stepSeconds;
const sections=[{name:'序奏',from:1,to:8,density:.55},{name:'主題',from:9,to:24,density:.8},{name:'展開',from:25,to:40,density:1},{name:'主題再現',from:41,to:52,density:.78},{name:'終結',from:53,to:60,density:.5}];
const score=raw.map(([bass,quality,...notes],i)=>({bar:i+1,bass,quality,notes,section:sections.findIndex(s=>i+1>=s.from&&i+1<=s.to)}));
const mod=(n,m)=>((n%m)+m)%m;
const chord=q=>q==='M7'?[0,4,7,11]:q==='m7'?[0,3,7,10]:[0,4,7,10];
function eventsAt(step){
 const i=mod(step,totalSteps),b=score[Math.floor(i/8)],k=i%8,d=sections[b.section].density,events=[];
 const add=(instrument,note,duration,volume)=>events.push({instrument,note,duration,volume:volume*d});
 const n=b.notes[k],ch=chord(b.quality);
 if(n){let span=1;while(k+span<8&&!b.notes[k+span])span++;add('piano',n,stepSeconds*span*.90,.095)}
 if(k===0||k===4)add('woodBass',b.bass+(k===4?7:0),stepSeconds*3.6,.065);
 if(k===2||k===6){add('brush',null,stepSeconds*.9,.024);for(const offset of ch.slice(1))add('piano',b.bass+12+offset,stepSeconds*1.5,.016)}
 if(k===0){add('strings',b.bass+12+ch[1],stepSeconds*7.4,.022);add('strings',b.bass+12+ch[3],stepSeconds*7.4,.017)}
 if(b.section===2&&(k===1||k===5))add('brush',null,stepSeconds*.48,.011);
 return events;
}
const specs={piano:{partials:[1,.31,.1,.03],attack:.008,tail:.15,sustain:.18},woodBass:{partials:[1,.27,.08],attack:.015,tail:.15,sustain:.13},strings:{partials:[1,.48,.19,.09],attack:.12,tail:.12,sustain:.7}};
function instrument(ctx,destination,event,at,register){
 const {instrument:name,note,duration:dur,volume:vol}=event;
 const gain=ctx.createGain();gain.connect(destination);const peak=Math.max(.0002,vol);
 const spec=specs[name],attack=Math.min(spec?.attack||.018,dur*.35),end=at+dur;
 gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(peak,at+attack);
 gain.gain.exponentialRampToValueAtTime(peak*(spec?.sustain||.12),Math.max(at+attack+.001,end-.04));
 gain.gain.exponentialRampToValueAtTime(.0001,end+.06);
 let sources=[];
 if(name==='brush'){
  const src=ctx.createBufferSource(),buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*(dur+.08)),ctx.sampleRate),arr=buffer.getChannelData(0);
  let seed=73421;for(let i=0;i<arr.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;arr[i]=(seed/4294967296)*2-1;}
  src.buffer=buffer;const filter=ctx.createBiquadFilter();filter.type='bandpass';filter.frequency.value=3100;filter.Q.value=.65;src.connect(filter);filter.connect(gain);
  sources.push([src,filter]);
 }else{
  const freq=440*Math.pow(2,(note-69)/12),sum=spec.partials.reduce((s,x)=>s+x,0);
  spec.partials.forEach((v,i)=>{const src=ctx.createOscillator(),partial=ctx.createGain();src.type='sine';src.frequency.value=freq*(i+1);partial.gain.value=v/sum;src.connect(partial);partial.connect(gain);sources.push([src,partial])});
 }
 let left=sources.length;for(const [src,part] of sources){const remove=register?.(src);src.onended=()=>{remove?.();src.disconnect();part.disconnect();if(--left===0)gain.disconnect()};src.start(at);src.stop(end+.07);}
}
function schedule(ctx,destination,step,at,register){for(const event of eventsAt(step))instrument(ctx,destination,event,at,register)}
function createPlayer(ctx,destination=ctx.destination,{volume=.65}={}){
 const master=ctx.createGain();master.gain.value=0;master.connect(destination);
 let nodes=new Set(),timer=null,next=0,index=0,playing=false,enabled=true,disposed=false,level=Math.max(0,Math.min(1,volume)),stopAt=0;
 function register(n){nodes.add(n);return()=>nodes.delete(n)}
 function pump(){if(!playing||ctx.state!=='running')return;const now=ctx.currentTime;if(next<now-.2)next=now+.025;while(next<now+.13){schedule(ctx,master,index++,next,register);next+=stepSeconds;}}
 function setVolume(v){if(!Number.isFinite(v)||disposed)return false;level=Math.max(0,Math.min(1,v));if(playing)master.gain.setTargetAtTime(enabled?level:0,ctx.currentTime,.05);return true}
 function setEnabled(v){enabled=!!v;if(playing&&!disposed)master.gain.setTargetAtTime(enabled?level:0,ctx.currentTime,.05)}
 async function start(){if(disposed)return false;if(playing)return true;await ctx.resume();if(disposed)return false;const now=ctx.currentTime;if(stopAt>now)return false;playing=true;index=0;next=now+.04;master.gain.cancelScheduledValues(now);master.gain.setValueAtTime(0,now);master.gain.linearRampToValueAtTime(enabled?level:0,now+.2);pump();timer=setInterval(pump,35);return true}
 function stop(fade=.45){if(!playing)return false;playing=false;clearInterval(timer);timer=null;const now=ctx.currentTime,until=now+Math.max(.02,Math.min(2,Number.isFinite(fade)?fade:.45));stopAt=until+.02;master.gain.cancelAndHoldAtTime?.(now);if(!master.gain.cancelAndHoldAtTime){master.gain.cancelScheduledValues(now);master.gain.setValueAtTime(master.gain.value,now)}master.gain.linearRampToValueAtTime(0,until);for(const n of nodes){try{n.stop(until+.01)}catch{}}return true}
 function dispose(){if(disposed)return;stop(.02);disposed=true;for(const n of nodes){try{n.stop()}catch{}}nodes.clear();master.disconnect()}
 return {start,stop,dispose,setVolume,setEnabled,get playing(){return playing}};
}
const api={title:'琥珀のカンタービレ',key:'Eb major',meter:[4,4],quarterBpm:bpm,bpm:bpm*2,seconds,totalSteps,score,sections,eventsAt,schedule,createPlayer};
root.OBDEvent13Audio=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
