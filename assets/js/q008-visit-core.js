/* Q008 home visits — independent foundation, not yet wired into index.html.
 * A game adapter must supply schedule, consent, location, time advancement,
 * event conditions and existing gift mechanics. No real-world services.
 */
const Q008VisitCore = (() => {
  "use strict";
  const labels = Object.freeze(["ヒロインを自宅に招く","ヒロインの自宅に招待される","訪問する日時を相談する","訪問時間を決める","玄関で出迎える","家族に挨拶する","自分の部屋に案内する","リビングで過ごす","訪問の予定を変更する","帰宅する相手を見送る","一緒にテレビを見る","一緒に映画を見る","一緒にゲームをする","一緒に音楽を聴く","一緒に楽器を演奏する","一緒に本を読む","一緒にアルバムを見る","一緒に写真を撮る","一緒に絵を描く","お互いの趣味を紹介する","一緒に料理をする","一緒にお菓子を作る","一緒に昼食を食べる","一緒に夕食を食べる","一緒にお茶を飲む","好きな飲み物を用意する","好きなお菓子を用意する","手料理をごちそうする","相手の手料理を食べる","家族と一緒に食事をする","一緒に宿題をする","定期試験の勉強をする","苦手科目を教えてもらう","得意科目を教える","学校の出来事を話す","部活動について話す","文化祭の準備をする","進路について相談する","翌日の学校の準備をする","勉強の休憩をする","隣に座って話す","恋人に手をつないでもいいか聞く","恋人にハグしてもいいか聞く","今日の気持ちを伝える","恋人の好きなところを伝える","二人の思い出を振り返る","お揃いの小物を選ぶ","プレゼントを交換する","次のデートを計画する","二人で記念日を祝う","誕生日に自宅を訪問する","クリスマスを一緒に過ごす","お正月に挨拶する","バレンタインの贈り物を渡す","ホワイトデーのお返しをする","雨の日を一緒に過ごす","体調不良の相手を気遣う","落ち込んでいる相手を励ます","卒業前に思い出を語る","帰る前に次の約束をする"]);
  const profiles = Object.freeze(Object.fromEntries(Object.entries({"amane":{"trust":80,"friendship":60,"relationship":"恋人のみ","minutes":120,"favorite":"音楽・楽器"},"koko":{"trust":85,"friendship":60,"relationship":"親しい友人以上","minutes":180,"favorite":"音楽・楽器"},"kazune":{"trust":50,"friendship":50,"relationship":"友人以上","minutes":180,"favorite":"ゲーム・娯楽"},"misaki":{"trust":20,"friendship":25,"relationship":"友人以上","minutes":240,"favorite":"料理・食事"},"rena":{"trust":75,"friendship":65,"relationship":"恋人のみ","minutes":90,"favorite":"勉強・相談"},"shiori":{"trust":70,"friendship":60,"relationship":"恋人のみ","minutes":120,"favorite":"読書・創作・静かな会話"},"hina":{"trust":40,"friendship":40,"relationship":"友人以上","minutes":180,"favorite":"ゲーム・娯楽"},"satsuki":{"trust":65,"friendship":60,"relationship":"恋人のみ","minutes":120,"favorite":"勉強・相談"},"rio":{"trust":40,"friendship":40,"relationship":"友人以上","minutes":240,"favorite":"ゲーム・娯楽"},"kotoha":{"trust":75,"friendship":65,"relationship":"恋人のみ","minutes":120,"favorite":"読書・創作・静かな会話"},"yui":{"trust":45,"friendship":45,"relationship":"親しい友人以上","minutes":120,"favorite":"料理・食事"},"mio":{"trust":80,"friendship":70,"relationship":"恋人のみ","minutes":90,"favorite":"読書・創作・静かな会話"},"iroha":{"trust":55,"friendship":50,"relationship":"親しい友人以上","minutes":180,"favorite":"読書・創作・静かな会話"},"mashiro":{"trust":55,"friendship":55,"relationship":"親しい友人以上","minutes":180,"favorite":"料理・食事"},"shizuku":{"trust":70,"friendship":60,"relationship":"恋人のみ","minutes":120,"favorite":"音楽・楽器"}}).map(([id,p])=>[id,Object.freeze(p)])));
  const DAY=1440, CURFEW=23*60;
  const validId=id=>Object.hasOwn(profiles,id);
  const whole=n=>Number.isSafeInteger(n)&&n>=0;
  const day=m=>Math.floor(m/DAY);
  const roomOK=(host,room)=>host==="player"?["bedroom","living","dining"].includes(room):host==="heroine"&&room==="bedroom";
  const fresh=()=>({counts:Object.fromEntries(Object.keys(profiles).map(id=>[id,0])),booking:null,active:null});
  function eligible(id,r){
    if(!validId(id)||!r||r.met!==true||r.boundary===true||r.eligible===false)return false;
    const p=profiles[id],dating=r.status==="dating";
    if(!Number.isFinite(r.trust)||!Number.isFinite(r.friendship)||r.trust<p.trust||r.friendship<p.friendship)return false;
    if(p.relationship==="恋人のみ")return dating;
    if(p.relationship==="親しい友人以上")return dating||(r.friendship>=50&&r.trust>=50);
    return dating||r.friendship>=20;
  }
  function slotOK(b){
    return !!b&&validId(b.id)&&roomOK(b.host,b.room)&&whole(b.start)&&whole(b.end)&&
      b.end>b.start&&day(b.start)===day(b.end)&&b.start%DAY>=6*60&&b.end%DAY<=CURFEW;
  }
  function reserve(s,req,ctx){
    if(!s||s.active||s.booking||!whole(ctx?.now)||!eligible(req?.id,ctx?.relationship))return false;
    if(!whole(req.start)||req.start<ctx.now||!["player","heroine"].includes(req.host))return false;
    if(req.host==="heroine"&&ctx.invitationEvent!==true)return false;
    const max=profiles[req.id].minutes,minutes=req.minutes??max;
    if(!whole(minutes)||minutes<15||minutes>max)return false;
    const b={id:req.id,host:req.host,room:req.room,start:req.start,end:req.start+minutes};
    if(!slotOK(b)||ctx.accepted!==true||typeof ctx.available!=="function"||!ctx.available(b))return false;
    s.booking=b;return true;
  }
  function cancel(s){if(!s?.booking)return false;s.booking=null;return true;}
  function start(s,ctx){
    const b=s?.booking;
    if(!slotOK(b)||s.active||!whole(ctx?.now)||ctx.now<b.start||ctx.now>=b.end||ctx.present!==true||
      ctx.accepted!==true||!eligible(b.id,ctx.relationship)||typeof ctx.available!=="function"||
      !ctx.available({...b,start:ctx.now}))return false;
    s.active={...b,start:ctx.now};s.booking=null;
    s.counts[b.id]=Math.min(Number.MAX_SAFE_INTEGER,(s.counts[b.id]||0)+1);return true;
  }
  function end(s){if(!s?.active)return false;s.active=null;return true;}
  function expire(s,now){
    if(!whole(now))return false;let changed=false;
    if(s.booking&&now>=s.booking.end){s.booking=null;changed=true;}
    if(s.active&&now>=s.active.end){s.active=null;changed=true;}return changed;
  }
  function extend(s,minutes,ctx){
    const b=s?.active;
    if(!b||!whole(minutes)||minutes<5||!whole(ctx?.now)||ctx.now<b.start||ctx.now>=b.end||
       ctx.accepted!==true||!eligible(b.id,ctx.relationship)||typeof ctx.available!=="function")return false;
    const next={...b,end:b.end+minutes};
    if(!slotOK(next)||!ctx.available({...next,start:ctx.now}))return false;
    s.active=next;return true;
  }
  // No implicit consent, no hidden affection farming, no action after curfew.
  // The adapter executes the actual game effects; this only evaluates availability.
  const durations=[20,90,30,20,30,20,15,10,30,15,40,40,30,30,15,10,10,30,30,40,30,30,30,30,10,10,30,20,15,10,10,5,5,10,10,15,15,5,15,30,30,45,20,5,5,30,15,15,20,5];
  function action(s,index,ctx){
    const b=s?.active;
    if(!b||!Number.isInteger(index)||index<10||index>=60||!whole(ctx?.now)||ctx.now<b.start||
       !eligible(b.id,ctx.relationship)||ctx.present!==true||ctx.accepted!==true)return null;
    const minutes=durations[index-10];
    if(ctx.now+minutes>b.end)return null;
    if(index>=40&&index<50&&ctx.relationship.status!=="dating")return null;
    if([41,42].includes(index)&&ctx.affectionConsent!==true)return null;
    if([29].includes(index)&&!["living","dining"].includes(b.room))return null;
    if([47,53,54].includes(index)&&ctx.giftReady!==true)return null;
    if(index>=50&&index!==59&&ctx.eventAllowed!==true)return null;
    return {index,label:labels[index],minutes,id:b.id,host:b.host,room:b.room};
  }
  function restore(raw,now){
    const s=fresh();if(!raw||typeof raw!=="object"||!whole(now))return s;
    for(const id of Object.keys(profiles))if(whole(raw.counts?.[id]))s.counts[id]=raw.counts[id];
    const clean=b=>({id:b.id,host:b.host,room:b.room,start:b.start,end:b.end});
    if(slotOK(raw.active)&&raw.active.start<=now&&now<raw.active.end)s.active=clean(raw.active);
    if(!s.active&&slotOK(raw.booking)&&now<raw.booking.end)s.booking=clean(raw.booking);
    return s;
  }
  return Object.freeze({labels,profiles,CURFEW,fresh,eligible,reserve,cancel,start,end,expire,extend,action,restore});
})();
if(typeof module!=="undefined"&&module.exports)module.exports=Q008VisitCore;
