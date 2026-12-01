import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',U=e.MAKEFUN_OUTPUT_DIR||'/output';
const EM={D:'#DIV/0!',V:'#VALUE!',R:'#REF!',N:'#NAME?',A:'#N/A',U:'#NUM!',C:'#CIRC!'};
const Y=c=>({e:c});
const E=v=>v!==null&&typeof v=='object'&&typeof v.e=='string';
const fl=Math.floor,fi=v=>Number.isFinite(v)?v:Y('U');
const EP=-2209161600000;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:E(v)?v:typeof v=='boolean'?+v:(m=>m===null?Y('V'):m[2]?+m[1]/100:+m[1])(NR.exec(v));
const Tx=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':String(Number(v.toPrecision(15)));
const B=v=>typeof v=='boolean'?v:E(v)?v:v===null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??Y('V');
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Od=(a,b)=>{a??=typeof b=='number'?0:typeof b=='string'?'':false;b??=typeof a=='number'?0:typeof a=='string'?'':false;const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return+a<+b?-1:+a>+b?1:0};
const sT=(a,b)=>a!==null&&b!==null&&!E(a)&&!E(b)&&R(a)===R(b);
const fv=v=>E(v)?EM[v.e]:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':String(v===0?0:v);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){const t=[];let m;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);let i=0;
const o=v=>t[i]&&t[i][5]===v;
const bin=(n,a)=>()=>{let x=n();while(a.includes(t[i]?.[5]))x=['b',t[i++][5],x,n()];return x};
const pr=()=>{const u=t[i++];if(!u)throw 0;
if(u[1])return['l',+u[1]];
if(u[2])return['l',u[2].slice(1,-1).replaceAll('""','"')];
if(u[3]){const w=u[3].replaceAll('$','');if(w.includes(':')){const p=w.split(':'),c=p[0].charCodeAt(0)-64,r=+p[0].slice(1),d=p[1].charCodeAt(0)-64,e=+p[1].slice(1);return['g',Math.min(c,d),Math.min(r,e),Math.max(c,d),Math.max(r,e)]}return['r',w.charCodeAt(0)-64,+w.slice(1)]}
if(u[4]){const w=u[4].toUpperCase();if(o('(')){i++;const a=[];while(!o(')')){a.push(cm());if(o(','))i++}i++;return['f',w,a]}
return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w]}
if(u[5]!=='(')throw 0;const e=cm();if(!o(')'))throw 0;i++;return e};
const un=()=>o('-')||o('+')?['n',t[i++][5],un()]:pr();
const pc=()=>{let a=un();while(o('%')){i++;a=['p',a]}return a};
const cm=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
const a=cm();if(t[i])throw 0;return a}
const ck=(a,l,h)=>a.length<l||a.length>h;
function sv(tx){const cs=[];for(const L of tx.split('\n')){if(!L)continue;const p=L.split('\t'),m=/^([A-Z])([1-9]\d{0,2})$/.exec(p[0]);if(!m)throw 0;cs.push({k:+m[2]*32+m[1].charCodeAt(0)-64,c:m[1].charCodeAt(0)-64,r:+m[2],g:m[0],s:p[1]})}
const at=new Map();for(const x of cs)at.set(x.k,x);
for(const x of cs){if(x.s[0]==='='){x.f=1;x.a=P(x.s.slice(1))}else x.v=x.s[0]==="'"?x.s.slice(1):{TRUE:true,FALSE:false}[x.s]??(/^-?\d+(\.\d+)?$/.test(x.s)?+x.s:x.s)}
const fs=cs.filter(x=>x.f),vis=new Set();
const cv=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(vis.has(x.k))return Y('C');if(x.v!==undefined)return x.v;vis.add(x.k);const v=ev(x.a);vis.delete(x.k);x.v=v===null?0:v;return x.v};
const rc=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const ns=as=>{const o=[];for(const a of as){const q=rc(a);if(q)for(const v of co(q)){if(E(v))return v;if(typeof v=='number')o.push(v)}else{const v=N(ev(a));if(E(v))return v;o.push(v)}}return o};
const lk=(v,L,t)=>{let f=-1,k=0;for(const x of L){if(sT(x,v)){const o=Od(x,v);if(t===0){if(!o)return k}else if(t===1?o<=0:o>=0)f=k;else break}k++}return f};
const wh=v=>E(v)?v:Math.trunc(v);
const v0=a=>{const v=ev(a[0]);return E(v)?v:v===null?Y('A'):v};
const F={
SUM:a=>{const x=ns(a);return E(x)?x:fi(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{const x=ns(a);return E(x)?x:x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):Y('D')},
MIN:a=>{const x=ns(a);return E(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=ns(a);return E(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const q of a){const r=rc(q);if(r){for(const v of co(r))if(typeof v=='number')n++}else{const v=ev(q);n+=typeof v=='number'||typeof v=='boolean'?1:typeof v=='string'&&!E(N(v))?1:0}}return n},
IF:a=>{if(ck(a,2,3))return Y('V');const c=B(ev(a[0]));return E(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))return Y('V');const v=v0(a);if(E(v))return v;const q=rc(a[1]);if(!q)return Y('V');const c=wh(N(ev(a[2])));if(E(c))return c;const p=a.length===4?B(ev(a[3])):true;if(E(p))return p;if(c<1)return Y('V');if(c>q[3]-q[1]+1)return Y('R');const k=lk(v,co(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?Y('A'):cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(ck(a,2,3))return Y('V');const q=rc(a[0]);if(!q)return Y('V');let r=wh(N(ev(a[1])));if(E(r))return r;let c=1;if(a.length===3){c=wh(N(ev(a[2])));if(E(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return Y('V');if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return Y('R');return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(ck(a,2,3))return Y('V');const v=v0(a);if(E(v))return v;const q=rc(a[1]);if(!q)return Y('V');let t=1;if(a.length===3){t=wh(N(ev(a[2])));if(E(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return Y('A');const k=lk(v,co(q),t);return k<0?Y('A'):k+1},
CONCAT:a=>{let s='';for(const q of a){const r=rc(q);for(const v of r?co(r):[ev(q)]){const t=Tx(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ck(a,1,1))return Y('V');const t=Tx(ev(a[0]));return E(t)?t:t.length},
DATE:a=>{if(ck(a,3,3))return Y('V');const p=a.map(q=>wh(N(ev(q))));const e=p.find(E);if(e)return e;const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return Y('U');const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s>=61&&s<=2958465?s:Y('U')},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(ck(a,1,2))return Y('V');const t=Tx(ev(a[0]));if(E(t))return t;const n=a.length===2?wh(N(ev(a[1]))):1;if(E(n))return n;if(n<0)return Y('V');return l?t.slice(0,n):t.slice(t.length-n)}
function pt(a,k){if(ck(a,1,1))return Y('V');let n=N(ev(a[0]));if(E(n))return n;n=fl(n);if(n<61||n>2958465)return Y('U');const d=new Date(n*864e5+EP);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':return cv(n[1],n[2]);
case'g':return Y('V');
case'm':return Y('N');
case'n':{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return E(x)?x:x===0?0:-x}
case'p':{const x=N(ev(n[1]));return E(x)?x:x/100}
case'f':{const f=Object.hasOwn(F,n[1])?F[n[1]]:0;return f?f(n[2]):Y('N')}
case'b':return bn(n[1],ev(n[2]),ev(n[3]))}}
function bn(o,a,b){
if(o==='&'){const s=Tx(a);if(E(s))return s;const t=Tx(b);return E(t)?t:s+t}
if('<=>'.includes(o[0])){if(E(a))return a;if(E(b))return b;const p=Od(a,b);return o==='='?p===0:o==='<>'?p!==0:o==='<'?p<0:o==='>'?p>0:o==='<='?p<=0:p>=0}
const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;
if(o==='/')return y===0?Y('D'):fi(x/y);
if(o==='+')return fi(x+y);if(o==='-')return fi(x-y);if(o==='*')return fi(x*y);
if(x===0&&y===0)return Y('U');if(x===0&&y<0)return Y('D');
const p=Math.pow(x,y);return Number.isNaN(p)?Y('U'):fi(p)}
let r='';for(const x of fs)r+=x.g+'\t'+fv(cv(x.c,x.r))+'\n';
return r}
for(const id of readdirSync(I).sort()){let t;try{t=readFileSync(I+'/'+id+'/workbook.txt','utf8')}catch(e){continue}let o;try{o=sv(t)}catch(e){o=t.split('\n').filter(l=>l.includes('\t=')).map(l=>l.split('\t')[0]+'\t0\n').join('')}mkdirSync(U+'/'+id,{recursive:true});writeFileSync(U+'/'+id+'/values.txt',o)}
