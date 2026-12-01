import fs from 'node:fs';
const E=c=>({e:c}),D0=Date.UTC(1899,11,30),P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},AR={SUM:19,AVERAGE:19,MIN:19,MAX:19,COUNT:19,CONCAT:19,IF:23,LEFT:12,RIGHT:12,LEN:11,YEAR:11,MONTH:11,DAY:11,DATE:33,VLOOKUP:34,INDEX:23,MATCH:23};
function Z(s){return s.match(/"(?:""|[^"])*"|\$?[A-Z]\$?\d+|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|[\w$]+|<>|<=|>=|[^\s]/g)||[]}
function S(t){let p=0;
function pr(){let q=t[p++];if(!q)throw 0;let c=q[0];
if(c=='"')return[0,q.slice(1,-1).replace(/""/g,'"')];
if(c>='0'&&c<='9'||c=='.'&&q.length>1)return[0,+q];
if(c=='$'||c>='A'&&c<='Z'||c>='a'&&c<='z'){let m=q.match(/^\$?([A-Z])\$?(\d+)$/);
if(m){let r=[1,m[1].charCodeAt(0)-65,+m[2]-1];
if(t[p]==':'){p++;let q2=t[p++];if(!q2)throw 0;let m2=q2.match(/^\$?([A-Z])\$?(\d+)$/);if(!m2)throw 0;return[2,r[1],r[2],m2[1].charCodeAt(0)-65,+m2[2]-1]}return r}
let u=q.toUpperCase();if(u=='TRUE')return[0,true];if(u=='FALSE')return[0,false];
if(t[p]=='('){p++;let a=[];while(t[p]&&t[p]!=')'){a.push(ex(0));if(t[p]==',')p++}if(t[p++]!=')')throw 0;return[4,u,a]}
return[6]}
if(c=='('){let e=ex(0);if(t[p++]!=')')throw 0;return e}
throw 0}
function ex(m){let q=t[p],l;
if(q=='-'||q=='+'){p++;l=[3,q,[0,0],ex(6)]}
else l=pr();
while(t[p]=='%'){p++;l=[3,'/',l,[0,100]]}
while(P[t[p]]>=m){let o=t[p];p++;l=[3,o,l,ex(P[o]+1)]}
return l}
try{let e=ex(0);if(t[p])throw 0;return e}catch{return[5]}}
function N(v){if(v?.e)throw v;if(v===null)return 0;if(v===+v)return v;if(v===!!v)return v?1:0;if(v===v+''){let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1);let x=+s;if(s===''||x!=x||/[^0-9.eE+-]/.test(s))throw E('#VALUE!');return p?x/100:x}throw E('#VALUE!')}
function T(v){if(v?.e)throw v;if(v===null)return '';if(v===v+'')return v;if(v===!!v)return v?'TRUE':'FALSE';if(v===+v)return ''+ +v.toPrecision(15);throw E('#VALUE!')}
function B(v){if(v?.e)throw v;if(v===!!v)return v;if(v===+v)return v!==0;if(v===null)return false;if(v===v+''){let s=v.toLowerCase();if(s=='true'||s=='false')return s=='true'}throw E('#VALUE!')}
function R(v){return v===+v?0:v===v+''?1:2}
function C(a,b){let z=x=>x===+x?0:x===x+''?'':false;
if(a===null)a=z(b);
if(b===null)b=z(a);
if(a===a+'')a=a.toLowerCase();if(b===b+'')b=b.toLowerCase();
let x=R(a),y=R(b);if(x!=y)return x<y?-1:1;
if(x<2)return a<b?-1:a>b?1:0;
return a==b?0:a?1:-1}
let W,O,Y;
function U(k){let c=W[k];if(!c)return null;if(Y[k])return E('#CIRC!');if(!Array.isArray(c))return c.v;let v;try{v=X(c)}catch(e){v=e}W[k]={v};return v}
function G(t,f){for(let r=t[1];r<=t[3];r++)for(let c=t[0];c<=t[2];c++)f(c*1000+r)}
function H(a,add){if(a[0]==1||a[0]==2){G(J(a),add);return}
if(a[0]==3){H(a[2],add);H(a[3],add)}
else if(a[0]==4){for(let x of a[2])H(x,add)}}
function J(a){if(a[0]==1)return[a[1],a[2],a[1],a[2]];if(a[0]==2)return[a[1]<a[3]?a[1]:a[3],a[2]<a[4]?a[2]:a[4],a[1]<a[3]?a[3]:a[1],a[2]<a[4]?a[4]:a[2]];return 0}
function A(x){return Math.trunc(N(X(x)))}
function K(a){let o=[];for(let x of a){let t=J(x);if(t)G(t,k=>o.push([U(k),1]));else{let v;try{v=X(x)}catch(e){v=e}o.push([v?.r?E('#VALUE!'):v,0])}}return o}
function M(v){if(v?.e)throw v;if(v?.r)throw E('#VALUE!')}
function lk(v,l,ty){let b=-1;for(let i=0;i<l.length;i++){let c=l[i];if(typeof c!=typeof v)continue;let d=C(c,v);if(ty*d>0)break;if(!d&&!ty)return i;b=i}return ty?b:-1}
function X(a){
if(a[0]==5)throw E('#VALUE!');
if(a[0]==0)return a[1];
if(a[0]==6)throw E('#NAME?');
if(a[0]==1){let v=U(a[1]*1000+a[2]);if(v?.e)throw v;return v}
if(a[0]==2)return{r:1};
if(a[0]==3){let o=a[1],x=X(a[2]);
if(o=='&')return T(x)+T(X(a[3]));
M(x);let y=X(a[3]);M(y);
if(P[o]==1){let d=C(x,y);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
let u=N(x),v=N(y),r;
if(o=='+')r=u+v;else if(o=='-')r=u-v;else if(o=='*')r=u*v;
else if(o=='/'){if(v==0)throw E('#DIV/0!');r=u/v}
else{if(u==0&&v<=0)throw E(v==0?'#NUM!':'#DIV/0!');r=Math.pow(u,v)}
if(!isFinite(r))throw E('#NUM!');return r===0?0:r}
let n=a[1],aa=a[2],g=AR[n];if(g!==undefined&&(aa.length<(g/10|0)||aa.length>g%10))throw E('#VALUE!');
if(n=='SUM'||n=='AVERAGE'||n=='MIN'||n=='MAX'||n=='COUNT'||n=='CONCAT'){let o=K(aa),md=n=='COUNT'?1:n=='CONCAT'?2:0,s=md==2?'':0,c=0,mn=1/0,mx=-1/0;
for(let q of o){let v=q[0];
if(md==2){s+=T(v);continue}
if(v?.e){if(md==1)continue;throw v}
let z;
if(q[1])z=v;
else{try{z=N(v)}catch(e){if(md==1)continue;throw e}}
if(z===+z){if(md==1)c++;else{s+=z;c++;if(z<mn)mn=z;if(z>mx)mx=z}}}
if(md==1)return c;
if(md==2)return s;
if((n=='SUM'||n=='AVERAGE')&&!isFinite(s))throw E('#NUM!');
if(n=='SUM')return s===0?0:s;
if(n=='AVERAGE'){if(!c)throw E('#DIV/0!');let r=s/c;return r===0?0:r}
if(n=='MIN')return c?mn:0;
return c?mx:0}
if(n=='IF'){let c=B(X(aa[0]));return c?X(aa[1]):aa.length>2?X(aa[2]):false}
if(n=='LEFT'||n=='RIGHT'){let s=T(X(aa[0])),q=1;if(aa.length>1)q=A(aa[1]);if(q<0)throw E('#VALUE!');return n=='LEFT'?s.slice(0,q):s.slice(Math.max(0,s.length-q))}
if(n=='LEN'||n=='YEAR'||n=='MONTH'||n=='DAY'){let v=X(aa[0]);
if(n=='LEN')return T(v).length;
let s=Math.floor(N(v));if(s<61||s>2958465)throw E('#NUM!');let dt=new Date(D0+s*864e5);return n=='YEAR'?dt.getUTCFullYear():n=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
if(n=='DATE'){let y=A(aa[0]),m=A(aa[1]),d=A(aa[2]);if(y<1900||y>9999)throw E('#NUM!');let s=(Date.UTC(y,m-1,d)-D0)/864e5;if(!isFinite(s)||s<61||s>2958465)throw E('#NUM!');return s}
if(n=='VLOOKUP'){let v=X(aa[0]);if(v===null)return E('#N/A');if(v?.r)throw E('#VALUE!');let t=J(aa[1]);if(!t)throw E('#VALUE!');let cn=A(aa[2]),ap=true;if(aa.length>3)ap=B(X(aa[3]));if(cn<1)throw E('#VALUE!');if(cn>t[2]-t[0]+1)throw E('#REF!');let f=[];G([t[0],t[1],t[0],t[3]],k=>f.push(U(k)));let p=lk(v,f,ap?1:0);return p<0?E('#N/A'):U((t[0]+cn-1)*1000+t[1]+p)}
if(n=='MATCH'){let v=X(aa[0]);if(v===null)return E('#N/A');if(v?.r)throw E('#VALUE!');let t=J(aa[1]);if(!t)throw E('#VALUE!');let ty=1;if(aa.length>2)ty=Math.sign(A(aa[2]));if(t[3]-t[1]>0&&t[2]-t[0]>0)return E('#N/A');let l=[];G(t,k=>l.push(U(k)));let p=lk(v,l,ty);return p<0?E('#N/A'):p+1}
if(n=='INDEX'){let t=J(aa[0]);if(!t)throw E('#VALUE!');let h=t[3]-t[1]+1,w=t[2]-t[0]+1,rw,cl;if(aa.length==2){let z=A(aa[1]);if(h==1&&w>1){cl=z;rw=1}else{rw=z;cl=1}}else{rw=A(aa[1]);cl=A(aa[2])}if(rw<1||cl<1)throw E('#VALUE!');if(rw>h||cl>w)throw E('#REF!');return U((t[0]+cl-1)*1000+t[1]+rw-1)}
throw E('#NAME?')}
function V(v){return v===null?'0':v===+v?''+v:v===v+''?JSON.stringify(v):v===!!v?v?'TRUE':'FALSE':v?.e||'#VALUE!'}
function D(p){
W={};O=[];Y={};
fs.readFileSync(p,'utf8').replace(/([A-Z])(\d+)\t(.*)/g,(m,c,r,ct)=>{
let k=(c.charCodeAt(0)-65)*1000+(+r-1),v;
if(ct[0]=='=')v=S(Z(ct.slice(1)));
else v={v:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct};
W[k]=v;if(Array.isArray(v))O.push([k,c+r])});
let eg={};
for(let q of O){let k=q[0];eg[k]=[];H(W[k],x=>{if(W[x]&&Array.isArray(W[x]))eg[k].push(x)})}
for(let q of O){let k=q[0],seen={},st=[...eg[k]],hit=false;
while(st.length){let u=st.pop();if(u===k){hit=true;break}if(seen[u])continue;seen[u]=1;for(let v of eg[u])st.push(v)}
if(hit)Y[k]=1}
let o='';
for(let q of O)o+=q[1]+'\t'+V(U(q[0]))+'\n';
return o}
let e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',Q=e.MAKEFUN_OUTPUT_DIR||'/output';
for(let d of fs.readdirSync(I))try{let s=D(I+'/'+d+'/workbook.txt'),o=Q+'/'+d;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',s)}catch(e){}
