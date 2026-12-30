'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const files=["event-0013-foundation.js","event-0013-stage2-reactions.json","event-0013-stage2-topics.json","event-0013-stage2.cjs","event-0013-stage3-followups.json","event-0013-stage3.cjs","event-0013-approved-ledger.json","event-0013-stage4-endings.json","event-0013-stage4.cjs"];
const base=path.join(__dirname,'..','data'),pre="/* Generated from EVENT 0013 development modules. No external dependencies. */\n(function(root){'use strict';const factories=Object.create(null),cache=Object.create(null);\n",post="\nfunction require(id){if(cache[id])return cache[id].exports;if(!factories[id])throw Error('Missing E13 module '+id);const module={exports:{}};cache[id]=module;factories[id](module,module.exports,require);return module.exports}root.OBDEvent13Runtime={...require('./event-0013-stage4.cjs'),engine:require('./event-0013-stage3.cjs'),foundation:require('./event-0013-foundation.js')};})(globalThis);\n";
const content=pre+files.map(x=>{const raw=fs.readFileSync(path.join(base,x),'utf8');return 'factories['+JSON.stringify('./'+x)+']=function(module,exports,require){\n'+(x.endsWith('.json')?'module.exports='+raw.trim()+';':raw)+'\n};'}).join('\n')+post;
const dest=path.join(base,'event-0013-runtime.js');
if(process.argv.includes('--write'))fs.writeFileSync(dest,content);else assert.equal(fs.readFileSync(dest,'utf8'),content,'EVENT 0013 browser bundle is stale');
console.log('EVENT 0013 browser runtime synchronized');
