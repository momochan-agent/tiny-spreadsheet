import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const[V,Q,G,N,H,U,X]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const isE=v=>v instanceof Object,tr=Math.trunc,Z=Date.UTC(1899,11,30);
const NR=/^[+-]?[\d.]+([eE][+-]?\d+)?%?$/;
const z=w=>typeof w=='number'?0:typeof w=='string'?'':!1;
function toN(v){if(v==null||typeof v=='boolean')return+v;if(typeof v=='number'||isE(v))return v;let s=v.trim();if(!NR.test(s))return V;let n=+s.replace(/%$/,'');return n!=n?V:/%$/.test(s)?n/100:n;}
function toT(v){return v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);}
function toB(v){return typeof v=='number'?v!=0:v==null||typeof v=='boolean'?!!v:isE(v)?v:/^(true|false)$/i.test(v)?v[0]=='t'||v[0]=='T':V;}
function cmp(a,b){a=a??z(b);b=b??z(a);let x=typeof a,y=typeof b;if(x!=y)return x=='number'||x=='string'&&y=='boolean'?-1:1;if(x=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);}
function ck(v){return isFinite(v)?v:U;}
let T,K,RF;
function tz(s){T=s.match(/"((""|[^"])*)"|\$?[A-Za-z]+\$?\d*|\d+(\.\d*)?|<=|>=|<>|\S/g).map(w=>{let c=w[0];if(c=='"')return['s',w.slice(1,-1).replace(/""/g,'"')];if(/\d/.test(c))return['n',+w];if(/[A-Za-z$]/.test(c)){let u=w.replaceAll('$','').toUpperCase();return/^[A-Z]\d+$/.test(u)?['r',u.charCodeAt(0)-65,+u.slice(1)-1]:['w',w.toUpperCase()];}return['o',w];});K=0;}
function pk(){return T[K]||['x'];}
function pP(m){let t=pk(),l;if(t[0]=='o'&&'+-'.includes(t[1])){K++;let x=pP(6);l=t[1]=='-'?un(x,-1):x;}else l=pJ();for(;;){let t=pk();if(t[1]=='%'){K++;let a=l;l=un(a,100);continue;}let p=['=<><=>=','&','+-','*/','^'].findIndex(g=>g.includes(t[1]))+1;if(!p||p<m)break;K++;let r=pP(p+1),o=t[1],a=l;l=()=>bo(o,a,r);}return l;}
function un(f,d){return()=>{let v=toN(f());return isE(v)?v:v/d;};}
function pJ(){let t=T[K++]||['x'],f;if(t[0]=='n'||t[0]=='s')return()=>t[1];if(t[0]=='o'&&t[1]=='('){let x=pP(1);return K++,x;}if(t[0]=='r'){let k=t[1]*1000+t[2];if(pk()[1]==':'){K++;let u=T[K++],a=t[1],b=t[2],c=u[1],d=u[2],q=[a<c?a:c,b<d?b:d,a<c?c:a,b<d?d:b];for(let r=q[1];r<=q[3];r++)for(let j=q[0];j<=q[2];j++)RF.push(j*1000+r);return(f=()=>V).R=q,f;}RF.push(k);return(f=()=>GV(k)).R=[t[1],t[2],t[1],t[2]],f;}if(t[0]=='w'){let w=t[1];if(w=='TRUE'||w=='FALSE')return()=>w[0]=='T';if(pk()[1]=='('){K++;let a=[];if(pk()[1]!=')'){for(;;){a.push(pP(1));if(pk()[1]!=',')break;K++;}}K++;return()=>CA[w]?CA[w](a):N;}return()=>N;}return()=>V;}
let cells,cyc;
function GV(k){let cl=cells[k];if(!cl)return null;if(!cl.f||cyc.has(k))return cl.f?X:cl.v;return cl.d?cl.v:(cl.d=1,cl.v=cl.f());}
function ga(q){let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(GV(c*1000+r));return o;}
function bo(o,a,b){let x=a(),y=b();if(isE(x))return x;if(isE(y))return y;if(o=='&')return toT(x)+toT(y);if('=<><=>='.includes(o)){let c=cmp(x,y);return o=='<>'?c!=0:eval('c'+(o=='='?'==':o)+'0');}let p=toN(x),q=toN(y);if(isE(p))return p;if(isE(q))return q;if(o=='/')return q==0?Q:ck(p/q);if(o=='^')return p==0?(q==0?U:q<0?Q:0):ck(p**q);return ck(eval('p'+o+'q'));}
function ag(k,a){if(!a.length)return V;let s=0,n=0,mn=1/0,mx=-1/0;for(let g of a){let q=g.R;for(let v of q?ga(q):[g()]){if(isE(v))return v;if(q&&typeof v!='number')continue;let x=toN(v);if(isE(x))return x;s+=x;n++;mn=x<mn?x:mn;mx=x>mx?x:mx;}}return k==0?ck(s):k==1?n?ck(s/n):Q:k==2?n?mn:0:n?mx:0;}
function lr(nm,a){if(a.length<1||a.length>2)return V;let v=a[0]();if(isE(v))return v;let s=toT(v),n=1;if(a.length==2){let x=toN(a[1]());if(isE(x))return x;n=tr(x);}if(n<0)return V;return nm=='LEFT'?s.slice(0,n):n?s.slice(-n):'';}
function lk(v,L,t){let p;for(let i=0;i<L.length;i++){let u=L[i];if(u==null||isE(u)||typeof u!=typeof v)continue;let c=cmp(u,v);if(!t&&c==0)return i+1;if(t==1&&c>0||t==-1&&c<0)break;if(t)p=i+1;}return p;}
const CA={SUM:a=>ag(0,a),AVERAGE:a=>ag(1,a),MIN:a=>ag(2,a),MAX:a=>ag(3,a),COUNT:a=>{if(!a.length)return V;let n=0;for(let g of a){let q=g.R;for(let v of q?ga(q):[g()]){if(q){if(typeof v=='number')n++;}else if(v!=null&&!isE(v)&&(typeof v!='string'||!isE(toN(v))))n++;}}return n;},IF:a=>{if(a.length<2||a.length>3)return V;let b=toB(a[0]());if(isE(b))return b;return b?a[1]():a.length==3?a[2]():false;},VLOOKUP:a=>{if(a.length<3||a.length>4)return V;let v=a[0]();if(isE(v)||v==null)return isE(v)?v:H;let q=a[1].R;if(!q)return V;let c=toN(a[2]());if(isE(c))return c;let col=tr(c),ap=a.length==4?toB(a[3]()):1;if(isE(ap))return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return G;let p=lk(v,ga([q[0],q[1],q[0],q[3]]),ap?1:0);return p==null?H:GV((q[0]+col-1)*1000+q[1]+p-1);},INDEX:a=>{if(a.length<2||a.length>3)return V;let q=a[0].R;if(!q)return V;let x=toN(a[1]());if(isE(x))return x;let row=tr(x),col=1;if(a.length==3){let y=toN(a[2]());if(isE(y))return y;col=tr(y);}else if(q[1]==q[3]&&q[2]>q[0])row=1,col=tr(x);if(row<1||col<1)return V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return G;return GV((q[0]+col-1)*1000+q[1]+row-1);},MATCH:a=>{if(a.length<2||a.length>3)return V;let v=a[0]();if(isE(v)||v==null)return isE(v)?v:H;let q=a[1].R;if(!q)return V;let t=1;if(a.length==3){let x=toN(a[2]());if(isE(x))return x;t=Math.sign(tr(x));}if(q[3]>q[1]&&q[2]>q[0])return H;let p=lk(v,ga(q),t);return p==null?H:p;},CONCAT:a=>{if(!a.length)return V;let o='';for(let g of a){let q=g.R;for(let v of q?ga(q):[g()]){if(isE(v))return v;o+=toT(v);}}return o;},LEFT:a=>lr('LEFT',a),RIGHT:a=>lr('RIGHT',a),LEN:a=>a.length!=1?V:isE(a[0]())?a[0]():toT(a[0]()).length,DATE:a=>{if(a.length!=3)return V;let y=toN(a[0]()),m=toN(a[1]()),d=toN(a[2]());if(isE(y))return y;if(isE(m))return m;if(isE(d))return d;let Y=tr(y);if(Y<1900||Y>9999)return U;let s=(Date.UTC(Y,tr(m)-1,tr(d))-Z)/864e5;return s<61||s>2958465?U:s;}};
['YEAR','MONTH','DAY'].forEach(n=>CA[n]=a=>yd(n,a));
function yd(nm,a){if(a.length!=1)return V;let x=toN(a[0]());if(isE(x))return x;let s=Math.floor(x);if(s<61||s>2958465)return U;let t=new Date(Z+s*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][['YEAR','MONTH','DAY'].indexOf(nm)];}
for(let id of fs.readdirSync(I)){
 let ls=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n').filter(Boolean);
 cells={};let F=[];
 for(let ln of ls){
  let a=ln.split('\t'),tx=a[1],rf=a[0],k=rf.charCodeAt(0)*1000+ +rf.slice(1)-65001;
  if(tx[0]=='='){RF=[];tz(tx.slice(1));cells[k]={f:pP(1),g:RF};F.push([k,rf]);}
  else cells[k]={v:tx[0]=="'"?tx.slice(1):tx=='TRUE'?true:tx=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(tx)?+tx:tx};
 }
 let ids=[],sc={};
 for(let k in cells)if(cells[k].f){ids.push(+k);sc[k]=cells[k].g.filter(x=>cells[x]?.f);}
 cyc=new Set();
 for(let k of ids){let s=new Set([k]),q=[...sc[k]];while(q.length){let x=q.pop();if(x==k){cyc.add(k);break;}if(!s.has(x)){s.add(x);q.push(...sc[x]);}}}
 let out='';
 for(let[k,ref]of F){let v=GV(k);out+=ref+'\t'+(v==null?'0':isE(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v)+'\n';}
 let d=O+'/'+id;fs.mkdirSync(d,{recursive:!0});fs.writeFileSync(d+'/values.txt',out);
}
