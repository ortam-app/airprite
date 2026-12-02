const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const root=path.resolve(__dirname,'..');
let h=fs.readFileSync(path.join(root,'index.html'),'utf8');
function patch(a,b){if(!h.includes(a))throw new Error('Native sync anchor missing: '+a);h=h.replace(a,()=>b)}
if(process.env.AIRPIRE_EDITION==='premium')patch('const PREMIUM_EDITION=false;', 'const PREMIUM_EDITION=true;');
patch('<head>','<head><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data:; connect-src \'none\'; media-src blob: data:; form-action \'none\'"><script>window.__airpireSave=__AIRPIRE_INITIAL_STATE__;window.__airpireActive=true;</script>');
patch('for(const key of [KEY,BACKUP])','if(valid(window.__airpireSave))s=window.__airpireSave;else for(const key of [KEY,BACKUP])');
patch('let lastBackupDay=-1;function save(){','function sendNative(type,data){try{window.ReactNativeWebView.postMessage(JSON.stringify({type,data}));return true}catch{return false}}let lastBackupDay=-1;function save(){');
patch('const data=JSON.stringify(s);localStorage.setItem(KEY,data);','const data=JSON.stringify(s);if(sendNative("save",s))return true;localStorage.setItem(KEY,data);');
patch('function clockPulse(){if(document.hidden)return;','function clockPulse(){if(document.hidden||!window.__airpireActive)return;');
patch('function liveMarket(){if(document.hidden)return;','function liveMarket(){if(document.hidden||!window.__airpireActive)return;');
patch('if(document.hidden||t-prev<30)return;','if(document.hidden||!window.__airpireActive||t-prev<30)return;');
patch("case'export':{let url=", "case'export':{if(sendNative('export',s))return;let url=");
patch("case'import':$('import').click();return;", "case'import':if(!sendNative('import',null))$('import').click();return;");
patch("if(navigator.vibrate)navigator.vibrate(12);","sendNative('haptic',null);");
patch('render();requestAnimationFrame(draw);startClock();setInterval(liveMarket,1000);', "window.__airpireRestore=function(data){if(!valid(data)){sendNative('restoreResult',false);return}stopClock();if(audio)audio.suspend();s=restoreClock(s,data);s.sound=false;lastBackupDay=-1;pendingClockRender=false;tab='home';status('Kayıt yüklendi.');startClock();sendNative('restoreResult',true)};window.__airpireLifecycle=function(active){window.__airpireActive=!!active;if(!active){stopClock();if(audio)audio.suspend();save()}else{startClock();if(audio&&s.sound)audio.resume().catch(()=>{});render()}};render();requestAnimationFrame(draw);startClock();setInterval(liveMarket,1000);sendNative('ready',null);save();");
const scripts=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);if(scripts.length!==3)throw Error('Invalid native scripts');for(const s of scripts)new Function(s.replace('__AIRPIRE_INITIAL_STATE__','null'));
fs.writeFileSync(path.join(root,'game.generated.js'),'export default '+JSON.stringify(h)+';\n');
// Original opaque 1024px icon, generated with no external image dependencies.
const size=1024,raw=Buffer.alloc((size*3+1)*size);
for(let y=0;y<size;y++){const o=y*(size*3+1);for(let x=0;x<size;x++){const i=o+1+x*3;const radial=Math.max(0,1-Math.hypot(x-512,y-400)/720);let c=[8+Math.round(radial*15),15+Math.round(radial*21),26+Math.round(radial*29)];const dx=Math.abs(x-512),dy=y-210;const tri=dy>=0&&dy<=570&&dx<=dy*.58;const cut=dy>=230&&dy<=570&&dx<(dy-225)*.30;const bar=y>=605&&y<=665&&dx<230;const runway=y>=808&&y<=837&&dx<240&&Math.floor((x-272)/80)%2===0;if((tri&&!cut)||bar)c=[213,187,135];if(runway)c=[105,165,153];raw[i]=c[0];raw[i+1]=c[1];raw[i+2]=c[2]}}
function crc(b){let n=0xffffffff;for(const x of b){n^=x;for(let j=0;j<8;j++)n=(n>>>1)^((n&1)?0xedb88320:0)}return (n^0xffffffff)>>>0}
function chunk(t,b){let k=Buffer.from(t),a=Buffer.alloc(12+b.length);a.writeUInt32BE(b.length);k.copy(a,4);b.copy(a,8);a.writeUInt32BE(crc(Buffer.concat([k,b])),8+b.length);return a}
const ih=Buffer.alloc(13);ih.writeUInt32BE(size);ih.writeUInt32BE(size,4);ih[8]=8;ih[9]=2;
fs.mkdirSync(path.join(root,'native-assets'),{recursive:true});fs.writeFileSync(path.join(root,'native-assets/icon.png'),Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]));console.log('Native game bundle and icon generated.');
