const G=(a,b)=>b?G(b,a%b):a<0n?-a:a;
function R(n,d=1n){if(!d)throw Error("Division by zero");if(d<0n){n=-n;d=-d}const g=G(n,d)||1n;return{n:n/g,d:d/g}}
const add=(a,b)=>R(a.n*b.d+b.n*a.d,a.d*b.d),neg=a=>R(-a.n,a.d),mul=(a,b)=>R(a.n*b.n,a.d*b.d),div=(a,b)=>R(a.n*b.d,a.d*b.n),num=a=>Number(a.n)/Number(a.d);
function dec(s){const[i,f=""]=s.split(".");return R(BigInt((i||"0")+f),10n**BigInt(f.length))}
const PER={in:R(1n),inf:R(1n),ft:R(12n),yd:R(36n),mm:R(5n,127n),cm:R(50n,127n),m:R(5000n,127n)};PER.yds=PER.yd;
const SUF={in:'"',inf:'"',ft:"'",yd:" yd",mm:" mm",cm:" cm",m:" m"};
const trim=(x,n=4)=>{const s=x.toFixed(n).replace(/\.?0+$/,m=>m.includes(".")?"":m);const t=s.includes(".")?s.replace(/0+$/,"").replace(/\.$/,""):s;return t==="-0"?"0":t};
function parse(text,unit){
 const s=text.trim().replace(/[′’‘]/g,"'").replace(/[″”“]/g,'"').replace(/×/g,"*").replace(/÷/g,"/").replace(/[−–]/g,"-").replace(/''/g,'"');
 let i=0;const spans=[];
 const err=m=>{throw Error(m+" (position "+(i+1)+")")};
 const ws=()=>{while(s[i]===" "||s[i]==="\t")i++},peek=()=>(ws(),s[i]||"");
 const take=re=>{re.lastIndex=i;const m=re.exec(s);return m};
 function number(fr){ws();let m=take(/(\d+)[ \t]+(\d+)\/(\d+)/y);
  if(m){if(!+m[3])err("Zero denominator");i+=m[0].length;return add(dec(m[1]),R(BigInt(m[2]),BigInt(m[3])))}
  m=take(/(\d+)\/(\d+)/y);
  if(m&&(fr||/^\s*["']/.test(s.slice(i+m[0].length)))){if(!+m[2])err("Zero denominator");i+=m[0].length;return R(BigInt(m[1]),BigInt(m[2]))}
  m=take(/\d+(\.\d+)?|\.\d+/y);if(m){i+=m[0].length;return dec(m[0])}
  err("Number expected")}
 function raw(){let tot=R(0n),feet=false;for(;;){const q=number(feet);
  if(!feet){const u=take(/[ \t]*(mm|cm|yds?|m)(?![A-Za-z])/y);if(u){i+=u[0].length;return{v:mul(q,PER[u[1]]),d:1}}}
  const c=peek();
  if(c==="'"){if(feet)err("Feet given twice");tot=add(tot,mul(q,R(12n)));feet=true;i++;
   if(s[i]==="-"&&/[\d.]/.test(s[i+1]||""))i++;
   if(/[\d.]/.test(peek()))continue;return{v:tot,d:1}}
  if(c==='"'){i++;return{v:add(tot,q),d:1}}
  if(feet)return{v:add(tot,q),d:1};
  return{v:q,d:0,bare:true}}}
 function literal(){ws();const a=i,q=raw();let b=i;while(b>a&&s[b-1]===" ")b--;q.si=spans.length;spans.push([a,b,q]);return q}
 function factor(){const c=peek();
  if(c==="-"||c==="+"){i++;const f=factor();return c==="-"?{...f,v:neg(f.v)}:f}
  if(c==="("){i++;const v=expr();if(peek()!==")")err("Missing ')'");i++;return v}
  return literal()}
 function term(){const f=[factor()],ends=[i],ops=[];
  while(peek()==="*"||peek()==="/"){ops.push(s[i++]);f.push(factor());ends.push(i)}
  if(unit&&!f.some(x=>x.d>0)){const k=f.findIndex(x=>x.bare);if(k>=0){const x=f[k];if(x.si!=null){const p=spans[x.si];spans[x.si]=[p[0],p[1],{v:mul(p[2].v,unit),d:1}]}f[k]={v:mul(x.v,unit),d:1}}}
  let v=f[0];ops.forEach((op,k)=>{const r=f[k+1];i=ends[k+1];
   if(op==="*"){if(v.d+r.d>2)err("Volume is not supported");v={v:mul(v.v,r.v),d:v.d+r.d}}
   else{if(!r.v.n)err("Division by zero");if(v.d<r.d)err("Cannot divide a number by a length");v={v:div(v.v,r.v),d:v.d-r.d}}});
  i=ends[ends.length-1];return v}
 function expr(){let v=term();while(peek()==="+"||peek()==="-"){const op=s[i++],r=term();
  if(v.d!==r.d)err("Cannot add/subtract a length and a plain number");v={v:add(v.v,op==="+"?r.v:neg(r.v)),d:v.d}}return v}
 if(!s)throw Error("Empty input");const q=expr();if(peek())err("Unexpected '"+s[i]+"'");return{q,s,spans}}
function frac(v,den,feet){const ng=v.n<0n,D=BigInt(den),a=ng?-v.n:v.n,u=(2n*a*D+v.d)/(2n*v.d);
 let ft=0n,rem=u;if(feet){ft=u/(12n*D);rem=u%(12n*D)}
 const w=rem/D,f=rem%D,parts=[];if(ft)parts.push(ft+"'");
 if(w||f||!ft){let t=String(w);if(f){const g=G(f,D),x=f/g+"/"+D/g;t=w?w+" "+x:x}parts.push(t+'"')}
 return(ng&&u?"-":"")+parts.join(" ")}
function exact(v){const a=v.n<0n?-v.n:v.n,w=a/v.d,r=a%v.d;return(v.n<0n?"-":"")+(!r?w:(w?w+" ":"")+r+"/"+v.d)+'"'}
function evaluate(text,den,uk){
 const{q,s,spans}=parse(text,uk?PER[uk]:null),f=num(q.v);
 let out="",last=0;for(const[a,b,x]of spans){out+=s.slice(last,a)+(x.d===1?trim(num(uk?div(x.v,PER[uk]):x.v))+(uk?SUF[uk]:'"'):trim(num(x.v),6));last=b}
 out+=s.slice(last);
 if(q.d===1){const F={fif:frac(q.v,den,true),in:trim(f)+'"',inf:frac(q.v,den),ft:trim(f/12)+"'",yd:trim(f/36)+" yd",mm:trim(f*25.4,2)+" mm",cm:trim(f*2.54,3)+" cm",m:trim(f*.0254)+" m"};
  const k=uk||"in";let t=out+"  =  "+F[k];if(k==="in"&&F.inf!==F.in)t+="  =  "+F.inf;return{d:1,F,ans:exact(q.v),dec:t}}
 if(q.d===2){const sf=trim(f/144)+" sq ft",si=trim(f)+" sq in",F={fif:sf,in:si,inf:si,ft:sf,yd:trim(f/1296)+" sq yd",mm:trim(f*645.16,1)+" sq mm",cm:trim(f*6.4516,2)+" sq cm",m:trim(f*.00064516,6)+" sq m"};
  return{d:2,F,ans:null,dec:out+"  =  "+F[uk||"in"]}}
 const m=trim(f,6);return{d:0,main:m,det:q.v.d!==1n?"= "+q.v.n+"/"+q.v.d:"",ans:m,dec:out+"  =  "+m}}
function calc(t){t=t.replace(/(\d+)\s+(\d+)\/(\d+)/g,"($1+$2/$3)").replace(/\s+$/,"");let i=0;
 const p=()=>{while(t[i]===" ")i++;return t[i]};
 const fac=()=>{const c=p();if(c==="-"){i++;return-fac()}if(c==="+"){i++;return fac()}
  if(c==="("){i++;const v=ex();if(p()!==")")throw 0;i++;return v}
  const r=/\d+(\.\d*)?|\.\d+/y;r.lastIndex=i;const m=r.exec(t);if(!m)throw 0;i+=m[0].length;return+m[0]};
 const te=()=>{let v=fac();while(p()==="*"||p()==="/")v=t[i++]==="*"?v*fac():v/fac();return v};
 const ex=()=>{let v=te();while(p()==="+"||p()==="-")v=t[i++]==="+"?v+te():v-te();return v};
 const v=ex();if(p()!==undefined)throw 0;return v}
