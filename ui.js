const CATS={"LENGTH": [["Millimeter mm", 0.001], ["Centimeter cm", 0.01], ["Decimeter dm", 0.1], ["Meter m", 1], ["Kilometer km", 1000], ["Micrometer µm", 1e-06], ["Nanometer nm", 1e-09], ["Mil (thou)", 2.54e-05], ["Inch in", 0.0254], ["Foot ft", 0.3048], ["Yard yd", 0.9144], ["Mile mi", 1609.344], ["Nautical mile", 1852]], "WEIGHT": [["Milligram mg", 1e-06], ["Gram g", 0.001], ["Kilogram kg", 1], ["Metric ton t", 1000], ["Carat ct", 0.0002], ["Ounce oz", 0.028349523125], ["Pound lb", 0.45359237], ["Stone st", 6.35029318], ["Kip", 453.59237], ["US ton", 907.18474], ["UK (long) ton", 1016.0469088], ["Troy ounce", 0.0311034768], ["Mesghal", 0.004608], ["Seer", 0.075], ["Man (Tabriz)", 3]], "VOLUME": [["Milliliter mL", 0.001], ["Liter L", 1], ["Cubic cm", 0.001], ["Cubic meter m³", 1000], ["Cubic inch", 0.016387064], ["Cubic foot", 28.316846592], ["Cubic yard", 764.554857984], ["US teaspoon", 0.00492892159375], ["US tablespoon", 0.01478676478125], ["US fluid ounce", 0.0295735295625], ["US cup", 0.2365882365], ["US pint", 0.473176473], ["US quart", 0.946352946], ["US gallon", 3.785411784], ["UK gallon", 4.54609], ["Oil barrel", 158.987294928]], "AREA": [["Sq mm", 1e-06], ["Sq cm", 0.0001], ["Sq meter m²", 1], ["Hectare ha", 10000.0], ["Sq km", 1000000.0], ["Sq inch", 0.00064516], ["Sq foot", 0.09290304], ["Sq yard", 0.83612736], ["Acre", 4046.8564224], ["Sq mile", 2589988.110336]], "TEMP": [["Celsius °C", "C"], ["Fahrenheit °F", "F"], ["Kelvin K", "K"], ["Rankine °R", "R"]], "SPEED": [["m/s", 1], ["km/h", 0.2777777777777778], ["mph", 0.44704], ["ft/s", 0.3048], ["Knot", 0.5144444444444445]], "PRESSURE": [["Pascal Pa", 1], ["kPa", 1000.0], ["MPa", 1000000.0], ["Bar", 100000.0], ["Atmosphere atm", 101325], ["psi", 6894.757293168], ["ksi", 6894757.293168], ["psf", 47.88025898], ["mmHg", 133.322387415], ["inHg", 3386.389], ["kgf/cm²", 98066.5], ["m of water", 9806.65]], "FORCE": [["Newton N", 1], ["Kilonewton kN", 1000], ["kgf", 9.80665], ["Ton-force tf", 9806.65], ["lbf", 4.4482216152605], ["Kip", 4448.2216152605], ["Dyne", 1e-05]], "TORQUE": [["N·m", 1], ["kN·m", 1000], ["kgf·m", 9.80665], ["lbf·ft", 1.3558179483314], ["lbf·in", 0.1129848290276]], "ENERGY": [["Joule J", 1], ["Kilojoule kJ", 1000.0], ["Megajoule MJ", 1000000.0], ["Calorie cal", 4.184], ["kcal", 4184], ["Watt-hour Wh", 3600], ["kWh", 3600000.0], ["BTU", 1055.05585262], ["ft·lbf", 1.3558179483314]], "POWER": [["Watt W", 1], ["Kilowatt kW", 1000.0], ["Megawatt MW", 1000000.0], ["Horsepower hp", 745.69987158227], ["Metric hp", 735.49875], ["BTU/hour", 0.29307107017], ["Ton of cooling", 3516.8528420667]], "FLOW": [["L/s", 1], ["L/min", 0.016666666666666666], ["m³/h", 0.2777777777777778], ["m³/s", 1000], ["US gpm", 0.06309019639999999], ["cfm", 0.47194744320000004]], "DENSITY": [["kg/m³", 1], ["g/cm³", 1000], ["kg/L", 1000], ["lb/ft³", 16.018463374], ["lb/in³", 27679.90471], ["lb/US gal", 119.8264273]], "TIME": [["Millisecond", 0.001], ["Second", 1], ["Minute", 60], ["Hour", 3600], ["Day", 86400], ["Week", 604800], ["Month (avg)", 2629800], ["Year (365.25 d)", 31557600]], "ANGLE": [["Degree °", 1], ["Radian", 57.29577951308232], ["Gradian", 0.9], ["Arc minute", 0.016666666666666666], ["Arc second", 0.0002777777777777778], ["Turn", 360]], "DATA": [["Bit", 0.125], ["Byte", 1], ["KB (1024)", 1024], ["MB", 1048576], ["GB", 1073741824], ["TB", 1099511627776]]},DEF={"LENGTH": 3, "WEIGHT": 2, "VOLUME": 1, "AREA": 2, "PRESSURE": 5};
const $=id=>document.getElementById(id),KEY="hsCalc"+document.body.dataset.tab;
let S={tab:0,auto:true,dark:false,mode:"fif",den:16,cat:"LENGTH",src:3,in:"",uin:"",done:"",ans:null,last:null,h0:[],h1:[],y:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
S.in=S.uin=S.done="";
const save=()=>{S.in=$("in").value;S.uin=$("uin").value;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const MQ=matchMedia("(prefers-color-scheme: dark)");
function paint(){const d=S.auto?MQ.matches:S.dark;document.documentElement.classList.toggle("dark",d);
 document.querySelector("[name=theme-color]").content=d?"#2b2d33":"#cfd0d4";
 document.querySelectorAll(".th").forEach(b=>b.textContent=d?"☀ LIGHT":"☾ DARK");
 document.querySelectorAll(".au").forEach(b=>b.classList.toggle("on",S.auto))}
MQ.onchange=paint;
function auto(){S.auto=!S.auto;if(!S.auto)S.dark=MQ.matches;paint();save()}
function theme(){S.dark=!document.documentElement.classList.contains("dark");S.auto=false;paint();save()}
function tab(n){S.tab=n;[0,1].forEach(i=>$("p"+i).hidden=i!==n);
 document.title=(n?"Unit Converter":"Feet-Inch Calculator")+" - by Hossein Shojaee";save()}
function btn(p,text,fn,cls){const b=document.createElement("button");b.textContent=text;b.className=cls||"";b.onclick=fn;$(p).appendChild(b);return b}
function edit(id,s){const e=$(id),a=e.selectionStart,z=e.selectionEnd;let from=a;
 if(s===null){if(a===z)from=Math.max(0,a-1);s=""}
 const v=e.value.slice(0,from)+s+e.value.slice(z);
 const ok=id==="in"?/^(?:[\d\s./'"()+\-*×÷−–′″’‘”“]|(?<=[\d. ])(?:mm|cm|m|yds?|c|y))*$/:/^-?(?:[\d,]*(?:[.٫]\d*)?|\d+\/\d*|\d+ \d*(?:\/\d*)?)$/;
 if(!ok.test(v))return;e.value=v;e.setSelectionRange(from+s.length,from+s.length);id==="uin"?upd():save()}
const copy=(t,el)=>navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>{const o=el.textContent;el.textContent="Copied ✓";setTimeout(()=>el.textContent=o,900)});
/* calculator */
const MODES=[["FT-IN-FRAC","fif"],["DEC IN","in"],["IN FRAC","inf"],["DEC FT","ft"],["YD","yd"],["MM","mm"],["CM","cm"],["M","m"]];
const modeB={},precB={};
for(const[n,k]of MODES)if(["in","inf","ft","yd","cm"].includes(k))modeB[k]=btn("units",n,()=>setMode(k));
for(const d of[2,4,8,16,32,64])precB[d]=btn("rounds","1/"+d,()=>{S.den=d;style();if(S.done)run(S.done)});
const unitK={};
function setMode(k){S.mode=S.mode===k?"fif":k;style();if(S.done)run(S.done)}
function style(){for(const k in modeB)modeB[k].classList.toggle("on",k===S.mode);for(const k in unitK)unitK[k].classList.toggle("on",k===S.mode);
 for(const d in precB)precB[d].classList.toggle("on",+d===S.den);$("st").textContent="UNIT: "+MODES.find(m=>m[1]===S.mode)[0]+"  ·  ROUND 1/"+S.den;save()}
function show(res,det,dc,err){$("res").textContent=res;$("det").textContent=det;$("dec").textContent=dc;$("lcd").classList.toggle("err",!!err)}
function ev(t,conv){try{return evaluate(t,S.den,S.mode!=="fif"?S.mode:conv?"in":null)}catch(e){S.done="";show("Error",e.message,"",true)}}
function run(t,log){const r=ev(t);if(!r)return;const main=r.d?r.F[S.mode]:r.main;let det=r.det||"";
 if(r.d){const skip=new Set([S.mode]);if(r.d===2){skip.add("inf").add("fif");if(S.mode==="in"||S.mode==="inf")skip.add("in");if(S.mode==="fif"||S.mode==="ft")skip.add("fif").add("ft")}
  det=MODES.filter(m=>!skip.has(m[1])).map(m=>r.F[m[1]]).join("  |  ")}
 S.done=t;if(r.ans)S.ans=r.ans;show(main,det,r.dec);if(log){S.h0.unshift([t.trim(),main]);S.h0.length>50&&S.h0.pop();hist()}save()}
function conv(){const t=$("in").value.trim()||S.done;if(!t)return;const r=ev(t,true);if(!r)return;const F=r.F;
 const rows=r.d===1?[["INCH",F.in],["INCH FRACTION",F.inf],["FEET-INCH",F.fif],["YARD",F.yd],["METER",F.m],["CENTIMETER",F.cm],["MILLIMETER",F.mm]]
  :r.d===2?[["SQ INCH",F.in],["SQ FEET",F.ft],["SQ YARD",F.yd],["SQ METER",F.m],["SQ CM",F.cm],["SQ MM",F.mm]]:[["NUMBER",r.main]];
 $("crows").textContent=t;for(const[n,v]of rows){const d=document.createElement("div");d.className="u";d.innerHTML="<span></span><span></span>";d.firstChild.textContent=n;d.lastChild.textContent=v;
  d.onclick=e=>{e.stopPropagation();copy(v,$("chint"))};$("crows").appendChild(d)}$("conv").hidden=false}
const C=(t,v,c)=>btn("cpad",t,typeof v==="function"?v:()=>edit("in",v),c);
const cv=C("Conv",conv,"yellow");cv.style.gridColumn="span 4";
for(const[u,sp]of[["mm",5],["cm",5],["m",5],["yd",5]]){unitK[u]=C(u,()=>setMode(u));unitK[u].style.gridColumn="span "+sp}
C("On/C",()=>{$("in").value="";S.done="";show("","","");save()},"red");
C("Feet '","'");C('Inch "','"');C("/","/");C("Space"," ");C("⌫",null,"dark_");
C("Ans",()=>S.ans&&edit("in",S.ans),"green");for(const k of"789")C(k,k);C("÷","/","dark_");
C("(","(");for(const k of"456")C(k,k);C("×","*","dark_");
C(")",")");for(const k of"123")C(k,k);C("−","-","dark_");
const cp=C("Copy",()=>{const t=$("res").textContent;t&&t!=="Error"&&copy(t,cp)},"magenta");
C("0","0");C(".",".");C("=",()=>$("in").value.trim()&&run($("in").value,true),"orange");C("+","+","dark_");
/* converter */
const fmt=x=>{if(x===0)return"0";const a=Math.abs(x);if(a>=1e12||a<1e-6)return String(+x.toPrecision(8));return x.toLocaleString("en-US",{maximumFractionDigits:8})};
function values(){try{const t=$("uin").value.replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/٫/g,".").replace(/,/g,"").trim(),v=calc(t),U=CATS[S.cat],f=U[S.src][1];
 const out=U.map(([,d])=>{if(typeof f!=="string")return v*f/d;const k={C:v+273.15,F:(v+459.67)*5/9,K:v,R:v*5/9}[f];return{C:k-273.15,F:k*9/5-459.67,K:k,R:k*9/5}[d]});
 return out.every(Number.isFinite)?out:null}catch(e){return null}}
function upd(){const o=values(),U=CATS[S.cat];$("ust").textContent=S.cat+"  ·  INPUT: "+U[S.src][0]+($("uin").value.trim()&&!o?"  ·  incomplete / error":"");
 $("ut").textContent="ALL "+S.cat+" UNITS";const top=$("rows").scrollTop;$("rows").textContent="";
 U.forEach(([n],i)=>{const d=document.createElement("div");d.className="u"+(i===S.src?" on":"");d.innerHTML="<span></span><span></span>";d.firstChild.textContent=n;d.lastChild.textContent=o?fmt(o[i]):"—";
  let tm,held;d.onpointerdown=()=>{held=false;tm=setTimeout(()=>held=true,450)};d.onpointercancel=()=>clearTimeout(tm);
  d.onclick=()=>{clearTimeout(tm);if(held){o&&copy(fmt(o[i]),d.lastChild)}else{S.src=i;upd()}};$("rows").appendChild(d)});
 $("rows").scrollTop=top;
 for(const b of $("cats").children)b.classList.toggle("on",b.textContent===S.cat);save()}
for(const c in CATS)btn("cats",c,()=>{S.cat=c;S.src=DEF[c]||0;upd();$("rows").scrollTop=0});
const U=(t,fn,c)=>btn("upad",t,fn,c),K=t=>U(t,()=>edit("uin",t));
const keep=()=>{if(values())S.last=[$("uin").value,S.cat,S.src]};
const recall=a=>{$("uin").value=a[0];S.cat=a[1];S.src=a[2];upd()};
[..."789"].forEach(K);U("⌫",()=>edit("uin",null),"dark_");[..."456"].forEach(K);
U("±",()=>{const e=$("uin");e.value=e.value[0]==="-"?e.value.slice(1):"-"+e.value;upd()});
[..."123/"].forEach(K);
K("0").className="w4";K(".").className="w4";U("Space",()=>edit("uin"," "),"w4");
U("Ans",()=>S.last&&recall(S.last),"green w4");
U("Clear",()=>{keep();if(values()){S.h1.unshift([$("uin").value,S.cat,S.src]);S.h1.length>50&&S.h1.pop();hist()}$("uin").value="";upd()},"red w4");
const ucp=U("Copy",()=>{const o=values();if(o){keep();copy(CATS[S.cat].map((u,i)=>u[0]+": "+fmt(o[i])).join("\n"),ucp);save()}},"magenta w4");
function hist(){for(const n of[0,1]){$("h"+n).textContent="";for(const a of S["h"+n]){const d=document.createElement("div");
 d.textContent=n?a[0]+"   ["+a[1]+" · "+CATS[a[1]][a[2]][0]+"]":a[0]+"  =  "+a[1];
 d.onclick=()=>{if(n)recall(a);else{$("in").value=a[0];save()}};$("h"+n).appendChild(d)}}}
$("in").value=S.in;$("uin").value=S.uin;
$("in").onkeydown=e=>{if(e.key==="Enter"&&$("in").value.trim())run($("in").value,true)};
hist();style();upd();tab(+document.body.dataset.tab);paint();if(S.done)run(S.done);
addEventListener("pagehide",()=>{S.y=scrollY;save()});scrollTo(0,S.y);
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js");
/* physical keyboard */
const box=$(+document.body.dataset.tab?"uin":"in"),isConv=box.id==="uin";
box.onbeforeinput=e=>{if(e.data&&!(isConv?/^[\d۰-۹٠-٩.,٫ \/-]+$/:/^[\d .\/'"()+\-*×÷mcyds]+$/).test(e.data))e.preventDefault()};
box.oninput=isConv?upd:save;
addEventListener("keydown",e=>{if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key!=="Tab"&&document.activeElement!==box){if(e.key==="Enter")e.preventDefault();box.focus({preventScroll:true})}});
const ready=()=>box.focus({preventScroll:true});ready();addEventListener("pageshow",ready);addEventListener("focus",ready);
