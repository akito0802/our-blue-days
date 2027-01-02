/* EVENT 0014 original score; D minor / F major, 6/8, dotted quarter=58. Synthesized instrumental arrangement. */
(function(root){root.OBDEvent14Audio=(function musicFactory(){
const phrases=[
[[74,0,77,81,77,76],[72,0,76,79,76,74],[70,74,77,0,76,74],[69,73,76,79,76,73],[74,77,81,84,81,77],[72,76,79,0,77,76],[70,74,77,82,81,77],[69,73,76,0,74,0]],
[[77,81,84,81,79,77],[76,79,84,86,84,79],[74,77,82,81,77,74],[73,76,81,0,79,76],[77,81,86,84,81,77],[76,79,84,79,76,72],[74,77,82,0,81,77],[73,76,81,79,76,73]],
[[81,0,84,86,84,81],[79,77,76,79,84,79],[77,74,70,74,77,82],[76,73,69,73,76,79],[81,86,89,86,84,81],[84,79,76,79,84,86],[82,77,74,77,81,82],[81,76,73,76,79,0]],
[[74,0,77,81,0,77],[72,0,76,79,0,76],[70,0,74,77,0,74],[69,0,73,76,0,73],[74,77,81,0,77,74],[72,76,79,0,76,72],[70,74,77,0,74,70],[69,73,76,0,73,0]]
];
const bass=[50,48,46,45,50,48,46,45],qualities=["m","M","M","M","m","M","M","M"];
const order=[0,0,1,0,2,1,2,1,3,0,3,3],sections=["転校初日の朝","月白の記憶","心の間","蒼い空","静寂の共鳴","余韻"];
const score=order.flatMap((p,k)=>phrases[p].map((notes,i)=>({bass:bass[i],quality:qualities[i],notes:[...notes],section:Math.floor(k/2),density:[.5,.65,.8,.9,.65,.45][Math.floor(k/2)]})));
function schedule(ctx,destination,index,at,instrument,register=null){const k=((index%576)+576)%576,b=score[Math.floor(k/6)],i=k%6,n=b.notes[i],third=b.quality==="m"?3:4,beat=60/174,play=(name,note,duration,volume)=>instrument(ctx,destination,register,name,note,at,duration,volume*b.density);
if(n)play("piano",n,beat*.9,i===0?.08:.06);play("harp",b.bass+12+[0,7,12,third,7,12][i],beat*.92,.019);if(i===0){play("cello",b.bass,beat*5.2,.025);play("violin",b.bass+24+third,beat*5.2,.016)}if(i===3&&n&&b.section>0&&b.section<5)play("celesta",n+12,beat*1.3,.012)}
return {title:"蒼月のレヴェリー",score,sections,bpm:174,dottedQuarterBpm:58,seconds:576*60/174,schedule};
})();})(globalThis);
