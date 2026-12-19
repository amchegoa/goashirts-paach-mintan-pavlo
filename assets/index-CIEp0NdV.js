var Nf=Object.defineProperty;var Uf=(s,t,e)=>t in s?Nf(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var He=(s,t,e)=>Uf(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function e(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=e(r);fetch(r.href,a)}})();const Ci=[lr("morjim",1,"Morjim Circuit","North Goa",15.6305,73.733,"GA-03","Ashwem–Morjim Beach Rd","Easy","Golden beach road, palms, light traffic.",{sky:["#f08a3c","#f7c98a","#7ec4d4"],fog:"#f0c898",ground:"#d8c39a",sea:!0,palms:!0,houses:"beach",kerb:"laterite",length:206e4,speed:430,signs:["MORJIM BEACH 500 M","ASHWEM 2 KM","MANDREM 6 KM"]}),lr("mapusa",2,"Mapusa Circuit","Bardez",15.5915,73.809,"GA-03","Mapusa Market → Bodgeshwar Temple Rd","Easy","Friday market stalls and the Bodgeshwar temple arch.",{sky:["#8eb7d8","#f0d2a0","#f6e2c0"],fog:"#efc49a",ground:"#c9845a",palms:!1,houses:"market",kerb:"laterite",length:208e4,speed:445,signs:["MAPUSA 4 KM","BODGESHWAR 1 KM","PANAJI 13 KM"]}),lr("baga",3,"Baga Circuit","Calangute–Baga",15.5553,73.7517,"GA-03","Tito's Lane & Baga Strip","Medium","Neon dusk, pitstop bars, roadwork barriers.",{sky:["#1a1430","#6a2a58","#f0a060"],fog:"#3a2448",ground:"#2a2430",palms:!0,houses:"strip",kerb:"barrier",length:218e4,speed:460,signs:["BAGA BEACH 500 M","CALANGUTE 2 KM","CANDOLIM 4 KM"]}),lr("panjim",4,"Panjim Circuit","Capital",15.4989,73.8278,"GA-01","DB Marg → Fontainhas → Panjim Church","Medium","Fontainhas houses, Mandovi riverfront, Panjim Church.",{sky:["#f08a3c","#f6c27a","#8ec4d4"],fog:"#f0c49a",ground:"#c9845a",palms:!0,houses:"fontainhas",kerb:"stone",length:228e4,speed:475,signs:["PANJIM 12 KM","FONTAINHAS 1 KM","PANAJI CHURCH 400 M"]}),lr("valpoi",5,"Valpoi Circuit","Sattari",15.5326,74.1363,"GA-04","Valpoi Ghat Road","Hard","Western Ghats canopy, climbs, misty falls.",{sky:["#9eb8c8","#d5e0d4","#6f8f78"],fog:"#c5d2c4",ground:"#3f6a3a",palms:!1,houses:"ghat",kerb:"stone",length:242e4,speed:490,signs:["VALPOI 8 KM","SANQUELIM 14 KM","CHORLA 22 KM"]}),De(6,"arambol","Arambol Circuit","North Goa",15.6869,73.7045,"GA-03","Easy"),De(7,"ashwem","Ashwem Circuit","North Goa",15.647,73.718,"GA-03","Easy"),De(8,"mandrem","Mandrem Circuit","North Goa",15.658,73.713,"GA-03","Easy"),De(9,"anjuna","Anjuna Circuit","North Goa",15.5736,73.741,"GA-03","Medium"),De(10,"vagator","Vagator Circuit","North Goa",15.5977,73.7445,"GA-03","Medium"),De(11,"chapora","Chapora Circuit","North Goa",15.605,73.736,"GA-03","Medium"),De(12,"calangute","Calangute Circuit","North Goa",15.5439,73.7553,"GA-03","Medium"),De(13,"candolim","Candolim Circuit","North Goa",15.518,73.7626,"GA-03","Medium"),De(14,"sinquerim","Sinquerim Circuit","North Goa",15.498,73.768,"GA-03","Medium"),De(15,"assagao","Assagao Circuit","North Goa",15.593,73.772,"GA-03","Medium"),De(16,"siolim","Siolim Circuit","North Goa",15.624,73.763,"GA-03","Medium"),De(17,"oldgoa","Old Goa Circuit","Ilhas",15.5009,73.9116,"GA-01","Medium"),De(18,"donapaula","Dona Paula Circuit","Tiswadi",15.456,73.805,"GA-01","Medium"),De(19,"vasco","Vasco Circuit","Mormugao",15.3982,73.8113,"GA-06","Hard"),De(20,"margao","Margao Circuit","Salcete",15.2832,73.9862,"GA-02","Hard"),De(21,"colva","Colva Circuit","Salcete",15.279,73.922,"GA-02","Medium"),De(22,"benaulim","Benaulim Circuit","Salcete",15.264,73.928,"GA-02","Medium"),De(23,"palolem","Palolem Circuit","Canacona",15.01,74.0232,"GA-10","Hard"),De(24,"agonda","Agonda Circuit","Canacona",15.045,73.988,"GA-10","Hard"),De(25,"chorla","Chorla Ghat MTB","Sattari",15.654,74.176,"GA-04","Hard"),De(26,"dudhsagar","Dudhsagar Circuit","Dharbandora",15.3144,74.3143,"GA-09","Hard"),De(27,"tambdisurla","Tambdi Surla Circuit","Sanguem",15.439,74.253,"GA-09","Hard"),De(28,"netravali","Netravali Circuit","Sanguem",15.088,74.24,"GA-09","Hard"),De(29,"mollem","Mollem Circuit","Dharbandora",15.38,74.23,"GA-09","Hard"),De(30,"bondla","Bondla Circuit","Ponda",15.44,74.1,"GA-05","Hard")];function lr(s,t,e,i,r,a,l,h,u,d,m){return{id:s,n:t,name:e,region:i,lat:r,lon:a,rto:l,route:h,difficulty:u,blurb:d,playable:!0,...m}}function De(s,t,e,i,r,a,l,h){return{id:t,n:s,name:e,region:i,lat:r,lon:a,rto:l,difficulty:h,playable:!1,comingSoon:!0}}function is(s){return Ci.find(t=>t.id===s)||Ci[0]}function Nu(){return Ci.filter(s=>s.playable)}function Of(s,t){const e=Math.max(0,Math.min(1,t)),i=e*(s.length/1e3);if(s.id==="morjim")return{x:Math.sin(e*Math.PI*2.2)*18+Math.sin(e*Math.PI*5)*4,y:1.2+Math.sin(e*Math.PI)*.6,z:i};if(s.id==="mapusa")return{x:Math.sin(e*Math.PI*4.4)*22+Math.sin(e*Math.PI*9)*6,y:2+Math.sin(e*8)*.4,z:i};if(s.id==="baga"){let a=0;if(e>.34&&e<.7){const l=Math.sin((e-.34)/.36*Math.PI),h=(e-.34)/.36*Math.PI*2;a=Math.sin(h)*11*l}return{x:a+Math.sin(e*Math.PI*1.2)*6,y:1.4,z:i}}if(s.id==="panjim")return{x:Math.sin(e*Math.PI*1.6)*28+Math.sin(e*Math.PI*3.2)*8,y:2.2+Math.sin(e*Math.PI*2)*1.1,z:i};const r=Math.sin(e*Math.PI)*46+Math.sin(e*Math.PI*3)*10;return{x:Math.sin(e*Math.PI*3.4)*34+Math.sin(e*Math.PI*7)*8,y:18+r,z:i}}const Uu=[{id:"patrao",name:"PATRAO",price:"₹599"},{id:"susegad",name:"SUSEGAD",price:"₹599"},{id:"pavlo",name:"PAACH MINTAN PAVLO",price:"₹599"},{id:"goemkar",name:"GOEMKAR",price:"₹599"}],Ff=[{id:"black",name:"Black lid",locked:!1},{id:"white",name:"White lid",locked:!1},{id:"invite",name:"Invite gold",locked:!0}],zf=[{id:"scooter",name:"GA 01 Red Scooter",locked:!1},{id:"cruiser",name:"Cruiser Bike",locked:!0},{id:"mtb",name:"Downhill MTB",locked:!0}],Bf={morjim:{q:"Morjim beach is a nesting shore for which animal, called kasav in Konkani?",options:["Olive ridley turtle","King cobra","Indian bison"],answer:0,sponsor:"Cafe Tato"},mapusa:{q:"Mapusa's Friday market sits in which taluka?",options:["Bardez","Canacona","Sanguem"],answer:0,sponsor:"Healthkey Lab"},baga:{q:"Baga beach lies just north of which neighbouring beach town?",options:["Calangute","Palolem","Agonda"],answer:0,sponsor:"Crown Medical"},panjim:{q:"Which river meets the Arabian Sea beside Panjim?",options:["Mandovi","Zuari","Chapora"],answer:0,sponsor:"Cafe Tato"},valpoi:{q:"Valpoi is the main town of which Goa taluka in the Western Ghats?",options:["Sattari","Mormugao","Tiswadi"],answer:0,sponsor:"Healthkey Lab"}},kf=[{q:"What does susegad describe?",options:["A relaxed Goan pace","A fishing net","A temple drum"],answer:0},{q:"GA 01 is the RTO code for which city?",options:["Panaji","Margao","Vasco"],answer:0},{q:"The Zuari is one of Goa's two main...",options:["Rivers","Forts","Islands"],answer:0},{q:"Fontainhas is the Latin Quarter of which city?",options:["Panjim","Margao","Mapusa"],answer:0},{q:"Dudhsagar Falls stands on which river?",options:["Mandovi","Sal","Talpona"],answer:0},{q:"Bodgeshwar temple is a landmark of which town?",options:["Mapusa","Colva","Ponda"],answer:0}];function Xl(s){return Bf[s]||kf[0]}const Ou=60,Tr=170,Hf=3,Gf=90,rh=520,Vf=30,Wf=150,Zf=10,Xf=160*Ou,qf={cow:{half:280,depth:2e3,fatal:!0},bus:{half:380,depth:6200,fatal:!0,pace:42},taxi:{half:240,depth:2200,fatal:!0,pace:68},hatch:{half:230,depth:2e3,fatal:!0,pace:74},jeep:{half:250,depth:2300,fatal:!0,pace:62},delivery:{half:200,depth:1600,fatal:!0,pace:58},barrier:{half:260,depth:1400,fatal:!0,jumpable:!0},pothole:{half:240,depth:1200,fatal:!1,jumpable:!0},breaker:{half:280,depth:1e3,fatal:!1,jumpable:!0},boost:{half:260,depth:1600,fatal:!1},ramp:{half:300,depth:2200,fatal:!1,jumpable:!0},rival:{half:190,depth:1700,fatal:!0,pace:250}};function Yf(s){return Math.round(s*.216)}function jf(s){let t=s+1831565813>>>0,e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,[t,(e^e>>>14)>>>0]}function xi(s,t,e,i){const r=qf[t];return{id:s,kind:t,z:e,lane:i,half:r.half,depth:r.depth,fatal:!!r.fatal,jumpable:!!r.jumpable,pace:r.pace||0,passed:!1,taken:!1}}function Kf(s,t){return Math.abs(s.lane*1e3-t*1e3)<s.half+Tr}function Jf(s,t){const e=s.depth>>1;return t>=s.z-e-200&&t<=s.z+e+200}function Fu(s,t,e){for(const i of s)if(!(!i.fatal||i.jumpable)&&Jf(i,t)&&Kf(i,e))return!0;return!1}function oh(s,t){let e=[!1,!0,!1];for(let i=0;i<=t;i+=700){const r=[-1,0,1].map(l=>!Fu(s,i,l)),a=[!1,!1,!1];for(let l=0;l<3;l++)e[l]&&(r[l]&&(a[l]=!0),l>0&&r[l-1]&&(a[l-1]=!0),l<2&&r[l+1]&&(a[l+1]=!0));if(e=a,!e[0]&&!e[1]&&!e[2])return!1}return!0}function $f(s,t){const e=is(s);let i=t>>>0||1;const r=p=>{const _=jf(i);return i=_[0],_[1]%p},a=[];let l=1,h=18e3;const u=e.id==="morjim"?["cow","taxi","pothole","delivery","breaker"]:e.id==="baga"?["delivery","barrier","bus","taxi","pothole","hatch"]:e.id==="valpoi"?["cow","bus","pothole","jeep","cow"]:["bus","cow","taxi","pothole","breaker","barrier","hatch"],d=e.id==="morjim"?52e3:e.id==="valpoi"?46e3:5e4;for(;h<e.length-22e3;){h+=d+r(7e3);const p=u[r(u.length)],_=[-1,0,1];r(2)&&_.reverse();let v=!1;for(const M of _){const S=xi(l,p,h,M);if(a.push(S),![-1,0,1].some(g=>!Fu(a,h,g))||!oh(a,e.length)){a.pop();continue}l+=1,v=!0;break}v&&p==="bus"&&(h+=2400)}a.some(p=>p.kind==="cow")||a.push(xi(l++,"cow",42e3,-1)),a.some(p=>p.kind==="bus")||a.push(xi(l++,"bus",78e3,1)),u.includes("pothole")&&!a.some(p=>p.kind==="pothole")&&a.push(xi(l++,"pothole",56e3,-1)),u.includes("barrier")&&!a.some(p=>p.kind==="barrier")&&a.push(xi(l++,"barrier",98e3,1));const m=[1,-1,0,1,-1,1,-1];for(let p=0;p<m.length;p++){const _=xi(l++,"rival",36e3+p*28e3,m[p]);_.pace=220+p%3*18,a.push(_)}for(let p=7e4;p<e.length-4e4;p+=16e4)a.push(xi(l++,"boost",p,p%32e4===7e4?0:1));for(let p=12e4;p<e.length-8e4;p+=28e4)a.push(xi(l++,"ramp",p,0));return a.sort((p,_)=>p.z-_.z||p.lane-_.lane),oh(a,e.length)?a:a.filter(p=>p.jumpable||p.lane!==0)}function Fo(s,t,e){const i=is(s),r=t>>>0||1;return{circuitId:i.id,seed:r,frame:0,z:0,speed:i.speed,laneMilli:0,targetLane:0,score:0,hearts:Hf,invuln:0,jumpY:0,jumpVel:0,jumpBuffer:0,jumpCount:0,boost:0,place:8,state:"run",reason:"",length:i.length,obstacles:$f(i.id,r),pitstop:!1,pitstopAsked:!1,pitstopCorrect:!1,fx:[],heldLeft:!1,heldRight:!1,heldJump:!1}}function Qf(s,t){return s.invuln>0?(t.passed=!0,!1):(s.hearts-=1,s.invuln=Gf,t.passed=!0,s.fx.push({k:"bump",text:s.hearts===2?"ARRE!":"EASY GHE!"}),s.hearts<=0?(s.hearts=0,s.state="falya",s.reason="crash",s.fx.push({k:"crash",text:"FALYA YETAM"}),!0):!1)}function tp(s,t){if(s.state!=="run")return s;const e=!!(t!=null&&t.left),i=!!(t!=null&&t.right),r=!!(t!=null&&t.jump),a=e&&!s.heldLeft,l=i&&!s.heldRight,h=r&&!s.heldJump;s.heldLeft=e,s.heldRight=i,s.heldJump=r,a&&!l?s.targetLane=Math.max(-1,s.targetLane-1):l&&!a&&(s.targetLane=Math.min(1,s.targetLane+1));const u=s.targetLane*1e3,d=u-s.laneMilli;Math.abs(d)<=210?s.laneMilli=u:s.laneMilli+=d>0?210:-210,h?s.jumpBuffer=Zf:s.jumpBuffer>0&&(s.jumpBuffer-=1);const m=s.jumpY<=0&&s.jumpVel<=0;s.jumpBuffer>0&&m&&(s.jumpVel=rh,s.jumpY=1,s.jumpBuffer=0,s.jumpCount+=1,s.fx.push({k:"jump",text:""})),(s.jumpY>0||s.jumpVel>0)&&(s.jumpY+=s.jumpVel,s.jumpVel-=Vf,s.jumpY<=0&&(s.jumpY=0,s.jumpVel=0));const p=s.jumpY>=Wf,_=is(s.circuitId),v=s.z/_.length,M=v<.18?36:v<.52?96:v<.84?150:176,S=_.speed+M+(s.boost>0?78:0);s.speed<S?s.speed+=7:s.speed>S&&(s.speed-=5),s.speed>625&&(s.speed=625),s.boost>0&&(s.boost-=1),s.z+=s.speed,s.score+=Math.floor(s.speed/40),s.invuln>0&&(s.invuln-=1);const y=Math.floor(_.length*.5),g=y+48e3;!s.pitstopAsked&&s.z>=y&&s.z<=g&&s.targetLane===1&&(s.pitstopAsked=!0,s.pitstop=!0,s.fx.push({k:"pitstop",text:"PITSTOP"}));for(const I of s.obstacles)I.pace&&!I.passed&&(I.z+=I.pace);const A=s.z+1400,T=s.z+80;let w=!1;for(const I of s.obstacles){const D=I.depth>>1;if(T>I.z+D){I.passed=!0;continue}if(A<I.z-D||I.passed)continue;const U=Math.abs(s.laneMilli-I.lane*1e3);if(U>=I.half+Tr){!I.taken&&U<I.half+Tr+220&&I.kind!=="boost"&&I.kind!=="ramp"&&(I.taken=!0,s.boost=Math.max(s.boost,36),s.score+=40,s.fx.push({k:"near",text:"NEAR MISS"}));continue}if(I.kind==="ramp"&&m){s.jumpVel=rh,s.jumpY=1,s.jumpCount+=1,I.passed=!0,s.score+=140,s.fx.push({k:"ramp",text:"RAMP"});continue}if(I.kind==="boost"&&!I.taken){I.taken=!0,I.passed=!0,s.boost=90,s.score+=80,s.fx.push({k:"boost",text:"BOOST"});continue}if(p&&I.jumpable){I.passed=!0,s.score+=80;continue}if(I.fatal){if(w=Qf(s,I),w)break}else I.taken||(I.taken=!0,s.score=Math.max(0,s.score-20),s.fx.push({k:"rattle",text:""}))}let B=0;for(const I of s.obstacles)I.kind==="rival"&&I.z>s.z+600&&(B+=1);return s.place=1+B,s.state==="run"&&s.z>=_.length&&(s.state="pavlo",s.reason="clear",s.score+=2500,s.fx.push({k:"pavlo",text:"PAVLO!"})),s.score<0&&(s.score=0),s.frame+=1,s.state==="run"&&s.frame>=Xf&&(s.state="falya",s.reason="late"),s}function ep(s,t){if(!s.pitstopAsked||s.pitstopCorrect)return!1;const e=Xl(s.circuitId);return t===e.answer?(s.pitstopCorrect=!0,s.score+=1500,!0):!1}function np(s){return{score:s.score|0,finishMs:Math.round(s.frame*1e3/Ou),distance:s.z|0,finishState:s.state==="pavlo"?"PAVLO":"FALYA",reason:s.reason||"",hearts:s.hearts|0,jumpCount:s.jumpCount|0,pitstopCorrect:!!s.pitstopCorrect,circuitId:s.circuitId}}function ip(s){return(s.left?1:0)|(s.right?2:0)|(s.jump?4:0)}function ah(s,t){for(const e of s.obstacles){if(!e.fatal||e.passed||Math.abs(t*1e3-e.lane*1e3)>=e.half+Tr)continue;const i=e.z-(e.depth>>1);if(!(e.z+(e.depth>>1)<s.z)&&i-s.z<16e3)return!0}return!1}function zo(){let s=!1,t=!1;return e=>{let i=e.targetLane;if(ah(e,i)){for(const h of[-1,0,1])if(!ah(e,h)){i=h;break}}let r=!1,a=!1;s||(i<e.targetLane?r=!0:i>e.targetLane&&(a=!0)),s=r||a;let l=!1;if(!t)for(const h of e.obstacles){if(!h.jumpable||h.passed||h.taken||Math.abs(e.laneMilli-h.lane*1e3)>=h.half+Tr)continue;const u=h.z-(h.depth>>1)-(e.z+1400);u>-200&&u<Math.max(2600,e.speed*9)&&(l=!0)}return t=l,{left:r,right:a,jump:l}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ql="170",sp=0,lh=1,rp=2,zu=1,Bu=2,ui=3,Li=0,vn=1,Oe=2,Pi=0,Ds=1,ch=2,hh=3,uh=4,op=5,ji=100,ap=101,lp=102,cp=103,hp=104,up=200,dp=201,fp=202,pp=203,tl=204,el=205,mp=206,_p=207,gp=208,vp=209,xp=210,yp=211,Mp=212,Sp=213,wp=214,nl=0,il=1,sl=2,Fs=3,rl=4,ol=5,al=6,ll=7,Yl=0,Ep=1,Tp=2,Ri=0,bp=1,Ap=2,Cp=3,Pp=4,Rp=5,Lp=6,Ip=7,ku=300,zs=301,Bs=302,cl=303,hl=304,Bo=306,ks=1e3,Ji=1001,ul=1002,an=1003,Dp=1004,Qr=1005,Kn=1006,va=1007,$i=1008,mi=1009,Hu=1010,Gu=1011,br=1012,jl=1013,ts=1014,Jn=1015,Dr=1016,Kl=1017,Jl=1018,Hs=1020,Vu=35902,Wu=1021,Zu=1022,kn=1023,Xu=1024,qu=1025,Ns=1026,Gs=1027,$l=1028,Ql=1029,Yu=1030,tc=1031,ec=1033,bo=33776,Ao=33777,Co=33778,Po=33779,dl=35840,fl=35841,pl=35842,ml=35843,_l=36196,gl=37492,vl=37496,xl=37808,yl=37809,Ml=37810,Sl=37811,wl=37812,El=37813,Tl=37814,bl=37815,Al=37816,Cl=37817,Pl=37818,Rl=37819,Ll=37820,Il=37821,Ro=36492,Dl=36494,Nl=36495,ju=36283,Ul=36284,Ol=36285,Fl=36286,Np=3200,Up=3201,ko=0,Op=1,Ai="",rn="srgb",Ws="srgb-linear",Ho="linear",Ce="srgb",ms=7680,dh=519,Fp=512,zp=513,Bp=514,Ku=515,kp=516,Hp=517,Gp=518,Vp=519,fh=35044,ph="300 es",fi=2e3,Io=2001;class Zs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let a=0,l=r.length;a<l;a++)r[a].call(this,t);t.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mh=1234567;const yr=Math.PI/180,Ar=180/Math.PI;function ss(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[s&255]+hn[s>>8&255]+hn[s>>16&255]+hn[s>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function en(s,t,e){return Math.max(t,Math.min(e,s))}function nc(s,t){return(s%t+t)%t}function Wp(s,t,e,i,r){return i+(s-t)*(r-i)/(e-t)}function Zp(s,t,e){return s!==t?(e-s)/(t-s):0}function Mr(s,t,e){return(1-e)*s+e*t}function Xp(s,t,e,i){return Mr(s,t,1-Math.exp(-e*i))}function qp(s,t=1){return t-Math.abs(nc(s,t*2)-t)}function Yp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function jp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Kp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Jp(s,t){return s+Math.random()*(t-s)}function $p(s){return s*(.5-Math.random())}function Qp(s){s!==void 0&&(mh=s);let t=mh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tm(s){return s*yr}function em(s){return s*Ar}function nm(s){return(s&s-1)===0&&s!==0}function im(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function sm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function rm(s,t,e,i,r){const a=Math.cos,l=Math.sin,h=a(e/2),u=l(e/2),d=a((t+i)/2),m=l((t+i)/2),p=a((t-i)/2),_=l((t-i)/2),v=a((i-t)/2),M=l((i-t)/2);switch(r){case"XYX":s.set(h*m,u*p,u*_,h*d);break;case"YZY":s.set(u*_,h*m,u*p,h*d);break;case"ZXZ":s.set(u*p,u*_,h*m,h*d);break;case"XZX":s.set(h*m,u*M,u*v,h*d);break;case"YXY":s.set(u*v,h*m,u*M,h*d);break;case"ZYZ":s.set(u*M,u*v,h*m,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Rs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _n(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const xa={DEG2RAD:yr,RAD2DEG:Ar,generateUUID:ss,clamp:en,euclideanModulo:nc,mapLinear:Wp,inverseLerp:Zp,lerp:Mr,damp:Xp,pingpong:qp,smoothstep:Yp,smootherstep:jp,randInt:Kp,randFloat:Jp,randFloatSpread:$p,seededRandom:Qp,degToRad:tm,radToDeg:em,isPowerOfTwo:nm,ceilPowerOfTwo:im,floorPowerOfTwo:sm,setQuaternionFromProperEuler:rm,normalize:_n,denormalize:Rs};class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(en(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),a=this.x-t.x,l=this.y-t.y;return this.x=a*i-l*r+t.x,this.y=a*r+l*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class re{constructor(t,e,i,r,a,l,h,u,d){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,a,l,h,u,d)}set(t,e,i,r,a,l,h,u,d){const m=this.elements;return m[0]=t,m[1]=r,m[2]=h,m[3]=e,m[4]=a,m[5]=u,m[6]=i,m[7]=l,m[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,a=this.elements,l=i[0],h=i[3],u=i[6],d=i[1],m=i[4],p=i[7],_=i[2],v=i[5],M=i[8],S=r[0],y=r[3],g=r[6],A=r[1],T=r[4],w=r[7],B=r[2],I=r[5],D=r[8];return a[0]=l*S+h*A+u*B,a[3]=l*y+h*T+u*I,a[6]=l*g+h*w+u*D,a[1]=d*S+m*A+p*B,a[4]=d*y+m*T+p*I,a[7]=d*g+m*w+p*D,a[2]=_*S+v*A+M*B,a[5]=_*y+v*T+M*I,a[8]=_*g+v*w+M*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],l=t[4],h=t[5],u=t[6],d=t[7],m=t[8];return e*l*m-e*h*d-i*a*m+i*h*u+r*a*d-r*l*u}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],l=t[4],h=t[5],u=t[6],d=t[7],m=t[8],p=m*l-h*d,_=h*u-m*a,v=d*a-l*u,M=e*p+i*_+r*v;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/M;return t[0]=p*S,t[1]=(r*d-m*i)*S,t[2]=(h*i-r*l)*S,t[3]=_*S,t[4]=(m*e-r*u)*S,t[5]=(r*a-h*e)*S,t[6]=v*S,t[7]=(i*u-d*e)*S,t[8]=(l*e-i*a)*S,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,a,l,h){const u=Math.cos(a),d=Math.sin(a);return this.set(i*u,i*d,-i*(u*l+d*h)+l+t,-r*d,r*u,-r*(-d*l+u*h)+h+e,0,0,1),this}scale(t,e){return this.premultiply(ya.makeScale(t,e)),this}rotate(t){return this.premultiply(ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ya=new re;function Ju(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Do(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function om(){const s=Do("canvas");return s.style.display="block",s}const _h={};function _r(s){s in _h||(_h[s]=!0,console.warn(s))}function am(s,t,e){return new Promise(function(i,r){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function lm(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cm(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ve={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ce&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ce&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Ho:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Us(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const gh=[.64,.33,.3,.6,.15,.06],vh=[.2126,.7152,.0722],xh=[.3127,.329],yh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve.define({[Ws]:{primaries:gh,whitePoint:xh,transfer:Ho,toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:vh,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:gh,whitePoint:xh,transfer:Ce,toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:vh,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});let _s;class hm{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_s===void 0&&(_s=Do("canvas")),_s.width=t.width,_s.height=t.height;const i=_s.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=_s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Do("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),a=r.data;for(let l=0;l<a.length;l++)a[l]=pi(a[l]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(pi(e[i]/255)*255):e[i]=pi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let um=0;class $u{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let l=0,h=r.length;l<h;l++)r[l].isDataTexture?a.push(Ma(r[l].image)):a.push(Ma(r[l]))}else a=Ma(r);i.url=a}return e||(t.images[this.uuid]=i),i}}function Ma(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hm.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dm=0;class dn extends Zs{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,i=Ji,r=Ji,a=Kn,l=$i,h=kn,u=mi,d=dn.DEFAULT_ANISOTROPY,m=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=ss(),this.name="",this.source=new $u(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=l,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=u,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=ku;dn.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,i=0,r=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,a=this.w,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*r+l[12]*a,this.y=l[1]*e+l[5]*i+l[9]*r+l[13]*a,this.z=l[2]*e+l[6]*i+l[10]*r+l[14]*a,this.w=l[3]*e+l[7]*i+l[11]*r+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,a;const u=t.elements,d=u[0],m=u[4],p=u[8],_=u[1],v=u[5],M=u[9],S=u[2],y=u[6],g=u[10];if(Math.abs(m-_)<.01&&Math.abs(p-S)<.01&&Math.abs(M-y)<.01){if(Math.abs(m+_)<.1&&Math.abs(p+S)<.1&&Math.abs(M+y)<.1&&Math.abs(d+v+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(d+1)/2,w=(v+1)/2,B=(g+1)/2,I=(m+_)/4,D=(p+S)/4,U=(M+y)/4;return T>w&&T>B?T<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(T),r=I/i,a=D/i):w>B?w<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(w),i=I/r,a=U/r):B<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(B),i=D/a,r=U/a),this.set(i,r,a,e),this}let A=Math.sqrt((y-M)*(y-M)+(p-S)*(p-S)+(_-m)*(_-m));return Math.abs(A)<.001&&(A=1),this.x=(y-M)/A,this.y=(p-S)/A,this.z=(_-m)/A,this.w=Math.acos((d+v+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fm extends Zs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new dn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const l=i.count;for(let h=0;h<l;h++)this.textures[h]=a.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new $u(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class es extends fm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Qu extends dn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pm extends dn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nr{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,a,l,h){let u=i[r+0],d=i[r+1],m=i[r+2],p=i[r+3];const _=a[l+0],v=a[l+1],M=a[l+2],S=a[l+3];if(h===0){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=p;return}if(h===1){t[e+0]=_,t[e+1]=v,t[e+2]=M,t[e+3]=S;return}if(p!==S||u!==_||d!==v||m!==M){let y=1-h;const g=u*_+d*v+m*M+p*S,A=g>=0?1:-1,T=1-g*g;if(T>Number.EPSILON){const B=Math.sqrt(T),I=Math.atan2(B,g*A);y=Math.sin(y*I)/B,h=Math.sin(h*I)/B}const w=h*A;if(u=u*y+_*w,d=d*y+v*w,m=m*y+M*w,p=p*y+S*w,y===1-h){const B=1/Math.sqrt(u*u+d*d+m*m+p*p);u*=B,d*=B,m*=B,p*=B}}t[e]=u,t[e+1]=d,t[e+2]=m,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,r,a,l){const h=i[r],u=i[r+1],d=i[r+2],m=i[r+3],p=a[l],_=a[l+1],v=a[l+2],M=a[l+3];return t[e]=h*M+m*p+u*v-d*_,t[e+1]=u*M+m*_+d*p-h*v,t[e+2]=d*M+m*v+h*_-u*p,t[e+3]=m*M-h*p-u*_-d*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,a=t._z,l=t._order,h=Math.cos,u=Math.sin,d=h(i/2),m=h(r/2),p=h(a/2),_=u(i/2),v=u(r/2),M=u(a/2);switch(l){case"XYZ":this._x=_*m*p+d*v*M,this._y=d*v*p-_*m*M,this._z=d*m*M+_*v*p,this._w=d*m*p-_*v*M;break;case"YXZ":this._x=_*m*p+d*v*M,this._y=d*v*p-_*m*M,this._z=d*m*M-_*v*p,this._w=d*m*p+_*v*M;break;case"ZXY":this._x=_*m*p-d*v*M,this._y=d*v*p+_*m*M,this._z=d*m*M+_*v*p,this._w=d*m*p-_*v*M;break;case"ZYX":this._x=_*m*p-d*v*M,this._y=d*v*p+_*m*M,this._z=d*m*M-_*v*p,this._w=d*m*p+_*v*M;break;case"YZX":this._x=_*m*p+d*v*M,this._y=d*v*p+_*m*M,this._z=d*m*M-_*v*p,this._w=d*m*p-_*v*M;break;case"XZY":this._x=_*m*p-d*v*M,this._y=d*v*p-_*m*M,this._z=d*m*M+_*v*p,this._w=d*m*p+_*v*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],a=e[8],l=e[1],h=e[5],u=e[9],d=e[2],m=e[6],p=e[10],_=i+h+p;if(_>0){const v=.5/Math.sqrt(_+1);this._w=.25/v,this._x=(m-u)*v,this._y=(a-d)*v,this._z=(l-r)*v}else if(i>h&&i>p){const v=2*Math.sqrt(1+i-h-p);this._w=(m-u)/v,this._x=.25*v,this._y=(r+l)/v,this._z=(a+d)/v}else if(h>p){const v=2*Math.sqrt(1+h-i-p);this._w=(a-d)/v,this._x=(r+l)/v,this._y=.25*v,this._z=(u+m)/v}else{const v=2*Math.sqrt(1+p-i-h);this._w=(l-r)/v,this._x=(a+d)/v,this._y=(u+m)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,a=t._z,l=t._w,h=e._x,u=e._y,d=e._z,m=e._w;return this._x=i*m+l*h+r*d-a*u,this._y=r*m+l*u+a*h-i*d,this._z=a*m+l*d+i*u-r*h,this._w=l*m-i*h-r*u-a*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,a=this._z,l=this._w;let h=l*t._w+i*t._x+r*t._y+a*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=l,this._x=i,this._y=r,this._z=a,this;const u=1-h*h;if(u<=Number.EPSILON){const v=1-e;return this._w=v*l+e*this._w,this._x=v*i+e*this._x,this._y=v*r+e*this._y,this._z=v*a+e*this._z,this.normalize(),this}const d=Math.sqrt(u),m=Math.atan2(d,h),p=Math.sin((1-e)*m)/d,_=Math.sin(e*m)/d;return this._w=l*p+this._w*_,this._x=i*p+this._x*_,this._y=r*p+this._y*_,this._z=a*p+this._z*_,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,i=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*r,this.y=a[1]*e+a[4]*i+a[7]*r,this.z=a[2]*e+a[5]*i+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,a=t.elements,l=1/(a[3]*e+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*r+a[12])*l,this.y=(a[1]*e+a[5]*i+a[9]*r+a[13])*l,this.z=(a[2]*e+a[6]*i+a[10]*r+a[14])*l,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,a=t.x,l=t.y,h=t.z,u=t.w,d=2*(l*r-h*i),m=2*(h*e-a*r),p=2*(a*i-l*e);return this.x=e+u*d+l*p-h*m,this.y=i+u*m+h*d-a*p,this.z=r+u*p+a*m-l*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r,this.y=a[1]*e+a[5]*i+a[9]*r,this.z=a[2]*e+a[6]*i+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,a=t.z,l=e.x,h=e.y,u=e.z;return this.x=r*u-a*h,this.y=a*l-i*u,this.z=i*h-r*l,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(en(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sa=new H,Sh=new Nr;class rs{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,h=a.count;l<h;l++)t.isMesh===!0?t.getVertexPosition(l,On):On.fromBufferAttribute(a,l),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),to.copy(i.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}const r=t.children;for(let a=0,l=r.length;a<l;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),eo.subVectors(this.max,cr),gs.subVectors(t.a,cr),vs.subVectors(t.b,cr),xs.subVectors(t.c,cr),yi.subVectors(vs,gs),Mi.subVectors(xs,vs),ki.subVectors(gs,xs);let e=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-ki.z,ki.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,ki.z,0,-ki.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-ki.y,ki.x,0];return!wa(e,gs,vs,xs,eo)||(e=[1,0,0,0,1,0,0,0,1],!wa(e,gs,vs,xs,eo))?!1:(no.crossVectors(yi,Mi),e=[no.x,no.y,no.z],wa(e,gs,vs,xs,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ri=[new H,new H,new H,new H,new H,new H,new H,new H],On=new H,to=new rs,gs=new H,vs=new H,xs=new H,yi=new H,Mi=new H,ki=new H,cr=new H,eo=new H,no=new H,Hi=new H;function wa(s,t,e,i,r){for(let a=0,l=s.length-3;a<=l;a+=3){Hi.fromArray(s,a);const h=r.x*Math.abs(Hi.x)+r.y*Math.abs(Hi.y)+r.z*Math.abs(Hi.z),u=t.dot(Hi),d=e.dot(Hi),m=i.dot(Hi);if(Math.max(-Math.max(u,d,m),Math.min(u,d,m))>h)return!1}return!0}const mm=new rs,hr=new H,Ea=new H;class Ur{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):mm.setFromPoints(t).getCenter(i);let r=0;for(let a=0,l=t.length;a<l;a++)r=Math.max(r,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);const e=hr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(hr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(Ea)),this.expandByPoint(hr.copy(t.center).sub(Ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const oi=new H,Ta=new H,io=new H,Si=new H,ba=new H,so=new H,Aa=new H;class _m{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Ta.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(Ta);const a=t.distanceTo(e)*.5,l=-this.direction.dot(io),h=Si.dot(this.direction),u=-Si.dot(io),d=Si.lengthSq(),m=Math.abs(1-l*l);let p,_,v,M;if(m>0)if(p=l*u-h,_=l*h-u,M=a*m,p>=0)if(_>=-M)if(_<=M){const S=1/m;p*=S,_*=S,v=p*(p+l*_+2*h)+_*(l*p+_+2*u)+d}else _=a,p=Math.max(0,-(l*_+h)),v=-p*p+_*(_+2*u)+d;else _=-a,p=Math.max(0,-(l*_+h)),v=-p*p+_*(_+2*u)+d;else _<=-M?(p=Math.max(0,-(-l*a+h)),_=p>0?-a:Math.min(Math.max(-a,-u),a),v=-p*p+_*(_+2*u)+d):_<=M?(p=0,_=Math.min(Math.max(-a,-u),a),v=_*(_+2*u)+d):(p=Math.max(0,-(l*a+h)),_=p>0?a:Math.min(Math.max(-a,-u),a),v=-p*p+_*(_+2*u)+d);else _=l>0?-a:a,p=Math.max(0,-(l*_+h)),v=-p*p+_*(_+2*u)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Ta).addScaledVector(io,_),v}intersectSphere(t,e){oi.subVectors(t.center,this.origin);const i=oi.dot(this.direction),r=oi.dot(oi)-i*i,a=t.radius*t.radius;if(r>a)return null;const l=Math.sqrt(a-r),h=i-l,u=i+l;return u<0?null:h<0?this.at(u,e):this.at(h,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,a,l,h,u;const d=1/this.direction.x,m=1/this.direction.y,p=1/this.direction.z,_=this.origin;return d>=0?(i=(t.min.x-_.x)*d,r=(t.max.x-_.x)*d):(i=(t.max.x-_.x)*d,r=(t.min.x-_.x)*d),m>=0?(a=(t.min.y-_.y)*m,l=(t.max.y-_.y)*m):(a=(t.max.y-_.y)*m,l=(t.min.y-_.y)*m),i>l||a>r||((a>i||isNaN(i))&&(i=a),(l<r||isNaN(r))&&(r=l),p>=0?(h=(t.min.z-_.z)*p,u=(t.max.z-_.z)*p):(h=(t.max.z-_.z)*p,u=(t.min.z-_.z)*p),i>u||h>r)||((h>i||i!==i)&&(i=h),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,r,a){ba.subVectors(e,t),so.subVectors(i,t),Aa.crossVectors(ba,so);let l=this.direction.dot(Aa),h;if(l>0){if(r)return null;h=1}else if(l<0)h=-1,l=-l;else return null;Si.subVectors(this.origin,t);const u=h*this.direction.dot(so.crossVectors(Si,so));if(u<0)return null;const d=h*this.direction.dot(ba.cross(Si));if(d<0||u+d>l)return null;const m=-h*Si.dot(Aa);return m<0?null:this.at(m/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie{constructor(t,e,i,r,a,l,h,u,d,m,p,_,v,M,S,y){Ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,a,l,h,u,d,m,p,_,v,M,S,y)}set(t,e,i,r,a,l,h,u,d,m,p,_,v,M,S,y){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=a,g[5]=l,g[9]=h,g[13]=u,g[2]=d,g[6]=m,g[10]=p,g[14]=_,g[3]=v,g[7]=M,g[11]=S,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ie().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/ys.setFromMatrixColumn(t,0).length(),a=1/ys.setFromMatrixColumn(t,1).length(),l=1/ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*l,e[9]=i[9]*l,e[10]=i[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,a=t.z,l=Math.cos(i),h=Math.sin(i),u=Math.cos(r),d=Math.sin(r),m=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){const _=l*m,v=l*p,M=h*m,S=h*p;e[0]=u*m,e[4]=-u*p,e[8]=d,e[1]=v+M*d,e[5]=_-S*d,e[9]=-h*u,e[2]=S-_*d,e[6]=M+v*d,e[10]=l*u}else if(t.order==="YXZ"){const _=u*m,v=u*p,M=d*m,S=d*p;e[0]=_+S*h,e[4]=M*h-v,e[8]=l*d,e[1]=l*p,e[5]=l*m,e[9]=-h,e[2]=v*h-M,e[6]=S+_*h,e[10]=l*u}else if(t.order==="ZXY"){const _=u*m,v=u*p,M=d*m,S=d*p;e[0]=_-S*h,e[4]=-l*p,e[8]=M+v*h,e[1]=v+M*h,e[5]=l*m,e[9]=S-_*h,e[2]=-l*d,e[6]=h,e[10]=l*u}else if(t.order==="ZYX"){const _=l*m,v=l*p,M=h*m,S=h*p;e[0]=u*m,e[4]=M*d-v,e[8]=_*d+S,e[1]=u*p,e[5]=S*d+_,e[9]=v*d-M,e[2]=-d,e[6]=h*u,e[10]=l*u}else if(t.order==="YZX"){const _=l*u,v=l*d,M=h*u,S=h*d;e[0]=u*m,e[4]=S-_*p,e[8]=M*p+v,e[1]=p,e[5]=l*m,e[9]=-h*m,e[2]=-d*m,e[6]=v*p+M,e[10]=_-S*p}else if(t.order==="XZY"){const _=l*u,v=l*d,M=h*u,S=h*d;e[0]=u*m,e[4]=-p,e[8]=d*m,e[1]=_*p+S,e[5]=l*m,e[9]=v*p-M,e[2]=M*p-v,e[6]=h*m,e[10]=S*p+_}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gm,t,vm)}lookAt(t,e,i){const r=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),wi.crossVectors(i,En),wi.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),wi.crossVectors(i,En)),wi.normalize(),ro.crossVectors(En,wi),r[0]=wi.x,r[4]=ro.x,r[8]=En.x,r[1]=wi.y,r[5]=ro.y,r[9]=En.y,r[2]=wi.z,r[6]=ro.z,r[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,a=this.elements,l=i[0],h=i[4],u=i[8],d=i[12],m=i[1],p=i[5],_=i[9],v=i[13],M=i[2],S=i[6],y=i[10],g=i[14],A=i[3],T=i[7],w=i[11],B=i[15],I=r[0],D=r[4],U=r[8],R=r[12],C=r[1],F=r[5],q=r[9],j=r[13],nt=r[2],at=r[6],tt=r[10],ct=r[14],Z=r[3],yt=r[7],ot=r[11],vt=r[15];return a[0]=l*I+h*C+u*nt+d*Z,a[4]=l*D+h*F+u*at+d*yt,a[8]=l*U+h*q+u*tt+d*ot,a[12]=l*R+h*j+u*ct+d*vt,a[1]=m*I+p*C+_*nt+v*Z,a[5]=m*D+p*F+_*at+v*yt,a[9]=m*U+p*q+_*tt+v*ot,a[13]=m*R+p*j+_*ct+v*vt,a[2]=M*I+S*C+y*nt+g*Z,a[6]=M*D+S*F+y*at+g*yt,a[10]=M*U+S*q+y*tt+g*ot,a[14]=M*R+S*j+y*ct+g*vt,a[3]=A*I+T*C+w*nt+B*Z,a[7]=A*D+T*F+w*at+B*yt,a[11]=A*U+T*q+w*tt+B*ot,a[15]=A*R+T*j+w*ct+B*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],a=t[12],l=t[1],h=t[5],u=t[9],d=t[13],m=t[2],p=t[6],_=t[10],v=t[14],M=t[3],S=t[7],y=t[11],g=t[15];return M*(+a*u*p-r*d*p-a*h*_+i*d*_+r*h*v-i*u*v)+S*(+e*u*v-e*d*_+a*l*_-r*l*v+r*d*m-a*u*m)+y*(+e*d*p-e*h*v-a*l*p+i*l*v+a*h*m-i*d*m)+g*(-r*h*m-e*u*p+e*h*_+r*l*p-i*l*_+i*u*m)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],l=t[4],h=t[5],u=t[6],d=t[7],m=t[8],p=t[9],_=t[10],v=t[11],M=t[12],S=t[13],y=t[14],g=t[15],A=p*y*d-S*_*d+S*u*v-h*y*v-p*u*g+h*_*g,T=M*_*d-m*y*d-M*u*v+l*y*v+m*u*g-l*_*g,w=m*S*d-M*p*d+M*h*v-l*S*v-m*h*g+l*p*g,B=M*p*u-m*S*u-M*h*_+l*S*_+m*h*y-l*p*y,I=e*A+i*T+r*w+a*B;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/I;return t[0]=A*D,t[1]=(S*_*a-p*y*a-S*r*v+i*y*v+p*r*g-i*_*g)*D,t[2]=(h*y*a-S*u*a+S*r*d-i*y*d-h*r*g+i*u*g)*D,t[3]=(p*u*a-h*_*a-p*r*d+i*_*d+h*r*v-i*u*v)*D,t[4]=T*D,t[5]=(m*y*a-M*_*a+M*r*v-e*y*v-m*r*g+e*_*g)*D,t[6]=(M*u*a-l*y*a-M*r*d+e*y*d+l*r*g-e*u*g)*D,t[7]=(l*_*a-m*u*a+m*r*d-e*_*d-l*r*v+e*u*v)*D,t[8]=w*D,t[9]=(M*p*a-m*S*a-M*i*v+e*S*v+m*i*g-e*p*g)*D,t[10]=(l*S*a-M*h*a+M*i*d-e*S*d-l*i*g+e*h*g)*D,t[11]=(m*h*a-l*p*a-m*i*d+e*p*d+l*i*v-e*h*v)*D,t[12]=B*D,t[13]=(m*S*r-M*p*r+M*i*_-e*S*_-m*i*y+e*p*y)*D,t[14]=(M*h*r-l*S*r-M*i*u+e*S*u+l*i*y-e*h*y)*D,t[15]=(l*p*r-m*h*r+m*i*u-e*p*u-l*i*_+e*h*_)*D,this}scale(t){const e=this.elements,i=t.x,r=t.y,a=t.z;return e[0]*=i,e[4]*=r,e[8]*=a,e[1]*=i,e[5]*=r,e[9]*=a,e[2]*=i,e[6]*=r,e[10]*=a,e[3]*=i,e[7]*=r,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),a=1-i,l=t.x,h=t.y,u=t.z,d=a*l,m=a*h;return this.set(d*l+i,d*h-r*u,d*u+r*h,0,d*h+r*u,m*h+i,m*u-r*l,0,d*u-r*h,m*u+r*l,a*u*u+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,a,l){return this.set(1,i,a,0,t,1,l,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,a=e._x,l=e._y,h=e._z,u=e._w,d=a+a,m=l+l,p=h+h,_=a*d,v=a*m,M=a*p,S=l*m,y=l*p,g=h*p,A=u*d,T=u*m,w=u*p,B=i.x,I=i.y,D=i.z;return r[0]=(1-(S+g))*B,r[1]=(v+w)*B,r[2]=(M-T)*B,r[3]=0,r[4]=(v-w)*I,r[5]=(1-(_+g))*I,r[6]=(y+A)*I,r[7]=0,r[8]=(M+T)*D,r[9]=(y-A)*D,r[10]=(1-(_+S))*D,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let a=ys.set(r[0],r[1],r[2]).length();const l=ys.set(r[4],r[5],r[6]).length(),h=ys.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),t.x=r[12],t.y=r[13],t.z=r[14],Fn.copy(this);const d=1/a,m=1/l,p=1/h;return Fn.elements[0]*=d,Fn.elements[1]*=d,Fn.elements[2]*=d,Fn.elements[4]*=m,Fn.elements[5]*=m,Fn.elements[6]*=m,Fn.elements[8]*=p,Fn.elements[9]*=p,Fn.elements[10]*=p,e.setFromRotationMatrix(Fn),i.x=a,i.y=l,i.z=h,this}makePerspective(t,e,i,r,a,l,h=fi){const u=this.elements,d=2*a/(e-t),m=2*a/(i-r),p=(e+t)/(e-t),_=(i+r)/(i-r);let v,M;if(h===fi)v=-(l+a)/(l-a),M=-2*l*a/(l-a);else if(h===Io)v=-l/(l-a),M=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return u[0]=d,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=m,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,r,a,l,h=fi){const u=this.elements,d=1/(e-t),m=1/(i-r),p=1/(l-a),_=(e+t)*d,v=(i+r)*m;let M,S;if(h===fi)M=(l+a)*p,S=-2*p;else if(h===Io)M=a*p,S=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return u[0]=2*d,u[4]=0,u[8]=0,u[12]=-_,u[1]=0,u[5]=2*m,u[9]=0,u[13]=-v,u[2]=0,u[6]=0,u[10]=S,u[14]=-M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ys=new H,Fn=new Ie,gm=new H(0,0,0),vm=new H(1,1,1),wi=new H,ro=new H,En=new H,wh=new Ie,Eh=new Nr;class Wn{constructor(t=0,e=0,i=0,r=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,a=r[0],l=r[4],h=r[8],u=r[1],d=r[5],m=r[9],p=r[2],_=r[6],v=r[10];switch(e){case"XYZ":this._y=Math.asin(en(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,v),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-en(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,v),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(en(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-p,v),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-en(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(_,v),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,d),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(h,v));break;case"XZY":this._z=Math.asin(-en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(h,a)):(this._x=Math.atan2(-m,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class td{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xm=0;const Th=new H,Ms=new Nr,ai=new Ie,oo=new H,ur=new H,ym=new H,Mm=new Nr,bh=new H(1,0,0),Ah=new H(0,1,0),Ch=new H(0,0,1),Ph={type:"added"},Sm={type:"removed"},Ss={type:"childadded",child:null},Ca={type:"childremoved",child:null};class nn extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const t=new H,e=new Wn,i=new Nr,r=new H(1,1,1);function a(){i.setFromEuler(e,!1)}function l(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ie},normalMatrix:{value:new re}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new td,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(bh,t)}rotateY(t){return this.rotateOnAxis(Ah,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,e){return Th.copy(t).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bh,t)}translateY(t){return this.translateOnAxis(Ah,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oo.copy(t):oo.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(ur,oo,this.up):ai.lookAt(oo,ur,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),Ms.setFromRotationMatrix(ai),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sm),Ca.child=t,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const l=this.children[i].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(h,u){return h[u.uuid]===void 0&&(h[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const u=h.shapes;if(Array.isArray(u))for(let d=0,m=u.length;d<m;d++){const p=u[d];a(t.shapes,p)}else a(t.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let u=0,d=this.material.length;u<d;u++)h.push(a(t.materials,this.material[u]));r.material=h}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let h=0;h<this.children.length;h++)r.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let h=0;h<this.animations.length;h++){const u=this.animations[h];r.animations.push(a(t.animations,u))}}if(e){const h=l(t.geometries),u=l(t.materials),d=l(t.textures),m=l(t.images),p=l(t.shapes),_=l(t.skeletons),v=l(t.animations),M=l(t.nodes);h.length>0&&(i.geometries=h),u.length>0&&(i.materials=u),d.length>0&&(i.textures=d),m.length>0&&(i.images=m),p.length>0&&(i.shapes=p),_.length>0&&(i.skeletons=_),v.length>0&&(i.animations=v),M.length>0&&(i.nodes=M)}return i.object=r,i;function l(h){const u=[];for(const d in h){const m=h[d];delete m.metadata,u.push(m)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}nn.DEFAULT_UP=new H(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new H,li=new H,Pa=new H,ci=new H,ws=new H,Es=new H,Rh=new H,Ra=new H,La=new H,Ia=new H,Da=new Be,Na=new Be,Ua=new Be;class Bn{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),zn.subVectors(t,e),r.cross(zn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,e,i,r,a){zn.subVectors(r,e),li.subVectors(i,e),Pa.subVectors(t,e);const l=zn.dot(zn),h=zn.dot(li),u=zn.dot(Pa),d=li.dot(li),m=li.dot(Pa),p=l*d-h*h;if(p===0)return a.set(0,0,0),null;const _=1/p,v=(d*u-h*m)*_,M=(l*m-h*u)*_;return a.set(1-v-M,M,v)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,r,a,l,h,u){return this.getBarycoord(t,e,i,r,ci)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,ci.x),u.addScaledVector(l,ci.y),u.addScaledVector(h,ci.z),u)}static getInterpolatedAttribute(t,e,i,r,a,l){return Da.setScalar(0),Na.setScalar(0),Ua.setScalar(0),Da.fromBufferAttribute(t,e),Na.fromBufferAttribute(t,i),Ua.fromBufferAttribute(t,r),l.setScalar(0),l.addScaledVector(Da,a.x),l.addScaledVector(Na,a.y),l.addScaledVector(Ua,a.z),l}static isFrontFacing(t,e,i,r){return zn.subVectors(i,e),li.subVectors(t,e),zn.cross(li).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),zn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,a){return Bn.getInterpolation(t,this.a,this.b,this.c,e,i,r,a)}containsPoint(t){return Bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,a=this.c;let l,h;ws.subVectors(r,i),Es.subVectors(a,i),Ra.subVectors(t,i);const u=ws.dot(Ra),d=Es.dot(Ra);if(u<=0&&d<=0)return e.copy(i);La.subVectors(t,r);const m=ws.dot(La),p=Es.dot(La);if(m>=0&&p<=m)return e.copy(r);const _=u*p-m*d;if(_<=0&&u>=0&&m<=0)return l=u/(u-m),e.copy(i).addScaledVector(ws,l);Ia.subVectors(t,a);const v=ws.dot(Ia),M=Es.dot(Ia);if(M>=0&&v<=M)return e.copy(a);const S=v*d-u*M;if(S<=0&&d>=0&&M<=0)return h=d/(d-M),e.copy(i).addScaledVector(Es,h);const y=m*M-v*p;if(y<=0&&p-m>=0&&v-M>=0)return Rh.subVectors(a,r),h=(p-m)/(p-m+(v-M)),e.copy(r).addScaledVector(Rh,h);const g=1/(y+S+_);return l=S*g,h=_*g,e.copy(i).addScaledVector(ws,l).addScaledVector(Es,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Oa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class he{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=ve.workingColorSpace){if(t=nc(t,1),e=en(e,0,1),i=en(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,l=2*i-a;this.r=Oa(l,a,t+1/3),this.g=Oa(l,a,t),this.b=Oa(l,a,t-1/3)}return ve.toWorkingColorSpace(this,r),this}setStyle(t,e=rn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const l=r[1],h=r[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=r[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const i=ed[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ve.fromWorkingColorSpace(un.copy(this),t),Math.round(en(un.r*255,0,255))*65536+Math.round(en(un.g*255,0,255))*256+Math.round(en(un.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(un.copy(this),e);const i=un.r,r=un.g,a=un.b,l=Math.max(i,r,a),h=Math.min(i,r,a);let u,d;const m=(h+l)/2;if(h===l)u=0,d=0;else{const p=l-h;switch(d=m<=.5?p/(l+h):p/(2-l-h),l){case i:u=(r-a)/p+(r<a?6:0);break;case r:u=(a-i)/p+2;break;case a:u=(i-r)/p+4;break}u/=6}return t.h=u,t.s=d,t.l=m,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=rn){ve.fromWorkingColorSpace(un.copy(this),t);const e=un.r,i=un.g,r=un.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(ao);const i=Mr(Ei.h,ao.h,e),r=Mr(Ei.s,ao.s,e),a=Mr(Ei.l,ao.l,e);return this.setHSL(i,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*r,this.g=a[1]*e+a[4]*i+a[7]*r,this.b=a[2]*e+a[5]*i+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new he;he.NAMES=ed;let wm=0;class os extends Zs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ss(),this.name="",this.blending=Ds,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=el,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==tl&&(i.blendSrc=this.blendSrc),this.blendDst!==el&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const l=[];for(const h in a){const u=a[h];delete u.metadata,l.push(u)}return l}if(e){const a=r(t.textures),l=r(t.images);a.length>0&&(i.textures=a),l.length>0&&(i.images=l)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ce extends os{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ze=new H,lo=new Pt;class Gn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fh,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Rs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_n(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,a){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),r=_n(r,this.array),a=_n(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fh&&(t.usage=this.usage),t}}class nd extends Gn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class id extends Gn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ge extends Gn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Em=0;const In=new Ie,Fa=new nn,Ts=new H,Tn=new rs,dr=new rs,tn=new H;class ln extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ju(t)?id:nd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new re().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,i){return In.makeTranslation(t,e,i),this.applyMatrix4(In),this}scale(t,e,i){return In.makeScale(t,e,i),this.applyMatrix4(In),this}lookAt(t){return Fa.lookAt(t),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,a=t.length;r<a;r++){const l=t[r];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new ge(i,3))}else{for(let i=0,r=e.count;i<r;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const a=e[i];Tn.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let a=0,l=e.length;a<l;a++){const h=e[a];dr.setFromBufferAttribute(h),this.morphTargetsRelative?(tn.addVectors(Tn.min,dr.min),Tn.expandByPoint(tn),tn.addVectors(Tn.max,dr.max),Tn.expandByPoint(tn)):(Tn.expandByPoint(dr.min),Tn.expandByPoint(dr.max))}Tn.getCenter(i);let r=0;for(let a=0,l=t.count;a<l;a++)tn.fromBufferAttribute(t,a),r=Math.max(r,i.distanceToSquared(tn));if(e)for(let a=0,l=e.length;a<l;a++){const h=e[a],u=this.morphTargetsRelative;for(let d=0,m=h.count;d<m;d++)tn.fromBufferAttribute(h,d),u&&(Ts.fromBufferAttribute(t,d),tn.add(Ts)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gn(new Float32Array(4*i.count),4));const l=this.getAttribute("tangent"),h=[],u=[];for(let U=0;U<i.count;U++)h[U]=new H,u[U]=new H;const d=new H,m=new H,p=new H,_=new Pt,v=new Pt,M=new Pt,S=new H,y=new H;function g(U,R,C){d.fromBufferAttribute(i,U),m.fromBufferAttribute(i,R),p.fromBufferAttribute(i,C),_.fromBufferAttribute(a,U),v.fromBufferAttribute(a,R),M.fromBufferAttribute(a,C),m.sub(d),p.sub(d),v.sub(_),M.sub(_);const F=1/(v.x*M.y-M.x*v.y);isFinite(F)&&(S.copy(m).multiplyScalar(M.y).addScaledVector(p,-v.y).multiplyScalar(F),y.copy(p).multiplyScalar(v.x).addScaledVector(m,-M.x).multiplyScalar(F),h[U].add(S),h[R].add(S),h[C].add(S),u[U].add(y),u[R].add(y),u[C].add(y))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let U=0,R=A.length;U<R;++U){const C=A[U],F=C.start,q=C.count;for(let j=F,nt=F+q;j<nt;j+=3)g(t.getX(j+0),t.getX(j+1),t.getX(j+2))}const T=new H,w=new H,B=new H,I=new H;function D(U){B.fromBufferAttribute(r,U),I.copy(B);const R=h[U];T.copy(R),T.sub(B.multiplyScalar(B.dot(R))).normalize(),w.crossVectors(I,R);const F=w.dot(u[U])<0?-1:1;l.setXYZW(U,T.x,T.y,T.z,F)}for(let U=0,R=A.length;U<R;++U){const C=A[U],F=C.start,q=C.count;for(let j=F,nt=F+q;j<nt;j+=3)D(t.getX(j+0)),D(t.getX(j+1)),D(t.getX(j+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let _=0,v=i.count;_<v;_++)i.setXYZ(_,0,0,0);const r=new H,a=new H,l=new H,h=new H,u=new H,d=new H,m=new H,p=new H;if(t)for(let _=0,v=t.count;_<v;_+=3){const M=t.getX(_+0),S=t.getX(_+1),y=t.getX(_+2);r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,S),l.fromBufferAttribute(e,y),m.subVectors(l,a),p.subVectors(r,a),m.cross(p),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,y),h.add(m),u.add(m),d.add(m),i.setXYZ(M,h.x,h.y,h.z),i.setXYZ(S,u.x,u.y,u.z),i.setXYZ(y,d.x,d.y,d.z)}else for(let _=0,v=e.count;_<v;_+=3)r.fromBufferAttribute(e,_+0),a.fromBufferAttribute(e,_+1),l.fromBufferAttribute(e,_+2),m.subVectors(l,a),p.subVectors(r,a),m.cross(p),i.setXYZ(_+0,m.x,m.y,m.z),i.setXYZ(_+1,m.x,m.y,m.z),i.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(h,u){const d=h.array,m=h.itemSize,p=h.normalized,_=new d.constructor(u.length*m);let v=0,M=0;for(let S=0,y=u.length;S<y;S++){h.isInterleavedBufferAttribute?v=u[S]*h.data.stride+h.offset:v=u[S]*m;for(let g=0;g<m;g++)_[M++]=d[v++]}return new Gn(_,m,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ln,i=this.index.array,r=this.attributes;for(const h in r){const u=r[h],d=t(u,i);e.setAttribute(h,d)}const a=this.morphAttributes;for(const h in a){const u=[],d=a[h];for(let m=0,p=d.length;m<p;m++){const _=d[m],v=t(_,i);u.push(v)}e.morphAttributes[h]=u}e.morphTargetsRelative=this.morphTargetsRelative;const l=this.groups;for(let h=0,u=l.length;h<u;h++){const d=l[h];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const d in u)u[d]!==void 0&&(t[d]=u[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const u in i){const d=i[u];t.data.attributes[u]=d.toJSON(t.data)}const r={};let a=!1;for(const u in this.morphAttributes){const d=this.morphAttributes[u],m=[];for(let p=0,_=d.length;p<_;p++){const v=d[p];m.push(v.toJSON(t.data))}m.length>0&&(r[u]=m,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const d in r){const m=r[d];this.setAttribute(d,m.clone(e))}const a=t.morphAttributes;for(const d in a){const m=[],p=a[d];for(let _=0,v=p.length;_<v;_++)m.push(p[_].clone(e));this.morphAttributes[d]=m}this.morphTargetsRelative=t.morphTargetsRelative;const l=t.groups;for(let d=0,m=l.length;d<m;d++){const p=l[d];this.addGroup(p.start,p.count,p.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lh=new Ie,Gi=new _m,co=new Ur,Ih=new H,ho=new H,uo=new H,fo=new H,za=new H,po=new H,Dh=new H,mo=new H;class z extends nn{constructor(t=new ln,e=new ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){const h=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,l=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const h=this.morphTargetInfluences;if(a&&h){po.set(0,0,0);for(let u=0,d=a.length;u<d;u++){const m=h[u],p=a[u];m!==0&&(za.fromBufferAttribute(p,t),l?po.addScaledVector(za,m):po.addScaledVector(za.sub(e),m))}e.add(po)}return e}raycast(t,e){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),co.copy(i.boundingSphere),co.applyMatrix4(a),Gi.copy(t.ray).recast(t.near),!(co.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(co,Ih)===null||Gi.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(Lh.copy(a).invert(),Gi.copy(t.ray).applyMatrix4(Lh),!(i.boundingBox!==null&&Gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,i){let r;const a=this.geometry,l=this.material,h=a.index,u=a.attributes.position,d=a.attributes.uv,m=a.attributes.uv1,p=a.attributes.normal,_=a.groups,v=a.drawRange;if(h!==null)if(Array.isArray(l))for(let M=0,S=_.length;M<S;M++){const y=_[M],g=l[y.materialIndex],A=Math.max(y.start,v.start),T=Math.min(h.count,Math.min(y.start+y.count,v.start+v.count));for(let w=A,B=T;w<B;w+=3){const I=h.getX(w),D=h.getX(w+1),U=h.getX(w+2);r=_o(this,g,t,i,d,m,p,I,D,U),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=y.materialIndex,e.push(r))}}else{const M=Math.max(0,v.start),S=Math.min(h.count,v.start+v.count);for(let y=M,g=S;y<g;y+=3){const A=h.getX(y),T=h.getX(y+1),w=h.getX(y+2);r=_o(this,l,t,i,d,m,p,A,T,w),r&&(r.faceIndex=Math.floor(y/3),e.push(r))}}else if(u!==void 0)if(Array.isArray(l))for(let M=0,S=_.length;M<S;M++){const y=_[M],g=l[y.materialIndex],A=Math.max(y.start,v.start),T=Math.min(u.count,Math.min(y.start+y.count,v.start+v.count));for(let w=A,B=T;w<B;w+=3){const I=w,D=w+1,U=w+2;r=_o(this,g,t,i,d,m,p,I,D,U),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=y.materialIndex,e.push(r))}}else{const M=Math.max(0,v.start),S=Math.min(u.count,v.start+v.count);for(let y=M,g=S;y<g;y+=3){const A=y,T=y+1,w=y+2;r=_o(this,l,t,i,d,m,p,A,T,w),r&&(r.faceIndex=Math.floor(y/3),e.push(r))}}}}function Tm(s,t,e,i,r,a,l,h){let u;if(t.side===vn?u=i.intersectTriangle(l,a,r,!0,h):u=i.intersectTriangle(r,a,l,t.side===Li,h),u===null)return null;mo.copy(h),mo.applyMatrix4(s.matrixWorld);const d=e.ray.origin.distanceTo(mo);return d<e.near||d>e.far?null:{distance:d,point:mo.clone(),object:s}}function _o(s,t,e,i,r,a,l,h,u,d){s.getVertexPosition(h,ho),s.getVertexPosition(u,uo),s.getVertexPosition(d,fo);const m=Tm(s,t,e,i,ho,uo,fo,Dh);if(m){const p=new H;Bn.getBarycoord(Dh,ho,uo,fo,p),r&&(m.uv=Bn.getInterpolatedAttribute(r,h,u,d,p,new Pt)),a&&(m.uv1=Bn.getInterpolatedAttribute(a,h,u,d,p,new Pt)),l&&(m.normal=Bn.getInterpolatedAttribute(l,h,u,d,p,new H),m.normal.dot(i.direction)>0&&m.normal.multiplyScalar(-1));const _={a:h,b:u,c:d,normal:new H,materialIndex:0};Bn.getNormal(ho,uo,fo,_.normal),m.face=_,m.barycoord=p}return m}class Ct extends ln{constructor(t=1,e=1,i=1,r=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:a,depthSegments:l};const h=this;r=Math.floor(r),a=Math.floor(a),l=Math.floor(l);const u=[],d=[],m=[],p=[];let _=0,v=0;M("z","y","x",-1,-1,i,e,t,l,a,0),M("z","y","x",1,-1,i,e,-t,l,a,1),M("x","z","y",1,1,t,i,e,r,l,2),M("x","z","y",1,-1,t,i,-e,r,l,3),M("x","y","z",1,-1,t,e,i,r,a,4),M("x","y","z",-1,-1,t,e,-i,r,a,5),this.setIndex(u),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(m,3)),this.setAttribute("uv",new ge(p,2));function M(S,y,g,A,T,w,B,I,D,U,R){const C=w/D,F=B/U,q=w/2,j=B/2,nt=I/2,at=D+1,tt=U+1;let ct=0,Z=0;const yt=new H;for(let ot=0;ot<tt;ot++){const vt=ot*F-j;for(let Gt=0;Gt<at;Gt++){const jt=Gt*C-q;yt[S]=jt*A,yt[y]=vt*T,yt[g]=nt,d.push(yt.x,yt.y,yt.z),yt[S]=0,yt[y]=0,yt[g]=I>0?1:-1,m.push(yt.x,yt.y,yt.z),p.push(Gt/D),p.push(1-ot/U),ct+=1}}for(let ot=0;ot<U;ot++)for(let vt=0;vt<D;vt++){const Gt=_+vt+at*ot,jt=_+vt+at*(ot+1),Q=_+(vt+1)+at*(ot+1),st=_+(vt+1)+at*ot;u.push(Gt,jt,st),u.push(jt,Q,st),Z+=6}h.addGroup(v,Z,R),v+=Z,_+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ct(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vs(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const r=s[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function gn(s){const t={};for(let e=0;e<s.length;e++){const i=Vs(s[e]);for(const r in i)t[r]=i[r]}return t}function bm(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function sd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const Am={clone:Vs,merge:gn};var Cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ii extends os{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cm,this.fragmentShader=Pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const l=this.uniforms[r].value;l&&l.isTexture?e.uniforms[r]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[r]={type:"m4",value:l.toArray()}:e.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class rd extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new H,Nh=new Pt,Uh=new Pt;class An extends rd{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,Nh,Uh),e.subVectors(Uh,Nh)}setViewOffset(t,e,i,r,a,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(yr*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,a=-.5*r;const l=this.view;if(this.view!==null&&this.view.enabled){const u=l.fullWidth,d=l.fullHeight;a+=l.offsetX*r/u,e-=l.offsetY*i/d,r*=l.width/u,i*=l.height/d}const h=this.filmOffset;h!==0&&(a+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const bs=-90,As=1;class Rm extends nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new An(bs,As,t,e);r.layers=this.layers,this.add(r);const a=new An(bs,As,t,e);a.layers=this.layers,this.add(a);const l=new An(bs,As,t,e);l.layers=this.layers,this.add(l);const h=new An(bs,As,t,e);h.layers=this.layers,this.add(h);const u=new An(bs,As,t,e);u.layers=this.layers,this.add(u);const d=new An(bs,As,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,a,l,h,u]=e;for(const d of e)this.remove(d);if(t===fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Io)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,l,h,u,d,m]=this.children,p=t.getRenderTarget(),_=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;const S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,a),t.setRenderTarget(i,1,r),t.render(e,l),t.setRenderTarget(i,2,r),t.render(e,h),t.setRenderTarget(i,3,r),t.render(e,u),t.setRenderTarget(i,4,r),t.render(e,d),i.texture.generateMipmaps=S,t.setRenderTarget(i,5,r),t.render(e,m),t.setRenderTarget(p,_,v),t.xr.enabled=M,i.texture.needsPMREMUpdate=!0}}class od extends dn{constructor(t,e,i,r,a,l,h,u,d,m){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,i,r,a,l,h,u,d,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Lm extends es{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new od(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Kn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ct(5,5,5),a=new Ii({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Pi});a.uniforms.tEquirect.value=e;const l=new z(r,a),h=e.minFilter;return e.minFilter===$i&&(e.minFilter=Kn),new Rm(1,10,this).update(t,l),e.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(t,e,i,r){const a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,i,r);t.setRenderTarget(a)}}const Ba=new H,Im=new H,Dm=new re;class qi{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Ba.subVectors(i,e).cross(Im.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ba),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Dm.getNormalMatrix(t),r=this.coplanarPoint(Ba).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vi=new Ur,go=new H;class ic{constructor(t=new qi,e=new qi,i=new qi,r=new qi,a=new qi,l=new qi){this.planes=[t,e,i,r,a,l]}set(t,e,i,r,a,l){const h=this.planes;return h[0].copy(t),h[1].copy(e),h[2].copy(i),h[3].copy(r),h[4].copy(a),h[5].copy(l),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=fi){const i=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],u=r[3],d=r[4],m=r[5],p=r[6],_=r[7],v=r[8],M=r[9],S=r[10],y=r[11],g=r[12],A=r[13],T=r[14],w=r[15];if(i[0].setComponents(u-a,_-d,y-v,w-g).normalize(),i[1].setComponents(u+a,_+d,y+v,w+g).normalize(),i[2].setComponents(u+l,_+m,y+M,w+A).normalize(),i[3].setComponents(u-l,_-m,y-M,w-A).normalize(),i[4].setComponents(u-h,_-p,y-S,w-T).normalize(),e===fi)i[5].setComponents(u+h,_+p,y+S,w+T).normalize();else if(e===Io)i[5].setComponents(h,p,S,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(go.x=r.normal.x>0?t.max.x:t.min.x,go.y=r.normal.y>0?t.max.y:t.min.y,go.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ad(){let s=null,t=!1,e=null,i=null;function r(a,l){e(a,l),i=s.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(r),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Nm(s){const t=new WeakMap;function e(h,u){const d=h.array,m=h.usage,p=d.byteLength,_=s.createBuffer();s.bindBuffer(u,_),s.bufferData(u,d,m),h.onUploadCallback();let v;if(d instanceof Float32Array)v=s.FLOAT;else if(d instanceof Uint16Array)h.isFloat16BufferAttribute?v=s.HALF_FLOAT:v=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=s.SHORT;else if(d instanceof Uint32Array)v=s.UNSIGNED_INT;else if(d instanceof Int32Array)v=s.INT;else if(d instanceof Int8Array)v=s.BYTE;else if(d instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:p}}function i(h,u,d){const m=u.array,p=u.updateRanges;if(s.bindBuffer(d,h),p.length===0)s.bufferSubData(d,0,m);else{p.sort((v,M)=>v.start-M.start);let _=0;for(let v=1;v<p.length;v++){const M=p[_],S=p[v];S.start<=M.start+M.count+1?M.count=Math.max(M.count,S.start+S.count-M.start):(++_,p[_]=S)}p.length=_+1;for(let v=0,M=p.length;v<M;v++){const S=p[v];s.bufferSubData(d,S.start*m.BYTES_PER_ELEMENT,m,S.start,S.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);const u=t.get(h);u&&(s.deleteBuffer(u.buffer),t.delete(h))}function l(h,u){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const m=t.get(h);(!m||m.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const d=t.get(h);if(d===void 0)t.set(h,e(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,h,u),d.version=h.version}}return{get:r,remove:a,update:l}}class ke extends ln{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const a=t/2,l=e/2,h=Math.floor(i),u=Math.floor(r),d=h+1,m=u+1,p=t/h,_=e/u,v=[],M=[],S=[],y=[];for(let g=0;g<m;g++){const A=g*_-l;for(let T=0;T<d;T++){const w=T*p-a;M.push(w,-A,0),S.push(0,0,1),y.push(T/h),y.push(1-g/u)}}for(let g=0;g<u;g++)for(let A=0;A<h;A++){const T=A+d*g,w=A+d*(g+1),B=A+1+d*(g+1),I=A+1+d*g;v.push(T,w,I),v.push(w,B,I)}this.setIndex(v),this.setAttribute("position",new ge(M,3)),this.setAttribute("normal",new ge(S,3)),this.setAttribute("uv",new ge(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.widthSegments,t.heightSegments)}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Om=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,jm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,s_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,r_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,o_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u_="gl_FragColor = linearToOutputTexel( gl_FragColor );",d_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,__=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,v_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,w_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,A_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,C_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,D_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,N_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,U_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,O_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,W_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,J_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Hg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Gg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Vg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,jg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,e0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,n0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,r0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,c0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,h0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,d0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,f0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ae={alphahash_fragment:Um,alphahash_pars_fragment:Om,alphamap_fragment:Fm,alphamap_pars_fragment:zm,alphatest_fragment:Bm,alphatest_pars_fragment:km,aomap_fragment:Hm,aomap_pars_fragment:Gm,batching_pars_vertex:Vm,batching_vertex:Wm,begin_vertex:Zm,beginnormal_vertex:Xm,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:jm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Qm,color_fragment:t_,color_pars_fragment:e_,color_pars_vertex:n_,color_vertex:i_,common:s_,cube_uv_reflection_fragment:r_,defaultnormal_vertex:o_,displacementmap_pars_vertex:a_,displacementmap_vertex:l_,emissivemap_fragment:c_,emissivemap_pars_fragment:h_,colorspace_fragment:u_,colorspace_pars_fragment:d_,envmap_fragment:f_,envmap_common_pars_fragment:p_,envmap_pars_fragment:m_,envmap_pars_vertex:__,envmap_physical_pars_fragment:A_,envmap_vertex:g_,fog_vertex:v_,fog_pars_vertex:x_,fog_fragment:y_,fog_pars_fragment:M_,gradientmap_pars_fragment:S_,lightmap_pars_fragment:w_,lights_lambert_fragment:E_,lights_lambert_pars_fragment:T_,lights_pars_begin:b_,lights_toon_fragment:C_,lights_toon_pars_fragment:P_,lights_phong_fragment:R_,lights_phong_pars_fragment:L_,lights_physical_fragment:I_,lights_physical_pars_fragment:D_,lights_fragment_begin:N_,lights_fragment_maps:U_,lights_fragment_end:O_,logdepthbuf_fragment:F_,logdepthbuf_pars_fragment:z_,logdepthbuf_pars_vertex:B_,logdepthbuf_vertex:k_,map_fragment:H_,map_pars_fragment:G_,map_particle_fragment:V_,map_particle_pars_fragment:W_,metalnessmap_fragment:Z_,metalnessmap_pars_fragment:X_,morphinstance_vertex:q_,morphcolor_vertex:Y_,morphnormal_vertex:j_,morphtarget_pars_vertex:K_,morphtarget_vertex:J_,normal_fragment_begin:$_,normal_fragment_maps:Q_,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:og,iridescence_pars_fragment:ag,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:gg,shadowmap_vertex:vg,shadowmask_pars_fragment:xg,skinbase_vertex:yg,skinning_pars_vertex:Mg,skinning_vertex:Sg,skinnormal_vertex:wg,specularmap_fragment:Eg,specularmap_pars_fragment:Tg,tonemapping_fragment:bg,tonemapping_pars_fragment:Ag,transmission_fragment:Cg,transmission_pars_fragment:Pg,uv_pars_fragment:Rg,uv_pars_vertex:Lg,uv_vertex:Ig,worldpos_vertex:Dg,background_vert:Ng,background_frag:Ug,backgroundCube_vert:Og,backgroundCube_frag:Fg,cube_vert:zg,cube_frag:Bg,depth_vert:kg,depth_frag:Hg,distanceRGBA_vert:Gg,distanceRGBA_frag:Vg,equirect_vert:Wg,equirect_frag:Zg,linedashed_vert:Xg,linedashed_frag:qg,meshbasic_vert:Yg,meshbasic_frag:jg,meshlambert_vert:Kg,meshlambert_frag:Jg,meshmatcap_vert:$g,meshmatcap_frag:Qg,meshnormal_vert:t0,meshnormal_frag:e0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:o0,meshtoon_frag:a0,points_vert:l0,points_frag:c0,shadow_vert:h0,shadow_frag:u0,sprite_vert:d0,sprite_frag:f0},St={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},jn={basic:{uniforms:gn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:gn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new he(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:gn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:gn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:gn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new he(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:gn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:gn([St.points,St.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:gn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:gn([St.common,St.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:gn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:gn([St.sprite,St.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:gn([St.common,St.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:gn([St.lights,St.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};jn.physical={uniforms:gn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const vo={r:0,b:0,g:0},Wi=new Wn,p0=new Ie;function m0(s,t,e,i,r,a,l){const h=new he(0);let u=a===!0?0:1,d,m,p=null,_=0,v=null;function M(A){let T=A.isScene===!0?A.background:null;return T&&T.isTexture&&(T=(A.backgroundBlurriness>0?e:t).get(T)),T}function S(A){let T=!1;const w=M(A);w===null?g(h,u):w&&w.isColor&&(g(w,1),T=!0);const B=s.xr.getEnvironmentBlendMode();B==="additive"?i.buffers.color.setClear(0,0,0,1,l):B==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,l),(s.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(A,T){const w=M(T);w&&(w.isCubeTexture||w.mapping===Bo)?(m===void 0&&(m=new z(new Ct(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Vs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(B,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),Wi.copy(T.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.material.uniforms.envMap.value=w,m.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(Wi)),m.material.toneMapped=ve.getTransfer(w.colorSpace)!==Ce,(p!==w||_!==w.version||v!==s.toneMapping)&&(m.material.needsUpdate=!0,p=w,_=w.version,v=s.toneMapping),m.layers.enableAll(),A.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(d===void 0&&(d=new z(new ke(2,2),new Ii({name:"BackgroundMaterial",uniforms:Vs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=w,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.toneMapped=ve.getTransfer(w.colorSpace)!==Ce,w.matrixAutoUpdate===!0&&w.updateMatrix(),d.material.uniforms.uvTransform.value.copy(w.matrix),(p!==w||_!==w.version||v!==s.toneMapping)&&(d.material.needsUpdate=!0,p=w,_=w.version,v=s.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null))}function g(A,T){A.getRGB(vo,sd(s)),i.buffers.color.setClear(vo.r,vo.g,vo.b,T,l)}return{getClearColor:function(){return h},setClearColor:function(A,T=1){h.set(A),u=T,g(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(A){u=A,g(h,u)},render:S,addToRenderList:y}}function _0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=_(null);let a=r,l=!1;function h(C,F,q,j,nt){let at=!1;const tt=p(j,q,F);a!==tt&&(a=tt,d(a.object)),at=v(C,j,q,nt),at&&M(C,j,q,nt),nt!==null&&t.update(nt,s.ELEMENT_ARRAY_BUFFER),(at||l)&&(l=!1,w(C,F,q,j),nt!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function u(){return s.createVertexArray()}function d(C){return s.bindVertexArray(C)}function m(C){return s.deleteVertexArray(C)}function p(C,F,q){const j=q.wireframe===!0;let nt=i[C.id];nt===void 0&&(nt={},i[C.id]=nt);let at=nt[F.id];at===void 0&&(at={},nt[F.id]=at);let tt=at[j];return tt===void 0&&(tt=_(u()),at[j]=tt),tt}function _(C){const F=[],q=[],j=[];for(let nt=0;nt<e;nt++)F[nt]=0,q[nt]=0,j[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:q,attributeDivisors:j,object:C,attributes:{},index:null}}function v(C,F,q,j){const nt=a.attributes,at=F.attributes;let tt=0;const ct=q.getAttributes();for(const Z in ct)if(ct[Z].location>=0){const ot=nt[Z];let vt=at[Z];if(vt===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),ot===void 0||ot.attribute!==vt||vt&&ot.data!==vt.data)return!0;tt++}return a.attributesNum!==tt||a.index!==j}function M(C,F,q,j){const nt={},at=F.attributes;let tt=0;const ct=q.getAttributes();for(const Z in ct)if(ct[Z].location>=0){let ot=at[Z];ot===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(ot=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(ot=C.instanceColor));const vt={};vt.attribute=ot,ot&&ot.data&&(vt.data=ot.data),nt[Z]=vt,tt++}a.attributes=nt,a.attributesNum=tt,a.index=j}function S(){const C=a.newAttributes;for(let F=0,q=C.length;F<q;F++)C[F]=0}function y(C){g(C,0)}function g(C,F){const q=a.newAttributes,j=a.enabledAttributes,nt=a.attributeDivisors;q[C]=1,j[C]===0&&(s.enableVertexAttribArray(C),j[C]=1),nt[C]!==F&&(s.vertexAttribDivisor(C,F),nt[C]=F)}function A(){const C=a.newAttributes,F=a.enabledAttributes;for(let q=0,j=F.length;q<j;q++)F[q]!==C[q]&&(s.disableVertexAttribArray(q),F[q]=0)}function T(C,F,q,j,nt,at,tt){tt===!0?s.vertexAttribIPointer(C,F,q,nt,at):s.vertexAttribPointer(C,F,q,j,nt,at)}function w(C,F,q,j){S();const nt=j.attributes,at=q.getAttributes(),tt=F.defaultAttributeValues;for(const ct in at){const Z=at[ct];if(Z.location>=0){let yt=nt[ct];if(yt===void 0&&(ct==="instanceMatrix"&&C.instanceMatrix&&(yt=C.instanceMatrix),ct==="instanceColor"&&C.instanceColor&&(yt=C.instanceColor)),yt!==void 0){const ot=yt.normalized,vt=yt.itemSize,Gt=t.get(yt);if(Gt===void 0)continue;const jt=Gt.buffer,Q=Gt.type,st=Gt.bytesPerElement,ft=Q===s.INT||Q===s.UNSIGNED_INT||yt.gpuType===jl;if(yt.isInterleavedBufferAttribute){const gt=yt.data,Ut=gt.stride,Yt=yt.offset;if(gt.isInstancedInterleavedBuffer){for(let $t=0;$t<Z.locationSize;$t++)g(Z.location+$t,gt.meshPerAttribute);C.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let $t=0;$t<Z.locationSize;$t++)y(Z.location+$t);s.bindBuffer(s.ARRAY_BUFFER,jt);for(let $t=0;$t<Z.locationSize;$t++)T(Z.location+$t,vt/Z.locationSize,Q,ot,Ut*st,(Yt+vt/Z.locationSize*$t)*st,ft)}else{if(yt.isInstancedBufferAttribute){for(let gt=0;gt<Z.locationSize;gt++)g(Z.location+gt,yt.meshPerAttribute);C.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let gt=0;gt<Z.locationSize;gt++)y(Z.location+gt);s.bindBuffer(s.ARRAY_BUFFER,jt);for(let gt=0;gt<Z.locationSize;gt++)T(Z.location+gt,vt/Z.locationSize,Q,ot,vt*st,vt/Z.locationSize*gt*st,ft)}}else if(tt!==void 0){const ot=tt[ct];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(Z.location,ot);break;case 3:s.vertexAttrib3fv(Z.location,ot);break;case 4:s.vertexAttrib4fv(Z.location,ot);break;default:s.vertexAttrib1fv(Z.location,ot)}}}}A()}function B(){U();for(const C in i){const F=i[C];for(const q in F){const j=F[q];for(const nt in j)m(j[nt].object),delete j[nt];delete F[q]}delete i[C]}}function I(C){if(i[C.id]===void 0)return;const F=i[C.id];for(const q in F){const j=F[q];for(const nt in j)m(j[nt].object),delete j[nt];delete F[q]}delete i[C.id]}function D(C){for(const F in i){const q=i[F];if(q[C.id]===void 0)continue;const j=q[C.id];for(const nt in j)m(j[nt].object),delete j[nt];delete q[C.id]}}function U(){R(),l=!0,a!==r&&(a=r,d(a.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:h,reset:U,resetDefaultState:R,dispose:B,releaseStatesOfGeometry:I,releaseStatesOfProgram:D,initAttributes:S,enableAttribute:y,disableUnusedAttributes:A}}function g0(s,t,e){let i;function r(d){i=d}function a(d,m){s.drawArrays(i,d,m),e.update(m,i,1)}function l(d,m,p){p!==0&&(s.drawArraysInstanced(i,d,m,p),e.update(m,i,p))}function h(d,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,m,0,p);let v=0;for(let M=0;M<p;M++)v+=m[M];e.update(v,i,1)}function u(d,m,p,_){if(p===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let M=0;M<d.length;M++)l(d[M],m[M],_[M]);else{v.multiDrawArraysInstancedWEBGL(i,d,0,m,0,_,0,p);let M=0;for(let S=0;S<p;S++)M+=m[S]*_[S];e.update(M,i,1)}}this.setMode=r,this.render=a,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function v0(s,t,e,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");r=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(D){return!(D!==kn&&i.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(D){const U=D===Dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==mi&&i.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Jn&&!U)}function u(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const m=u(d);m!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",m,"instead."),d=m);const p=e.logarithmicDepthBuffer===!0,_=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),v=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),B=M>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:p,reverseDepthBuffer:_,maxTextures:v,maxVertexTextures:M,maxTextureSize:S,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:A,maxVaryings:T,maxFragmentUniforms:w,vertexTextures:B,maxSamples:I}}function x0(s){const t=this;let e=null,i=0,r=!1,a=!1;const l=new qi,h=new re,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(p,_){const v=p.length!==0||_||i!==0||r;return r=_,i=p.length,v},this.beginShadows=function(){a=!0,m(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,_){e=m(p,_,0)},this.setState=function(p,_,v){const M=p.clippingPlanes,S=p.clipIntersection,y=p.clipShadows,g=s.get(p);if(!r||M===null||M.length===0||a&&!y)a?m(null):d();else{const A=a?0:i,T=A*4;let w=g.clippingState||null;u.value=w,w=m(M,_,T,v);for(let B=0;B!==T;++B)w[B]=e[B];g.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=A}};function d(){u.value!==e&&(u.value=e,u.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function m(p,_,v,M){const S=p!==null?p.length:0;let y=null;if(S!==0){if(y=u.value,M!==!0||y===null){const g=v+S*4,A=_.matrixWorldInverse;h.getNormalMatrix(A),(y===null||y.length<g)&&(y=new Float32Array(g));for(let T=0,w=v;T!==S;++T,w+=4)l.copy(p[T]).applyMatrix4(A,h),l.normal.toArray(y,w),y[w+3]=l.constant}u.value=y,u.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,y}}function y0(s){let t=new WeakMap;function e(l,h){return h===cl?l.mapping=zs:h===hl&&(l.mapping=Bs),l}function i(l){if(l&&l.isTexture){const h=l.mapping;if(h===cl||h===hl)if(t.has(l)){const u=t.get(l).texture;return e(u,l.mapping)}else{const u=l.image;if(u&&u.height>0){const d=new Lm(u.height);return d.fromEquirectangularTexture(s,l),t.set(l,d),l.addEventListener("dispose",r),e(d.texture,l.mapping)}else return null}}return l}function r(l){const h=l.target;h.removeEventListener("dispose",r);const u=t.get(h);u!==void 0&&(t.delete(h),u.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}class ld extends rd{constructor(t=-1,e=1,i=1,r=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-t,l=i+t,h=r+e,u=r-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,l=a+d*this.view.width,h-=m*this.view.offsetY,u=h-m*this.view.height}this.projectionMatrix.makeOrthographic(a,l,h,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ls=4,Oh=[.125,.215,.35,.446,.526,.582],Ki=20,ka=new ld,Fh=new he;let Ha=null,Ga=0,Va=0,Wa=!1;const Yi=(1+Math.sqrt(5))/2,Cs=1/Yi,zh=[new H(-Yi,Cs,0),new H(Yi,Cs,0),new H(-Cs,0,Yi),new H(Cs,0,Yi),new H(0,Yi,-Cs),new H(0,Yi,Cs),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class Bh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,r,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Ga,Va),this._renderer.xr.enabled=Wa,t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Dr,format:kn,colorSpace:Ws,depthBuffer:!1},r=kh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kh(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M0(a)),this._blurMaterial=S0(a,t,e)}return r}_compileMaterial(t){const e=new z(this._lodPlanes[0],t);this._renderer.compile(e,ka)}_sceneToCubeUV(t,e,i,r){const h=new An(90,1,e,i),u=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],m=this._renderer,p=m.autoClear,_=m.toneMapping;m.getClearColor(Fh),m.toneMapping=Ri,m.autoClear=!1;const v=new ce({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),M=new z(new Ct,v);let S=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,S=!0):(v.color.copy(Fh),S=!0);for(let g=0;g<6;g++){const A=g%3;A===0?(h.up.set(0,u[g],0),h.lookAt(d[g],0,0)):A===1?(h.up.set(0,0,u[g]),h.lookAt(0,d[g],0)):(h.up.set(0,u[g],0),h.lookAt(0,0,d[g]));const T=this._cubeSize;xo(r,A*T,g>2?T:0,T,T),m.setRenderTarget(r),S&&m.render(M,h),m.render(t,h)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=_,m.autoClear=p,t.background=y}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===zs||t.mapping===Bs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hh());const a=r?this._cubemapMaterial:this._equirectMaterial,l=new z(this._lodPlanes[0],a),h=a.uniforms;h.envMap.value=t;const u=this._cubeSize;xo(e,0,0,3*u,2*u),i.setRenderTarget(e),i.render(l,ka)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),h=zh[(r-a-1)%zh.length];this._blur(t,a-1,a,l,h)}e.autoClear=i}_blur(t,e,i,r,a){const l=this._pingPongRenderTarget;this._halfBlur(t,l,e,i,r,"latitudinal",a),this._halfBlur(l,t,i,i,r,"longitudinal",a)}_halfBlur(t,e,i,r,a,l,h){const u=this._renderer,d=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,p=new z(this._lodPlanes[r],d),_=d.uniforms,v=this._sizeLods[i]-1,M=isFinite(a)?Math.PI/(2*v):2*Math.PI/(2*Ki-1),S=a/M,y=isFinite(a)?1+Math.floor(m*S):Ki;y>Ki&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ki}`);const g=[];let A=0;for(let D=0;D<Ki;++D){const U=D/S,R=Math.exp(-U*U/2);g.push(R),D===0?A+=R:D<y&&(A+=2*R)}for(let D=0;D<g.length;D++)g[D]=g[D]/A;_.envMap.value=t.texture,_.samples.value=y,_.weights.value=g,_.latitudinal.value=l==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:T}=this;_.dTheta.value=M,_.mipInt.value=T-i;const w=this._sizeLods[r],B=3*w*(r>T-Ls?r-T+Ls:0),I=4*(this._cubeSize-w);xo(e,B,I,3*w,2*w),u.setRenderTarget(e),u.render(p,ka)}}function M0(s){const t=[],e=[],i=[];let r=s;const a=s-Ls+1+Oh.length;for(let l=0;l<a;l++){const h=Math.pow(2,r);e.push(h);let u=1/h;l>s-Ls?u=Oh[l-s+Ls-1]:l===0&&(u=0),i.push(u);const d=1/(h-2),m=-d,p=1+d,_=[m,m,p,m,p,p,m,m,p,p,m,p],v=6,M=6,S=3,y=2,g=1,A=new Float32Array(S*M*v),T=new Float32Array(y*M*v),w=new Float32Array(g*M*v);for(let I=0;I<v;I++){const D=I%3*2/3-1,U=I>2?0:-1,R=[D,U,0,D+2/3,U,0,D+2/3,U+1,0,D,U,0,D+2/3,U+1,0,D,U+1,0];A.set(R,S*M*I),T.set(_,y*M*I);const C=[I,I,I,I,I,I];w.set(C,g*M*I)}const B=new ln;B.setAttribute("position",new Gn(A,S)),B.setAttribute("uv",new Gn(T,y)),B.setAttribute("faceIndex",new Gn(w,g)),t.push(B),r>Ls&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function kh(s,t,e){const i=new es(s,t,e);return i.texture.mapping=Bo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xo(s,t,e,i,r){s.viewport.set(t,e,i,r),s.scissor.set(t,e,i,r)}function S0(s,t,e){const i=new Float32Array(Ki),r=new H(0,1,0);return new Ii({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Hh(){return new Ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Gh(){return new Ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function sc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function w0(s){let t=new WeakMap,e=null;function i(h){if(h&&h.isTexture){const u=h.mapping,d=u===cl||u===hl,m=u===zs||u===Bs;if(d||m){let p=t.get(h);const _=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return e===null&&(e=new Bh(s)),p=d?e.fromEquirectangular(h,p):e.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const v=h.image;return d&&v&&v.height>0||m&&v&&r(v)?(e===null&&(e=new Bh(s)),p=d?e.fromEquirectangular(h):e.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",a),p.texture):null}}}return h}function r(h){let u=0;const d=6;for(let m=0;m<d;m++)h[m]!==void 0&&u++;return u===d}function a(h){const u=h.target;u.removeEventListener("dispose",a);const d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function l(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:l}}function E0(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&_r("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function T0(s,t,e,i){const r={},a=new WeakMap;function l(p){const _=p.target;_.index!==null&&t.remove(_.index);for(const M in _.attributes)t.remove(_.attributes[M]);for(const M in _.morphAttributes){const S=_.morphAttributes[M];for(let y=0,g=S.length;y<g;y++)t.remove(S[y])}_.removeEventListener("dispose",l),delete r[_.id];const v=a.get(_);v&&(t.remove(v),a.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function h(p,_){return r[_.id]===!0||(_.addEventListener("dispose",l),r[_.id]=!0,e.memory.geometries++),_}function u(p){const _=p.attributes;for(const M in _)t.update(_[M],s.ARRAY_BUFFER);const v=p.morphAttributes;for(const M in v){const S=v[M];for(let y=0,g=S.length;y<g;y++)t.update(S[y],s.ARRAY_BUFFER)}}function d(p){const _=[],v=p.index,M=p.attributes.position;let S=0;if(v!==null){const A=v.array;S=v.version;for(let T=0,w=A.length;T<w;T+=3){const B=A[T+0],I=A[T+1],D=A[T+2];_.push(B,I,I,D,D,B)}}else if(M!==void 0){const A=M.array;S=M.version;for(let T=0,w=A.length/3-1;T<w;T+=3){const B=T+0,I=T+1,D=T+2;_.push(B,I,I,D,D,B)}}else return;const y=new(Ju(_)?id:nd)(_,1);y.version=S;const g=a.get(p);g&&t.remove(g),a.set(p,y)}function m(p){const _=a.get(p);if(_){const v=p.index;v!==null&&_.version<v.version&&d(p)}else d(p);return a.get(p)}return{get:h,update:u,getWireframeAttribute:m}}function b0(s,t,e){let i;function r(_){i=_}let a,l;function h(_){a=_.type,l=_.bytesPerElement}function u(_,v){s.drawElements(i,v,a,_*l),e.update(v,i,1)}function d(_,v,M){M!==0&&(s.drawElementsInstanced(i,v,a,_*l,M),e.update(v,i,M))}function m(_,v,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,a,_,0,M);let y=0;for(let g=0;g<M;g++)y+=v[g];e.update(y,i,1)}function p(_,v,M,S){if(M===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<_.length;g++)d(_[g]/l,v[g],S[g]);else{y.multiDrawElementsInstancedWEBGL(i,v,0,a,_,0,S,0,M);let g=0;for(let A=0;A<M;A++)g+=v[A]*S[A];e.update(g,i,1)}}this.setMode=r,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=m,this.renderMultiDrawInstances=p}function A0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,l,h){switch(e.calls++,l){case s.TRIANGLES:e.triangles+=h*(a/3);break;case s.LINES:e.lines+=h*(a/2);break;case s.LINE_STRIP:e.lines+=h*(a-1);break;case s.LINE_LOOP:e.lines+=h*a;break;case s.POINTS:e.points+=h*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function C0(s,t,e){const i=new WeakMap,r=new Be;function a(l,h,u){const d=l.morphTargetInfluences,m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=m!==void 0?m.length:0;let _=i.get(h);if(_===void 0||_.count!==p){let C=function(){U.dispose(),i.delete(h),h.removeEventListener("dispose",C)};var v=C;_!==void 0&&_.texture.dispose();const M=h.morphAttributes.position!==void 0,S=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,g=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],T=h.morphAttributes.color||[];let w=0;M===!0&&(w=1),S===!0&&(w=2),y===!0&&(w=3);let B=h.attributes.position.count*w,I=1;B>t.maxTextureSize&&(I=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);const D=new Float32Array(B*I*4*p),U=new Qu(D,B,I,p);U.type=Jn,U.needsUpdate=!0;const R=w*4;for(let F=0;F<p;F++){const q=g[F],j=A[F],nt=T[F],at=B*I*4*F;for(let tt=0;tt<q.count;tt++){const ct=tt*R;M===!0&&(r.fromBufferAttribute(q,tt),D[at+ct+0]=r.x,D[at+ct+1]=r.y,D[at+ct+2]=r.z,D[at+ct+3]=0),S===!0&&(r.fromBufferAttribute(j,tt),D[at+ct+4]=r.x,D[at+ct+5]=r.y,D[at+ct+6]=r.z,D[at+ct+7]=0),y===!0&&(r.fromBufferAttribute(nt,tt),D[at+ct+8]=r.x,D[at+ct+9]=r.y,D[at+ct+10]=r.z,D[at+ct+11]=nt.itemSize===4?r.w:1)}}_={count:p,texture:U,size:new Pt(B,I)},i.set(h,_),h.addEventListener("dispose",C)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",l.morphTexture,e);else{let M=0;for(let y=0;y<d.length;y++)M+=d[y];const S=h.morphTargetsRelative?1:1-M;u.getUniforms().setValue(s,"morphTargetBaseInfluence",S),u.getUniforms().setValue(s,"morphTargetInfluences",d)}u.getUniforms().setValue(s,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:a}}function P0(s,t,e,i){let r=new WeakMap;function a(u){const d=i.render.frame,m=u.geometry,p=t.get(u,m);if(r.get(p)!==d&&(t.update(p),r.set(p,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==d&&(e.update(u.instanceMatrix,s.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,s.ARRAY_BUFFER),r.set(u,d))),u.isSkinnedMesh){const _=u.skeleton;r.get(_)!==d&&(_.update(),r.set(_,d))}return p}function l(){r=new WeakMap}function h(u){const d=u.target;d.removeEventListener("dispose",h),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:l}}class cd extends dn{constructor(t,e,i,r,a,l,h,u,d,m=Ns){if(m!==Ns&&m!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&m===Ns&&(i=ts),i===void 0&&m===Gs&&(i=Hs),super(null,r,a,l,h,u,m,i,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=h!==void 0?h:an,this.minFilter=u!==void 0?u:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const hd=new dn,Vh=new cd(1,1),ud=new Qu,dd=new pm,fd=new od,Wh=[],Zh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function Xs(s,t,e){const i=s[0];if(i<=0||i>0)return s;const r=t*e;let a=Wh[r];if(a===void 0&&(a=new Float32Array(r),Wh[r]=a),t!==0){i.toArray(a,0);for(let l=1,h=0;l!==t;++l)h+=e,s[l].toArray(a,h)}return a}function qe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ye(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Go(s,t){let e=Zh[t];e===void 0&&(e=new Int32Array(t),Zh[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function R0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function L0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2fv(this.addr,t),Ye(e,t)}}function I0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;s.uniform3fv(this.addr,t),Ye(e,t)}}function D0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4fv(this.addr,t),Ye(e,t)}}function N0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Yh.set(i),s.uniformMatrix2fv(this.addr,!1,Yh),Ye(e,i)}}function U0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;qh.set(i),s.uniformMatrix3fv(this.addr,!1,qh),Ye(e,i)}}function O0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Xh.set(i),s.uniformMatrix4fv(this.addr,!1,Xh),Ye(e,i)}}function F0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2iv(this.addr,t),Ye(e,t)}}function B0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3iv(this.addr,t),Ye(e,t)}}function k0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4iv(this.addr,t),Ye(e,t)}}function H0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function G0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2uiv(this.addr,t),Ye(e,t)}}function V0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3uiv(this.addr,t),Ye(e,t)}}function W0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4uiv(this.addr,t),Ye(e,t)}}function Z0(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let a;this.type===s.SAMPLER_2D_SHADOW?(Vh.compareFunction=Ku,a=Vh):a=hd,e.setTexture2D(t||a,r)}function X0(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||dd,r)}function q0(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||fd,r)}function Y0(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||ud,r)}function j0(s){switch(s){case 5126:return R0;case 35664:return L0;case 35665:return I0;case 35666:return D0;case 35674:return N0;case 35675:return U0;case 35676:return O0;case 5124:case 35670:return F0;case 35667:case 35671:return z0;case 35668:case 35672:return B0;case 35669:case 35673:return k0;case 5125:return H0;case 36294:return G0;case 36295:return V0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}function K0(s,t){s.uniform1fv(this.addr,t)}function J0(s,t){const e=Xs(t,this.size,2);s.uniform2fv(this.addr,e)}function $0(s,t){const e=Xs(t,this.size,3);s.uniform3fv(this.addr,e)}function Q0(s,t){const e=Xs(t,this.size,4);s.uniform4fv(this.addr,e)}function tv(s,t){const e=Xs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ev(s,t){const e=Xs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function nv(s,t){const e=Xs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function iv(s,t){s.uniform1iv(this.addr,t)}function sv(s,t){s.uniform2iv(this.addr,t)}function rv(s,t){s.uniform3iv(this.addr,t)}function ov(s,t){s.uniform4iv(this.addr,t)}function av(s,t){s.uniform1uiv(this.addr,t)}function lv(s,t){s.uniform2uiv(this.addr,t)}function cv(s,t){s.uniform3uiv(this.addr,t)}function hv(s,t){s.uniform4uiv(this.addr,t)}function uv(s,t,e){const i=this.cache,r=t.length,a=Go(e,r);qe(i,a)||(s.uniform1iv(this.addr,a),Ye(i,a));for(let l=0;l!==r;++l)e.setTexture2D(t[l]||hd,a[l])}function dv(s,t,e){const i=this.cache,r=t.length,a=Go(e,r);qe(i,a)||(s.uniform1iv(this.addr,a),Ye(i,a));for(let l=0;l!==r;++l)e.setTexture3D(t[l]||dd,a[l])}function fv(s,t,e){const i=this.cache,r=t.length,a=Go(e,r);qe(i,a)||(s.uniform1iv(this.addr,a),Ye(i,a));for(let l=0;l!==r;++l)e.setTextureCube(t[l]||fd,a[l])}function pv(s,t,e){const i=this.cache,r=t.length,a=Go(e,r);qe(i,a)||(s.uniform1iv(this.addr,a),Ye(i,a));for(let l=0;l!==r;++l)e.setTexture2DArray(t[l]||ud,a[l])}function mv(s){switch(s){case 5126:return K0;case 35664:return J0;case 35665:return $0;case 35666:return Q0;case 35674:return tv;case 35675:return ev;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return lv;case 36295:return cv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}class _v{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=j0(e.type)}}class gv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mv(e.type)}}class vv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let a=0,l=r.length;a!==l;++a){const h=r[a];h.setValue(t,e[h.id],i)}}}const Za=/(\w+)(\])?(\[|\.)?/g;function jh(s,t){s.seq.push(t),s.map[t.id]=t}function xv(s,t,e){const i=s.name,r=i.length;for(Za.lastIndex=0;;){const a=Za.exec(i),l=Za.lastIndex;let h=a[1];const u=a[2]==="]",d=a[3];if(u&&(h=h|0),d===void 0||d==="["&&l+2===r){jh(e,d===void 0?new _v(h,s,t):new gv(h,s,t));break}else{let p=e.map[h];p===void 0&&(p=new vv(h),jh(e,p)),e=p}}}class Lo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);xv(a,l,this)}}setValue(t,e,i,r){const a=this.map[e];a!==void 0&&a.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let a=0,l=e.length;a!==l;++a){const h=e[a],u=i[h.id];u.needsUpdate!==!1&&h.setValue(t,u.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,a=t.length;r!==a;++r){const l=t[r];l.id in e&&i.push(l)}return i}}function Kh(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const yv=37297;let Mv=0;function Sv(s,t){const e=s.split(`
`),i=[],r=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let l=r;l<a;l++){const h=l+1;i.push(`${h===t?">":" "} ${h}: ${e[l]}`)}return i.join(`
`)}const Jh=new re;function wv(s){ve._getMatrix(Jh,ve.workingColorSpace,s);const t=`mat3( ${Jh.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(s)){case Ho:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function $h(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),r=s.getShaderInfoLog(t).trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Sv(s.getShaderSource(t),l)}else return r}function Ev(s,t){const e=wv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tv(s,t){let e;switch(t){case bp:e="Linear";break;case Ap:e="Reinhard";break;case Cp:e="Cineon";break;case Pp:e="ACESFilmic";break;case Lp:e="AgX";break;case Ip:e="Neutral";break;case Rp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yo=new H;function bv(){ve.getLuminanceCoefficients(yo);const s=yo.x.toFixed(4),t=yo.y.toFixed(4),e=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function Cv(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Pv(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=s.getActiveAttrib(t,r),l=a.name;let h=1;a.type===s.FLOAT_MAT2&&(h=2),a.type===s.FLOAT_MAT3&&(h=3),a.type===s.FLOAT_MAT4&&(h=4),e[l]={type:a.type,location:s.getAttribLocation(t,l),locationSize:h}}return e}function gr(s){return s!==""}function Qh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(s){return s.replace(Rv,Iv)}const Lv=new Map;function Iv(s,t){let e=ae[t];if(e===void 0){const i=Lv.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return zl(e)}const Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(s){return s.replace(Dv,Nv)}function Nv(s,t,e,i){let r="";for(let a=parseInt(t);a<parseInt(e);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function nu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Uv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===zu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Bu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function Ov(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case zs:case Bs:t="ENVMAP_TYPE_CUBE";break;case Bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Bs:t="ENVMAP_MODE_REFRACTION";break}return t}function zv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Yl:t="ENVMAP_BLENDING_MULTIPLY";break;case Ep:t="ENVMAP_BLENDING_MIX";break;case Tp:t="ENVMAP_BLENDING_ADD";break}return t}function Bv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function kv(s,t,e,i){const r=s.getContext(),a=e.defines;let l=e.vertexShader,h=e.fragmentShader;const u=Uv(e),d=Ov(e),m=Fv(e),p=zv(e),_=Bv(e),v=Av(e),M=Cv(a),S=r.createProgram();let y,g,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(gr).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(gr).join(`
`),g.length>0&&(g+=`
`)):(y=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+m:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),g=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",e.envMap?"#define "+p:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?ae.tonemapping_pars_fragment:"",e.toneMapping!==Ri?Tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Ev("linearToOutputTexel",e.outputColorSpace),bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gr).join(`
`)),l=zl(l),l=Qh(l,e),l=tu(l,e),h=zl(h),h=Qh(h,e),h=tu(h,e),l=eu(l),h=eu(h),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,y=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const T=A+y+l,w=A+g+h,B=Kh(r,r.VERTEX_SHADER,T),I=Kh(r,r.FRAGMENT_SHADER,w);r.attachShader(S,B),r.attachShader(S,I),e.index0AttributeName!==void 0?r.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function D(F){if(s.debug.checkShaderErrors){const q=r.getProgramInfoLog(S).trim(),j=r.getShaderInfoLog(B).trim(),nt=r.getShaderInfoLog(I).trim();let at=!0,tt=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(at=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,S,B,I);else{const ct=$h(r,B,"vertex"),Z=$h(r,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+q+`
`+ct+`
`+Z)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(j===""||nt==="")&&(tt=!1);tt&&(F.diagnostics={runnable:at,programLog:q,vertexShader:{log:j,prefix:y},fragmentShader:{log:nt,prefix:g}})}r.deleteShader(B),r.deleteShader(I),U=new Lo(r,S),R=Pv(r,S)}let U;this.getUniforms=function(){return U===void 0&&D(this),U};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(S,yv)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mv++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=B,this.fragmentShader=I,this}let Hv=0;class Gv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),a=this._getShaderStage(i),l=this._getShaderCacheForMaterial(t);return l.has(r)===!1&&(l.add(r),r.usedTimes++),l.has(a)===!1&&(l.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Vv(t),e.set(t,i)),i}}class Vv{constructor(t){this.id=Hv++,this.code=t,this.usedTimes=0}}function Wv(s,t,e,i,r,a,l){const h=new td,u=new Gv,d=new Set,m=[],p=r.logarithmicDepthBuffer,_=r.vertexTextures;let v=r.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(R){return d.add(R),R===0?"uv":`uv${R}`}function y(R,C,F,q,j){const nt=q.fog,at=j.geometry,tt=R.isMeshStandardMaterial?q.environment:null,ct=(R.isMeshStandardMaterial?e:t).get(R.envMap||tt),Z=ct&&ct.mapping===Bo?ct.image.height:null,yt=M[R.type];R.precision!==null&&(v=r.getMaxPrecision(R.precision),v!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",v,"instead."));const ot=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,vt=ot!==void 0?ot.length:0;let Gt=0;at.morphAttributes.position!==void 0&&(Gt=1),at.morphAttributes.normal!==void 0&&(Gt=2),at.morphAttributes.color!==void 0&&(Gt=3);let jt,Q,st,ft;if(yt){const ye=jn[yt];jt=ye.vertexShader,Q=ye.fragmentShader}else jt=R.vertexShader,Q=R.fragmentShader,u.update(R),st=u.getVertexShaderID(R),ft=u.getFragmentShaderID(R);const gt=s.getRenderTarget(),Ut=s.state.buffers.depth.getReversed(),Yt=j.isInstancedMesh===!0,$t=j.isBatchedMesh===!0,Me=!!R.map,Qt=!!R.matcap,we=!!ct,G=!!R.aoMap,je=!!R.lightMap,oe=!!R.bumpMap,se=!!R.normalMap,kt=!!R.displacementMap,xe=!!R.emissiveMap,Ht=!!R.metalnessMap,N=!!R.roughnessMap,b=R.anisotropy>0,Y=R.clearcoat>0,rt=R.dispersion>0,dt=R.iridescence>0,it=R.sheen>0,zt=R.transmission>0,wt=b&&!!R.anisotropyMap,Rt=Y&&!!R.clearcoatMap,pe=Y&&!!R.clearcoatNormalMap,_t=Y&&!!R.clearcoatRoughnessMap,It=dt&&!!R.iridescenceMap,Zt=dt&&!!R.iridescenceThicknessMap,Xt=it&&!!R.sheenColorMap,Lt=it&&!!R.sheenRoughnessMap,me=!!R.specularMap,Kt=!!R.specularColorMap,be=!!R.specularIntensityMap,k=zt&&!!R.transmissionMap,Mt=zt&&!!R.thicknessMap,et=!!R.gradientMap,lt=!!R.alphaMap,bt=R.alphaTest>0,Et=!!R.alphaHash,ee=!!R.extensions;let Ne=Ri;R.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Ne=s.toneMapping);const Ke={shaderID:yt,shaderType:R.type,shaderName:R.name,vertexShader:jt,fragmentShader:Q,defines:R.defines,customVertexShaderID:st,customFragmentShaderID:ft,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:v,batching:$t,batchingColor:$t&&j._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&j.instanceColor!==null,instancingMorph:Yt&&j.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:gt===null?s.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Ws,alphaToCoverage:!!R.alphaToCoverage,map:Me,matcap:Qt,envMap:we,envMapMode:we&&ct.mapping,envMapCubeUVHeight:Z,aoMap:G,lightMap:je,bumpMap:oe,normalMap:se,displacementMap:_&&kt,emissiveMap:xe,normalMapObjectSpace:se&&R.normalMapType===Op,normalMapTangentSpace:se&&R.normalMapType===ko,metalnessMap:Ht,roughnessMap:N,anisotropy:b,anisotropyMap:wt,clearcoat:Y,clearcoatMap:Rt,clearcoatNormalMap:pe,clearcoatRoughnessMap:_t,dispersion:rt,iridescence:dt,iridescenceMap:It,iridescenceThicknessMap:Zt,sheen:it,sheenColorMap:Xt,sheenRoughnessMap:Lt,specularMap:me,specularColorMap:Kt,specularIntensityMap:be,transmission:zt,transmissionMap:k,thicknessMap:Mt,gradientMap:et,opaque:R.transparent===!1&&R.blending===Ds&&R.alphaToCoverage===!1,alphaMap:lt,alphaTest:bt,alphaHash:Et,combine:R.combine,mapUv:Me&&S(R.map.channel),aoMapUv:G&&S(R.aoMap.channel),lightMapUv:je&&S(R.lightMap.channel),bumpMapUv:oe&&S(R.bumpMap.channel),normalMapUv:se&&S(R.normalMap.channel),displacementMapUv:kt&&S(R.displacementMap.channel),emissiveMapUv:xe&&S(R.emissiveMap.channel),metalnessMapUv:Ht&&S(R.metalnessMap.channel),roughnessMapUv:N&&S(R.roughnessMap.channel),anisotropyMapUv:wt&&S(R.anisotropyMap.channel),clearcoatMapUv:Rt&&S(R.clearcoatMap.channel),clearcoatNormalMapUv:pe&&S(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&S(R.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&S(R.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&S(R.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&S(R.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&S(R.sheenRoughnessMap.channel),specularMapUv:me&&S(R.specularMap.channel),specularColorMapUv:Kt&&S(R.specularColorMap.channel),specularIntensityMapUv:be&&S(R.specularIntensityMap.channel),transmissionMapUv:k&&S(R.transmissionMap.channel),thicknessMapUv:Mt&&S(R.thicknessMap.channel),alphaMapUv:lt&&S(R.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(se||b),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!at.attributes.uv&&(Me||lt),fog:!!nt,useFog:R.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Ut,skinning:j.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Gt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Me&&R.map.isVideoTexture===!0&&ve.getTransfer(R.map.colorSpace)===Ce,decodeVideoTextureEmissive:xe&&R.emissiveMap.isVideoTexture===!0&&ve.getTransfer(R.emissiveMap.colorSpace)===Ce,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Oe,flipSided:R.side===vn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:ee&&R.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&R.extensions.multiDraw===!0||$t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Ke.vertexUv1s=d.has(1),Ke.vertexUv2s=d.has(2),Ke.vertexUv3s=d.has(3),d.clear(),Ke}function g(R){const C=[];if(R.shaderID?C.push(R.shaderID):(C.push(R.customVertexShaderID),C.push(R.customFragmentShaderID)),R.defines!==void 0)for(const F in R.defines)C.push(F),C.push(R.defines[F]);return R.isRawShaderMaterial===!1&&(A(C,R),T(C,R),C.push(s.outputColorSpace)),C.push(R.customProgramCacheKey),C.join()}function A(R,C){R.push(C.precision),R.push(C.outputColorSpace),R.push(C.envMapMode),R.push(C.envMapCubeUVHeight),R.push(C.mapUv),R.push(C.alphaMapUv),R.push(C.lightMapUv),R.push(C.aoMapUv),R.push(C.bumpMapUv),R.push(C.normalMapUv),R.push(C.displacementMapUv),R.push(C.emissiveMapUv),R.push(C.metalnessMapUv),R.push(C.roughnessMapUv),R.push(C.anisotropyMapUv),R.push(C.clearcoatMapUv),R.push(C.clearcoatNormalMapUv),R.push(C.clearcoatRoughnessMapUv),R.push(C.iridescenceMapUv),R.push(C.iridescenceThicknessMapUv),R.push(C.sheenColorMapUv),R.push(C.sheenRoughnessMapUv),R.push(C.specularMapUv),R.push(C.specularColorMapUv),R.push(C.specularIntensityMapUv),R.push(C.transmissionMapUv),R.push(C.thicknessMapUv),R.push(C.combine),R.push(C.fogExp2),R.push(C.sizeAttenuation),R.push(C.morphTargetsCount),R.push(C.morphAttributeCount),R.push(C.numDirLights),R.push(C.numPointLights),R.push(C.numSpotLights),R.push(C.numSpotLightMaps),R.push(C.numHemiLights),R.push(C.numRectAreaLights),R.push(C.numDirLightShadows),R.push(C.numPointLightShadows),R.push(C.numSpotLightShadows),R.push(C.numSpotLightShadowsWithMaps),R.push(C.numLightProbes),R.push(C.shadowMapType),R.push(C.toneMapping),R.push(C.numClippingPlanes),R.push(C.numClipIntersection),R.push(C.depthPacking)}function T(R,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),R.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reverseDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),R.push(h.mask)}function w(R){const C=M[R.type];let F;if(C){const q=jn[C];F=Am.clone(q.uniforms)}else F=R.uniforms;return F}function B(R,C){let F;for(let q=0,j=m.length;q<j;q++){const nt=m[q];if(nt.cacheKey===C){F=nt,++F.usedTimes;break}}return F===void 0&&(F=new kv(s,C,R,a),m.push(F)),F}function I(R){if(--R.usedTimes===0){const C=m.indexOf(R);m[C]=m[m.length-1],m.pop(),R.destroy()}}function D(R){u.remove(R)}function U(){u.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:w,acquireProgram:B,releaseProgram:I,releaseShaderCache:D,programs:m,dispose:U}}function Zv(){let s=new WeakMap;function t(l){return s.has(l)}function e(l){let h=s.get(l);return h===void 0&&(h={},s.set(l,h)),h}function i(l){s.delete(l)}function r(l,h,u){s.get(l)[h]=u}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:a}}function Xv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function iu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function su(){const s=[];let t=0;const e=[],i=[],r=[];function a(){t=0,e.length=0,i.length=0,r.length=0}function l(p,_,v,M,S,y){let g=s[t];return g===void 0?(g={id:p.id,object:p,geometry:_,material:v,groupOrder:M,renderOrder:p.renderOrder,z:S,group:y},s[t]=g):(g.id=p.id,g.object=p,g.geometry=_,g.material=v,g.groupOrder=M,g.renderOrder=p.renderOrder,g.z=S,g.group=y),t++,g}function h(p,_,v,M,S,y){const g=l(p,_,v,M,S,y);v.transmission>0?i.push(g):v.transparent===!0?r.push(g):e.push(g)}function u(p,_,v,M,S,y){const g=l(p,_,v,M,S,y);v.transmission>0?i.unshift(g):v.transparent===!0?r.unshift(g):e.unshift(g)}function d(p,_){e.length>1&&e.sort(p||Xv),i.length>1&&i.sort(_||iu),r.length>1&&r.sort(_||iu)}function m(){for(let p=t,_=s.length;p<_;p++){const v=s[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:r,init:a,push:h,unshift:u,finish:m,sort:d}}function qv(){let s=new WeakMap;function t(i,r){const a=s.get(i);let l;return a===void 0?(l=new su,s.set(i,[l])):r>=a.length?(l=new su,a.push(l)):l=a[r],l}function e(){s=new WeakMap}return{get:t,dispose:e}}function Yv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new he};break;case"SpotLight":e={position:new H,direction:new H,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function jv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Kv=0;function Jv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function $v(s){const t=new Yv,e=jv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new H);const r=new H,a=new Ie,l=new Ie;function h(d){let m=0,p=0,_=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let v=0,M=0,S=0,y=0,g=0,A=0,T=0,w=0,B=0,I=0,D=0;d.sort(Jv);for(let R=0,C=d.length;R<C;R++){const F=d[R],q=F.color,j=F.intensity,nt=F.distance,at=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)m+=q.r*j,p+=q.g*j,_+=q.b*j;else if(F.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(F.sh.coefficients[tt],j);D++}else if(F.isDirectionalLight){const tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ct=F.shadow,Z=e.get(F);Z.shadowIntensity=ct.intensity,Z.shadowBias=ct.bias,Z.shadowNormalBias=ct.normalBias,Z.shadowRadius=ct.radius,Z.shadowMapSize=ct.mapSize,i.directionalShadow[v]=Z,i.directionalShadowMap[v]=at,i.directionalShadowMatrix[v]=F.shadow.matrix,A++}i.directional[v]=tt,v++}else if(F.isSpotLight){const tt=t.get(F);tt.position.setFromMatrixPosition(F.matrixWorld),tt.color.copy(q).multiplyScalar(j),tt.distance=nt,tt.coneCos=Math.cos(F.angle),tt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),tt.decay=F.decay,i.spot[S]=tt;const ct=F.shadow;if(F.map&&(i.spotLightMap[B]=F.map,B++,ct.updateMatrices(F),F.castShadow&&I++),i.spotLightMatrix[S]=ct.matrix,F.castShadow){const Z=e.get(F);Z.shadowIntensity=ct.intensity,Z.shadowBias=ct.bias,Z.shadowNormalBias=ct.normalBias,Z.shadowRadius=ct.radius,Z.shadowMapSize=ct.mapSize,i.spotShadow[S]=Z,i.spotShadowMap[S]=at,w++}S++}else if(F.isRectAreaLight){const tt=t.get(F);tt.color.copy(q).multiplyScalar(j),tt.halfWidth.set(F.width*.5,0,0),tt.halfHeight.set(0,F.height*.5,0),i.rectArea[y]=tt,y++}else if(F.isPointLight){const tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),tt.distance=F.distance,tt.decay=F.decay,F.castShadow){const ct=F.shadow,Z=e.get(F);Z.shadowIntensity=ct.intensity,Z.shadowBias=ct.bias,Z.shadowNormalBias=ct.normalBias,Z.shadowRadius=ct.radius,Z.shadowMapSize=ct.mapSize,Z.shadowCameraNear=ct.camera.near,Z.shadowCameraFar=ct.camera.far,i.pointShadow[M]=Z,i.pointShadowMap[M]=at,i.pointShadowMatrix[M]=F.shadow.matrix,T++}i.point[M]=tt,M++}else if(F.isHemisphereLight){const tt=t.get(F);tt.skyColor.copy(F.color).multiplyScalar(j),tt.groundColor.copy(F.groundColor).multiplyScalar(j),i.hemi[g]=tt,g++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=p,i.ambient[2]=_;const U=i.hash;(U.directionalLength!==v||U.pointLength!==M||U.spotLength!==S||U.rectAreaLength!==y||U.hemiLength!==g||U.numDirectionalShadows!==A||U.numPointShadows!==T||U.numSpotShadows!==w||U.numSpotMaps!==B||U.numLightProbes!==D)&&(i.directional.length=v,i.spot.length=S,i.rectArea.length=y,i.point.length=M,i.hemi.length=g,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=w+B-I,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=D,U.directionalLength=v,U.pointLength=M,U.spotLength=S,U.rectAreaLength=y,U.hemiLength=g,U.numDirectionalShadows=A,U.numPointShadows=T,U.numSpotShadows=w,U.numSpotMaps=B,U.numLightProbes=D,i.version=Kv++)}function u(d,m){let p=0,_=0,v=0,M=0,S=0;const y=m.matrixWorldInverse;for(let g=0,A=d.length;g<A;g++){const T=d[g];if(T.isDirectionalLight){const w=i.directional[p];w.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(y),p++}else if(T.isSpotLight){const w=i.spot[v];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(y),w.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(y),v++}else if(T.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(y),l.identity(),a.copy(T.matrixWorld),a.premultiply(y),l.extractRotation(a),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(l),w.halfHeight.applyMatrix4(l),M++}else if(T.isPointLight){const w=i.point[_];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(y),_++}else if(T.isHemisphereLight){const w=i.hemi[S];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(y),S++}}}return{setup:h,setupView:u,state:i}}function ru(s){const t=new $v(s),e=[],i=[];function r(m){d.camera=m,e.length=0,i.length=0}function a(m){e.push(m)}function l(m){i.push(m)}function h(){t.setup(e)}function u(m){t.setupView(e,m)}const d={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function Qv(s){let t=new WeakMap;function e(r,a=0){const l=t.get(r);let h;return l===void 0?(h=new ru(s),t.set(r,[h])):a>=l.length?(h=new ru(s),l.push(h)):h=l[a],h}function i(){t=new WeakMap}return{get:e,dispose:i}}class tx extends os{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ex extends os{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function sx(s,t,e){let i=new ic;const r=new Pt,a=new Pt,l=new Be,h=new tx({depthPacking:Up}),u=new ex,d={},m=e.maxTextureSize,p={[Li]:vn,[vn]:Li,[Oe]:Oe},_=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),v=_.clone();v.defines.HORIZONTAL_PASS=1;const M=new ln;M.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new z(M,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zu;let g=this.type;this.render=function(I,D,U){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;const R=s.getRenderTarget(),C=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),q=s.state;q.setBlending(Pi),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const j=g!==ui&&this.type===ui,nt=g===ui&&this.type!==ui;for(let at=0,tt=I.length;at<tt;at++){const ct=I[at],Z=ct.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);const yt=Z.getFrameExtents();if(r.multiply(yt),a.copy(Z.mapSize),(r.x>m||r.y>m)&&(r.x>m&&(a.x=Math.floor(m/yt.x),r.x=a.x*yt.x,Z.mapSize.x=a.x),r.y>m&&(a.y=Math.floor(m/yt.y),r.y=a.y*yt.y,Z.mapSize.y=a.y)),Z.map===null||j===!0||nt===!0){const vt=this.type!==ui?{minFilter:an,magFilter:an}:{};Z.map!==null&&Z.map.dispose(),Z.map=new es(r.x,r.y,vt),Z.map.texture.name=ct.name+".shadowMap",Z.camera.updateProjectionMatrix()}s.setRenderTarget(Z.map),s.clear();const ot=Z.getViewportCount();for(let vt=0;vt<ot;vt++){const Gt=Z.getViewport(vt);l.set(a.x*Gt.x,a.y*Gt.y,a.x*Gt.z,a.y*Gt.w),q.viewport(l),Z.updateMatrices(ct,vt),i=Z.getFrustum(),w(D,U,Z.camera,ct,this.type)}Z.isPointLightShadow!==!0&&this.type===ui&&A(Z,U),Z.needsUpdate=!1}g=this.type,y.needsUpdate=!1,s.setRenderTarget(R,C,F)};function A(I,D){const U=t.update(S);_.defines.VSM_SAMPLES!==I.blurSamples&&(_.defines.VSM_SAMPLES=I.blurSamples,v.defines.VSM_SAMPLES=I.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new es(r.x,r.y)),_.uniforms.shadow_pass.value=I.map.texture,_.uniforms.resolution.value=I.mapSize,_.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(D,null,U,_,S,null),v.uniforms.shadow_pass.value=I.mapPass.texture,v.uniforms.resolution.value=I.mapSize,v.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(D,null,U,v,S,null)}function T(I,D,U,R){let C=null;const F=U.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(F!==void 0)C=F;else if(C=U.isPointLight===!0?u:h,s.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const q=C.uuid,j=D.uuid;let nt=d[q];nt===void 0&&(nt={},d[q]=nt);let at=nt[j];at===void 0&&(at=C.clone(),nt[j]=at,D.addEventListener("dispose",B)),C=at}if(C.visible=D.visible,C.wireframe=D.wireframe,R===ui?C.side=D.shadowSide!==null?D.shadowSide:D.side:C.side=D.shadowSide!==null?D.shadowSide:p[D.side],C.alphaMap=D.alphaMap,C.alphaTest=D.alphaTest,C.map=D.map,C.clipShadows=D.clipShadows,C.clippingPlanes=D.clippingPlanes,C.clipIntersection=D.clipIntersection,C.displacementMap=D.displacementMap,C.displacementScale=D.displacementScale,C.displacementBias=D.displacementBias,C.wireframeLinewidth=D.wireframeLinewidth,C.linewidth=D.linewidth,U.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const q=s.properties.get(C);q.light=U}return C}function w(I,D,U,R,C){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&C===ui)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,I.matrixWorld);const j=t.update(I),nt=I.material;if(Array.isArray(nt)){const at=j.groups;for(let tt=0,ct=at.length;tt<ct;tt++){const Z=at[tt],yt=nt[Z.materialIndex];if(yt&&yt.visible){const ot=T(I,yt,R,C);I.onBeforeShadow(s,I,D,U,j,ot,Z),s.renderBufferDirect(U,null,j,ot,I,Z),I.onAfterShadow(s,I,D,U,j,ot,Z)}}}else if(nt.visible){const at=T(I,nt,R,C);I.onBeforeShadow(s,I,D,U,j,at,null),s.renderBufferDirect(U,null,j,at,I,null),I.onAfterShadow(s,I,D,U,j,at,null)}}const q=I.children;for(let j=0,nt=q.length;j<nt;j++)w(q[j],D,U,R,C)}function B(I){I.target.removeEventListener("dispose",B);for(const U in d){const R=d[U],C=I.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}const rx={[nl]:il,[sl]:al,[rl]:ll,[Fs]:ol,[il]:nl,[al]:sl,[ll]:rl,[ol]:Fs};function ox(s,t){function e(){let k=!1;const Mt=new Be;let et=null;const lt=new Be(0,0,0,0);return{setMask:function(bt){et!==bt&&!k&&(s.colorMask(bt,bt,bt,bt),et=bt)},setLocked:function(bt){k=bt},setClear:function(bt,Et,ee,Ne,Ke){Ke===!0&&(bt*=Ne,Et*=Ne,ee*=Ne),Mt.set(bt,Et,ee,Ne),lt.equals(Mt)===!1&&(s.clearColor(bt,Et,ee,Ne),lt.copy(Mt))},reset:function(){k=!1,et=null,lt.set(-1,0,0,0)}}}function i(){let k=!1,Mt=!1,et=null,lt=null,bt=null;return{setReversed:function(Et){if(Mt!==Et){const ee=t.get("EXT_clip_control");Mt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);const Ne=bt;bt=null,this.setClear(Ne)}Mt=Et},getReversed:function(){return Mt},setTest:function(Et){Et?gt(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(Et){et!==Et&&!k&&(s.depthMask(Et),et=Et)},setFunc:function(Et){if(Mt&&(Et=rx[Et]),lt!==Et){switch(Et){case nl:s.depthFunc(s.NEVER);break;case il:s.depthFunc(s.ALWAYS);break;case sl:s.depthFunc(s.LESS);break;case Fs:s.depthFunc(s.LEQUAL);break;case rl:s.depthFunc(s.EQUAL);break;case ol:s.depthFunc(s.GEQUAL);break;case al:s.depthFunc(s.GREATER);break;case ll:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=Et}},setLocked:function(Et){k=Et},setClear:function(Et){bt!==Et&&(Mt&&(Et=1-Et),s.clearDepth(Et),bt=Et)},reset:function(){k=!1,et=null,lt=null,bt=null,Mt=!1}}}function r(){let k=!1,Mt=null,et=null,lt=null,bt=null,Et=null,ee=null,Ne=null,Ke=null;return{setTest:function(ye){k||(ye?gt(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(ye){Mt!==ye&&!k&&(s.stencilMask(ye),Mt=ye)},setFunc:function(ye,fn,Dn){(et!==ye||lt!==fn||bt!==Dn)&&(s.stencilFunc(ye,fn,Dn),et=ye,lt=fn,bt=Dn)},setOp:function(ye,fn,Dn){(Et!==ye||ee!==fn||Ne!==Dn)&&(s.stencilOp(ye,fn,Dn),Et=ye,ee=fn,Ne=Dn)},setLocked:function(ye){k=ye},setClear:function(ye){Ke!==ye&&(s.clearStencil(ye),Ke=ye)},reset:function(){k=!1,Mt=null,et=null,lt=null,bt=null,Et=null,ee=null,Ne=null,Ke=null}}}const a=new e,l=new i,h=new r,u=new WeakMap,d=new WeakMap;let m={},p={},_=new WeakMap,v=[],M=null,S=!1,y=null,g=null,A=null,T=null,w=null,B=null,I=null,D=new he(0,0,0),U=0,R=!1,C=null,F=null,q=null,j=null,nt=null;const at=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,ct=0;const Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(Z)[1]),tt=ct>=1):Z.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),tt=ct>=2);let yt=null,ot={};const vt=s.getParameter(s.SCISSOR_BOX),Gt=s.getParameter(s.VIEWPORT),jt=new Be().fromArray(vt),Q=new Be().fromArray(Gt);function st(k,Mt,et,lt){const bt=new Uint8Array(4),Et=s.createTexture();s.bindTexture(k,Et),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ee=0;ee<et;ee++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(Mt,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D(Mt+ee,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return Et}const ft={};ft[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),ft[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ft[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),gt(s.DEPTH_TEST),l.setFunc(Fs),oe(!1),se(lh),gt(s.CULL_FACE),G(Pi);function gt(k){m[k]!==!0&&(s.enable(k),m[k]=!0)}function Ut(k){m[k]!==!1&&(s.disable(k),m[k]=!1)}function Yt(k,Mt){return p[k]!==Mt?(s.bindFramebuffer(k,Mt),p[k]=Mt,k===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=Mt),k===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=Mt),!0):!1}function $t(k,Mt){let et=v,lt=!1;if(k){et=_.get(Mt),et===void 0&&(et=[],_.set(Mt,et));const bt=k.textures;if(et.length!==bt.length||et[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,ee=bt.length;Et<ee;Et++)et[Et]=s.COLOR_ATTACHMENT0+Et;et.length=bt.length,lt=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,lt=!0);lt&&s.drawBuffers(et)}function Me(k){return M!==k?(s.useProgram(k),M=k,!0):!1}const Qt={[ji]:s.FUNC_ADD,[ap]:s.FUNC_SUBTRACT,[lp]:s.FUNC_REVERSE_SUBTRACT};Qt[cp]=s.MIN,Qt[hp]=s.MAX;const we={[up]:s.ZERO,[dp]:s.ONE,[fp]:s.SRC_COLOR,[tl]:s.SRC_ALPHA,[xp]:s.SRC_ALPHA_SATURATE,[gp]:s.DST_COLOR,[mp]:s.DST_ALPHA,[pp]:s.ONE_MINUS_SRC_COLOR,[el]:s.ONE_MINUS_SRC_ALPHA,[vp]:s.ONE_MINUS_DST_COLOR,[_p]:s.ONE_MINUS_DST_ALPHA,[yp]:s.CONSTANT_COLOR,[Mp]:s.ONE_MINUS_CONSTANT_COLOR,[Sp]:s.CONSTANT_ALPHA,[wp]:s.ONE_MINUS_CONSTANT_ALPHA};function G(k,Mt,et,lt,bt,Et,ee,Ne,Ke,ye){if(k===Pi){S===!0&&(Ut(s.BLEND),S=!1);return}if(S===!1&&(gt(s.BLEND),S=!0),k!==op){if(k!==y||ye!==R){if((g!==ji||w!==ji)&&(s.blendEquation(s.FUNC_ADD),g=ji,w=ji),ye)switch(k){case Ds:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ch:s.blendFunc(s.ONE,s.ONE);break;case hh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case uh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ch:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case hh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case uh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}A=null,T=null,B=null,I=null,D.set(0,0,0),U=0,y=k,R=ye}return}bt=bt||Mt,Et=Et||et,ee=ee||lt,(Mt!==g||bt!==w)&&(s.blendEquationSeparate(Qt[Mt],Qt[bt]),g=Mt,w=bt),(et!==A||lt!==T||Et!==B||ee!==I)&&(s.blendFuncSeparate(we[et],we[lt],we[Et],we[ee]),A=et,T=lt,B=Et,I=ee),(Ne.equals(D)===!1||Ke!==U)&&(s.blendColor(Ne.r,Ne.g,Ne.b,Ke),D.copy(Ne),U=Ke),y=k,R=!1}function je(k,Mt){k.side===Oe?Ut(s.CULL_FACE):gt(s.CULL_FACE);let et=k.side===vn;Mt&&(et=!et),oe(et),k.blending===Ds&&k.transparent===!1?G(Pi):G(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),l.setFunc(k.depthFunc),l.setTest(k.depthTest),l.setMask(k.depthWrite),a.setMask(k.colorWrite);const lt=k.stencilWrite;h.setTest(lt),lt&&(h.setMask(k.stencilWriteMask),h.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),h.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),xe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function oe(k){C!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),C=k)}function se(k){k!==sp?(gt(s.CULL_FACE),k!==F&&(k===lh?s.cullFace(s.BACK):k===rp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),F=k}function kt(k){k!==q&&(tt&&s.lineWidth(k),q=k)}function xe(k,Mt,et){k?(gt(s.POLYGON_OFFSET_FILL),(j!==Mt||nt!==et)&&(s.polygonOffset(Mt,et),j=Mt,nt=et)):Ut(s.POLYGON_OFFSET_FILL)}function Ht(k){k?gt(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function N(k){k===void 0&&(k=s.TEXTURE0+at-1),yt!==k&&(s.activeTexture(k),yt=k)}function b(k,Mt,et){et===void 0&&(yt===null?et=s.TEXTURE0+at-1:et=yt);let lt=ot[et];lt===void 0&&(lt={type:void 0,texture:void 0},ot[et]=lt),(lt.type!==k||lt.texture!==Mt)&&(yt!==et&&(s.activeTexture(et),yt=et),s.bindTexture(k,Mt||ft[k]),lt.type=k,lt.texture=Mt)}function Y(){const k=ot[yt];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function rt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Zt(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(k){jt.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),jt.copy(k))}function Lt(k){Q.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Q.copy(k))}function me(k,Mt){let et=d.get(Mt);et===void 0&&(et=new WeakMap,d.set(Mt,et));let lt=et.get(k);lt===void 0&&(lt=s.getUniformBlockIndex(Mt,k.name),et.set(k,lt))}function Kt(k,Mt){const lt=d.get(Mt).get(k);u.get(Mt)!==lt&&(s.uniformBlockBinding(Mt,lt,k.__bindingPointIndex),u.set(Mt,lt))}function be(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),l.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},yt=null,ot={},p={},_=new WeakMap,v=[],M=null,S=!1,y=null,g=null,A=null,T=null,w=null,B=null,I=null,D=new he(0,0,0),U=0,R=!1,C=null,F=null,q=null,j=null,nt=null,jt.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:gt,disable:Ut,bindFramebuffer:Yt,drawBuffers:$t,useProgram:Me,setBlending:G,setMaterial:je,setFlipSided:oe,setCullFace:se,setLineWidth:kt,setPolygonOffset:xe,setScissorTest:Ht,activeTexture:N,bindTexture:b,unbindTexture:Y,compressedTexImage2D:rt,compressedTexImage3D:dt,texImage2D:It,texImage3D:Zt,updateUBOMapping:me,uniformBlockBinding:Kt,texStorage2D:pe,texStorage3D:_t,texSubImage2D:it,texSubImage3D:zt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Rt,scissor:Xt,viewport:Lt,reset:be}}function ou(s,t,e,i){const r=ax(i);switch(e){case Wu:return s*t;case Xu:return s*t;case qu:return s*t*2;case $l:return s*t/r.components*r.byteLength;case Ql:return s*t/r.components*r.byteLength;case Yu:return s*t*2/r.components*r.byteLength;case tc:return s*t*2/r.components*r.byteLength;case Zu:return s*t*3/r.components*r.byteLength;case kn:return s*t*4/r.components*r.byteLength;case ec:return s*t*4/r.components*r.byteLength;case bo:case Ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Co:case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fl:case ml:return Math.max(s,16)*Math.max(t,8)/4;case dl:case pl:return Math.max(s,8)*Math.max(t,8)/2;case _l:case gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Dl:case Nl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ju:case Ul:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ol:case Fl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ax(s){switch(s){case mi:case Hu:return{byteLength:1,components:1};case br:case Gu:case Dr:return{byteLength:2,components:1};case Kl:case Jl:return{byteLength:2,components:4};case ts:case jl:case Jn:return{byteLength:4,components:1};case Vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function lx(s,t,e,i,r,a,l){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Pt,m=new WeakMap;let p;const _=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(N,b){return v?new OffscreenCanvas(N,b):Do("canvas")}function S(N,b,Y){let rt=1;const dt=Ht(N);if((dt.width>Y||dt.height>Y)&&(rt=Y/Math.max(dt.width,dt.height)),rt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const it=Math.floor(rt*dt.width),zt=Math.floor(rt*dt.height);p===void 0&&(p=M(it,zt));const wt=b?M(it,zt):p;return wt.width=it,wt.height=zt,wt.getContext("2d").drawImage(N,0,0,it,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+it+"x"+zt+")."),wt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),N;return N}function y(N){return N.generateMipmaps}function g(N){s.generateMipmap(N)}function A(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(N,b,Y,rt,dt=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let it=b;if(b===s.RED&&(Y===s.FLOAT&&(it=s.R32F),Y===s.HALF_FLOAT&&(it=s.R16F),Y===s.UNSIGNED_BYTE&&(it=s.R8)),b===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(it=s.R8UI),Y===s.UNSIGNED_SHORT&&(it=s.R16UI),Y===s.UNSIGNED_INT&&(it=s.R32UI),Y===s.BYTE&&(it=s.R8I),Y===s.SHORT&&(it=s.R16I),Y===s.INT&&(it=s.R32I)),b===s.RG&&(Y===s.FLOAT&&(it=s.RG32F),Y===s.HALF_FLOAT&&(it=s.RG16F),Y===s.UNSIGNED_BYTE&&(it=s.RG8)),b===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(it=s.RG8UI),Y===s.UNSIGNED_SHORT&&(it=s.RG16UI),Y===s.UNSIGNED_INT&&(it=s.RG32UI),Y===s.BYTE&&(it=s.RG8I),Y===s.SHORT&&(it=s.RG16I),Y===s.INT&&(it=s.RG32I)),b===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(it=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(it=s.RGB16UI),Y===s.UNSIGNED_INT&&(it=s.RGB32UI),Y===s.BYTE&&(it=s.RGB8I),Y===s.SHORT&&(it=s.RGB16I),Y===s.INT&&(it=s.RGB32I)),b===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),Y===s.UNSIGNED_INT&&(it=s.RGBA32UI),Y===s.BYTE&&(it=s.RGBA8I),Y===s.SHORT&&(it=s.RGBA16I),Y===s.INT&&(it=s.RGBA32I)),b===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),b===s.RGBA){const zt=dt?Ho:ve.getTransfer(rt);Y===s.FLOAT&&(it=s.RGBA32F),Y===s.HALF_FLOAT&&(it=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(it=zt===Ce?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function w(N,b){let Y;return N?b===null||b===ts||b===Hs?Y=s.DEPTH24_STENCIL8:b===Jn?Y=s.DEPTH32F_STENCIL8:b===br&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ts||b===Hs?Y=s.DEPTH_COMPONENT24:b===Jn?Y=s.DEPTH_COMPONENT32F:b===br&&(Y=s.DEPTH_COMPONENT16),Y}function B(N,b){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==an&&N.minFilter!==Kn?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function I(N){const b=N.target;b.removeEventListener("dispose",I),U(b),b.isVideoTexture&&m.delete(b)}function D(N){const b=N.target;b.removeEventListener("dispose",D),C(b)}function U(N){const b=i.get(N);if(b.__webglInit===void 0)return;const Y=N.source,rt=_.get(Y);if(rt){const dt=rt[b.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&R(N),Object.keys(rt).length===0&&_.delete(Y)}i.remove(N)}function R(N){const b=i.get(N);s.deleteTexture(b.__webglTexture);const Y=N.source,rt=_.get(Y);delete rt[b.__cacheKey],l.memory.textures--}function C(N){const b=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(b.__webglFramebuffer[rt]))for(let dt=0;dt<b.__webglFramebuffer[rt].length;dt++)s.deleteFramebuffer(b.__webglFramebuffer[rt][dt]);else s.deleteFramebuffer(b.__webglFramebuffer[rt]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[rt])}else{if(Array.isArray(b.__webglFramebuffer))for(let rt=0;rt<b.__webglFramebuffer.length;rt++)s.deleteFramebuffer(b.__webglFramebuffer[rt]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let rt=0;rt<b.__webglColorRenderbuffer.length;rt++)b.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[rt]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Y=N.textures;for(let rt=0,dt=Y.length;rt<dt;rt++){const it=i.get(Y[rt]);it.__webglTexture&&(s.deleteTexture(it.__webglTexture),l.memory.textures--),i.remove(Y[rt])}i.remove(N)}let F=0;function q(){F=0}function j(){const N=F;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),F+=1,N}function nt(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function at(N,b){const Y=i.get(N);if(N.isVideoTexture&&kt(N),N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){const rt=N.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Y,N,b);return}}e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+b)}function tt(N,b){const Y=i.get(N);if(N.version>0&&Y.__version!==N.version){Q(Y,N,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+b)}function ct(N,b){const Y=i.get(N);if(N.version>0&&Y.__version!==N.version){Q(Y,N,b);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+b)}function Z(N,b){const Y=i.get(N);if(N.version>0&&Y.__version!==N.version){st(Y,N,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+b)}const yt={[ks]:s.REPEAT,[Ji]:s.CLAMP_TO_EDGE,[ul]:s.MIRRORED_REPEAT},ot={[an]:s.NEAREST,[Dp]:s.NEAREST_MIPMAP_NEAREST,[Qr]:s.NEAREST_MIPMAP_LINEAR,[Kn]:s.LINEAR,[va]:s.LINEAR_MIPMAP_NEAREST,[$i]:s.LINEAR_MIPMAP_LINEAR},vt={[Fp]:s.NEVER,[Vp]:s.ALWAYS,[zp]:s.LESS,[Ku]:s.LEQUAL,[Bp]:s.EQUAL,[Gp]:s.GEQUAL,[kp]:s.GREATER,[Hp]:s.NOTEQUAL};function Gt(N,b){if(b.type===Jn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Kn||b.magFilter===va||b.magFilter===Qr||b.magFilter===$i||b.minFilter===Kn||b.minFilter===va||b.minFilter===Qr||b.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,yt[b.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,yt[b.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,yt[b.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,ot[b.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,ot[b.minFilter]),b.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,vt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===an||b.minFilter!==Qr&&b.minFilter!==$i||b.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function jt(N,b){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",I));const rt=b.source;let dt=_.get(rt);dt===void 0&&(dt={},_.set(rt,dt));const it=nt(b);if(it!==N.__cacheKey){dt[it]===void 0&&(dt[it]={texture:s.createTexture(),usedTimes:0},l.memory.textures++,Y=!0),dt[it].usedTimes++;const zt=dt[N.__cacheKey];zt!==void 0&&(dt[N.__cacheKey].usedTimes--,zt.usedTimes===0&&R(b)),N.__cacheKey=it,N.__webglTexture=dt[it].texture}return Y}function Q(N,b,Y){let rt=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(rt=s.TEXTURE_3D);const dt=jt(N,b),it=b.source;e.bindTexture(rt,N.__webglTexture,s.TEXTURE0+Y);const zt=i.get(it);if(it.version!==zt.__version||dt===!0){e.activeTexture(s.TEXTURE0+Y);const wt=ve.getPrimaries(ve.workingColorSpace),Rt=b.colorSpace===Ai?null:ve.getPrimaries(b.colorSpace),pe=b.colorSpace===Ai||wt===Rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let _t=S(b.image,!1,r.maxTextureSize);_t=xe(b,_t);const It=a.convert(b.format,b.colorSpace),Zt=a.convert(b.type);let Xt=T(b.internalFormat,It,Zt,b.colorSpace,b.isVideoTexture);Gt(rt,b);let Lt;const me=b.mipmaps,Kt=b.isVideoTexture!==!0,be=zt.__version===void 0||dt===!0,k=it.dataReady,Mt=B(b,_t);if(b.isDepthTexture)Xt=w(b.format===Gs,b.type),be&&(Kt?e.texStorage2D(s.TEXTURE_2D,1,Xt,_t.width,_t.height):e.texImage2D(s.TEXTURE_2D,0,Xt,_t.width,_t.height,0,It,Zt,null));else if(b.isDataTexture)if(me.length>0){Kt&&be&&e.texStorage2D(s.TEXTURE_2D,Mt,Xt,me[0].width,me[0].height);for(let et=0,lt=me.length;et<lt;et++)Lt=me[et],Kt?k&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,Lt.width,Lt.height,It,Zt,Lt.data):e.texImage2D(s.TEXTURE_2D,et,Xt,Lt.width,Lt.height,0,It,Zt,Lt.data);b.generateMipmaps=!1}else Kt?(be&&e.texStorage2D(s.TEXTURE_2D,Mt,Xt,_t.width,_t.height),k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t.width,_t.height,It,Zt,_t.data)):e.texImage2D(s.TEXTURE_2D,0,Xt,_t.width,_t.height,0,It,Zt,_t.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Kt&&be&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,Xt,me[0].width,me[0].height,_t.depth);for(let et=0,lt=me.length;et<lt;et++)if(Lt=me[et],b.format!==kn)if(It!==null)if(Kt){if(k)if(b.layerUpdates.size>0){const bt=ou(Lt.width,Lt.height,b.format,b.type);for(const Et of b.layerUpdates){const ee=Lt.data.subarray(Et*bt/Lt.data.BYTES_PER_ELEMENT,(Et+1)*bt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,Et,Lt.width,Lt.height,1,It,ee)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,Lt.width,Lt.height,_t.depth,It,Lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,et,Xt,Lt.width,Lt.height,_t.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,Lt.width,Lt.height,_t.depth,It,Zt,Lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,et,Xt,Lt.width,Lt.height,_t.depth,0,It,Zt,Lt.data)}else{Kt&&be&&e.texStorage2D(s.TEXTURE_2D,Mt,Xt,me[0].width,me[0].height);for(let et=0,lt=me.length;et<lt;et++)Lt=me[et],b.format!==kn?It!==null?Kt?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,et,0,0,Lt.width,Lt.height,It,Lt.data):e.compressedTexImage2D(s.TEXTURE_2D,et,Xt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?k&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,Lt.width,Lt.height,It,Zt,Lt.data):e.texImage2D(s.TEXTURE_2D,et,Xt,Lt.width,Lt.height,0,It,Zt,Lt.data)}else if(b.isDataArrayTexture)if(Kt){if(be&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,Xt,_t.width,_t.height,_t.depth),k)if(b.layerUpdates.size>0){const et=ou(_t.width,_t.height,b.format,b.type);for(const lt of b.layerUpdates){const bt=_t.data.subarray(lt*et/_t.data.BYTES_PER_ELEMENT,(lt+1)*et/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,lt,_t.width,_t.height,1,It,Zt,bt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,It,Zt,_t.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Xt,_t.width,_t.height,_t.depth,0,It,Zt,_t.data);else if(b.isData3DTexture)Kt?(be&&e.texStorage3D(s.TEXTURE_3D,Mt,Xt,_t.width,_t.height,_t.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,It,Zt,_t.data)):e.texImage3D(s.TEXTURE_3D,0,Xt,_t.width,_t.height,_t.depth,0,It,Zt,_t.data);else if(b.isFramebufferTexture){if(be)if(Kt)e.texStorage2D(s.TEXTURE_2D,Mt,Xt,_t.width,_t.height);else{let et=_t.width,lt=_t.height;for(let bt=0;bt<Mt;bt++)e.texImage2D(s.TEXTURE_2D,bt,Xt,et,lt,0,It,Zt,null),et>>=1,lt>>=1}}else if(me.length>0){if(Kt&&be){const et=Ht(me[0]);e.texStorage2D(s.TEXTURE_2D,Mt,Xt,et.width,et.height)}for(let et=0,lt=me.length;et<lt;et++)Lt=me[et],Kt?k&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,It,Zt,Lt):e.texImage2D(s.TEXTURE_2D,et,Xt,It,Zt,Lt);b.generateMipmaps=!1}else if(Kt){if(be){const et=Ht(_t);e.texStorage2D(s.TEXTURE_2D,Mt,Xt,et.width,et.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,It,Zt,_t)}else e.texImage2D(s.TEXTURE_2D,0,Xt,It,Zt,_t);y(b)&&g(rt),zt.__version=it.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function st(N,b,Y){if(b.image.length!==6)return;const rt=jt(N,b),dt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+Y);const it=i.get(dt);if(dt.version!==it.__version||rt===!0){e.activeTexture(s.TEXTURE0+Y);const zt=ve.getPrimaries(ve.workingColorSpace),wt=b.colorSpace===Ai?null:ve.getPrimaries(b.colorSpace),Rt=b.colorSpace===Ai||zt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const pe=b.isCompressedTexture||b.image[0].isCompressedTexture,_t=b.image[0]&&b.image[0].isDataTexture,It=[];for(let lt=0;lt<6;lt++)!pe&&!_t?It[lt]=S(b.image[lt],!0,r.maxCubemapSize):It[lt]=_t?b.image[lt].image:b.image[lt],It[lt]=xe(b,It[lt]);const Zt=It[0],Xt=a.convert(b.format,b.colorSpace),Lt=a.convert(b.type),me=T(b.internalFormat,Xt,Lt,b.colorSpace),Kt=b.isVideoTexture!==!0,be=it.__version===void 0||rt===!0,k=dt.dataReady;let Mt=B(b,Zt);Gt(s.TEXTURE_CUBE_MAP,b);let et;if(pe){Kt&&be&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,me,Zt.width,Zt.height);for(let lt=0;lt<6;lt++){et=It[lt].mipmaps;for(let bt=0;bt<et.length;bt++){const Et=et[bt];b.format!==kn?Xt!==null?Kt?k&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt,0,0,Et.width,Et.height,Xt,Et.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt,me,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt,0,0,Et.width,Et.height,Xt,Lt,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt,me,Et.width,Et.height,0,Xt,Lt,Et.data)}}}else{if(et=b.mipmaps,Kt&&be){et.length>0&&Mt++;const lt=Ht(It[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,me,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(_t){Kt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,It[lt].width,It[lt].height,Xt,Lt,It[lt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,me,It[lt].width,It[lt].height,0,Xt,Lt,It[lt].data);for(let bt=0;bt<et.length;bt++){const ee=et[bt].image[lt].image;Kt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt+1,0,0,ee.width,ee.height,Xt,Lt,ee.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt+1,me,ee.width,ee.height,0,Xt,Lt,ee.data)}}else{Kt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Xt,Lt,It[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,me,Xt,Lt,It[lt]);for(let bt=0;bt<et.length;bt++){const Et=et[bt];Kt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt+1,0,0,Xt,Lt,Et.image[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,bt+1,me,Xt,Lt,Et.image[lt])}}}y(b)&&g(s.TEXTURE_CUBE_MAP),it.__version=dt.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function ft(N,b,Y,rt,dt,it){const zt=a.convert(Y.format,Y.colorSpace),wt=a.convert(Y.type),Rt=T(Y.internalFormat,zt,wt,Y.colorSpace),pe=i.get(b),_t=i.get(Y);if(_t.__renderTarget=b,!pe.__hasExternalTextures){const It=Math.max(1,b.width>>it),Zt=Math.max(1,b.height>>it);dt===s.TEXTURE_3D||dt===s.TEXTURE_2D_ARRAY?e.texImage3D(dt,it,Rt,It,Zt,b.depth,0,zt,wt,null):e.texImage2D(dt,it,Rt,It,Zt,0,zt,wt,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),se(b)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,dt,_t.__webglTexture,0,oe(b)):(dt===s.TEXTURE_2D||dt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,dt,_t.__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function gt(N,b,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,N),b.depthBuffer){const rt=b.depthTexture,dt=rt&&rt.isDepthTexture?rt.type:null,it=w(b.stencilBuffer,dt),zt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=oe(b);se(b)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt,it,b.width,b.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,it,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,it,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,zt,s.RENDERBUFFER,N)}else{const rt=b.textures;for(let dt=0;dt<rt.length;dt++){const it=rt[dt],zt=a.convert(it.format,it.colorSpace),wt=a.convert(it.type),Rt=T(it.internalFormat,zt,wt,it.colorSpace),pe=oe(b);Y&&se(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe,Rt,b.width,b.height):se(b)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe,Rt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Rt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(N,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const rt=i.get(b.depthTexture);rt.__renderTarget=b,(!rt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),at(b.depthTexture,0);const dt=rt.__webglTexture,it=oe(b);if(b.depthTexture.format===Ns)se(b)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,dt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,dt,0);else if(b.depthTexture.format===Gs)se(b)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,dt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function Yt(N){const b=i.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const rt=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),rt){const dt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,rt.removeEventListener("dispose",dt)};rt.addEventListener("dispose",dt),b.__depthDisposeCallback=dt}b.__boundDepthTexture=rt}if(N.depthTexture&&!b.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Ut(b.__webglFramebuffer,N)}else if(Y){b.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[rt]),b.__webglDepthbuffer[rt]===void 0)b.__webglDepthbuffer[rt]=s.createRenderbuffer(),gt(b.__webglDepthbuffer[rt],N,!1);else{const dt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,it)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),gt(b.__webglDepthbuffer,N,!1);else{const rt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function $t(N,b,Y){const rt=i.get(N);b!==void 0&&ft(rt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Yt(N)}function Me(N){const b=N.texture,Y=i.get(N),rt=i.get(b);N.addEventListener("dispose",D);const dt=N.textures,it=N.isWebGLCubeRenderTarget===!0,zt=dt.length>1;if(zt||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=b.version,l.memory.textures++),it){Y.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer[wt]=[];for(let Rt=0;Rt<b.mipmaps.length;Rt++)Y.__webglFramebuffer[wt][Rt]=s.createFramebuffer()}else Y.__webglFramebuffer[wt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let wt=0;wt<b.mipmaps.length;wt++)Y.__webglFramebuffer[wt]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(zt)for(let wt=0,Rt=dt.length;wt<Rt;wt++){const pe=i.get(dt[wt]);pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture(),l.memory.textures++)}if(N.samples>0&&se(N)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let wt=0;wt<dt.length;wt++){const Rt=dt[wt];Y.__webglColorRenderbuffer[wt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[wt]);const pe=a.convert(Rt.format,Rt.colorSpace),_t=a.convert(Rt.type),It=T(Rt.internalFormat,pe,_t,Rt.colorSpace,N.isXRRenderTarget===!0),Zt=oe(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,It,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,Y.__webglColorRenderbuffer[wt])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),gt(Y.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),Gt(s.TEXTURE_CUBE_MAP,b);for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Rt=0;Rt<b.mipmaps.length;Rt++)ft(Y.__webglFramebuffer[wt][Rt],N,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Rt);else ft(Y.__webglFramebuffer[wt],N,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);y(b)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let wt=0,Rt=dt.length;wt<Rt;wt++){const pe=dt[wt],_t=i.get(pe);e.bindTexture(s.TEXTURE_2D,_t.__webglTexture),Gt(s.TEXTURE_2D,pe),ft(Y.__webglFramebuffer,N,pe,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,0),y(pe)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let wt=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(wt=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(wt,rt.__webglTexture),Gt(wt,b),b.mipmaps&&b.mipmaps.length>0)for(let Rt=0;Rt<b.mipmaps.length;Rt++)ft(Y.__webglFramebuffer[Rt],N,b,s.COLOR_ATTACHMENT0,wt,Rt);else ft(Y.__webglFramebuffer,N,b,s.COLOR_ATTACHMENT0,wt,0);y(b)&&g(wt),e.unbindTexture()}N.depthBuffer&&Yt(N)}function Qt(N){const b=N.textures;for(let Y=0,rt=b.length;Y<rt;Y++){const dt=b[Y];if(y(dt)){const it=A(N),zt=i.get(dt).__webglTexture;e.bindTexture(it,zt),g(it),e.unbindTexture()}}}const we=[],G=[];function je(N){if(N.samples>0){if(se(N)===!1){const b=N.textures,Y=N.width,rt=N.height;let dt=s.COLOR_BUFFER_BIT;const it=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,zt=i.get(N),wt=b.length>1;if(wt)for(let Rt=0;Rt<b.length;Rt++)e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Rt=0;Rt<b.length;Rt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(dt|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(dt|=s.STENCIL_BUFFER_BIT)),wt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,zt.__webglColorRenderbuffer[Rt]);const pe=i.get(b[Rt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,pe,0)}s.blitFramebuffer(0,0,Y,rt,0,0,Y,rt,dt,s.NEAREST),u===!0&&(we.length=0,G.length=0,we.push(s.COLOR_ATTACHMENT0+Rt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(we.push(it),G.push(it),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,G)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),wt)for(let Rt=0;Rt<b.length;Rt++){e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,zt.__webglColorRenderbuffer[Rt]);const pe=i.get(b[Rt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,pe,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&u){const b=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function oe(N){return Math.min(r.maxSamples,N.samples)}function se(N){const b=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function kt(N){const b=l.render.frame;m.get(N)!==b&&(m.set(N,b),N.update())}function xe(N,b){const Y=N.colorSpace,rt=N.format,dt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==Ws&&Y!==Ai&&(ve.getTransfer(Y)===Ce?(rt!==kn||dt!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),b}function Ht(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(d.width=N.naturalWidth||N.width,d.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(d.width=N.displayWidth,d.height=N.displayHeight):(d.width=N.width,d.height=N.height),d}this.allocateTextureUnit=j,this.resetTextureUnits=q,this.setTexture2D=at,this.setTexture2DArray=tt,this.setTexture3D=ct,this.setTextureCube=Z,this.rebindTextures=$t,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=se}function cx(s,t){function e(i,r=Ai){let a;const l=ve.getTransfer(r);if(i===mi)return s.UNSIGNED_BYTE;if(i===Kl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Jl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Vu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Hu)return s.BYTE;if(i===Gu)return s.SHORT;if(i===br)return s.UNSIGNED_SHORT;if(i===jl)return s.INT;if(i===ts)return s.UNSIGNED_INT;if(i===Jn)return s.FLOAT;if(i===Dr)return s.HALF_FLOAT;if(i===Wu)return s.ALPHA;if(i===Zu)return s.RGB;if(i===kn)return s.RGBA;if(i===Xu)return s.LUMINANCE;if(i===qu)return s.LUMINANCE_ALPHA;if(i===Ns)return s.DEPTH_COMPONENT;if(i===Gs)return s.DEPTH_STENCIL;if(i===$l)return s.RED;if(i===Ql)return s.RED_INTEGER;if(i===Yu)return s.RG;if(i===tc)return s.RG_INTEGER;if(i===ec)return s.RGBA_INTEGER;if(i===bo||i===Ao||i===Co||i===Po)if(l===Ce)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===bo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Co)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Po)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===bo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ao)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Co)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Po)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dl||i===fl||i===pl||i===ml)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===dl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ml)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_l||i===gl||i===vl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===_l||i===gl)return l===Ce?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===vl)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xl||i===yl||i===Ml||i===Sl||i===wl||i===El||i===Tl||i===bl||i===Al||i===Cl||i===Pl||i===Rl||i===Ll||i===Il)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===xl)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yl)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ml)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sl)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wl)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===El)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tl)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bl)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Al)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cl)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pl)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ll)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ro||i===Dl||i===Nl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Ro)return l===Ce?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ju||i===Ul||i===Ol||i===Fl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ro)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ol)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class hx extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Se extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ux={type:"move"};class Xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,a=null,l=null;const h=this._targetRay,u=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){l=!0;for(const S of t.hand.values()){const y=e.getJointPose(S,i),g=this._getHandJoint(d,S);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}const m=d.joints["index-finger-tip"],p=d.joints["thumb-tip"],_=m.position.distanceTo(p.position),v=.02,M=.005;d.inputState.pinching&&_>v+M?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&_<=v-M&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1));h!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(ux)))}return h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Se;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class px{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const r=new dn,a=t.properties.get(r);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ii({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new z(new ke(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mx extends Zs{constructor(t,e){super();const i=this;let r=null,a=1,l=null,h="local-floor",u=1,d=null,m=null,p=null,_=null,v=null,M=null;const S=new px,y=e.getContextAttributes();let g=null,A=null;const T=[],w=[],B=new Pt;let I=null;const D=new An;D.viewport=new Be;const U=new An;U.viewport=new Be;const R=[D,U],C=new hx;let F=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let st=T[Q];return st===void 0&&(st=new Xa,T[Q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Q){let st=T[Q];return st===void 0&&(st=new Xa,T[Q]=st),st.getGripSpace()},this.getHand=function(Q){let st=T[Q];return st===void 0&&(st=new Xa,T[Q]=st),st.getHandSpace()};function j(Q){const st=w.indexOf(Q.inputSource);if(st===-1)return;const ft=T[st];ft!==void 0&&(ft.update(Q.inputSource,Q.frame,d||l),ft.dispatchEvent({type:Q.type,data:Q.inputSource}))}function nt(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",nt),r.removeEventListener("inputsourceschange",at);for(let Q=0;Q<T.length;Q++){const st=w[Q];st!==null&&(w[Q]=null,T[Q].disconnect(st))}F=null,q=null,S.reset(),t.setRenderTarget(g),v=null,_=null,p=null,r=null,A=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){h=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(Q){d=Q},this.getBaseLayer=function(){return _!==null?_:v},this.getBinding=function(){return p},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(g=t.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",nt),r.addEventListener("inputsourceschange",at),y.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(B),r.renderState.layers===void 0){const st={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(r,e,st),r.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),A=new es(v.framebufferWidth,v.framebufferHeight,{format:kn,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let st=null,ft=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=y.stencil?Gs:Ns,ft=y.stencil?Hs:ts);const Ut={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:a};p=new XRWebGLBinding(r,e),_=p.createProjectionLayer(Ut),r.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),A=new es(_.textureWidth,_.textureHeight,{format:kn,type:mi,depthTexture:new cd(_.textureWidth,_.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(u),d=null,l=await r.requestReferenceSpace(h),jt.setContext(r),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function at(Q){for(let st=0;st<Q.removed.length;st++){const ft=Q.removed[st],gt=w.indexOf(ft);gt>=0&&(w[gt]=null,T[gt].disconnect(ft))}for(let st=0;st<Q.added.length;st++){const ft=Q.added[st];let gt=w.indexOf(ft);if(gt===-1){for(let Yt=0;Yt<T.length;Yt++)if(Yt>=w.length){w.push(ft),gt=Yt;break}else if(w[Yt]===null){w[Yt]=ft,gt=Yt;break}if(gt===-1)break}const Ut=T[gt];Ut&&Ut.connect(ft)}}const tt=new H,ct=new H;function Z(Q,st,ft){tt.setFromMatrixPosition(st.matrixWorld),ct.setFromMatrixPosition(ft.matrixWorld);const gt=tt.distanceTo(ct),Ut=st.projectionMatrix.elements,Yt=ft.projectionMatrix.elements,$t=Ut[14]/(Ut[10]-1),Me=Ut[14]/(Ut[10]+1),Qt=(Ut[9]+1)/Ut[5],we=(Ut[9]-1)/Ut[5],G=(Ut[8]-1)/Ut[0],je=(Yt[8]+1)/Yt[0],oe=$t*G,se=$t*je,kt=gt/(-G+je),xe=kt*-G;if(st.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(xe),Q.translateZ(kt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ut[10]===-1)Q.projectionMatrix.copy(st.projectionMatrix),Q.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Ht=$t+kt,N=Me+kt,b=oe-xe,Y=se+(gt-xe),rt=Qt*Me/N*Ht,dt=we*Me/N*Ht;Q.projectionMatrix.makePerspective(b,Y,rt,dt,Ht,N),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function yt(Q,st){st===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(st.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let st=Q.near,ft=Q.far;S.texture!==null&&(S.depthNear>0&&(st=S.depthNear),S.depthFar>0&&(ft=S.depthFar)),C.near=U.near=D.near=st,C.far=U.far=D.far=ft,(F!==C.near||q!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,q=C.far),D.layers.mask=Q.layers.mask|2,U.layers.mask=Q.layers.mask|4,C.layers.mask=D.layers.mask|U.layers.mask;const gt=Q.parent,Ut=C.cameras;yt(C,gt);for(let Yt=0;Yt<Ut.length;Yt++)yt(Ut[Yt],gt);Ut.length===2?Z(C,D,U):C.projectionMatrix.copy(D.projectionMatrix),ot(Q,C,gt)};function ot(Q,st,ft){ft===null?Q.matrix.copy(st.matrixWorld):(Q.matrix.copy(ft.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(st.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(st.projectionMatrix),Q.projectionMatrixInverse.copy(st.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ar*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(_===null&&v===null))return u},this.setFoveation=function(Q){u=Q,_!==null&&(_.fixedFoveation=Q),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=Q)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(C)};let vt=null;function Gt(Q,st){if(m=st.getViewerPose(d||l),M=st,m!==null){const ft=m.views;v!==null&&(t.setRenderTargetFramebuffer(A,v.framebuffer),t.setRenderTarget(A));let gt=!1;ft.length!==C.cameras.length&&(C.cameras.length=0,gt=!0);for(let Yt=0;Yt<ft.length;Yt++){const $t=ft[Yt];let Me=null;if(v!==null)Me=v.getViewport($t);else{const we=p.getViewSubImage(_,$t);Me=we.viewport,Yt===0&&(t.setRenderTargetTextures(A,we.colorTexture,_.ignoreDepthValues?void 0:we.depthStencilTexture),t.setRenderTarget(A))}let Qt=R[Yt];Qt===void 0&&(Qt=new An,Qt.layers.enable(Yt),Qt.viewport=new Be,R[Yt]=Qt),Qt.matrix.fromArray($t.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray($t.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Me.x,Me.y,Me.width,Me.height),Yt===0&&(C.matrix.copy(Qt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),gt===!0&&C.cameras.push(Qt)}const Ut=r.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const Yt=p.getDepthInformation(ft[0]);Yt&&Yt.isValid&&Yt.texture&&S.init(t,Yt,r.renderState)}}for(let ft=0;ft<T.length;ft++){const gt=w[ft],Ut=T[ft];gt!==null&&Ut!==void 0&&Ut.update(gt,st,d||l)}vt&&vt(Q,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),M=null}const jt=new ad;jt.setAnimationLoop(Gt),this.setAnimationLoop=function(Q){vt=Q},this.dispose=function(){}}}const Zi=new Wn,_x=new Ie;function gx(s,t){function e(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function i(y,g){g.color.getRGB(y.fogColor.value,sd(s)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function r(y,g,A,T,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?a(y,g):g.isMeshToonMaterial?(a(y,g),p(y,g)):g.isMeshPhongMaterial?(a(y,g),m(y,g)):g.isMeshStandardMaterial?(a(y,g),_(y,g),g.isMeshPhysicalMaterial&&v(y,g,w)):g.isMeshMatcapMaterial?(a(y,g),M(y,g)):g.isMeshDepthMaterial?a(y,g):g.isMeshDistanceMaterial?(a(y,g),S(y,g)):g.isMeshNormalMaterial?a(y,g):g.isLineBasicMaterial?(l(y,g),g.isLineDashedMaterial&&h(y,g)):g.isPointsMaterial?u(y,g,A,T):g.isSpriteMaterial?d(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,e(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===vn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,e(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===vn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,e(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,e(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);const A=t.get(g),T=A.envMap,w=A.envMapRotation;T&&(y.envMap.value=T,Zi.copy(w),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),y.envMapRotation.value.setFromMatrix4(_x.makeRotationFromEuler(Zi)),y.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,y.aoMapTransform))}function l(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform))}function h(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function u(y,g,A,T){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*A,y.scale.value=T*.5,g.map&&(y.map.value=g.map,e(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function d(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function m(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function p(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function _(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function v(y,g,A){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=A.texture,y.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,g){g.matcap&&(y.matcap.value=g.matcap)}function S(y,g){const A=t.get(g).light;y.referencePosition.value.setFromMatrixPosition(A.matrixWorld),y.nearDistance.value=A.shadow.camera.near,y.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function vx(s,t,e,i){let r={},a={},l=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function u(A,T){const w=T.program;i.uniformBlockBinding(A,w)}function d(A,T){let w=r[A.id];w===void 0&&(M(A),w=m(A),r[A.id]=w,A.addEventListener("dispose",y));const B=T.program;i.updateUBOMapping(A,B);const I=t.render.frame;a[A.id]!==I&&(_(A),a[A.id]=I)}function m(A){const T=p();A.__bindingPointIndex=T;const w=s.createBuffer(),B=A.__size,I=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,B,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,w),w}function p(){for(let A=0;A<h;A++)if(l.indexOf(A)===-1)return l.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(A){const T=r[A.id],w=A.uniforms,B=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let I=0,D=w.length;I<D;I++){const U=Array.isArray(w[I])?w[I]:[w[I]];for(let R=0,C=U.length;R<C;R++){const F=U[R];if(v(F,I,R,B)===!0){const q=F.__offset,j=Array.isArray(F.value)?F.value:[F.value];let nt=0;for(let at=0;at<j.length;at++){const tt=j[at],ct=S(tt);typeof tt=="number"||typeof tt=="boolean"?(F.__data[0]=tt,s.bufferSubData(s.UNIFORM_BUFFER,q+nt,F.__data)):tt.isMatrix3?(F.__data[0]=tt.elements[0],F.__data[1]=tt.elements[1],F.__data[2]=tt.elements[2],F.__data[3]=0,F.__data[4]=tt.elements[3],F.__data[5]=tt.elements[4],F.__data[6]=tt.elements[5],F.__data[7]=0,F.__data[8]=tt.elements[6],F.__data[9]=tt.elements[7],F.__data[10]=tt.elements[8],F.__data[11]=0):(tt.toArray(F.__data,nt),nt+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,q,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function v(A,T,w,B){const I=A.value,D=T+"_"+w;if(B[D]===void 0)return typeof I=="number"||typeof I=="boolean"?B[D]=I:B[D]=I.clone(),!0;{const U=B[D];if(typeof I=="number"||typeof I=="boolean"){if(U!==I)return B[D]=I,!0}else if(U.equals(I)===!1)return U.copy(I),!0}return!1}function M(A){const T=A.uniforms;let w=0;const B=16;for(let D=0,U=T.length;D<U;D++){const R=Array.isArray(T[D])?T[D]:[T[D]];for(let C=0,F=R.length;C<F;C++){const q=R[C],j=Array.isArray(q.value)?q.value:[q.value];for(let nt=0,at=j.length;nt<at;nt++){const tt=j[nt],ct=S(tt),Z=w%B,yt=Z%ct.boundary,ot=Z+yt;w+=yt,ot!==0&&B-ot<ct.storage&&(w+=B-ot),q.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=w,w+=ct.storage}}}const I=w%B;return I>0&&(w+=B-I),A.__size=w,A.__cache={},this}function S(A){const T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=48,T.storage=48):A.isMatrix4?(T.boundary=64,T.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),T}function y(A){const T=A.target;T.removeEventListener("dispose",y);const w=l.indexOf(T.__bindingPointIndex);l.splice(w,1),s.deleteBuffer(r[T.id]),delete r[T.id],delete a[T.id]}function g(){for(const A in r)s.deleteBuffer(r[A]);l=[],r={},a={}}return{bind:u,update:d,dispose:g}}class pd{constructor(t={}){const{canvas:e=om(),context:i=null,depth:r=!0,stencil:a=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:_=!1}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=l;const M=new Uint32Array(4),S=new Int32Array(4);let y=null,g=null;const A=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Ri,this.toneMappingExposure=1;const w=this;let B=!1,I=0,D=0,U=null,R=-1,C=null;const F=new Be,q=new Be;let j=null;const nt=new he(0);let at=0,tt=e.width,ct=e.height,Z=1,yt=null,ot=null;const vt=new Be(0,0,tt,ct),Gt=new Be(0,0,tt,ct);let jt=!1;const Q=new ic;let st=!1,ft=!1;const gt=new Ie,Ut=new Ie,Yt=new H,$t=new Be,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qt=!1;function we(){return U===null?Z:1}let G=i;function je(P,V){return e.getContext(P,V)}try{const P={alpha:!0,depth:r,stencil:a,antialias:h,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:m,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ql}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),G===null){const V="webgl2";if(G=je(V,P),G===null)throw je(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let oe,se,kt,xe,Ht,N,b,Y,rt,dt,it,zt,wt,Rt,pe,_t,It,Zt,Xt,Lt,me,Kt,be,k;function Mt(){oe=new E0(G),oe.init(),Kt=new cx(G,oe),se=new v0(G,oe,t,Kt),kt=new ox(G,oe),se.reverseDepthBuffer&&_&&kt.buffers.depth.setReversed(!0),xe=new A0(G),Ht=new Zv,N=new lx(G,oe,kt,Ht,se,Kt,xe),b=new y0(w),Y=new w0(w),rt=new Nm(G),be=new _0(G,rt),dt=new T0(G,rt,xe,be),it=new P0(G,dt,rt,xe),Xt=new C0(G,se,N),_t=new x0(Ht),zt=new Wv(w,b,Y,oe,se,be,_t),wt=new gx(w,Ht),Rt=new qv,pe=new Qv(oe),Zt=new m0(w,b,Y,kt,it,v,u),It=new sx(w,it,se),k=new vx(G,xe,se,kt),Lt=new g0(G,oe,xe),me=new b0(G,oe,xe),xe.programs=zt.programs,w.capabilities=se,w.extensions=oe,w.properties=Ht,w.renderLists=Rt,w.shadowMap=It,w.state=kt,w.info=xe}Mt();const et=new mx(w,G);this.xr=et,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const P=oe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=oe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(P){P!==void 0&&(Z=P,this.setSize(tt,ct,!1))},this.getSize=function(P){return P.set(tt,ct)},this.setSize=function(P,V,K=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=P,ct=V,e.width=Math.floor(P*Z),e.height=Math.floor(V*Z),K===!0&&(e.style.width=P+"px",e.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(tt*Z,ct*Z).floor()},this.setDrawingBufferSize=function(P,V,K){tt=P,ct=V,Z=K,e.width=Math.floor(P*K),e.height=Math.floor(V*K),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(F)},this.getViewport=function(P){return P.copy(vt)},this.setViewport=function(P,V,K,J){P.isVector4?vt.set(P.x,P.y,P.z,P.w):vt.set(P,V,K,J),kt.viewport(F.copy(vt).multiplyScalar(Z).round())},this.getScissor=function(P){return P.copy(Gt)},this.setScissor=function(P,V,K,J){P.isVector4?Gt.set(P.x,P.y,P.z,P.w):Gt.set(P,V,K,J),kt.scissor(q.copy(Gt).multiplyScalar(Z).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(P){kt.setScissorTest(jt=P)},this.setOpaqueSort=function(P){yt=P},this.setTransparentSort=function(P){ot=P},this.getClearColor=function(P){return P.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(P=!0,V=!0,K=!0){let J=0;if(P){let W=!1;if(U!==null){const pt=U.texture.format;W=pt===ec||pt===tc||pt===Ql}if(W){const pt=U.texture.type,Tt=pt===mi||pt===ts||pt===br||pt===Hs||pt===Kl||pt===Jl,Ot=Zt.getClearColor(),Ft=Zt.getClearAlpha(),Jt=Ot.r,ne=Ot.g,Nt=Ot.b;Tt?(M[0]=Jt,M[1]=ne,M[2]=Nt,M[3]=Ft,G.clearBufferuiv(G.COLOR,0,M)):(S[0]=Jt,S[1]=ne,S[2]=Nt,S[3]=Ft,G.clearBufferiv(G.COLOR,0,S))}else J|=G.COLOR_BUFFER_BIT}V&&(J|=G.DEPTH_BUFFER_BIT),K&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Rt.dispose(),pe.dispose(),Ht.dispose(),b.dispose(),Y.dispose(),it.dispose(),be.dispose(),k.dispose(),zt.dispose(),et.dispose(),et.removeEventListener("sessionstart",Or),et.removeEventListener("sessionend",Fr),ti.stop()};function lt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const P=xe.autoReset,V=It.enabled,K=It.autoUpdate,J=It.needsUpdate,W=It.type;Mt(),xe.autoReset=P,It.enabled=V,It.autoUpdate=K,It.needsUpdate=J,It.type=W}function Et(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ee(P){const V=P.target;V.removeEventListener("dispose",ee),Ne(V)}function Ne(P){Ke(P),Ht.remove(P)}function Ke(P){const V=Ht.get(P).programs;V!==void 0&&(V.forEach(function(K){zt.releaseProgram(K)}),P.isShaderMaterial&&zt.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,K,J,W,pt){V===null&&(V=Me);const Tt=W.isMesh&&W.matrixWorld.determinant()<0,Ot=_i(P,V,K,J,W);kt.setMaterial(J,Tt);let Ft=K.index,Jt=1;if(J.wireframe===!0){if(Ft=dt.getWireframeAttribute(K),Ft===void 0)return;Jt=2}const ne=K.drawRange,Nt=K.attributes.position;let ue=ne.start*Jt,Ee=(ne.start+ne.count)*Jt;pt!==null&&(ue=Math.max(ue,pt.start*Jt),Ee=Math.min(Ee,(pt.start+pt.count)*Jt)),Ft!==null?(ue=Math.max(ue,0),Ee=Math.min(Ee,Ft.count)):Nt!=null&&(ue=Math.max(ue,0),Ee=Math.min(Ee,Nt.count));const Ae=Ee-ue;if(Ae<0||Ae===1/0)return;be.setup(W,J,Ot,K,Ft);let Ve,Dt=Lt;if(Ft!==null&&(Ve=rt.get(Ft),Dt=me,Dt.setIndex(Ve)),W.isMesh)J.wireframe===!0?(kt.setLineWidth(J.wireframeLinewidth*we()),Dt.setMode(G.LINES)):Dt.setMode(G.TRIANGLES);else if(W.isLine){let xt=J.linewidth;xt===void 0&&(xt=1),kt.setLineWidth(xt*we()),W.isLineSegments?Dt.setMode(G.LINES):W.isLineLoop?Dt.setMode(G.LINE_LOOP):Dt.setMode(G.LINE_STRIP)}else W.isPoints?Dt.setMode(G.POINTS):W.isSprite&&Dt.setMode(G.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Dt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Dt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const xt=W._multiDrawStarts,yn=W._multiDrawCounts,fe=W._multiDrawCount,Je=Ft?rt.get(Ft).bytesPerElement:1,Zn=Ht.get(J).currentProgram.getUniforms();for(let Vt=0;Vt<fe;Vt++)Zn.setValue(G,"_gl_DrawID",Vt),Dt.render(xt[Vt]/Je,yn[Vt])}else if(W.isInstancedMesh)Dt.renderInstances(ue,Ae,W.count);else if(K.isInstancedBufferGeometry){const xt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,yn=Math.min(K.instanceCount,xt);Dt.renderInstances(ue,Ae,yn)}else Dt.render(ue,Ae)};function ye(P,V,K){P.transparent===!0&&P.side===Oe&&P.forceSinglePass===!1?(P.side=vn,P.needsUpdate=!0,Ui(P,V,K),P.side=Li,P.needsUpdate=!0,Ui(P,V,K),P.side=Oe):Ui(P,V,K)}this.compile=function(P,V,K=null){K===null&&(K=P),g=pe.get(K),g.init(V),T.push(g),K.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),P!==K&&P.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();const J=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const pt=W.material;if(pt)if(Array.isArray(pt))for(let Tt=0;Tt<pt.length;Tt++){const Ot=pt[Tt];ye(Ot,K,W),J.add(Ot)}else ye(pt,K,W),J.add(pt)}),T.pop(),g=null,J},this.compileAsync=function(P,V,K=null){const J=this.compile(P,V,K);return new Promise(W=>{function pt(){if(J.forEach(function(Tt){Ht.get(Tt).currentProgram.isReady()&&J.delete(Tt)}),J.size===0){W(P);return}setTimeout(pt,10)}oe.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let fn=null;function Dn(P){fn&&fn(P)}function Or(){ti.stop()}function Fr(){ti.start()}const ti=new ad;ti.setAnimationLoop(Dn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(P){fn=P,et.setAnimationLoop(P),P===null?ti.stop():ti.start()},et.addEventListener("sessionstart",Or),et.addEventListener("sessionend",Fr),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(V),V=et.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,V,U),g=pe.get(P,T.length),g.init(V),T.push(g),Ut.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Q.setFromProjectionMatrix(Ut),ft=this.localClippingEnabled,st=_t.init(this.clippingPlanes,ft),y=Rt.get(P,A.length),y.init(),A.push(y),et.enabled===!0&&et.isPresenting===!0){const pt=w.xr.getDepthSensingMesh();pt!==null&&xn(pt,V,-1/0,w.sortObjects)}xn(P,V,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(yt,ot),Qt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Qt&&Zt.addToRenderList(y,P),this.info.render.frame++,st===!0&&_t.beginShadows();const K=g.state.shadowsArray;It.render(K,P,V),st===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=y.opaque,W=y.transmissive;if(g.setupLights(),V.isArrayCamera){const pt=V.cameras;if(W.length>0)for(let Tt=0,Ot=pt.length;Tt<Ot;Tt++){const Ft=pt[Tt];js(J,W,P,Ft)}Qt&&Zt.render(P);for(let Tt=0,Ot=pt.length;Tt<Ot;Tt++){const Ft=pt[Tt];Bt(y,P,Ft,Ft.viewport)}}else W.length>0&&js(J,W,P,V),Qt&&Zt.render(P),Bt(y,P,V);U!==null&&(N.updateMultisampleRenderTarget(U),N.updateRenderTargetMipmap(U)),P.isScene===!0&&P.onAfterRender(w,P,V),be.resetDefaultState(),R=-1,C=null,T.pop(),T.length>0?(g=T[T.length-1],st===!0&&_t.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,A.pop(),A.length>0?y=A[A.length-1]:y=null};function xn(P,V,K,J){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Q.intersectsSprite(P)){J&&$t.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ut);const Tt=it.update(P),Ot=P.material;Ot.visible&&y.push(P,Tt,Ot,K,$t.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Q.intersectsObject(P))){const Tt=it.update(P),Ot=P.material;if(J&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),$t.copy(P.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),$t.copy(Tt.boundingSphere.center)),$t.applyMatrix4(P.matrixWorld).applyMatrix4(Ut)),Array.isArray(Ot)){const Ft=Tt.groups;for(let Jt=0,ne=Ft.length;Jt<ne;Jt++){const Nt=Ft[Jt],ue=Ot[Nt.materialIndex];ue&&ue.visible&&y.push(P,Tt,ue,K,$t.z,Nt)}}else Ot.visible&&y.push(P,Tt,Ot,K,$t.z,null)}}const pt=P.children;for(let Tt=0,Ot=pt.length;Tt<Ot;Tt++)xn(pt[Tt],V,K,J)}function Bt(P,V,K,J){const W=P.opaque,pt=P.transmissive,Tt=P.transparent;g.setupLightsView(K),st===!0&&_t.setGlobalState(w.clippingPlanes,K),J&&kt.viewport(F.copy(J)),W.length>0&&Ni(W,V,K),pt.length>0&&Ni(pt,V,K),Tt.length>0&&Ni(Tt,V,K),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function js(P,V,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[J.id]===void 0&&(g.state.transmissionRenderTarget[J.id]=new es(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Dr:mi,minFilter:$i,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));const pt=g.state.transmissionRenderTarget[J.id],Tt=J.viewport||F;pt.setSize(Tt.z,Tt.w);const Ot=w.getRenderTarget();w.setRenderTarget(pt),w.getClearColor(nt),at=w.getClearAlpha(),at<1&&w.setClearColor(16777215,.5),w.clear(),Qt&&Zt.render(K);const Ft=w.toneMapping;w.toneMapping=Ri;const Jt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),g.setupLightsView(J),st===!0&&_t.setGlobalState(w.clippingPlanes,J),Ni(P,K,J),N.updateMultisampleRenderTarget(pt),N.updateRenderTargetMipmap(pt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Nt=0,ue=V.length;Nt<ue;Nt++){const Ee=V[Nt],Ae=Ee.object,Ve=Ee.geometry,Dt=Ee.material,xt=Ee.group;if(Dt.side===Oe&&Ae.layers.test(J.layers)){const yn=Dt.side;Dt.side=vn,Dt.needsUpdate=!0,Ks(Ae,K,J,Ve,Dt,xt),Dt.side=yn,Dt.needsUpdate=!0,ne=!0}}ne===!0&&(N.updateMultisampleRenderTarget(pt),N.updateRenderTargetMipmap(pt))}w.setRenderTarget(Ot),w.setClearColor(nt,at),Jt!==void 0&&(J.viewport=Jt),w.toneMapping=Ft}function Ni(P,V,K){const J=V.isScene===!0?V.overrideMaterial:null;for(let W=0,pt=P.length;W<pt;W++){const Tt=P[W],Ot=Tt.object,Ft=Tt.geometry,Jt=J===null?Tt.material:J,ne=Tt.group;Ot.layers.test(K.layers)&&Ks(Ot,V,K,Ft,Jt,ne)}}function Ks(P,V,K,J,W,pt){P.onBeforeRender(w,V,K,J,W,pt),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(w,V,K,J,P,pt),W.transparent===!0&&W.side===Oe&&W.forceSinglePass===!1?(W.side=vn,W.needsUpdate=!0,w.renderBufferDirect(K,V,J,W,P,pt),W.side=Li,W.needsUpdate=!0,w.renderBufferDirect(K,V,J,W,P,pt),W.side=Oe):w.renderBufferDirect(K,V,J,W,P,pt),P.onAfterRender(w,V,K,J,W,pt)}function Ui(P,V,K){V.isScene!==!0&&(V=Me);const J=Ht.get(P),W=g.state.lights,pt=g.state.shadowsArray,Tt=W.state.version,Ot=zt.getParameters(P,W.state,pt,V,K),Ft=zt.getProgramCacheKey(Ot);let Jt=J.programs;J.environment=P.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(P.isMeshStandardMaterial?Y:b).get(P.envMap||J.environment),J.envMapRotation=J.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,Jt===void 0&&(P.addEventListener("dispose",ee),Jt=new Map,J.programs=Jt);let ne=Jt.get(Ft);if(ne!==void 0){if(J.currentProgram===ne&&J.lightsStateVersion===Tt)return Js(P,Ot),ne}else Ot.uniforms=zt.getUniforms(P),P.onBeforeCompile(Ot,w),ne=zt.acquireProgram(Ot,Ft),Jt.set(Ft,ne),J.uniforms=Ot.uniforms;const Nt=J.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Nt.clippingPlanes=_t.uniform),Js(P,Ot),J.needsLights=jo(P),J.lightsStateVersion=Tt,J.needsLights&&(Nt.ambientLightColor.value=W.state.ambient,Nt.lightProbe.value=W.state.probe,Nt.directionalLights.value=W.state.directional,Nt.directionalLightShadows.value=W.state.directionalShadow,Nt.spotLights.value=W.state.spot,Nt.spotLightShadows.value=W.state.spotShadow,Nt.rectAreaLights.value=W.state.rectArea,Nt.ltc_1.value=W.state.rectAreaLTC1,Nt.ltc_2.value=W.state.rectAreaLTC2,Nt.pointLights.value=W.state.point,Nt.pointLightShadows.value=W.state.pointShadow,Nt.hemisphereLights.value=W.state.hemi,Nt.directionalShadowMap.value=W.state.directionalShadowMap,Nt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Nt.spotShadowMap.value=W.state.spotShadowMap,Nt.spotLightMatrix.value=W.state.spotLightMatrix,Nt.spotLightMap.value=W.state.spotLightMap,Nt.pointShadowMap.value=W.state.pointShadowMap,Nt.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=ne,J.uniformsList=null,ne}function ls(P){if(P.uniformsList===null){const V=P.currentProgram.getUniforms();P.uniformsList=Lo.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Js(P,V){const K=Ht.get(P);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function _i(P,V,K,J,W){V.isScene!==!0&&(V=Me),N.resetTextureUnits();const pt=V.fog,Tt=J.isMeshStandardMaterial?V.environment:null,Ot=U===null?w.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ws,Ft=(J.isMeshStandardMaterial?Y:b).get(J.envMap||Tt),Jt=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ne=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Nt=!!K.morphAttributes.position,ue=!!K.morphAttributes.normal,Ee=!!K.morphAttributes.color;let Ae=Ri;J.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ae=w.toneMapping);const Ve=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Dt=Ve!==void 0?Ve.length:0,xt=Ht.get(J),yn=g.state.lights;if(st===!0&&(ft===!0||P!==C)){const Mn=P===C&&J.id===R;_t.setState(J,P,Mn)}let fe=!1;J.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==yn.state.version||xt.outputColorSpace!==Ot||W.isBatchedMesh&&xt.batching===!1||!W.isBatchedMesh&&xt.batching===!0||W.isBatchedMesh&&xt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&xt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&xt.instancing===!1||!W.isInstancedMesh&&xt.instancing===!0||W.isSkinnedMesh&&xt.skinning===!1||!W.isSkinnedMesh&&xt.skinning===!0||W.isInstancedMesh&&xt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&xt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&xt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&xt.instancingMorph===!1&&W.morphTexture!==null||xt.envMap!==Ft||J.fog===!0&&xt.fog!==pt||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==_t.numPlanes||xt.numIntersection!==_t.numIntersection)||xt.vertexAlphas!==Jt||xt.vertexTangents!==ne||xt.morphTargets!==Nt||xt.morphNormals!==ue||xt.morphColors!==Ee||xt.toneMapping!==Ae||xt.morphTargetsCount!==Dt)&&(fe=!0):(fe=!0,xt.__version=J.version);let Je=xt.currentProgram;fe===!0&&(Je=Ui(J,V,W));let Zn=!1,Vt=!1,Pe=!1;const Te=Je.getUniforms(),pn=xt.uniforms;if(kt.useProgram(Je.program)&&(Zn=!0,Vt=!0,Pe=!0),J.id!==R&&(R=J.id,Vt=!0),Zn||C!==P){kt.buffers.depth.getReversed()?(gt.copy(P.projectionMatrix),lm(gt),cm(gt),Te.setValue(G,"projectionMatrix",gt)):Te.setValue(G,"projectionMatrix",P.projectionMatrix),Te.setValue(G,"viewMatrix",P.matrixWorldInverse);const wn=Te.map.cameraPosition;wn!==void 0&&wn.setValue(G,Yt.setFromMatrixPosition(P.matrixWorld)),se.logarithmicDepthBuffer&&Te.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Te.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),C!==P&&(C=P,Vt=!0,Pe=!0)}if(W.isSkinnedMesh){Te.setOptional(G,W,"bindMatrix"),Te.setOptional(G,W,"bindMatrixInverse");const Mn=W.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Te.setValue(G,"boneTexture",Mn.boneTexture,N))}W.isBatchedMesh&&(Te.setOptional(G,W,"batchingTexture"),Te.setValue(G,"batchingTexture",W._matricesTexture,N),Te.setOptional(G,W,"batchingIdTexture"),Te.setValue(G,"batchingIdTexture",W._indirectTexture,N),Te.setOptional(G,W,"batchingColorTexture"),W._colorsTexture!==null&&Te.setValue(G,"batchingColorTexture",W._colorsTexture,N));const $e=K.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&Xt.update(W,K,Je),(Vt||xt.receiveShadow!==W.receiveShadow)&&(xt.receiveShadow=W.receiveShadow,Te.setValue(G,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(pn.envMap.value=Ft,pn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(pn.envMapIntensity.value=V.environmentIntensity),Vt&&(Te.setValue(G,"toneMappingExposure",w.toneMappingExposure),xt.needsLights&&zr(pn,Pe),pt&&J.fog===!0&&wt.refreshFogUniforms(pn,pt),wt.refreshMaterialUniforms(pn,J,Z,ct,g.state.transmissionRenderTarget[P.id]),Lo.upload(G,ls(xt),pn,N)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Lo.upload(G,ls(xt),pn,N),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Te.setValue(G,"center",W.center),Te.setValue(G,"modelViewMatrix",W.modelViewMatrix),Te.setValue(G,"normalMatrix",W.normalMatrix),Te.setValue(G,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Mn=J.uniformsGroups;for(let wn=0,cn=Mn.length;wn<cn;wn++){const Ue=Mn[wn];k.update(Ue,Je),k.bind(Ue,Je)}}return Je}function zr(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function jo(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(P,V,K){Ht.get(P.texture).__webglTexture=V,Ht.get(P.depthTexture).__webglTexture=K;const J=Ht.get(P);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,V){const K=Ht.get(P);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,K=0){U=P,I=V,D=K;let J=!0,W=null,pt=!1,Tt=!1;if(P){const Ft=Ht.get(P);if(Ft.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(G.FRAMEBUFFER,null),J=!1;else if(Ft.__webglFramebuffer===void 0)N.setupRenderTarget(P);else if(Ft.__hasExternalTextures)N.rebindTextures(P,Ht.get(P.texture).__webglTexture,Ht.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Nt=P.depthTexture;if(Ft.__boundDepthTexture!==Nt){if(Nt!==null&&Ht.has(Nt)&&(P.width!==Nt.image.width||P.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(P)}}const Jt=P.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Tt=!0);const ne=Ht.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ne[V])?W=ne[V][K]:W=ne[V],pt=!0):P.samples>0&&N.useMultisampledRTT(P)===!1?W=Ht.get(P).__webglMultisampledFramebuffer:Array.isArray(ne)?W=ne[K]:W=ne,F.copy(P.viewport),q.copy(P.scissor),j=P.scissorTest}else F.copy(vt).multiplyScalar(Z).floor(),q.copy(Gt).multiplyScalar(Z).floor(),j=jt;if(kt.bindFramebuffer(G.FRAMEBUFFER,W)&&J&&kt.drawBuffers(P,W),kt.viewport(F),kt.scissor(q),kt.setScissorTest(j),pt){const Ft=Ht.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ft.__webglTexture,K)}else if(Tt){const Ft=Ht.get(P.texture),Jt=V||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.__webglTexture,K||0,Jt)}R=-1},this.readRenderTargetPixels=function(P,V,K,J,W,pt,Tt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Ht.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ot=Ot[Tt]),Ot){kt.bindFramebuffer(G.FRAMEBUFFER,Ot);try{const Ft=P.texture,Jt=Ft.format,ne=Ft.type;if(!se.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-J&&K>=0&&K<=P.height-W&&G.readPixels(V,K,J,W,Kt.convert(Jt),Kt.convert(ne),pt)}finally{const Ft=U!==null?Ht.get(U).__webglFramebuffer:null;kt.bindFramebuffer(G.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(P,V,K,J,W,pt,Tt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Ht.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ot=Ot[Tt]),Ot){const Ft=P.texture,Jt=Ft.format,ne=Ft.type;if(!se.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=P.width-J&&K>=0&&K<=P.height-W){kt.bindFramebuffer(G.FRAMEBUFFER,Ot);const Nt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Nt),G.bufferData(G.PIXEL_PACK_BUFFER,pt.byteLength,G.STREAM_READ),G.readPixels(V,K,J,W,Kt.convert(Jt),Kt.convert(ne),0);const ue=U!==null?Ht.get(U).__webglFramebuffer:null;kt.bindFramebuffer(G.FRAMEBUFFER,ue);const Ee=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await am(G,Ee,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Nt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,pt),G.deleteBuffer(Nt),G.deleteSync(Ee),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,V=null,K=0){P.isTexture!==!0&&(_r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,P=arguments[1]);const J=Math.pow(2,-K),W=Math.floor(P.image.width*J),pt=Math.floor(P.image.height*J),Tt=V!==null?V.x:0,Ot=V!==null?V.y:0;N.setTexture2D(P,0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,Tt,Ot,W,pt),kt.unbindTexture()},this.copyTextureToTexture=function(P,V,K=null,J=null,W=0){P.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,P=arguments[1],V=arguments[2],W=arguments[3]||0,K=null);let pt,Tt,Ot,Ft,Jt,ne,Nt,ue,Ee;const Ae=P.isCompressedTexture?P.mipmaps[W]:P.image;K!==null?(pt=K.max.x-K.min.x,Tt=K.max.y-K.min.y,Ot=K.isBox3?K.max.z-K.min.z:1,Ft=K.min.x,Jt=K.min.y,ne=K.isBox3?K.min.z:0):(pt=Ae.width,Tt=Ae.height,Ot=Ae.depth||1,Ft=0,Jt=0,ne=0),J!==null?(Nt=J.x,ue=J.y,Ee=J.z):(Nt=0,ue=0,Ee=0);const Ve=Kt.convert(V.format),Dt=Kt.convert(V.type);let xt;V.isData3DTexture?(N.setTexture3D(V,0),xt=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(N.setTexture2DArray(V,0),xt=G.TEXTURE_2D_ARRAY):(N.setTexture2D(V,0),xt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);const yn=G.getParameter(G.UNPACK_ROW_LENGTH),fe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Je=G.getParameter(G.UNPACK_SKIP_PIXELS),Zn=G.getParameter(G.UNPACK_SKIP_ROWS),Vt=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ae.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ae.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ft),G.pixelStorei(G.UNPACK_SKIP_ROWS,Jt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ne);const Pe=P.isDataArrayTexture||P.isData3DTexture,Te=V.isDataArrayTexture||V.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const pn=Ht.get(P),$e=Ht.get(V),Mn=Ht.get(pn.__renderTarget),wn=Ht.get($e.__renderTarget);kt.bindFramebuffer(G.READ_FRAMEBUFFER,Mn.__webglFramebuffer),kt.bindFramebuffer(G.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let cn=0;cn<Ot;cn++)Pe&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ht.get(P).__webglTexture,W,ne+cn),P.isDepthTexture?(Te&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ht.get(V).__webglTexture,W,Ee+cn),G.blitFramebuffer(Ft,Jt,pt,Tt,Nt,ue,pt,Tt,G.DEPTH_BUFFER_BIT,G.NEAREST)):Te?G.copyTexSubImage3D(xt,W,Nt,ue,Ee+cn,Ft,Jt,pt,Tt):G.copyTexSubImage2D(xt,W,Nt,ue,Ee+cn,Ft,Jt,pt,Tt);kt.bindFramebuffer(G.READ_FRAMEBUFFER,null),kt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Te?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(xt,W,Nt,ue,Ee,pt,Tt,Ot,Ve,Dt,Ae.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(xt,W,Nt,ue,Ee,pt,Tt,Ot,Ve,Ae.data):G.texSubImage3D(xt,W,Nt,ue,Ee,pt,Tt,Ot,Ve,Dt,Ae):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,W,Nt,ue,pt,Tt,Ve,Dt,Ae.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,W,Nt,ue,Ae.width,Ae.height,Ve,Ae.data):G.texSubImage2D(G.TEXTURE_2D,W,Nt,ue,pt,Tt,Ve,Dt,Ae);G.pixelStorei(G.UNPACK_ROW_LENGTH,yn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,fe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Je),G.pixelStorei(G.UNPACK_SKIP_ROWS,Zn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Vt),W===0&&V.generateMipmaps&&G.generateMipmap(xt),kt.unbindTexture()},this.copyTextureToTexture3D=function(P,V,K=null,J=null,W=0){return P.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,P=arguments[2],V=arguments[3],W=arguments[4]||0),_r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,V,K,J,W)},this.initRenderTarget=function(P){Ht.get(P).__webglFramebuffer===void 0&&N.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?N.setTextureCube(P,0):P.isData3DTexture?N.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?N.setTexture2DArray(P,0):N.setTexture2D(P,0),kt.unbindTexture()},this.resetState=function(){I=0,D=0,U=null,kt.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}class rc{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new he(t),this.near=e,this.far=i}clone(){return new rc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class md extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class oc extends dn{constructor(t=null,e=1,i=1,r,a,l,h,u,d=an,m=an,p,_){super(null,l,h,u,d,m,r,a,p,_),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class au extends Gn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ps=new Ie,lu=new Ie,Mo=[],cu=new rs,xx=new Ie,fr=new z,pr=new Ur;class yx extends z{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new au(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,xx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ps),cu.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(cu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ur),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ps),pr.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,l=t*a+1;for(let h=0;h<i.length;h++)i[h]=r[l+h]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(i),t.ray.intersectsSphere(pr)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ps),lu.multiplyMatrices(i,Ps),fr.matrixWorld=lu,fr.raycast(t,Mo);for(let l=0,h=Mo.length;l<h;l++){const u=Mo[l];u.instanceId=a,u.object=this,e.push(u)}Mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new au(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new oc(new Float32Array(r*this.count),r,this.count,$l,Jn));const a=this.morphTexture.source.data.data;let l=0;for(let d=0;d<i.length;d++)l+=i[d];const h=this.geometry.morphTargetsRelative?1:1-l,u=r*t;a[u]=h,a.set(i,u+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class _d extends dn{constructor(t,e,i,r,a,l,h,u,d){super(t,e,i,r,a,l,h,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),a=0;e.push(0);for(let l=1;l<=t;l++)i=this.getPoint(l/t),a+=i.distanceTo(r),e.push(a),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let r=0;const a=i.length;let l;e?l=e:l=t*i[a-1];let h=0,u=a-1,d;for(;h<=u;)if(r=Math.floor(h+(u-h)/2),d=i[r]-l,d<0)h=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,i[r]===l)return r/(a-1);const m=i[r],_=i[r+1]-m,v=(l-m)/_;return(r+v)/(a-1)}getTangent(t,e){let r=t-1e-4,a=t+1e-4;r<0&&(r=0),a>1&&(a=1);const l=this.getPoint(r),h=this.getPoint(a),u=e||(l.isVector2?new Pt:new H);return u.copy(h).sub(l).normalize(),u}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new H,r=[],a=[],l=[],h=new H,u=new Ie;for(let v=0;v<=t;v++){const M=v/t;r[v]=this.getTangentAt(M,new H)}a[0]=new H,l[0]=new H;let d=Number.MAX_VALUE;const m=Math.abs(r[0].x),p=Math.abs(r[0].y),_=Math.abs(r[0].z);m<=d&&(d=m,i.set(1,0,0)),p<=d&&(d=p,i.set(0,1,0)),_<=d&&i.set(0,0,1),h.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],h),l[0].crossVectors(r[0],a[0]);for(let v=1;v<=t;v++){if(a[v]=a[v-1].clone(),l[v]=l[v-1].clone(),h.crossVectors(r[v-1],r[v]),h.length()>Number.EPSILON){h.normalize();const M=Math.acos(en(r[v-1].dot(r[v]),-1,1));a[v].applyMatrix4(u.makeRotationAxis(h,M))}l[v].crossVectors(r[v],a[v])}if(e===!0){let v=Math.acos(en(a[0].dot(a[t]),-1,1));v/=t,r[0].dot(h.crossVectors(a[0],a[t]))>0&&(v=-v);for(let M=1;M<=t;M++)a[M].applyMatrix4(u.makeRotationAxis(r[M],v*M)),l[M].crossVectors(r[M],a[M])}return{tangents:r,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ac extends Qn{constructor(t=0,e=0,i=1,r=1,a=0,l=Math.PI*2,h=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=h,this.aRotation=u}getPoint(t,e=new Pt){const i=e,r=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const l=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(l?a=0:a=r),this.aClockwise===!0&&!l&&(a===r?a=-r:a=a-r);const h=this.aStartAngle+t*a;let u=this.aX+this.xRadius*Math.cos(h),d=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const m=Math.cos(this.aRotation),p=Math.sin(this.aRotation),_=u-this.aX,v=d-this.aY;u=_*m-v*p+this.aX,d=_*p+v*m+this.aY}return i.set(u,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Mx extends ac{constructor(t,e,i,r,a,l){super(t,e,i,i,r,a,l),this.isArcCurve=!0,this.type="ArcCurve"}}function lc(){let s=0,t=0,e=0,i=0;function r(a,l,h,u){s=a,t=h,e=-3*a+3*l-2*h-u,i=2*a-2*l+h+u}return{initCatmullRom:function(a,l,h,u,d){r(l,h,d*(h-a),d*(u-l))},initNonuniformCatmullRom:function(a,l,h,u,d,m,p){let _=(l-a)/d-(h-a)/(d+m)+(h-l)/m,v=(h-l)/m-(u-l)/(m+p)+(u-h)/p;_*=m,v*=m,r(l,h,_,v)},calc:function(a){const l=a*a,h=l*a;return s+t*a+e*l+i*h}}}const So=new H,qa=new lc,Ya=new lc,ja=new lc;class Sx extends Qn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new H){const i=e,r=this.points,a=r.length,l=(a-(this.closed?0:1))*t;let h=Math.floor(l),u=l-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/a)+1)*a:u===0&&h===a-1&&(h=a-2,u=1);let d,m;this.closed||h>0?d=r[(h-1)%a]:(So.subVectors(r[0],r[1]).add(r[0]),d=So);const p=r[h%a],_=r[(h+1)%a];if(this.closed||h+2<a?m=r[(h+2)%a]:(So.subVectors(r[a-1],r[a-2]).add(r[a-1]),m=So),this.curveType==="centripetal"||this.curveType==="chordal"){const v=this.curveType==="chordal"?.5:.25;let M=Math.pow(d.distanceToSquared(p),v),S=Math.pow(p.distanceToSquared(_),v),y=Math.pow(_.distanceToSquared(m),v);S<1e-4&&(S=1),M<1e-4&&(M=S),y<1e-4&&(y=S),qa.initNonuniformCatmullRom(d.x,p.x,_.x,m.x,M,S,y),Ya.initNonuniformCatmullRom(d.y,p.y,_.y,m.y,M,S,y),ja.initNonuniformCatmullRom(d.z,p.z,_.z,m.z,M,S,y)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(d.x,p.x,_.x,m.x,this.tension),Ya.initCatmullRom(d.y,p.y,_.y,m.y,this.tension),ja.initCatmullRom(d.z,p.z,_.z,m.z,this.tension));return i.set(qa.calc(u),Ya.calc(u),ja.calc(u)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new H().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function hu(s,t,e,i,r){const a=(i-t)*.5,l=(r-e)*.5,h=s*s,u=s*h;return(2*e-2*i+a+l)*u+(-3*e+3*i-2*a-l)*h+a*s+e}function wx(s,t){const e=1-s;return e*e*t}function Ex(s,t){return 2*(1-s)*s*t}function Tx(s,t){return s*s*t}function Sr(s,t,e,i){return wx(s,t)+Ex(s,e)+Tx(s,i)}function bx(s,t){const e=1-s;return e*e*e*t}function Ax(s,t){const e=1-s;return 3*e*e*s*t}function Cx(s,t){return 3*(1-s)*s*s*t}function Px(s,t){return s*s*s*t}function wr(s,t,e,i,r){return bx(s,t)+Ax(s,e)+Cx(s,i)+Px(s,r)}class gd extends Qn{constructor(t=new Pt,e=new Pt,i=new Pt,r=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Pt){const i=e,r=this.v0,a=this.v1,l=this.v2,h=this.v3;return i.set(wr(t,r.x,a.x,l.x,h.x),wr(t,r.y,a.y,l.y,h.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rx extends Qn{constructor(t=new H,e=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new H){const i=e,r=this.v0,a=this.v1,l=this.v2,h=this.v3;return i.set(wr(t,r.x,a.x,l.x,h.x),wr(t,r.y,a.y,l.y,h.y),wr(t,r.z,a.z,l.z,h.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vd extends Qn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lx extends Qn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xd extends Qn{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){const i=e,r=this.v0,a=this.v1,l=this.v2;return i.set(Sr(t,r.x,a.x,l.x),Sr(t,r.y,a.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ix extends Qn{constructor(t=new H,e=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new H){const i=e,r=this.v0,a=this.v1,l=this.v2;return i.set(Sr(t,r.x,a.x,l.x),Sr(t,r.y,a.y,l.y),Sr(t,r.z,a.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yd extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){const i=e,r=this.points,a=(r.length-1)*t,l=Math.floor(a),h=a-l,u=r[l===0?l:l-1],d=r[l],m=r[l>r.length-2?r.length-1:l+1],p=r[l>r.length-3?r.length-1:l+2];return i.set(hu(h,u.x,d.x,m.x,p.x),hu(h,u.y,d.y,m.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new Pt().fromArray(r))}return this}}var uu=Object.freeze({__proto__:null,ArcCurve:Mx,CatmullRomCurve3:Sx,CubicBezierCurve:gd,CubicBezierCurve3:Rx,EllipseCurve:ac,LineCurve:vd,LineCurve3:Lx,QuadraticBezierCurve:xd,QuadraticBezierCurve3:Ix,SplineCurve:yd});class Dx extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uu[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let a=0;for(;a<r.length;){if(r[a]>=i){const l=r[a]-i,h=this.curves[a],u=h.getLength(),d=u===0?0:1-l/u;return h.getPointAt(d,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,a=this.curves;r<a.length;r++){const l=a[r],h=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,u=l.getPoints(h);for(let d=0;d<u.length;d++){const m=u[d];i&&i.equals(m)||(e.push(m),i=m)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new uu[r.type]().fromJSON(r))}return this}}class Bl extends Dx{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new vd(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const a=new xd(this.currentPoint.clone(),new Pt(t,e),new Pt(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,a,l){const h=new gd(this.currentPoint.clone(),new Pt(t,e),new Pt(i,r),new Pt(a,l));return this.curves.push(h),this.currentPoint.set(a,l),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new yd(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,a,l){const h=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+h,e+u,i,r,a,l),this}absarc(t,e,i,r,a,l){return this.absellipse(t,e,i,i,r,a,l),this}ellipse(t,e,i,r,a,l,h,u){const d=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(t+d,e+m,i,r,a,l,h,u),this}absellipse(t,e,i,r,a,l,h,u){const d=new ac(t,e,i,r,a,l,h,u);if(this.curves.length>0){const p=d.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(d);const m=d.getPoint(1);return this.currentPoint.copy(m),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class cc extends ln{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=en(r,0,Math.PI*2);const a=[],l=[],h=[],u=[],d=[],m=1/e,p=new H,_=new Pt,v=new H,M=new H,S=new H;let y=0,g=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:y=t[A+1].x-t[A].x,g=t[A+1].y-t[A].y,v.x=g*1,v.y=-y,v.z=g*0,S.copy(v),v.normalize(),u.push(v.x,v.y,v.z);break;case t.length-1:u.push(S.x,S.y,S.z);break;default:y=t[A+1].x-t[A].x,g=t[A+1].y-t[A].y,v.x=g*1,v.y=-y,v.z=g*0,M.copy(v),v.x+=S.x,v.y+=S.y,v.z+=S.z,v.normalize(),u.push(v.x,v.y,v.z),S.copy(M)}for(let A=0;A<=e;A++){const T=i+A*m*r,w=Math.sin(T),B=Math.cos(T);for(let I=0;I<=t.length-1;I++){p.x=t[I].x*w,p.y=t[I].y,p.z=t[I].x*B,l.push(p.x,p.y,p.z),_.x=A/e,_.y=I/(t.length-1),h.push(_.x,_.y);const D=u[3*I+0]*w,U=u[3*I+1],R=u[3*I+0]*B;d.push(D,U,R)}}for(let A=0;A<e;A++)for(let T=0;T<t.length-1;T++){const w=T+A*t.length,B=w,I=w+t.length,D=w+t.length+1,U=w+1;a.push(B,I,U),a.push(D,U,I)}this.setIndex(a),this.setAttribute("position",new ge(l,3)),this.setAttribute("uv",new ge(h,2)),this.setAttribute("normal",new ge(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cc(t.points,t.segments,t.phiStart,t.phiLength)}}class di extends cc{constructor(t=1,e=1,i=4,r=8){const a=new Bl;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:r}}static fromJSON(t){return new di(t.radius,t.length,t.capSegments,t.radialSegments)}}class Vo extends ln{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const a=[],l=[],h=[],u=[],d=new H,m=new Pt;l.push(0,0,0),h.push(0,0,1),u.push(.5,.5);for(let p=0,_=3;p<=e;p++,_+=3){const v=i+p/e*r;d.x=t*Math.cos(v),d.y=t*Math.sin(v),l.push(d.x,d.y,d.z),h.push(0,0,1),m.x=(l[_]/t+1)/2,m.y=(l[_+1]/t+1)/2,u.push(m.x,m.y)}for(let p=1;p<=e;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Re extends ln{constructor(t=1,e=1,i=1,r=32,a=1,l=!1,h=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:h,thetaLength:u};const d=this;r=Math.floor(r),a=Math.floor(a);const m=[],p=[],_=[],v=[];let M=0;const S=[],y=i/2;let g=0;A(),l===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(m),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(v,2));function A(){const w=new H,B=new H;let I=0;const D=(e-t)/i;for(let U=0;U<=a;U++){const R=[],C=U/a,F=C*(e-t)+t;for(let q=0;q<=r;q++){const j=q/r,nt=j*u+h,at=Math.sin(nt),tt=Math.cos(nt);B.x=F*at,B.y=-C*i+y,B.z=F*tt,p.push(B.x,B.y,B.z),w.set(at,D,tt).normalize(),_.push(w.x,w.y,w.z),v.push(j,1-C),R.push(M++)}S.push(R)}for(let U=0;U<r;U++)for(let R=0;R<a;R++){const C=S[R][U],F=S[R+1][U],q=S[R+1][U+1],j=S[R][U+1];(t>0||R!==0)&&(m.push(C,F,j),I+=3),(e>0||R!==a-1)&&(m.push(F,q,j),I+=3)}d.addGroup(g,I,0),g+=I}function T(w){const B=M,I=new Pt,D=new H;let U=0;const R=w===!0?t:e,C=w===!0?1:-1;for(let q=1;q<=r;q++)p.push(0,y*C,0),_.push(0,C,0),v.push(.5,.5),M++;const F=M;for(let q=0;q<=r;q++){const nt=q/r*u+h,at=Math.cos(nt),tt=Math.sin(nt);D.x=R*tt,D.y=y*C,D.z=R*at,p.push(D.x,D.y,D.z),_.push(0,C,0),I.x=at*.5+.5,I.y=tt*.5*C+.5,v.push(I.x,I.y),M++}for(let q=0;q<r;q++){const j=B+q,nt=F+q;w===!0?m.push(nt,nt+1,j):m.push(nt+1,nt,j),U+=3}d.addGroup(g,U,w===!0?1:2),g+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hn extends Re{constructor(t=1,e=1,i=32,r=1,a=!1,l=0,h=Math.PI*2){super(0,t,e,i,r,a,l,h),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h}}static fromJSON(t){return new Hn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hc extends ln{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const a=[],l=[];h(r),d(i),m(),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(a.slice(),3)),this.setAttribute("uv",new ge(l,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function h(A){const T=new H,w=new H,B=new H;for(let I=0;I<e.length;I+=3)v(e[I+0],T),v(e[I+1],w),v(e[I+2],B),u(T,w,B,A)}function u(A,T,w,B){const I=B+1,D=[];for(let U=0;U<=I;U++){D[U]=[];const R=A.clone().lerp(w,U/I),C=T.clone().lerp(w,U/I),F=I-U;for(let q=0;q<=F;q++)q===0&&U===I?D[U][q]=R:D[U][q]=R.clone().lerp(C,q/F)}for(let U=0;U<I;U++)for(let R=0;R<2*(I-U)-1;R++){const C=Math.floor(R/2);R%2===0?(_(D[U][C+1]),_(D[U+1][C]),_(D[U][C])):(_(D[U][C+1]),_(D[U+1][C+1]),_(D[U+1][C]))}}function d(A){const T=new H;for(let w=0;w<a.length;w+=3)T.x=a[w+0],T.y=a[w+1],T.z=a[w+2],T.normalize().multiplyScalar(A),a[w+0]=T.x,a[w+1]=T.y,a[w+2]=T.z}function m(){const A=new H;for(let T=0;T<a.length;T+=3){A.x=a[T+0],A.y=a[T+1],A.z=a[T+2];const w=y(A)/2/Math.PI+.5,B=g(A)/Math.PI+.5;l.push(w,1-B)}M(),p()}function p(){for(let A=0;A<l.length;A+=6){const T=l[A+0],w=l[A+2],B=l[A+4],I=Math.max(T,w,B),D=Math.min(T,w,B);I>.9&&D<.1&&(T<.2&&(l[A+0]+=1),w<.2&&(l[A+2]+=1),B<.2&&(l[A+4]+=1))}}function _(A){a.push(A.x,A.y,A.z)}function v(A,T){const w=A*3;T.x=t[w+0],T.y=t[w+1],T.z=t[w+2]}function M(){const A=new H,T=new H,w=new H,B=new H,I=new Pt,D=new Pt,U=new Pt;for(let R=0,C=0;R<a.length;R+=9,C+=6){A.set(a[R+0],a[R+1],a[R+2]),T.set(a[R+3],a[R+4],a[R+5]),w.set(a[R+6],a[R+7],a[R+8]),I.set(l[C+0],l[C+1]),D.set(l[C+2],l[C+3]),U.set(l[C+4],l[C+5]),B.copy(A).add(T).add(w).divideScalar(3);const F=y(B);S(I,C+0,A,F),S(D,C+2,T,F),S(U,C+4,w,F)}}function S(A,T,w,B){B<0&&A.x===1&&(l[T]=A.x-1),w.x===0&&w.z===0&&(l[T]=B/2/Math.PI+.5)}function y(A){return Math.atan2(A.z,-A.x)}function g(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hc(t.vertices,t.indices,t.radius,t.details)}}class Wo extends hc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],l=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,l,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wo(t.radius,t.detail)}}class Md extends Bl{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new Bl().fromJSON(r))}return this}}const Nx={triangulate:function(s,t,e=2){const i=t&&t.length,r=i?t[0]*e:s.length;let a=Sd(s,0,r,e,!0);const l=[];if(!a||a.next===a.prev)return l;let h,u,d,m,p,_,v;if(i&&(a=Bx(s,t,a,e)),s.length>80*e){h=d=s[0],u=m=s[1];for(let M=e;M<r;M+=e)p=s[M],_=s[M+1],p<h&&(h=p),_<u&&(u=_),p>d&&(d=p),_>m&&(m=_);v=Math.max(d-h,m-u),v=v!==0?32767/v:0}return Cr(a,l,e,h,u,v,0),l}};function Sd(s,t,e,i,r){let a,l;if(r===Kx(s,t,e,i)>0)for(a=t;a<e;a+=i)l=du(a,s[a],s[a+1],l);else for(a=e-i;a>=t;a-=i)l=du(a,s[a],s[a+1],l);return l&&Zo(l,l.next)&&(Rr(l),l=l.next),l}function ns(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Zo(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Rr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Cr(s,t,e,i,r,a,l){if(!s)return;!l&&a&&Wx(s,i,r,a);let h=s,u,d;for(;s.prev!==s.next;){if(u=s.prev,d=s.next,a?Ox(s,i,r,a):Ux(s)){t.push(u.i/e|0),t.push(s.i/e|0),t.push(d.i/e|0),Rr(s),s=d.next,h=d.next;continue}if(s=d,s===h){l?l===1?(s=Fx(ns(s),t,e),Cr(s,t,e,i,r,a,2)):l===2&&zx(s,t,e,i,r,a):Cr(ns(s),t,e,i,r,a,1);break}}}function Ux(s){const t=s.prev,e=s,i=s.next;if(Fe(t,e,i)>=0)return!1;const r=t.x,a=e.x,l=i.x,h=t.y,u=e.y,d=i.y,m=r<a?r<l?r:l:a<l?a:l,p=h<u?h<d?h:d:u<d?u:d,_=r>a?r>l?r:l:a>l?a:l,v=h>u?h>d?h:d:u>d?u:d;let M=i.next;for(;M!==t;){if(M.x>=m&&M.x<=_&&M.y>=p&&M.y<=v&&Is(r,h,a,u,l,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Ox(s,t,e,i){const r=s.prev,a=s,l=s.next;if(Fe(r,a,l)>=0)return!1;const h=r.x,u=a.x,d=l.x,m=r.y,p=a.y,_=l.y,v=h<u?h<d?h:d:u<d?u:d,M=m<p?m<_?m:_:p<_?p:_,S=h>u?h>d?h:d:u>d?u:d,y=m>p?m>_?m:_:p>_?p:_,g=kl(v,M,t,e,i),A=kl(S,y,t,e,i);let T=s.prevZ,w=s.nextZ;for(;T&&T.z>=g&&w&&w.z<=A;){if(T.x>=v&&T.x<=S&&T.y>=M&&T.y<=y&&T!==r&&T!==l&&Is(h,m,u,p,d,_,T.x,T.y)&&Fe(T.prev,T,T.next)>=0||(T=T.prevZ,w.x>=v&&w.x<=S&&w.y>=M&&w.y<=y&&w!==r&&w!==l&&Is(h,m,u,p,d,_,w.x,w.y)&&Fe(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;T&&T.z>=g;){if(T.x>=v&&T.x<=S&&T.y>=M&&T.y<=y&&T!==r&&T!==l&&Is(h,m,u,p,d,_,T.x,T.y)&&Fe(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;w&&w.z<=A;){if(w.x>=v&&w.x<=S&&w.y>=M&&w.y<=y&&w!==r&&w!==l&&Is(h,m,u,p,d,_,w.x,w.y)&&Fe(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Fx(s,t,e){let i=s;do{const r=i.prev,a=i.next.next;!Zo(r,a)&&wd(r,i,i.next,a)&&Pr(r,a)&&Pr(a,r)&&(t.push(r.i/e|0),t.push(i.i/e|0),t.push(a.i/e|0),Rr(i),Rr(i.next),i=s=a),i=i.next}while(i!==s);return ns(i)}function zx(s,t,e,i,r,a){let l=s;do{let h=l.next.next;for(;h!==l.prev;){if(l.i!==h.i&&qx(l,h)){let u=Ed(l,h);l=ns(l,l.next),u=ns(u,u.next),Cr(l,t,e,i,r,a,0),Cr(u,t,e,i,r,a,0);return}h=h.next}l=l.next}while(l!==s)}function Bx(s,t,e,i){const r=[];let a,l,h,u,d;for(a=0,l=t.length;a<l;a++)h=t[a]*i,u=a<l-1?t[a+1]*i:s.length,d=Sd(s,h,u,i,!1),d===d.next&&(d.steiner=!0),r.push(Xx(d));for(r.sort(kx),a=0;a<r.length;a++)e=Hx(r[a],e);return e}function kx(s,t){return s.x-t.x}function Hx(s,t){const e=Gx(s,t);if(!e)return t;const i=Ed(e,s);return ns(i,i.next),ns(e,e.next)}function Gx(s,t){let e=t,i=-1/0,r;const a=s.x,l=s.y;do{if(l<=e.y&&l>=e.next.y&&e.next.y!==e.y){const _=e.x+(l-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(_<=a&&_>i&&(i=_,r=e.x<e.next.x?e:e.next,_===a))return r}e=e.next}while(e!==t);if(!r)return null;const h=r,u=r.x,d=r.y;let m=1/0,p;e=r;do a>=e.x&&e.x>=u&&a!==e.x&&Is(l<d?a:i,l,u,d,l<d?i:a,l,e.x,e.y)&&(p=Math.abs(l-e.y)/(a-e.x),Pr(e,s)&&(p<m||p===m&&(e.x>r.x||e.x===r.x&&Vx(r,e)))&&(r=e,m=p)),e=e.next;while(e!==h);return r}function Vx(s,t){return Fe(s.prev,s,t.prev)<0&&Fe(t.next,s,s.next)<0}function Wx(s,t,e,i){let r=s;do r.z===0&&(r.z=kl(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==s);r.prevZ.nextZ=null,r.prevZ=null,Zx(r)}function Zx(s){let t,e,i,r,a,l,h,u,d=1;do{for(e=s,s=null,a=null,l=0;e;){for(l++,i=e,h=0,t=0;t<d&&(h++,i=i.nextZ,!!i);t++);for(u=d;h>0||u>0&&i;)h!==0&&(u===0||!i||e.z<=i.z)?(r=e,e=e.nextZ,h--):(r=i,i=i.nextZ,u--),a?a.nextZ=r:s=r,r.prevZ=a,a=r;e=i}a.nextZ=null,d*=2}while(l>1);return s}function kl(s,t,e,i,r){return s=(s-e)*r|0,t=(t-i)*r|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Xx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Is(s,t,e,i,r,a,l,h){return(r-l)*(t-h)>=(s-l)*(a-h)&&(s-l)*(i-h)>=(e-l)*(t-h)&&(e-l)*(a-h)>=(r-l)*(i-h)}function qx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Yx(s,t)&&(Pr(s,t)&&Pr(t,s)&&jx(s,t)&&(Fe(s.prev,s,t.prev)||Fe(s,t.prev,t))||Zo(s,t)&&Fe(s.prev,s,s.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Zo(s,t){return s.x===t.x&&s.y===t.y}function wd(s,t,e,i){const r=Eo(Fe(s,t,e)),a=Eo(Fe(s,t,i)),l=Eo(Fe(e,i,s)),h=Eo(Fe(e,i,t));return!!(r!==a&&l!==h||r===0&&wo(s,e,t)||a===0&&wo(s,i,t)||l===0&&wo(e,s,i)||h===0&&wo(e,t,i))}function wo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Eo(s){return s>0?1:s<0?-1:0}function Yx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&wd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Pr(s,t){return Fe(s.prev,s,s.next)<0?Fe(s,t,s.next)>=0&&Fe(s,s.prev,t)>=0:Fe(s,t,s.prev)<0||Fe(s,s.next,t)<0}function jx(s,t){let e=s,i=!1;const r=(s.x+t.x)/2,a=(s.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&r<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Ed(s,t){const e=new Hl(s.i,s.x,s.y),i=new Hl(t.i,t.x,t.y),r=s.next,a=t.prev;return s.next=t,t.prev=s,e.next=r,r.prev=e,i.next=e,e.prev=i,a.next=i,i.prev=a,i}function du(s,t,e,i){const r=new Hl(s,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Rr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Hl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Kx(s,t,e,i){let r=0;for(let a=t,l=e-i;a<e;a+=i)r+=(s[l]-s[a])*(s[a+1]+s[l+1]),l=a;return r}class Er{static area(t){const e=t.length;let i=0;for(let r=e-1,a=0;a<e;r=a++)i+=t[r].x*t[a].y-t[a].x*t[r].y;return i*.5}static isClockWise(t){return Er.area(t)<0}static triangulateShape(t,e){const i=[],r=[],a=[];fu(t),pu(i,t);let l=t.length;e.forEach(fu);for(let u=0;u<e.length;u++)r.push(l),l+=e[u].length,pu(i,e[u]);const h=Nx.triangulate(i,r);for(let u=0;u<h.length;u+=3)a.push(h.slice(u,u+3));return a}}function fu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function pu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class uc extends ln{constructor(t=new Md([new Pt(0,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],r=[],a=[],l=[];let h=0,u=0;if(Array.isArray(t)===!1)d(t);else for(let m=0;m<t.length;m++)d(t[m]),this.addGroup(h,u,m),h+=u,u=0;this.setIndex(i),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(l,2));function d(m){const p=r.length/3,_=m.extractPoints(e);let v=_.shape;const M=_.holes;Er.isClockWise(v)===!1&&(v=v.reverse());for(let y=0,g=M.length;y<g;y++){const A=M[y];Er.isClockWise(A)===!0&&(M[y]=A.reverse())}const S=Er.triangulateShape(v,M);for(let y=0,g=M.length;y<g;y++){const A=M[y];v=v.concat(A)}for(let y=0,g=v.length;y<g;y++){const A=v[y];r.push(A.x,A.y,0),a.push(0,0,1),l.push(A.x,A.y)}for(let y=0,g=S.length;y<g;y++){const A=S[y],T=A[0]+p,w=A[1]+p,B=A[2]+p;i.push(T,w,B),u+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Jx(e,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const l=e[t.shapes[r]];i.push(l)}return new uc(i,t.curveSegments)}}function Jx(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){const r=s[e];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t}class Wt extends ln{constructor(t=1,e=32,i=16,r=0,a=Math.PI*2,l=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:a,thetaStart:l,thetaLength:h},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const u=Math.min(l+h,Math.PI);let d=0;const m=[],p=new H,_=new H,v=[],M=[],S=[],y=[];for(let g=0;g<=i;g++){const A=[],T=g/i;let w=0;g===0&&l===0?w=.5/e:g===i&&u===Math.PI&&(w=-.5/e);for(let B=0;B<=e;B++){const I=B/e;p.x=-t*Math.cos(r+I*a)*Math.sin(l+T*h),p.y=t*Math.cos(l+T*h),p.z=t*Math.sin(r+I*a)*Math.sin(l+T*h),M.push(p.x,p.y,p.z),_.copy(p).normalize(),S.push(_.x,_.y,_.z),y.push(I+w,1-T),A.push(d++)}m.push(A)}for(let g=0;g<i;g++)for(let A=0;A<e;A++){const T=m[g][A+1],w=m[g][A],B=m[g+1][A],I=m[g+1][A+1];(g!==0||l>0)&&v.push(T,w,I),(g!==i-1||u<Math.PI)&&v.push(w,B,I)}this.setIndex(v),this.setAttribute("position",new ge(M,3)),this.setAttribute("normal",new ge(S,3)),this.setAttribute("uv",new ge(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $n extends ln{constructor(t=1,e=.4,i=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);const l=[],h=[],u=[],d=[],m=new H,p=new H,_=new H;for(let v=0;v<=i;v++)for(let M=0;M<=r;M++){const S=M/r*a,y=v/i*Math.PI*2;p.x=(t+e*Math.cos(y))*Math.cos(S),p.y=(t+e*Math.cos(y))*Math.sin(S),p.z=e*Math.sin(y),h.push(p.x,p.y,p.z),m.x=t*Math.cos(S),m.y=t*Math.sin(S),_.subVectors(p,m).normalize(),u.push(_.x,_.y,_.z),d.push(M/r),d.push(v/i)}for(let v=1;v<=i;v++)for(let M=1;M<=r;M++){const S=(r+1)*v+M-1,y=(r+1)*(v-1)+M-1,g=(r+1)*(v-1)+M,A=(r+1)*v+M;l.push(S,y,A),l.push(y,g,A)}this.setIndex(l),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Td extends os{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qi extends os{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new he(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class hi extends os{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bd extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ad extends bd{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ka=new Ie,mu=new H,_u=new H;class $x{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ic,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(mu),_u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_u),e.updateMatrixWorld(),Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Qx extends $x{constructor(){super(new ld(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cd extends bd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Qx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ql}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ql);function Cn(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const i=e.getContext("2d");if(!i)throw new Error("canvas");return{el:e,ctx:i}}function Pn(s,t=1,e=1){const i=new _d(s);return i.colorSpace=rn,i.anisotropy=4,i.wrapS=ks,i.wrapT=ks,i.repeat.set(t,e),i}function Di(s,t,e,i=1024,r=512){const{el:a,ctx:l}=Cn(i,r);return l.fillStyle=t,l.fillRect(0,0,i,r),l.strokeStyle=e,l.lineWidth=18,l.strokeRect(16,16,i-32,r-32),l.fillStyle=e,l.textAlign="center",l.textBaseline="middle",s.forEach((h,u)=>{l.font=u===0?"700 92px Poppins, sans-serif":"600 46px Jost, sans-serif",l.fillText(h,i/2,r/2+(u-(s.length-1)/2)*78,i-80)}),Pn(a)}function dc(s){const{el:t,ctx:e}=Cn(256,128);return e.fillStyle="#f7f3e4",e.fillRect(0,0,256,128),e.strokeStyle="#121212",e.lineWidth=10,e.strokeRect(6,6,244,116),e.fillStyle="#121212",e.font="700 58px Poppins, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(s,128,70),Pn(t)}function Pd(s){const{el:t,ctx:e}=Cn(1024,1024);e.fillStyle="#121212",e.fillRect(0,0,1024,1024),e.fillStyle="#f6f1e6",e.textAlign="center",e.textBaseline="middle";const i=s.split(" "),r=i.length>2?92:i.join("").length>8?118:148;return e.font=`700 ${r}px Poppins, sans-serif`,i.forEach((a,l)=>{e.fillText(a,512,512+(l-(i.length-1)/2)*(r+18),920)}),Pn(t)}function ty(s){return Di([s],"#1b7a38","#ffffff",1024,280)}function ey(){const{el:s,ctx:t}=Cn(256,256);t.fillStyle="#242426",t.fillRect(0,0,256,256);for(let i=0;i<2800;i++){const r=22+Math.floor(Math.random()*48);t.fillStyle=`rgb(${r},${r},${r+4})`,t.fillRect(Math.random()*256,Math.random()*256,1.4+Math.random(),1.4)}t.strokeStyle="rgba(12,12,12,0.42)",t.lineWidth=1.6;for(let i=0;i<9;i++)t.beginPath(),t.moveTo(Math.random()*256,Math.random()*256),t.lineTo(Math.random()*256,Math.random()*256),t.stroke();const e=t.createLinearGradient(0,0,256,0);return e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.5,"rgba(255,236,200,0.07)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,256,256),Pn(s,7,42)}function gu(){const{el:s,ctx:t}=Cn(256,256);t.fillStyle="#e0c48a",t.fillRect(0,0,256,256);for(let e=0;e<1400;e++)t.fillStyle=Math.random()>.5?"#f0d7a4":"#c9a066",t.fillRect(Math.random()*256,Math.random()*256,2,2);t.fillStyle="rgba(168, 92, 52, 0.18)";for(let e=0;e<12;e++)t.fillRect(Math.random()*256,Math.random()*256,28,10);return Pn(s,18,18)}function vu(){const{el:s,ctx:t}=Cn(256,256);t.fillStyle="#3d6d38",t.fillRect(0,0,256,256);for(let e=0;e<700;e++)t.fillStyle=Math.random()>.5?"#4d8444":"#2f5a2c",t.fillRect(Math.random()*256,Math.random()*256,2,3);return Pn(s,16,16)}function ny(){const{el:s,ctx:t}=Cn(256,256);t.fillStyle="#c9845a",t.fillRect(0,0,256,256);for(let e=0;e<900;e++)t.fillStyle=Math.random()>.5?"#d9a06e":"#a86442",t.fillRect(Math.random()*256,Math.random()*256,3,2);t.fillStyle="rgba(90, 120, 62, 0.28)";for(let e=0;e<16;e++)t.fillRect(Math.random()*256,Math.random()*256,22,8);return Pn(s,14,14)}function iy(s,t){const{el:e,ctx:i}=Cn(512,512);i.fillStyle=s,i.fillRect(0,0,512,512),i.fillStyle="#f7f2e8",i.fillRect(0,0,36,512),i.fillRect(476,0,36,512),i.fillRect(0,0,512,28),i.fillRect(0,248,512,16);const r=(a,l)=>{i.fillStyle="#f4efe4",i.beginPath(),i.moveTo(a,l+78),i.lineTo(a,l+28),i.quadraticCurveTo(a+36,l-8,a+72,l+28),i.lineTo(a+72,l+78),i.closePath(),i.fill(),i.fillStyle=t,i.fillRect(a-10,l+24,12,56),i.fillRect(a+70,l+24,12,56),i.fillStyle="#3d6f88",i.fillRect(a+16,l+34,40,36),i.fillStyle="rgba(255,255,255,0.35)",i.fillRect(a+18,l+36,12,14)};r(78,70),r(250,70),r(78,230),r(250,230),i.fillStyle="#5a3424",i.fillRect(206,390,100,122),i.fillStyle="#d8c7a4",i.fillRect(214,400,84,18),i.fillStyle="#c43b6a";for(let a=0;a<18;a++)i.beginPath(),i.arc(40+a%6*18,470-Math.floor(a/6)*10,7,0,Math.PI*2),i.fill();return Pn(e)}function Gl(){const{el:s,ctx:t}=Cn(256,256);t.fillStyle="#8d3d2c",t.fillRect(0,0,256,256),t.strokeStyle="#6e2c20",t.lineWidth=3;for(let e=0;e<256;e+=16){t.beginPath(),t.moveTo(0,e),t.lineTo(256,e),t.stroke();for(let i=e/16%2===0?0:12;i<256;i+=24)t.strokeRect(i,e,24,16)}return Pn(s,2,2)}function sy(){const{el:s,ctx:t}=Cn(128,256),e=t.createLinearGradient(0,0,128,0);e.addColorStop(0,"#1f6b32"),e.addColorStop(.5,"#3d9a45"),e.addColorStop(1,"#1f6b32"),t.fillStyle=e,t.fillRect(0,0,128,256),t.strokeStyle="#d7e7a4",t.lineWidth=3,t.beginPath(),t.moveTo(64,0),t.lineTo(64,256),t.stroke(),t.strokeStyle="rgba(20, 70, 28, 0.45)",t.lineWidth=1.5;for(let i=8;i<256;i+=10)t.beginPath(),t.moveTo(64,i),t.lineTo(8,i+16),t.moveTo(64,i),t.lineTo(120,i+16),t.stroke();return Pn(s)}function ry(){const{el:s,ctx:t}=Cn(128,256),e=t.createLinearGradient(0,0,128,0);e.addColorStop(0,"rgba(180, 220, 235, 0.15)"),e.addColorStop(.5,"rgba(245, 252, 255, 0.95)"),e.addColorStop(1,"rgba(180, 220, 235, 0.15)"),t.fillStyle=e,t.fillRect(0,0,128,256);for(let r=0;r<18;r++){t.strokeStyle=r%2?"rgba(255,255,255,0.85)":"rgba(150, 205, 225, 0.7)",t.lineWidth=2+r%3;const a=8+r*6.5;t.beginPath(),t.moveTo(a,0),t.bezierCurveTo(a+4,80,a-3,160,a+2,256),t.stroke()}const i=Pn(s);return i.wrapT=ks,i}function xu(){const{el:s,ctx:t}=Cn(256,256),e=t.createLinearGradient(0,0,256,256);e.addColorStop(0,"#12b7c4"),e.addColorStop(.45,"#3ad4cf"),e.addColorStop(1,"#0e8eae"),t.fillStyle=e,t.fillRect(0,0,256,256),t.strokeStyle="rgba(255,255,255,0.55)",t.lineWidth=2.4;for(let i=8;i<256;i+=12){t.beginPath();for(let r=0;r<=256;r+=8)t.lineTo(r,i+Math.sin(r*.11+i)*5);t.stroke()}t.fillStyle="rgba(255,255,255,0.72)";for(let i=0;i<28;i++)t.fillRect(i*37%256,i*53%256,14,3);return Pn(s,6,10)}function yu(s,t){const{el:e,ctx:i}=Cn(128,128);i.fillStyle=s,i.fillRect(0,0,128,128),i.fillStyle=t;for(let r=0;r<80;r++)i.fillRect(Math.random()*128,Math.random()*128,3,2);return Pn(e,10,10)}const Os=(()=>{const s=new Uint8Array([92,78,70,255,168,150,132,255,226,214,196,255,255,255,255,255]),t=new oc(s,4,1);return t.minFilter=an,t.magFilter=an,t.needsUpdate=!0,t.colorSpace=rn,t})();function bn(s){const t=new z(new Vo(s,20),new ce({color:0,transparent:!0,opacity:.34,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.035,t}function ht(s,t={}){const{metalness:e,roughness:i,...r}=t;return new Qi({color:s,gradientMap:Os,...r})}function Lr(s=.23,t=.07){const e=new Se,i=new z(new $n(s,t,10,18),ht(1315860,{roughness:.92}));i.rotation.y=Math.PI/2;const r=new z(new Re(s*.38,s*.38,t*1.3,12),ht(14014684,{metalness:.65,roughness:.28}));r.rotation.z=Math.PI/2;const a=new z(new Ct(t*.4,s*1.15,.02),ht(11580600,{metalness:.5}));return e.add(i,r,a),e}function Vl(s,t,e){const i=new Se,r=ht(13636122,{metalness:.42,roughness:.24}),a=ht(1513239,{roughness:.62}),l=ht(14212836,{metalness:.78,roughness:.22}),h=new z(new Ct(.46,.045,.62),ht(2894892,{roughness:.8}));h.position.set(0,.33,.06);const u=new z(new di(.07,.42,4,8),r);u.rotation.x=Math.PI/2,u.position.set(0,.4,.04);const d=new z(new Wt(.3,18,14),r);d.scale.set(.92,.78,1.05),d.position.set(0,.52,-.34);const m=new z(new Wt(.26,16,12),r);m.scale.set(.78,.55,1.35),m.position.set(0,.46,-.02);const p=new z(new Wt(.18,12,10),r);p.scale.set(.42,.95,1.45),p.position.set(-.2,.48,-.08);const _=p.clone();_.position.x=.2;const v=new z(new Wt(.3,16,12,0,Math.PI*2,0,Math.PI*.58),r);v.rotation.x=Math.PI*.92,v.scale.set(.95,1.15,.72),v.position.set(0,.7,.4);const M=new z(new Re(.2,.24,.42,14,1,!1,0,Math.PI),r);M.rotation.y=Math.PI,M.position.set(0,.52,.46);const S=new z(new Wt(.2,14,10),a);S.scale.set(.95,.36,1.25),S.position.set(0,.76,-.2);const y=new z(new Ct(.28,.05,.16),a);y.position.set(0,.74,-.42);const g=new z(new $n(.27,.038,8,16,Math.PI*1.15),r);g.rotation.y=Math.PI/2,g.rotation.z=.15,g.position.set(0,.3,-.52);const A=new z(new $n(.26,.032,8,14,Math.PI),r);A.rotation.y=Math.PI/2,A.position.set(0,.28,.58);const T=Lr();T.position.set(0,.24,.58);const w=Lr();w.position.set(0,.24,-.52);const B=new Se,I=new z(new Re(.022,.028,.46,8),l);I.position.set(0,.9,.4),I.rotation.x=-.18;const D=new z(new Re(.018,.018,.78,8),l);D.rotation.z=Math.PI/2,D.position.set(0,1.1,.36);const U=new z(new Re(.03,.03,.13,8),ht(1710618,{roughness:.85}));U.rotation.z=Math.PI/2,U.position.set(-.36,1.1,.36);const R=U.clone();R.position.x=.36;const C=new z(new Re(.01,.01,.16,6),l);C.position.set(-.34,1.2,.36),C.rotation.z=.45;const F=C.clone();F.position.x=.34,F.rotation.z=-.45;const q=new z(new Wt(.05,10,8),l);q.scale.set(1,.72,.35),q.position.set(-.42,1.28,.36);const j=q.clone();j.position.x=.42,B.add(I,D,U,R,C,F,q,j);const nt=new z(new Wt(.085,12,10),ht(16774866,{emissive:16769162,emissiveIntensity:1.35,roughness:.2}));nt.scale.set(1,.85,.7),nt.position.set(0,.74,.68);const at=new z(new $n(.09,.012,8,16),l);at.position.set(0,.74,.66);const tt=new z(new Wt(.07,10,8),ht(16722474,{emissive:13898772,emissiveIntensity:1.4}));tt.scale.set(1.5,.55,.4),tt.position.set(0,.58,-.64);const ct=new z(new ke(.38,.16),new ce({map:dc(s)}));ct.position.set(0,.64,-.68),ct.rotation.y=Math.PI;const Z=new z(new Ct(.08,.1,.04),a);Z.position.set(0,.54,-.64);const yt=new Se,ot=ht(13010498,{roughness:.7}),vt=ht(1710618,{roughness:.78}),Gt=ht(2371652,{roughness:.82}),jt=new z(new di(.15,.32,5,10),vt);jt.position.set(0,1.14,-.14),jt.rotation.x=.32;const Q=new z(new ke(.32,.36),new ce({map:Pd(t)}));Q.position.set(0,1.16,-.32),Q.rotation.y=Math.PI,Q.rotation.x=-.32;const st=new z(new Wt(.13,10,8),Gt);st.position.set(0,.88,-.16);const ft=new z(new di(.055,.22,3,6),Gt);ft.position.set(-.1,.7,-.02),ft.rotation.x=1.05;const gt=ft.clone();gt.position.x=.1;const Ut=new z(new di(.045,.2,3,6),Gt);Ut.position.set(-.11,.48,.16),Ut.rotation.x=.15;const Yt=Ut.clone();Yt.position.x=.11;const $t=new z(new Ct(.09,.06,.16),a);$t.position.set(-.11,.36,.2);const Me=$t.clone();Me.position.x=.11;const Qt=new z(new di(.038,.3,3,6),vt);Qt.position.set(-.2,1.08,.1),Qt.rotation.x=1.05,Qt.rotation.z=.42;const we=Qt.clone();we.position.x=.2,we.rotation.z=-.42;const G=new z(new Wt(.042,8,6),ot);G.position.set(-.34,1.1,.36);const je=G.clone();je.position.x=.34;const oe=new z(new Re(.045,.05,.08,8),ot);oe.position.set(0,1.36,-.08);const se=e==="white"?16053492:e==="invite"?13938487:1447446,kt=new z(new Wt(.165,16,12),ht(se,{roughness:.32}));kt.scale.set(1,.92,1.05),kt.position.set(0,1.5,-.06);const xe=new z(new Wt(.15,14,10,0,Math.PI*2,.15,Math.PI*.42),ht(1714224,{metalness:.45,roughness:.12,transparent:!0,opacity:.78}));xe.rotation.x=1.15,xe.position.set(0,1.48,.02);const Ht=new z(new $n(.15,.012,6,16,Math.PI),ht(se,{roughness:.35}));Ht.rotation.x=Math.PI/2,Ht.position.set(0,1.42,.04),yt.add(jt,Q,st,ft,gt,Ut,Yt,$t,Me,Qt,we,G,je,oe,kt,xe,Ht);const N=new z(new Re(.028,.034,.28,8),ht(9080982,{metalness:.7}));N.rotation.x=Math.PI/2,N.position.set(.16,.3,-.72);const b=new z(new Hn(.055,.48,7),new ce({color:16742936,transparent:!0,opacity:.95}));b.rotation.x=-Math.PI/2,b.position.set(.16,.3,-1.05);const Y=new z(new Hn(.028,.3,7),new ce({color:8057087,transparent:!0,opacity:.95}));Y.rotation.x=-Math.PI/2,Y.position.set(.16,.3,-.96);const rt=new z(new Wt(.045,6,5),new ce({color:16756736,transparent:!0,opacity:.7}));return rt.scale.set(.7,.7,2.4),rt.position.set(.16,.3,-1.28),i.add(N),b.visible=!1,Y.visible=!1,rt.visible=!1,i.add(h,u,d,m,p,_,v,M,S,y,g,A,T,w,B,nt,at,tt,ct,Z,yt,b,Y,rt,bn(.85)),i.userData.rider=yt,i.userData.torso=Q,i.userData.spin=[T,w],i.userData.flame=[b,Y,rt],i}function oy(s,t){const i=s.userData.torso.material;i.map=Pd(t),i.needsUpdate=!0}function ay(s,t){const e=new Se;if(s==="bus"){const i=new z(new Ct(1.98,1.22,5.15),ht(1920913,{roughness:.32}));i.position.y=1.08;const r=new z(new Wt(.96,12,8),ht(16054267,{roughness:.32}));r.scale.set(1.02,.7,.52),r.position.set(0,1.05,2.28);const a=new z(new Ct(2.02,.42,5.2),ht(16054267));a.position.y=1.18;const l=new z(new Ct(2,.28,5.18),ht(1457784));l.position.y=.52;const h=new z(new Wt(.98,12,8),ht(16251903));h.scale.set(1.02,.26,2.45),h.position.y=1.78,e.add(l);const u=ht(9352392,{metalness:.35,roughness:.12,transparent:!0,opacity:.88}),d=new z(new ke(1.55,.72),u);d.position.set(0,1.46,2.56);const m=d.clone();m.position.z=-2.56,m.rotation.y=Math.PI;for(const g of[-1.4,-.4,.6,1.5]){const A=new z(new ke(.72,.46),u);A.position.set(.94,1.32,g),A.rotation.y=Math.PI/2;const T=A.clone();T.position.x=-.94,T.rotation.y=-Math.PI/2,e.add(A,T)}const p=new z(new Wt(.11,8,6),ht(16773828,{emissive:16769162,emissiveIntensity:.9}));p.position.set(-.55,.72,2.52);const _=p.clone();_.position.x=.55;const v=new z(new Ct(.22,.12,.04),ht(16722474,{emissive:11145232,emissiveIntensity:.8}));v.position.set(-.6,.85,-2.56);const M=v.clone();M.position.x=.6;for(const[g,A]of[[-.78,1.5],[.78,1.5],[-.78,-1.5],[.78,-1.5]]){const T=Lr(.32,.1);T.position.set(g,.34,A),e.add(T)}const S=new z(new ke(1.35,.32),new ce({map:dc("KADAMBA")}));S.position.set(0,1.62,-2.55),S.rotation.y=Math.PI;const y=new z(new ke(1.25,.26),new ce({map:Di(["PANAJI"],"#f4f1e6","#121212",512,128)}));y.position.set(0,1.82,2.55),e.add(i,r,a,h,d,m,p,_,v,M,S,y,bn(1.6))}else if(s==="cow"){const i=ht(16052194,{roughness:.85}),r=ht(8011298,{roughness:.86}),a=new z(new Wt(.46,12,10),i);a.scale.set(.62,.58,1.95),a.position.y=1.16;const l=new z(new Wt(.28,10,8),ht(15258292));l.scale.set(.9,.45,1.5),l.position.set(0,.82,.02);const h=new z(new Wt(.2,8,6),i);h.position.set(0,1.18,.22);const u=new z(new Wt(.24,10,8),i);u.scale.set(.9,.82,1.2),u.position.set(0,.98,.82);const d=new z(new Re(.12,.16,.28,8),i);d.position.set(0,.92,.62),d.rotation.x=.7,e.add(d);const m=new z(new Wt(.09,6,6),i);m.scale.set(.45,1.15,.35),m.position.set(-.2,1.05,.74);const p=m.clone();p.position.x=.2;const _=new z(new Wt(.12,8,6),ht(15186084));_.position.set(0,.86,1.05);const v=new z(new Hn(.035,.28,6),ht(15259568));v.position.set(-.12,1.22,.74),v.rotation.z=.7;const M=v.clone();M.position.x=.12,M.rotation.z=-.7;const S=new z(new Wt(.22,8,6),r);S.scale.set(1.05,.62,1.45),S.position.set(.24,.98,.04);const y=S.clone();y.position.set(-.2,.94,-.28),y.scale.set(.9,.55,1.15);const g=S.clone();g.position.set(.08,1.02,-.42),g.scale.set(.7,.45,.8);const A=new z(new Re(.028,.02,.62,6),i);A.position.set(0,.78,-.92),A.rotation.x=.35;const T=new z(new Wt(.07,6,6),r);T.position.set(0,.46,-1.02),e.add(g,T);for(const[w,B]of[[-.3,.42],[.3,.42],[-.3,-.5],[.3,-.5]]){const I=new z(new Re(.05,.058,.86,6),ht(12888194));I.position.set(w,.44,B);const D=new z(new Re(.062,.062,.07,6),ht(2763306));D.position.set(w,.04,B),e.add(I,D)}e.add(a,l,h,u,m,p,_,v,M,S,y,A,bn(.95)),e.scale.setScalar(1.28)}else if(s==="rival"){const i=gy(t);e.add(i,bn(.7)),e.userData.spin=i.userData.spin}else if(s==="boost"){for(let i=0;i<3;i++){const r=new z(new Hn(.28,.42,3),ht(i===1?6087167:16756736,{emissive:i===1?2795720:16747008,emissiveIntensity:.8}));r.rotation.x=-Math.PI/2,r.position.set(0,.08,-.42+i*.38),e.add(r)}e.add(bn(.55))}else if(s==="ramp"){const i=new z(new Ct(1.9,.16,2.8),ht(15778841,{roughness:.45}));i.position.set(0,.42,.1),i.rotation.x=-.34;const r=new z(new Ct(1.95,.7,.18),ht(1513239));r.position.set(0,.38,1.35);for(let u=0;u<5;u++){const d=new z(new Ct(1.92,.04,.18),ht(u%2?1513239:16769162));d.position.set(0,.52,-.9+u*.48),d.rotation.x=-.34,e.add(d)}for(const u of[-.95,.95]){const d=new z(new Ct(.08,.08,2.6),ht(15778841));d.position.set(u,.72,.05),d.rotation.x=-.34,e.add(d)}const a=new z(new ke(2.15,.62),new ce({map:Di(["ZUARI RAMP","WORK IN PROGRESS"],"#111111","#ffe08a",768,220),side:Oe}));a.position.set(0,1.45,-1.25),a.rotation.y=Math.PI;const l=new z(new Ct(.08,1.35,.08),ht(3355443));l.position.set(.85,.68,-1.25);const h=l.clone();h.position.x=-.85,e.add(i,r,a,l,h,bn(1.2))}else if(s==="taxi"||s==="hatch"||s==="jeep"||s==="delivery"){const i=py(s);e.add(i,bn(s==="delivery"?.7:1.15)),e.userData.spin=i.userData.spin}else if(s==="barrier"){const i=ht(15909656,{roughness:.42}),r=ht(1315860,{roughness:.5}),a=ht(2894892,{metalness:.35,roughness:.55});for(const l of[-.7,.7]){const h=new z(new Ct(.08,.98,.08),i);h.position.set(l,.5,.2),h.rotation.x=.32;const u=h.clone();u.position.z=-.2,u.rotation.x=-.32;const d=new z(new Ct(.34,.1,.58),a);d.position.set(l,.05,0);const m=new z(new Ct(.3,.12,.22),ht(12891274,{roughness:.95}));m.position.set(l,.14,.28),e.add(h,u,d,m)}for(const l of[.52,.86]){for(let u=0;u<7;u++){const d=new z(new Ct(.2,.15,.07),u%2?r:i);d.position.set(-.6+u*.2,l,0),e.add(d)}const h=new z(new Ct(1.48,.035,.08),ht(16774866,{emissive:16770976,emissiveIntensity:.7,roughness:.25}));h.position.set(0,l+.09,.01),e.add(h)}for(const l of[-1.02,1.02]){const h=new z(new Hn(.13,.42,10),ht(15690258,{roughness:.55}));h.position.set(l,.24,.22);const u=new z(new Re(.075,.095,.06,10),ht(16052712));u.position.set(l,.28,.22);const d=new z(new Ct(.28,.045,.28),a);d.position.set(l,.025,.22),e.add(h,u,d)}e.add(bn(1.05))}else if(s==="pothole"){const i=new z(new Re(.48,.64,.08,16),ht(591879,{roughness:1}));i.position.y=.05;const r=To(.5,789258,.07),a=To(.78,9077366,.112),l=To(.98,6047282,.094),h=To(.64,2762532,.088);for(let p=0;p<14;p++){const _=new z(new Wo(.045+p%4*.016,0),ht(p%2?10129796:3814446,{roughness:1})),v=p*.45;_.position.set(Math.cos(v)*(.72+p%3*.06),.118,Math.sin(v)*(.66+p%2*.07)),_.rotation.set(p*.4,p*.7,p*.2),e.add(_)}for(const[p,_,v,M]of[[.32,.38,.7,.86],[-.36,.22,-.9,.7],[.1,-.42,.2,.78]]){const S=new z(new Ct(M,.014,.034),ht(1710102,{roughness:1}));S.position.set(p,.114,_),S.rotation.y=v,e.add(S)}const u=new z(new Hn(.14,.46,10),ht(15690258,{roughness:.55}));u.position.set(1.02,.3,-.22);const d=new z(new Re(.08,.1,.06,10),ht(16249834));d.position.set(1.02,.34,-.22);const m=new z(new Ct(.3,.045,.3),ht(2236962));m.position.set(1.02,.09,-.22),e.add(l,a,h,i,r,u,d,m,bn(1.05))}else{const i=new z(new Ct(1.7,.1,.46),ht(14726179));i.position.y=.14;for(let r=-3;r<=3;r++){const a=new z(new Ct(.16,.11,.47),ht(r%2===0?1710618:14726179));a.position.set(r*.22,.15,0),e.add(a)}e.add(i,bn(.9))}return e}function ly(){const t=[],e=[],i=[],r=(l,h,u,d,m)=>(t.push(l,h,u),e.push(d,m),t.length/3-1);for(let l=0;l<=8;l++){const h=l/8,u=h*2.15,d=Math.sin(h*Math.PI)*.28-h*h*.95,m=.07+Math.sin(h*Math.PI)*.16;if(r(-m,d,u,0,h),r(m,d,u,1,h),l<8){const p=l*2;i.push(p,p+1,p+2,p+1,p+3,p+2)}}for(let l=1;l<8;l++){const h=l/8,u=h*2.15,d=Math.sin(h*Math.PI)*.28-h*h*.95,m=.28*Math.sin(h*Math.PI);for(const p of[-1,1]){const _=r(p*.04,d,u,.5,h),v=r(p*m,d-.04,u+.16,p<0?0:1,h),M=r(p*.05,d-.02,u+.28,.5,h+.08);i.push(_,v,M)}}const a=new ln;return a.setAttribute("position",new ge(t,3)),a.setAttribute("uv",new ge(e,2)),a.setIndex(i),a.computeVertexNormals(),a}const cy=ly();function hy(){const s=new Se,t=ht(9067058,{roughness:.92}),e=ht(7226662,{roughness:.95});let i=0,r=0;for(let h=0;h<9;h++){const u=.13-h*.005,d=new z(new Re(u-.008,u,.42,8),t);r+=.035,i+=.38,d.position.set(r,i,0),d.rotation.z=-.07;const m=new z(new $n(u+.01,.018,5,10),e);m.rotation.x=Math.PI/2,m.position.set(r,i+.16,0),s.add(d,m)}const a=new Se;a.position.set(r,i+.12,0);const l=new Qi({map:sy(),color:16777215,gradientMap:Os,side:Oe});for(let h=0;h<8;h++){const u=new z(cy,l);u.rotation.y=h/8*Math.PI*2,u.rotation.x=.72+h%2*.12,u.rotation.z=(h%2===0?1:-1)*.08,a.add(u)}for(let h=0;h<4;h++){const u=new z(new Wt(.085,8,6),ht(7029286,{roughness:.8}));u.position.set(Math.cos(h*1.7)*.14,-.1,Math.sin(h*1.7)*.14),a.add(u)}return s.add(a,bn(.7)),s.userData.crown=a,s}function uy(){const s=new Se,t=new z(new Re(.16,.24,2.4,7),ht(5913122,{roughness:.9}));t.position.y=1.2;const e=ht(1926192,{roughness:.88}),i=ht(3114048,{roughness:.82}),r=[[0,2.35,0,1.25,!1],[.85,2.15,.25,.9,!0],[-.8,2.2,-.2,.95,!0],[.2,2.95,-.25,.78,!1],[-.25,1.9,.7,.72,!0],[.45,2.55,.55,.6,!1],[-.5,2.7,-.45,.58,!0]];s.add(t);for(const[a,l,h,u,d]of r){const m=new z(new Wt(u,8,6),d?i:e);m.scale.set(1.15,.78,1.05),m.position.set(a,l,h),s.add(m)}return s.add(bn(1.1)),s}const Mu=new Map;function dy(s,t){const e=`${s}|${t}`,i=Mu.get(e);if(i)return i;const r=iy(s,t);return Mu.set(e,r),r}function fy(s,t=!1,e="#2f6b45"){const i=new Se,r=t?5.8:4.5,a=`#${s.toString(16).padStart(6,"0")}`,l=new z(new Ct(4.4,r,3.8),new Qi({map:dy(a,e),gradientMap:Os}));l.position.y=r/2+.12;const h=new z(new Ct(4.55,.28,3.95),ht(15985368));h.position.y=.14;const u=new z(new Ct(5.2,.16,4.6),new Qi({map:Gl(),gradientMap:Os}));u.position.y=r+.18;const d=new z(new Hn(3.55,1.55,4),new Qi({map:Gl(),color:16765636,gradientMap:Os}));d.position.y=r+.9,d.rotation.y=Math.PI/4;for(const S of[-2.15,2.15]){const y=new z(new Ct(.16,r,.16),ht(16249834));y.position.set(S,r/2+.12,1.92),i.add(y)}const m=new z(new Ct(4.55,.14,3.95),ht(16249834));m.position.y=r+.02;const p=new z(new Ct(2.6,.08,.72),ht(16249318));p.position.set(0,2.5,2.1),i.add(m);const _=new Se,v=new z(new Ct(2.6,.04,.04),ht(2763306,{metalness:.55}));v.position.set(0,2.92,2.42),_.add(v);for(let S=-4;S<=4;S++){const y=new z(new Ct(.03,.4,.03),ht(2763306,{metalness:.5}));y.position.set(S*.3,2.72,2.42),_.add(y)}const M=new z(new Wt(.28,8,6),ht(12860266,{roughness:.8}));return M.scale.set(1.4,.7,.8),M.position.set(-1.6,1.1,1.95),i.add(l,h,u,d,p,_,M),i}function Su(s){const t=new Se,e=new z(new ke(5.4,2.5),new ce({map:Di(s,"#121212","#ffffff"),side:Oe}));e.position.y=2.7;const i=new z(new Ct(5.6,2.7,.1),ht(3815994,{metalness:.45}));i.position.set(0,2.7,-.06);const r=new z(new Re(.07,.08,2.6,8),ht(5921370,{metalness:.55}));r.position.set(-1.9,1.3,-.08);const a=r.clone();a.position.x=1.9;const l=new z(new Ct(3.9,.06,.06),ht(4868682,{metalness:.5}));return l.position.set(0,1.5,-.08),t.add(i,e,r,a,l,bn(1.4)),t}function To(s,t,e){const i=new Md,r=16;for(let l=0;l<=r;l++){const h=l/r*Math.PI*2,u=s*(.82+l*13%5*.05),d=Math.cos(h)*u,m=Math.sin(h)*u;l===0?i.moveTo(d,m):i.lineTo(d,m)}const a=new z(new uc(i),ht(t,{roughness:1}));return a.rotation.x=-Math.PI/2,a.position.y=e,a}function py(s){const t=new Se,e=[],i=(r,a,l=.28)=>{const h=new z(new Re(l,l,.16,10),ht(1513239,{roughness:.9}));h.rotation.z=Math.PI/2,h.position.set(r,l,a),t.add(h),e.push(h)};if(s==="delivery"){const r=new z(new Ct(.42,.28,1.15),ht(15778841,{roughness:.4}));r.position.y=.48;const a=new z(new Ct(.5,.42,.42),ht(2059066));a.position.set(0,.78,-.42);const l=new z(new di(.12,.28,3,6),ht(2902652));l.position.set(0,.95,.02);const h=new z(new Wt(.13,8,6),ht(16053492));h.position.set(0,1.28,.02),i(0,.42,.2),i(0,-.42,.2),t.add(r,a,l,h)}else{const r=s==="taxi"?15778841:s==="jeep"?3093296:s==="hatch"?13777723:12963542,a=s==="taxi"?1513239:s==="jeep"?3817528:2764854,l=new z(new Ct(1.52,.4,s==="jeep"?2.55:2.85),ht(r,{roughness:.3,metalness:.22}));l.position.y=.5;const h=new z(new Wt(.72,10,8),ht(r,{roughness:.28,metalness:.25}));h.scale.set(1.02,.28,.78),h.position.set(0,.6,.92);const u=new z(new Wt(.62,10,8),ht(r));u.scale.set(1.15,.28,.55),u.position.set(0,.58,-1.05);const d=new z(new Ct(1.32,s==="jeep"?.08:.46,s==="jeep"?1.05:1.28),ht(a,{roughness:.3}));d.position.set(0,s==="jeep"?1.16:.96,s==="jeep"?-.2:-.08);const m=new z(new ke(1.16,.36),ht(7315124,{metalness:.45,roughness:.08,transparent:!0,opacity:.78}));m.position.set(0,.94,s==="jeep"?.38:.56),m.rotation.x=-.48;const p=m.clone();p.position.z=-.68,p.rotation.x=.42;const _=new z(new Ct(1.5,.12,.12),ht(2763306));_.position.set(0,.32,1.42),t.add(h,u,p,_);const v=new z(new Wt(.09,8,6),ht(16773828,{emissive:16769162,emissiveIntensity:.9}));v.position.set(-.5,.52,1.4);const M=v.clone();M.position.x=.5;const S=new z(new Ct(.22,.1,.05),ht(16722474,{emissive:11145232,emissiveIntensity:.8}));S.position.set(-.48,.52,-1.42);const y=S.clone();if(y.position.x=.48,t.add(S,y),s==="taxi"){const A=new z(new Ct(.58,.18,.18),new ce({map:Di(["TAXI"],"#111111","#f0c419",256,96)}));A.position.set(0,1.38,.08);const T=new z(new Ct(1.05,.04,.7),ht(2763306,{metalness:.4}));T.position.set(0,1.24,-.15),t.add(A,T)}if(s==="jeep"){const A=new z(new $n(.62,.035,6,12,Math.PI),ht(1710618,{metalness:.4}));A.rotation.y=Math.PI/2,A.position.set(0,.78,-.15),t.add(A)}for(const[A,T]of[[-.68,.85],[.68,.85],[-.68,-.85],[.68,-.85]]){const w=Lr(.28,.08);w.position.set(A,.28,T),t.add(w),e.push(w)}const g=new z(new ke(.36,.12),new ce({map:dc(s==="taxi"?"GA 01":"GA 03")}));g.position.set(0,.4,-1.46),g.rotation.y=Math.PI,t.add(l,d,m,v,M,g)}return t.userData.spin=e,t}function my(s){const t=new Se,e=ht(3814444,{metalness:.4,roughness:.42}),i=new z(new Ct(.22,5.7,.22),e);i.position.set(-4.35,2.85,0);const r=i.clone();r.position.x=4.35;const a=new z(new Ct(9,.18,.22),e);a.position.y=5.62;const l=new z(new ke(3.8,.62),new ce({map:Di([s],"#111111","#ffd27a",1024,256),side:Oe}));return l.position.set(0,5.18,-.08),l.rotation.y=Math.PI,t.add(i,r,a,l),t}function _y(){const s=new Se,t=new z(new Ct(3.2,.05,4.4),ht(2761752,{emissive:3811856,emissiveIntensity:.2}));t.position.y=.03;const e=new z(new Ct(.12,2.4,.12),ht(3814444));e.position.set(-1.3,1.2,-1.6);const i=e.clone();i.position.x=1.3;const r=new z(new Ct(3,.1,2.2),ht(5913112,{emissive:16756736,emissiveIntensity:.25}));r.position.set(0,2.4,-1.4);const a=new z(new ke(2.2,.46),new ce({map:Di(["PITSTOP"],"#111111","#ffd27a",1024,256),side:Oe}));return a.position.set(0,2.05,-.4),a.rotation.y=Math.PI,s.add(t,e,i,r,a),s}const wu=[2060267,3120708,15778841,16052714,14904108,8080895,1746598];function gy(s){const t=new Se;let e=0;for(let _=0;_<s.length;_++)e=(e+s.charCodeAt(_)*(_+3))%wu.length;const i=wu[e],r=new z(new Wt(.3,12,10),ht(i,{metalness:.35,roughness:.28}));r.scale.set(.9,.72,1.4),r.position.set(0,.5,-.08);const a=new z(new Wt(.24,10,8),ht(i,{metalness:.3,roughness:.3}));a.scale.set(.95,1.1,.72),a.position.set(0,.66,.4);const l=new z(new Wt(.16,8,6),ht(1513239));l.scale.set(1,.4,1.3),l.position.set(0,.74,-.18);const h=new z(new di(.13,.3,3,6),ht(e%2?1911364:1710618));h.position.set(0,1.08,-.1),h.rotation.x=.25;const u=new z(new Wt(.15,10,8),ht(e%3===0?16053492:2105376));u.position.set(0,1.42,-.04);const d=new z(new Wt(.05,8,6),ht(16722474,{emissive:13898772,emissiveIntensity:1.1}));d.position.set(0,.52,-.52),t.add(l,d);const m=[];for(const _ of[.5,-.46]){const v=Lr(.22,.06);v.position.set(0,.22,_),t.add(v),m.push(v)}const p=new z(new Re(.016,.016,.62,6),ht(14212836,{metalness:.6}));return p.rotation.z=Math.PI/2,p.position.set(0,1.02,.34),t.add(r,a,h,u,p),t.scale.setScalar(1.18),t.userData.spin=m,t}function vy(){const s=new Se,t=[14826299,15778841,3120708,3108827,16052714],e=new z(new Re(.015,.015,8.4,5),ht(3811868));e.rotation.z=Math.PI/2,e.position.y=5.58,s.add(e);for(const i of[-4.15,4.15]){const r=new z(new Re(.05,.06,5.5,6),ht(5916212));r.position.set(i,2.75,0),s.add(r)}for(let i=0;i<9;i++){const r=new z(new Hn(.11,.28,3),ht(t[i%t.length],{roughness:.7}));r.rotation.x=Math.PI,r.position.set(-3.4+i*.85,5.28,0),s.add(r)}return s}function xy(){const s=new Se,t=ht(3111480,{roughness:.8}),e=ht(14826394,{roughness:.55}),i=new z(new Re(.05,.07,.7,6),ht(6963752));i.position.y=.35,s.add(i);for(let r=0;r<7;r++){const a=new z(new Wt(.32+r%2*.1,8,6),r%2?e:t);a.position.set((r-3)*.2,.7+r%3*.14,r%2*.14),s.add(a)}return s}function yy(){const s=new Se,t=new z(new Ct(3.4,2.1,2.5),ht(12886122));t.position.y=1.05;const e=new z(new Ct(3.5,.08,2.6),ht(9069112));e.position.y=2.12;const i=new z(new Hn(2.5,.85,4),new Qi({map:Gl(),gradientMap:Os}));i.position.y=2.55,i.rotation.y=Math.PI/4;const r=new z(new Ct(3.2,.06,1.1),ht(13777711));r.position.set(0,1.85,1.5),r.rotation.x=.25;const a=new z(new ke(1.6,.4),new ce({map:Di(["SHACK"],"#1b4d3e","#f6e7b2",512,160)}));return a.position.set(0,1.55,1.28),s.add(t,e,i,r,a),s}class My{constructor(t,e,i){He(this,"renderer");He(this,"scene",new md);He(this,"camera",new An(40,1,.1,40));He(this,"scooter");He(this,"host");this.host=t,this.renderer=new pd({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),t.appendChild(this.renderer.domElement),this.scene.background=new he(16777215),this.scene.add(new Ad(16777215,12303291,1.1));const r=new Cd(16777215,1.2);r.position.set(3,6,4),this.scene.add(r),this.scooter=Vl("GA 01",e,i),this.scene.add(this.scooter),this.camera.position.set(1.55,1.28,-3.15),this.camera.lookAt(0,.82,0),this.resize()}setLook(t,e){this.scene.remove(this.scooter),this.scooter=Vl("GA 01",t,e),this.scene.add(this.scooter),oy(this.scooter,t)}resize(){const t=this.host.clientWidth||320,e=this.host.clientHeight||240;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}render(t){this.scooter.rotation.y=Math.sin(t*7e-4)*.4,this.renderer.render(this.scene,this.camera)}dispose(){this.renderer.dispose(),this.renderer.domElement.remove()}}function Sy(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var vr={exports:{}};/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */var wy=vr.exports,Eu;function Ey(){return Eu||(Eu=1,function(s,t){(function(e,i){i(t)})(wy,function(e){var i="1.9.4";function r(n){var o,c,f,x;for(c=1,f=arguments.length;c<f;c++){x=arguments[c];for(o in x)n[o]=x[o]}return n}var a=Object.create||function(){function n(){}return function(o){return n.prototype=o,new n}}();function l(n,o){var c=Array.prototype.slice;if(n.bind)return n.bind.apply(n,c.call(arguments,1));var f=c.call(arguments,2);return function(){return n.apply(o,f.length?f.concat(c.call(arguments)):arguments)}}var h=0;function u(n){return"_leaflet_id"in n||(n._leaflet_id=++h),n._leaflet_id}function d(n,o,c){var f,x,E,O;return O=function(){f=!1,x&&(E.apply(c,x),x=!1)},E=function(){f?x=arguments:(n.apply(c,arguments),setTimeout(O,o),f=!0)},E}function m(n,o,c){var f=o[1],x=o[0],E=f-x;return n===f&&c?n:((n-x)%E+E)%E+x}function p(){return!1}function _(n,o){if(o===!1)return n;var c=Math.pow(10,o===void 0?6:o);return Math.round(n*c)/c}function v(n){return n.trim?n.trim():n.replace(/^\s+|\s+$/g,"")}function M(n){return v(n).split(/\s+/)}function S(n,o){Object.prototype.hasOwnProperty.call(n,"options")||(n.options=n.options?a(n.options):{});for(var c in o)n.options[c]=o[c];return n.options}function y(n,o,c){var f=[];for(var x in n)f.push(encodeURIComponent(c?x.toUpperCase():x)+"="+encodeURIComponent(n[x]));return(!o||o.indexOf("?")===-1?"?":"&")+f.join("&")}var g=/\{ *([\w_ -]+) *\}/g;function A(n,o){return n.replace(g,function(c,f){var x=o[f];if(x===void 0)throw new Error("No value provided for variable "+c);return typeof x=="function"&&(x=x(o)),x})}var T=Array.isArray||function(n){return Object.prototype.toString.call(n)==="[object Array]"};function w(n,o){for(var c=0;c<n.length;c++)if(n[c]===o)return c;return-1}var B="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function I(n){return window["webkit"+n]||window["moz"+n]||window["ms"+n]}var D=0;function U(n){var o=+new Date,c=Math.max(0,16-(o-D));return D=o+c,window.setTimeout(n,c)}var R=window.requestAnimationFrame||I("RequestAnimationFrame")||U,C=window.cancelAnimationFrame||I("CancelAnimationFrame")||I("CancelRequestAnimationFrame")||function(n){window.clearTimeout(n)};function F(n,o,c){if(c&&R===U)n.call(o);else return R.call(window,l(n,o))}function q(n){n&&C.call(window,n)}var j={__proto__:null,extend:r,create:a,bind:l,get lastId(){return h},stamp:u,throttle:d,wrapNum:m,falseFn:p,formatNum:_,trim:v,splitWords:M,setOptions:S,getParamString:y,template:A,isArray:T,indexOf:w,emptyImageUrl:B,requestFn:R,cancelFn:C,requestAnimFrame:F,cancelAnimFrame:q};function nt(){}nt.extend=function(n){var o=function(){S(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},c=o.__super__=this.prototype,f=a(c);f.constructor=o,o.prototype=f;for(var x in this)Object.prototype.hasOwnProperty.call(this,x)&&x!=="prototype"&&x!=="__super__"&&(o[x]=this[x]);return n.statics&&r(o,n.statics),n.includes&&(at(n.includes),r.apply(null,[f].concat(n.includes))),r(f,n),delete f.statics,delete f.includes,f.options&&(f.options=c.options?a(c.options):{},r(f.options,n.options)),f._initHooks=[],f.callInitHooks=function(){if(!this._initHooksCalled){c.callInitHooks&&c.callInitHooks.call(this),this._initHooksCalled=!0;for(var E=0,O=f._initHooks.length;E<O;E++)f._initHooks[E].call(this)}},o},nt.include=function(n){var o=this.prototype.options;return r(this.prototype,n),n.options&&(this.prototype.options=o,this.mergeOptions(n.options)),this},nt.mergeOptions=function(n){return r(this.prototype.options,n),this},nt.addInitHook=function(n){var o=Array.prototype.slice.call(arguments,1),c=typeof n=="function"?n:function(){this[n].apply(this,o)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(c),this};function at(n){if(!(typeof L>"u"||!L||!L.Mixin)){n=T(n)?n:[n];for(var o=0;o<n.length;o++)n[o]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var tt={on:function(n,o,c){if(typeof n=="object")for(var f in n)this._on(f,n[f],o);else{n=M(n);for(var x=0,E=n.length;x<E;x++)this._on(n[x],o,c)}return this},off:function(n,o,c){if(!arguments.length)delete this._events;else if(typeof n=="object")for(var f in n)this._off(f,n[f],o);else{n=M(n);for(var x=arguments.length===1,E=0,O=n.length;E<O;E++)x?this._off(n[E]):this._off(n[E],o,c)}return this},_on:function(n,o,c,f){if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}if(this._listens(n,o,c)===!1){c===this&&(c=void 0);var x={fn:o,ctx:c};f&&(x.once=!0),this._events=this._events||{},this._events[n]=this._events[n]||[],this._events[n].push(x)}},_off:function(n,o,c){var f,x,E;if(this._events&&(f=this._events[n],!!f)){if(arguments.length===1){if(this._firingCount)for(x=0,E=f.length;x<E;x++)f[x].fn=p;delete this._events[n];return}if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}var O=this._listens(n,o,c);if(O!==!1){var X=f[O];this._firingCount&&(X.fn=p,this._events[n]=f=f.slice()),f.splice(O,1)}}},fire:function(n,o,c){if(!this.listens(n,c))return this;var f=r({},o,{type:n,target:this,sourceTarget:o&&o.sourceTarget||this});if(this._events){var x=this._events[n];if(x){this._firingCount=this._firingCount+1||1;for(var E=0,O=x.length;E<O;E++){var X=x[E],$=X.fn;X.once&&this.off(n,$,X.ctx),$.call(X.ctx||this,f)}this._firingCount--}}return c&&this._propagateEvent(f),this},listens:function(n,o,c,f){typeof n!="string"&&console.warn('"string" type argument expected');var x=o;typeof o!="function"&&(f=!!o,x=void 0,c=void 0);var E=this._events&&this._events[n];if(E&&E.length&&this._listens(n,x,c)!==!1)return!0;if(f){for(var O in this._eventParents)if(this._eventParents[O].listens(n,o,c,f))return!0}return!1},_listens:function(n,o,c){if(!this._events)return!1;var f=this._events[n]||[];if(!o)return!!f.length;c===this&&(c=void 0);for(var x=0,E=f.length;x<E;x++)if(f[x].fn===o&&f[x].ctx===c)return x;return!1},once:function(n,o,c){if(typeof n=="object")for(var f in n)this._on(f,n[f],o,!0);else{n=M(n);for(var x=0,E=n.length;x<E;x++)this._on(n[x],o,c,!0)}return this},addEventParent:function(n){return this._eventParents=this._eventParents||{},this._eventParents[u(n)]=n,this},removeEventParent:function(n){return this._eventParents&&delete this._eventParents[u(n)],this},_propagateEvent:function(n){for(var o in this._eventParents)this._eventParents[o].fire(n.type,r({layer:n.target,propagatedFrom:n.target},n),!0)}};tt.addEventListener=tt.on,tt.removeEventListener=tt.clearAllEventListeners=tt.off,tt.addOneTimeEventListener=tt.once,tt.fireEvent=tt.fire,tt.hasEventListeners=tt.listens;var ct=nt.extend(tt);function Z(n,o,c){this.x=c?Math.round(n):n,this.y=c?Math.round(o):o}var yt=Math.trunc||function(n){return n>0?Math.floor(n):Math.ceil(n)};Z.prototype={clone:function(){return new Z(this.x,this.y)},add:function(n){return this.clone()._add(ot(n))},_add:function(n){return this.x+=n.x,this.y+=n.y,this},subtract:function(n){return this.clone()._subtract(ot(n))},_subtract:function(n){return this.x-=n.x,this.y-=n.y,this},divideBy:function(n){return this.clone()._divideBy(n)},_divideBy:function(n){return this.x/=n,this.y/=n,this},multiplyBy:function(n){return this.clone()._multiplyBy(n)},_multiplyBy:function(n){return this.x*=n,this.y*=n,this},scaleBy:function(n){return new Z(this.x*n.x,this.y*n.y)},unscaleBy:function(n){return new Z(this.x/n.x,this.y/n.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=yt(this.x),this.y=yt(this.y),this},distanceTo:function(n){n=ot(n);var o=n.x-this.x,c=n.y-this.y;return Math.sqrt(o*o+c*c)},equals:function(n){return n=ot(n),n.x===this.x&&n.y===this.y},contains:function(n){return n=ot(n),Math.abs(n.x)<=Math.abs(this.x)&&Math.abs(n.y)<=Math.abs(this.y)},toString:function(){return"Point("+_(this.x)+", "+_(this.y)+")"}};function ot(n,o,c){return n instanceof Z?n:T(n)?new Z(n[0],n[1]):n==null?n:typeof n=="object"&&"x"in n&&"y"in n?new Z(n.x,n.y):new Z(n,o,c)}function vt(n,o){if(n)for(var c=o?[n,o]:n,f=0,x=c.length;f<x;f++)this.extend(c[f])}vt.prototype={extend:function(n){var o,c;if(!n)return this;if(n instanceof Z||typeof n[0]=="number"||"x"in n)o=c=ot(n);else if(n=Gt(n),o=n.min,c=n.max,!o||!c)return this;return!this.min&&!this.max?(this.min=o.clone(),this.max=c.clone()):(this.min.x=Math.min(o.x,this.min.x),this.max.x=Math.max(c.x,this.max.x),this.min.y=Math.min(o.y,this.min.y),this.max.y=Math.max(c.y,this.max.y)),this},getCenter:function(n){return ot((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,n)},getBottomLeft:function(){return ot(this.min.x,this.max.y)},getTopRight:function(){return ot(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(n){var o,c;return typeof n[0]=="number"||n instanceof Z?n=ot(n):n=Gt(n),n instanceof vt?(o=n.min,c=n.max):o=c=n,o.x>=this.min.x&&c.x<=this.max.x&&o.y>=this.min.y&&c.y<=this.max.y},intersects:function(n){n=Gt(n);var o=this.min,c=this.max,f=n.min,x=n.max,E=x.x>=o.x&&f.x<=c.x,O=x.y>=o.y&&f.y<=c.y;return E&&O},overlaps:function(n){n=Gt(n);var o=this.min,c=this.max,f=n.min,x=n.max,E=x.x>o.x&&f.x<c.x,O=x.y>o.y&&f.y<c.y;return E&&O},isValid:function(){return!!(this.min&&this.max)},pad:function(n){var o=this.min,c=this.max,f=Math.abs(o.x-c.x)*n,x=Math.abs(o.y-c.y)*n;return Gt(ot(o.x-f,o.y-x),ot(c.x+f,c.y+x))},equals:function(n){return n?(n=Gt(n),this.min.equals(n.getTopLeft())&&this.max.equals(n.getBottomRight())):!1}};function Gt(n,o){return!n||n instanceof vt?n:new vt(n,o)}function jt(n,o){if(n)for(var c=o?[n,o]:n,f=0,x=c.length;f<x;f++)this.extend(c[f])}jt.prototype={extend:function(n){var o=this._southWest,c=this._northEast,f,x;if(n instanceof st)f=n,x=n;else if(n instanceof jt){if(f=n._southWest,x=n._northEast,!f||!x)return this}else return n?this.extend(ft(n)||Q(n)):this;return!o&&!c?(this._southWest=new st(f.lat,f.lng),this._northEast=new st(x.lat,x.lng)):(o.lat=Math.min(f.lat,o.lat),o.lng=Math.min(f.lng,o.lng),c.lat=Math.max(x.lat,c.lat),c.lng=Math.max(x.lng,c.lng)),this},pad:function(n){var o=this._southWest,c=this._northEast,f=Math.abs(o.lat-c.lat)*n,x=Math.abs(o.lng-c.lng)*n;return new jt(new st(o.lat-f,o.lng-x),new st(c.lat+f,c.lng+x))},getCenter:function(){return new st((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new st(this.getNorth(),this.getWest())},getSouthEast:function(){return new st(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(n){typeof n[0]=="number"||n instanceof st||"lat"in n?n=ft(n):n=Q(n);var o=this._southWest,c=this._northEast,f,x;return n instanceof jt?(f=n.getSouthWest(),x=n.getNorthEast()):f=x=n,f.lat>=o.lat&&x.lat<=c.lat&&f.lng>=o.lng&&x.lng<=c.lng},intersects:function(n){n=Q(n);var o=this._southWest,c=this._northEast,f=n.getSouthWest(),x=n.getNorthEast(),E=x.lat>=o.lat&&f.lat<=c.lat,O=x.lng>=o.lng&&f.lng<=c.lng;return E&&O},overlaps:function(n){n=Q(n);var o=this._southWest,c=this._northEast,f=n.getSouthWest(),x=n.getNorthEast(),E=x.lat>o.lat&&f.lat<c.lat,O=x.lng>o.lng&&f.lng<c.lng;return E&&O},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(n,o){return n?(n=Q(n),this._southWest.equals(n.getSouthWest(),o)&&this._northEast.equals(n.getNorthEast(),o)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function Q(n,o){return n instanceof jt?n:new jt(n,o)}function st(n,o,c){if(isNaN(n)||isNaN(o))throw new Error("Invalid LatLng object: ("+n+", "+o+")");this.lat=+n,this.lng=+o,c!==void 0&&(this.alt=+c)}st.prototype={equals:function(n,o){if(!n)return!1;n=ft(n);var c=Math.max(Math.abs(this.lat-n.lat),Math.abs(this.lng-n.lng));return c<=(o===void 0?1e-9:o)},toString:function(n){return"LatLng("+_(this.lat,n)+", "+_(this.lng,n)+")"},distanceTo:function(n){return Ut.distance(this,ft(n))},wrap:function(){return Ut.wrapLatLng(this)},toBounds:function(n){var o=180*n/40075017,c=o/Math.cos(Math.PI/180*this.lat);return Q([this.lat-o,this.lng-c],[this.lat+o,this.lng+c])},clone:function(){return new st(this.lat,this.lng,this.alt)}};function ft(n,o,c){return n instanceof st?n:T(n)&&typeof n[0]!="object"?n.length===3?new st(n[0],n[1],n[2]):n.length===2?new st(n[0],n[1]):null:n==null?n:typeof n=="object"&&"lat"in n?new st(n.lat,"lng"in n?n.lng:n.lon,n.alt):o===void 0?null:new st(n,o,c)}var gt={latLngToPoint:function(n,o){var c=this.projection.project(n),f=this.scale(o);return this.transformation._transform(c,f)},pointToLatLng:function(n,o){var c=this.scale(o),f=this.transformation.untransform(n,c);return this.projection.unproject(f)},project:function(n){return this.projection.project(n)},unproject:function(n){return this.projection.unproject(n)},scale:function(n){return 256*Math.pow(2,n)},zoom:function(n){return Math.log(n/256)/Math.LN2},getProjectedBounds:function(n){if(this.infinite)return null;var o=this.projection.bounds,c=this.scale(n),f=this.transformation.transform(o.min,c),x=this.transformation.transform(o.max,c);return new vt(f,x)},infinite:!1,wrapLatLng:function(n){var o=this.wrapLng?m(n.lng,this.wrapLng,!0):n.lng,c=this.wrapLat?m(n.lat,this.wrapLat,!0):n.lat,f=n.alt;return new st(c,o,f)},wrapLatLngBounds:function(n){var o=n.getCenter(),c=this.wrapLatLng(o),f=o.lat-c.lat,x=o.lng-c.lng;if(f===0&&x===0)return n;var E=n.getSouthWest(),O=n.getNorthEast(),X=new st(E.lat-f,E.lng-x),$=new st(O.lat-f,O.lng-x);return new jt(X,$)}},Ut=r({},gt,{wrapLng:[-180,180],R:6371e3,distance:function(n,o){var c=Math.PI/180,f=n.lat*c,x=o.lat*c,E=Math.sin((o.lat-n.lat)*c/2),O=Math.sin((o.lng-n.lng)*c/2),X=E*E+Math.cos(f)*Math.cos(x)*O*O,$=2*Math.atan2(Math.sqrt(X),Math.sqrt(1-X));return this.R*$}}),Yt=6378137,$t={R:Yt,MAX_LATITUDE:85.0511287798,project:function(n){var o=Math.PI/180,c=this.MAX_LATITUDE,f=Math.max(Math.min(c,n.lat),-c),x=Math.sin(f*o);return new Z(this.R*n.lng*o,this.R*Math.log((1+x)/(1-x))/2)},unproject:function(n){var o=180/Math.PI;return new st((2*Math.atan(Math.exp(n.y/this.R))-Math.PI/2)*o,n.x*o/this.R)},bounds:function(){var n=Yt*Math.PI;return new vt([-n,-n],[n,n])}()};function Me(n,o,c,f){if(T(n)){this._a=n[0],this._b=n[1],this._c=n[2],this._d=n[3];return}this._a=n,this._b=o,this._c=c,this._d=f}Me.prototype={transform:function(n,o){return this._transform(n.clone(),o)},_transform:function(n,o){return o=o||1,n.x=o*(this._a*n.x+this._b),n.y=o*(this._c*n.y+this._d),n},untransform:function(n,o){return o=o||1,new Z((n.x/o-this._b)/this._a,(n.y/o-this._d)/this._c)}};function Qt(n,o,c,f){return new Me(n,o,c,f)}var we=r({},Ut,{code:"EPSG:3857",projection:$t,transformation:function(){var n=.5/(Math.PI*$t.R);return Qt(n,.5,-n,.5)}()}),G=r({},we,{code:"EPSG:900913"});function je(n){return document.createElementNS("http://www.w3.org/2000/svg",n)}function oe(n,o){var c="",f,x,E,O,X,$;for(f=0,E=n.length;f<E;f++){for(X=n[f],x=0,O=X.length;x<O;x++)$=X[x],c+=(x?"L":"M")+$.x+" "+$.y;c+=o?Bt.svg?"z":"x":""}return c||"M0 0"}var se=document.documentElement.style,kt="ActiveXObject"in window,xe=kt&&!document.addEventListener,Ht="msLaunchUri"in navigator&&!("documentMode"in document),N=xn("webkit"),b=xn("android"),Y=xn("android 2")||xn("android 3"),rt=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),dt=b&&xn("Google")&&rt<537&&!("AudioNode"in window),it=!!window.opera,zt=!Ht&&xn("chrome"),wt=xn("gecko")&&!N&&!it&&!kt,Rt=!zt&&xn("safari"),pe=xn("phantom"),_t="OTransition"in se,It=navigator.platform.indexOf("Win")===0,Zt=kt&&"transition"in se,Xt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!Y,Lt="MozPerspective"in se,me=!window.L_DISABLE_3D&&(Zt||Xt||Lt)&&!_t&&!pe,Kt=typeof orientation<"u"||xn("mobile"),be=Kt&&N,k=Kt&&Xt,Mt=!window.PointerEvent&&window.MSPointerEvent,et=!!(window.PointerEvent||Mt),lt="ontouchstart"in window||!!window.TouchEvent,bt=!window.L_NO_TOUCH&&(lt||et),Et=Kt&&it,ee=Kt&&wt,Ne=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,Ke=function(){var n=!1;try{var o=Object.defineProperty({},"passive",{get:function(){n=!0}});window.addEventListener("testPassiveEventSupport",p,o),window.removeEventListener("testPassiveEventSupport",p,o)}catch{}return n}(),ye=function(){return!!document.createElement("canvas").getContext}(),fn=!!(document.createElementNS&&je("svg").createSVGRect),Dn=!!fn&&function(){var n=document.createElement("div");return n.innerHTML="<svg/>",(n.firstChild&&n.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"}(),Or=!fn&&function(){try{var n=document.createElement("div");n.innerHTML='<v:shape adj="1"/>';var o=n.firstChild;return o.style.behavior="url(#default#VML)",o&&typeof o.adj=="object"}catch{return!1}}(),Fr=navigator.platform.indexOf("Mac")===0,ti=navigator.platform.indexOf("Linux")===0;function xn(n){return navigator.userAgent.toLowerCase().indexOf(n)>=0}var Bt={ie:kt,ielt9:xe,edge:Ht,webkit:N,android:b,android23:Y,androidStock:dt,opera:it,chrome:zt,gecko:wt,safari:Rt,phantom:pe,opera12:_t,win:It,ie3d:Zt,webkit3d:Xt,gecko3d:Lt,any3d:me,mobile:Kt,mobileWebkit:be,mobileWebkit3d:k,msPointer:Mt,pointer:et,touch:bt,touchNative:lt,mobileOpera:Et,mobileGecko:ee,retina:Ne,passiveEvents:Ke,canvas:ye,svg:fn,vml:Or,inlineSvg:Dn,mac:Fr,linux:ti},js=Bt.msPointer?"MSPointerDown":"pointerdown",Ni=Bt.msPointer?"MSPointerMove":"pointermove",Ks=Bt.msPointer?"MSPointerUp":"pointerup",Ui=Bt.msPointer?"MSPointerCancel":"pointercancel",ls={touchstart:js,touchmove:Ni,touchend:Ks,touchcancel:Ui},Js={touchstart:Tt,touchmove:pt,touchend:pt,touchcancel:pt},_i={},zr=!1;function jo(n,o,c){return o==="touchstart"&&W(),Js[o]?(c=Js[o].bind(this,c),n.addEventListener(ls[o],c,!1),c):(console.warn("wrong event specified:",o),p)}function P(n,o,c){if(!ls[o]){console.warn("wrong event specified:",o);return}n.removeEventListener(ls[o],c,!1)}function V(n){_i[n.pointerId]=n}function K(n){_i[n.pointerId]&&(_i[n.pointerId]=n)}function J(n){delete _i[n.pointerId]}function W(){zr||(document.addEventListener(js,V,!0),document.addEventListener(Ni,K,!0),document.addEventListener(Ks,J,!0),document.addEventListener(Ui,J,!0),zr=!0)}function pt(n,o){if(o.pointerType!==(o.MSPOINTER_TYPE_MOUSE||"mouse")){o.touches=[];for(var c in _i)o.touches.push(_i[c]);o.changedTouches=[o],n(o)}}function Tt(n,o){o.MSPOINTER_TYPE_TOUCH&&o.pointerType===o.MSPOINTER_TYPE_TOUCH&&sn(o),pt(n,o)}function Ot(n){var o={},c,f;for(f in n)c=n[f],o[f]=c&&c.bind?c.bind(n):c;return n=o,o.type="dblclick",o.detail=2,o.isTrusted=!1,o._simulated=!0,o}var Ft=200;function Jt(n,o){n.addEventListener("dblclick",o);var c=0,f;function x(E){if(E.detail!==1){f=E.detail;return}if(!(E.pointerType==="mouse"||E.sourceCapabilities&&!E.sourceCapabilities.firesTouchEvents)){var O=Mc(E);if(!(O.some(function($){return $ instanceof HTMLLabelElement&&$.attributes.for})&&!O.some(function($){return $ instanceof HTMLInputElement||$ instanceof HTMLSelectElement}))){var X=Date.now();X-c<=Ft?(f++,f===2&&o(Ot(E))):f=1,c=X}}}return n.addEventListener("click",x),{dblclick:o,simDblclick:x}}function ne(n,o){n.removeEventListener("dblclick",o.dblclick),n.removeEventListener("click",o.simDblclick)}var Nt=wn(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),ue=wn(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),Ee=ue==="webkitTransition"||ue==="OTransition"?ue+"End":"transitionend";function Ae(n){return typeof n=="string"?document.getElementById(n):n}function Ve(n,o){var c=n.style[o]||n.currentStyle&&n.currentStyle[o];if((!c||c==="auto")&&document.defaultView){var f=document.defaultView.getComputedStyle(n,null);c=f?f[o]:null}return c==="auto"?null:c}function Dt(n,o,c){var f=document.createElement(n);return f.className=o||"",c&&c.appendChild(f),f}function xt(n){var o=n.parentNode;o&&o.removeChild(n)}function yn(n){for(;n.firstChild;)n.removeChild(n.firstChild)}function fe(n){var o=n.parentNode;o&&o.lastChild!==n&&o.appendChild(n)}function Je(n){var o=n.parentNode;o&&o.firstChild!==n&&o.insertBefore(n,o.firstChild)}function Zn(n,o){if(n.classList!==void 0)return n.classList.contains(o);var c=pn(n);return c.length>0&&new RegExp("(^|\\s)"+o+"(\\s|$)").test(c)}function Vt(n,o){if(n.classList!==void 0)for(var c=M(o),f=0,x=c.length;f<x;f++)n.classList.add(c[f]);else if(!Zn(n,o)){var E=pn(n);Te(n,(E?E+" ":"")+o)}}function Pe(n,o){n.classList!==void 0?n.classList.remove(o):Te(n,v((" "+pn(n)+" ").replace(" "+o+" "," ")))}function Te(n,o){n.className.baseVal===void 0?n.className=o:n.className.baseVal=o}function pn(n){return n.correspondingElement&&(n=n.correspondingElement),n.className.baseVal===void 0?n.className:n.className.baseVal}function $e(n,o){"opacity"in n.style?n.style.opacity=o:"filter"in n.style&&Mn(n,o)}function Mn(n,o){var c=!1,f="DXImageTransform.Microsoft.Alpha";try{c=n.filters.item(f)}catch{if(o===1)return}o=Math.round(o*100),c?(c.Enabled=o!==100,c.Opacity=o):n.style.filter+=" progid:"+f+"(opacity="+o+")"}function wn(n){for(var o=document.documentElement.style,c=0;c<n.length;c++)if(n[c]in o)return n[c];return!1}function cn(n,o,c){var f=o||new Z(0,0);n.style[Nt]=(Bt.ie3d?"translate("+f.x+"px,"+f.y+"px)":"translate3d("+f.x+"px,"+f.y+"px,0)")+(c?" scale("+c+")":"")}function Ue(n,o){n._leaflet_pos=o,Bt.any3d?cn(n,o):(n.style.left=o.x+"px",n.style.top=o.y+"px")}function Oi(n){return n._leaflet_pos||new Z(0,0)}var $s,Qs,Ko;if("onselectstart"in document)$s=function(){ie(window,"selectstart",sn)},Qs=function(){Le(window,"selectstart",sn)};else{var tr=wn(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);$s=function(){if(tr){var n=document.documentElement.style;Ko=n[tr],n[tr]="none"}},Qs=function(){tr&&(document.documentElement.style[tr]=Ko,Ko=void 0)}}function Jo(){ie(window,"dragstart",sn)}function $o(){Le(window,"dragstart",sn)}var Br,Qo;function ta(n){for(;n.tabIndex===-1;)n=n.parentNode;n.style&&(kr(),Br=n,Qo=n.style.outlineStyle,n.style.outlineStyle="none",ie(window,"keydown",kr))}function kr(){Br&&(Br.style.outlineStyle=Qo,Br=void 0,Qo=void 0,Le(window,"keydown",kr))}function xc(n){do n=n.parentNode;while((!n.offsetWidth||!n.offsetHeight)&&n!==document.body);return n}function ea(n){var o=n.getBoundingClientRect();return{x:o.width/n.offsetWidth||1,y:o.height/n.offsetHeight||1,boundingClientRect:o}}var Bd={__proto__:null,TRANSFORM:Nt,TRANSITION:ue,TRANSITION_END:Ee,get:Ae,getStyle:Ve,create:Dt,remove:xt,empty:yn,toFront:fe,toBack:Je,hasClass:Zn,addClass:Vt,removeClass:Pe,setClass:Te,getClass:pn,setOpacity:$e,testProp:wn,setTransform:cn,setPosition:Ue,getPosition:Oi,get disableTextSelection(){return $s},get enableTextSelection(){return Qs},disableImageDrag:Jo,enableImageDrag:$o,preventOutline:ta,restoreOutline:kr,getSizedParentNode:xc,getScale:ea};function ie(n,o,c,f){if(o&&typeof o=="object")for(var x in o)ia(n,x,o[x],c);else{o=M(o);for(var E=0,O=o.length;E<O;E++)ia(n,o[E],c,f)}return this}var Xn="_leaflet_events";function Le(n,o,c,f){if(arguments.length===1)yc(n),delete n[Xn];else if(o&&typeof o=="object")for(var x in o)sa(n,x,o[x],c);else if(o=M(o),arguments.length===2)yc(n,function(X){return w(o,X)!==-1});else for(var E=0,O=o.length;E<O;E++)sa(n,o[E],c,f);return this}function yc(n,o){for(var c in n[Xn]){var f=c.split(/\d/)[0];(!o||o(f))&&sa(n,f,null,null,c)}}var na={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function ia(n,o,c,f){var x=o+u(c)+(f?"_"+u(f):"");if(n[Xn]&&n[Xn][x])return this;var E=function(X){return c.call(f||n,X||window.event)},O=E;!Bt.touchNative&&Bt.pointer&&o.indexOf("touch")===0?E=jo(n,o,E):Bt.touch&&o==="dblclick"?E=Jt(n,E):"addEventListener"in n?o==="touchstart"||o==="touchmove"||o==="wheel"||o==="mousewheel"?n.addEventListener(na[o]||o,E,Bt.passiveEvents?{passive:!1}:!1):o==="mouseenter"||o==="mouseleave"?(E=function(X){X=X||window.event,oa(n,X)&&O(X)},n.addEventListener(na[o],E,!1)):n.addEventListener(o,O,!1):n.attachEvent("on"+o,E),n[Xn]=n[Xn]||{},n[Xn][x]=E}function sa(n,o,c,f,x){x=x||o+u(c)+(f?"_"+u(f):"");var E=n[Xn]&&n[Xn][x];if(!E)return this;!Bt.touchNative&&Bt.pointer&&o.indexOf("touch")===0?P(n,o,E):Bt.touch&&o==="dblclick"?ne(n,E):"removeEventListener"in n?n.removeEventListener(na[o]||o,E,!1):n.detachEvent("on"+o,E),n[Xn][x]=null}function Fi(n){return n.stopPropagation?n.stopPropagation():n.originalEvent?n.originalEvent._stopped=!0:n.cancelBubble=!0,this}function ra(n){return ia(n,"wheel",Fi),this}function er(n){return ie(n,"mousedown touchstart dblclick contextmenu",Fi),n._leaflet_disable_click=!0,this}function sn(n){return n.preventDefault?n.preventDefault():n.returnValue=!1,this}function zi(n){return sn(n),Fi(n),this}function Mc(n){if(n.composedPath)return n.composedPath();for(var o=[],c=n.target;c;)o.push(c),c=c.parentNode;return o}function Sc(n,o){if(!o)return new Z(n.clientX,n.clientY);var c=ea(o),f=c.boundingClientRect;return new Z((n.clientX-f.left)/c.x-o.clientLeft,(n.clientY-f.top)/c.y-o.clientTop)}var kd=Bt.linux&&Bt.chrome?window.devicePixelRatio:Bt.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function wc(n){return Bt.edge?n.wheelDeltaY/2:n.deltaY&&n.deltaMode===0?-n.deltaY/kd:n.deltaY&&n.deltaMode===1?-n.deltaY*20:n.deltaY&&n.deltaMode===2?-n.deltaY*60:n.deltaX||n.deltaZ?0:n.wheelDelta?(n.wheelDeltaY||n.wheelDelta)/2:n.detail&&Math.abs(n.detail)<32765?-n.detail*20:n.detail?n.detail/-32765*60:0}function oa(n,o){var c=o.relatedTarget;if(!c)return!0;try{for(;c&&c!==n;)c=c.parentNode}catch{return!1}return c!==n}var Hd={__proto__:null,on:ie,off:Le,stopPropagation:Fi,disableScrollPropagation:ra,disableClickPropagation:er,preventDefault:sn,stop:zi,getPropagationPath:Mc,getMousePosition:Sc,getWheelDelta:wc,isExternalTarget:oa,addListener:ie,removeListener:Le},Ec=ct.extend({run:function(n,o,c,f){this.stop(),this._el=n,this._inProgress=!0,this._duration=c||.25,this._easeOutPower=1/Math.max(f||.5,.2),this._startPos=Oi(n),this._offset=o.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=F(this._animate,this),this._step()},_step:function(n){var o=+new Date-this._startTime,c=this._duration*1e3;o<c?this._runFrame(this._easeOut(o/c),n):(this._runFrame(1),this._complete())},_runFrame:function(n,o){var c=this._startPos.add(this._offset.multiplyBy(n));o&&c._round(),Ue(this._el,c),this.fire("step")},_complete:function(){q(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(n){return 1-Math.pow(1-n,this._easeOutPower)}}),_e=ct.extend({options:{crs:we,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(n,o){o=S(this,o),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(n),this._initLayout(),this._onResize=l(this._onResize,this),this._initEvents(),o.maxBounds&&this.setMaxBounds(o.maxBounds),o.zoom!==void 0&&(this._zoom=this._limitZoom(o.zoom)),o.center&&o.zoom!==void 0&&this.setView(ft(o.center),o.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=ue&&Bt.any3d&&!Bt.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),ie(this._proxy,Ee,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(n,o,c){if(o=o===void 0?this._zoom:this._limitZoom(o),n=this._limitCenter(ft(n),o,this.options.maxBounds),c=c||{},this._stop(),this._loaded&&!c.reset&&c!==!0){c.animate!==void 0&&(c.zoom=r({animate:c.animate},c.zoom),c.pan=r({animate:c.animate,duration:c.duration},c.pan));var f=this._zoom!==o?this._tryAnimatedZoom&&this._tryAnimatedZoom(n,o,c.zoom):this._tryAnimatedPan(n,c.pan);if(f)return clearTimeout(this._sizeTimer),this}return this._resetView(n,o,c.pan&&c.pan.noMoveStart),this},setZoom:function(n,o){return this._loaded?this.setView(this.getCenter(),n,{zoom:o}):(this._zoom=n,this)},zoomIn:function(n,o){return n=n||(Bt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+n,o)},zoomOut:function(n,o){return n=n||(Bt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-n,o)},setZoomAround:function(n,o,c){var f=this.getZoomScale(o),x=this.getSize().divideBy(2),E=n instanceof Z?n:this.latLngToContainerPoint(n),O=E.subtract(x).multiplyBy(1-1/f),X=this.containerPointToLatLng(x.add(O));return this.setView(X,o,{zoom:c})},_getBoundsCenterZoom:function(n,o){o=o||{},n=n.getBounds?n.getBounds():Q(n);var c=ot(o.paddingTopLeft||o.padding||[0,0]),f=ot(o.paddingBottomRight||o.padding||[0,0]),x=this.getBoundsZoom(n,!1,c.add(f));if(x=typeof o.maxZoom=="number"?Math.min(o.maxZoom,x):x,x===1/0)return{center:n.getCenter(),zoom:x};var E=f.subtract(c).divideBy(2),O=this.project(n.getSouthWest(),x),X=this.project(n.getNorthEast(),x),$=this.unproject(O.add(X).divideBy(2).add(E),x);return{center:$,zoom:x}},fitBounds:function(n,o){if(n=Q(n),!n.isValid())throw new Error("Bounds are not valid.");var c=this._getBoundsCenterZoom(n,o);return this.setView(c.center,c.zoom,o)},fitWorld:function(n){return this.fitBounds([[-90,-180],[90,180]],n)},panTo:function(n,o){return this.setView(n,this._zoom,{pan:o})},panBy:function(n,o){if(n=ot(n).round(),o=o||{},!n.x&&!n.y)return this.fire("moveend");if(o.animate!==!0&&!this.getSize().contains(n))return this._resetView(this.unproject(this.project(this.getCenter()).add(n)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new Ec,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),o.noMoveStart||this.fire("movestart"),o.animate!==!1){Vt(this._mapPane,"leaflet-pan-anim");var c=this._getMapPanePos().subtract(n).round();this._panAnim.run(this._mapPane,c,o.duration||.25,o.easeLinearity)}else this._rawPanBy(n),this.fire("move").fire("moveend");return this},flyTo:function(n,o,c){if(c=c||{},c.animate===!1||!Bt.any3d)return this.setView(n,o,c);this._stop();var f=this.project(this.getCenter()),x=this.project(n),E=this.getSize(),O=this._zoom;n=ft(n),o=o===void 0?O:o;var X=Math.max(E.x,E.y),$=X*this.getZoomScale(O,o),ut=x.distanceTo(f)||1,At=1.42,qt=At*At;function de(We){var $r=We?-1:1,Rf=We?$:X,Lf=$*$-X*X+$r*qt*qt*ut*ut,If=2*Rf*qt*ut,ga=Lf/If,sh=Math.sqrt(ga*ga+1)-ga,Df=sh<1e-9?-18:Math.log(sh);return Df}function mn(We){return(Math.exp(We)-Math.exp(-We))/2}function Qe(We){return(Math.exp(We)+Math.exp(-We))/2}function Ln(We){return mn(We)/Qe(We)}var Sn=de(0);function ps(We){return X*(Qe(Sn)/Qe(Sn+At*We))}function bf(We){return X*(Qe(Sn)*Ln(Sn+At*We)-mn(Sn))/qt}function Af(We){return 1-Math.pow(1-We,1.5)}var Cf=Date.now(),nh=(de(1)-Sn)/At,Pf=c.duration?1e3*c.duration:1e3*nh*.8;function ih(){var We=(Date.now()-Cf)/Pf,$r=Af(We)*nh;We<=1?(this._flyToFrame=F(ih,this),this._move(this.unproject(f.add(x.subtract(f).multiplyBy(bf($r)/ut)),O),this.getScaleZoom(X/ps($r),O),{flyTo:!0})):this._move(n,o)._moveEnd(!0)}return this._moveStart(!0,c.noMoveStart),ih.call(this),this},flyToBounds:function(n,o){var c=this._getBoundsCenterZoom(n,o);return this.flyTo(c.center,c.zoom,o)},setMaxBounds:function(n){return n=Q(n),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),n.isValid()?(this.options.maxBounds=n,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(n){var o=this.options.minZoom;return this.options.minZoom=n,this._loaded&&o!==n&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(n):this},setMaxZoom:function(n){var o=this.options.maxZoom;return this.options.maxZoom=n,this._loaded&&o!==n&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(n):this},panInsideBounds:function(n,o){this._enforcingBounds=!0;var c=this.getCenter(),f=this._limitCenter(c,this._zoom,Q(n));return c.equals(f)||this.panTo(f,o),this._enforcingBounds=!1,this},panInside:function(n,o){o=o||{};var c=ot(o.paddingTopLeft||o.padding||[0,0]),f=ot(o.paddingBottomRight||o.padding||[0,0]),x=this.project(this.getCenter()),E=this.project(n),O=this.getPixelBounds(),X=Gt([O.min.add(c),O.max.subtract(f)]),$=X.getSize();if(!X.contains(E)){this._enforcingBounds=!0;var ut=E.subtract(X.getCenter()),At=X.extend(E).getSize().subtract($);x.x+=ut.x<0?-At.x:At.x,x.y+=ut.y<0?-At.y:At.y,this.panTo(this.unproject(x),o),this._enforcingBounds=!1}return this},invalidateSize:function(n){if(!this._loaded)return this;n=r({animate:!1,pan:!0},n===!0?{animate:!0}:n);var o=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var c=this.getSize(),f=o.divideBy(2).round(),x=c.divideBy(2).round(),E=f.subtract(x);return!E.x&&!E.y?this:(n.animate&&n.pan?this.panBy(E):(n.pan&&this._rawPanBy(E),this.fire("move"),n.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(l(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:o,newSize:c}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(n){if(n=this._locateOptions=r({timeout:1e4,watch:!1},n),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var o=l(this._handleGeolocationResponse,this),c=l(this._handleGeolocationError,this);return n.watch?this._locationWatchId=navigator.geolocation.watchPosition(o,c,n):navigator.geolocation.getCurrentPosition(o,c,n),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(n){if(this._container._leaflet_id){var o=n.code,c=n.message||(o===1?"permission denied":o===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:o,message:"Geolocation error: "+c+"."})}},_handleGeolocationResponse:function(n){if(this._container._leaflet_id){var o=n.coords.latitude,c=n.coords.longitude,f=new st(o,c),x=f.toBounds(n.coords.accuracy*2),E=this._locateOptions;if(E.setView){var O=this.getBoundsZoom(x);this.setView(f,E.maxZoom?Math.min(O,E.maxZoom):O)}var X={latlng:f,bounds:x,timestamp:n.timestamp};for(var $ in n.coords)typeof n.coords[$]=="number"&&(X[$]=n.coords[$]);this.fire("locationfound",X)}},addHandler:function(n,o){if(!o)return this;var c=this[n]=new o(this);return this._handlers.push(c),this.options[n]&&c.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),xt(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(q(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var n;for(n in this._layers)this._layers[n].remove();for(n in this._panes)xt(this._panes[n]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(n,o){var c="leaflet-pane"+(n?" leaflet-"+n.replace("Pane","")+"-pane":""),f=Dt("div",c,o||this._mapPane);return n&&(this._panes[n]=f),f},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var n=this.getPixelBounds(),o=this.unproject(n.getBottomLeft()),c=this.unproject(n.getTopRight());return new jt(o,c)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(n,o,c){n=Q(n),c=ot(c||[0,0]);var f=this.getZoom()||0,x=this.getMinZoom(),E=this.getMaxZoom(),O=n.getNorthWest(),X=n.getSouthEast(),$=this.getSize().subtract(c),ut=Gt(this.project(X,f),this.project(O,f)).getSize(),At=Bt.any3d?this.options.zoomSnap:1,qt=$.x/ut.x,de=$.y/ut.y,mn=o?Math.max(qt,de):Math.min(qt,de);return f=this.getScaleZoom(mn,f),At&&(f=Math.round(f/(At/100))*(At/100),f=o?Math.ceil(f/At)*At:Math.floor(f/At)*At),Math.max(x,Math.min(E,f))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new Z(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(n,o){var c=this._getTopLeftPoint(n,o);return new vt(c,c.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(n){return this.options.crs.getProjectedBounds(n===void 0?this.getZoom():n)},getPane:function(n){return typeof n=="string"?this._panes[n]:n},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(n,o){var c=this.options.crs;return o=o===void 0?this._zoom:o,c.scale(n)/c.scale(o)},getScaleZoom:function(n,o){var c=this.options.crs;o=o===void 0?this._zoom:o;var f=c.zoom(n*c.scale(o));return isNaN(f)?1/0:f},project:function(n,o){return o=o===void 0?this._zoom:o,this.options.crs.latLngToPoint(ft(n),o)},unproject:function(n,o){return o=o===void 0?this._zoom:o,this.options.crs.pointToLatLng(ot(n),o)},layerPointToLatLng:function(n){var o=ot(n).add(this.getPixelOrigin());return this.unproject(o)},latLngToLayerPoint:function(n){var o=this.project(ft(n))._round();return o._subtract(this.getPixelOrigin())},wrapLatLng:function(n){return this.options.crs.wrapLatLng(ft(n))},wrapLatLngBounds:function(n){return this.options.crs.wrapLatLngBounds(Q(n))},distance:function(n,o){return this.options.crs.distance(ft(n),ft(o))},containerPointToLayerPoint:function(n){return ot(n).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(n){return ot(n).add(this._getMapPanePos())},containerPointToLatLng:function(n){var o=this.containerPointToLayerPoint(ot(n));return this.layerPointToLatLng(o)},latLngToContainerPoint:function(n){return this.layerPointToContainerPoint(this.latLngToLayerPoint(ft(n)))},mouseEventToContainerPoint:function(n){return Sc(n,this._container)},mouseEventToLayerPoint:function(n){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(n))},mouseEventToLatLng:function(n){return this.layerPointToLatLng(this.mouseEventToLayerPoint(n))},_initContainer:function(n){var o=this._container=Ae(n);if(o){if(o._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");ie(o,"scroll",this._onScroll,this),this._containerId=u(o)},_initLayout:function(){var n=this._container;this._fadeAnimated=this.options.fadeAnimation&&Bt.any3d,Vt(n,"leaflet-container"+(Bt.touch?" leaflet-touch":"")+(Bt.retina?" leaflet-retina":"")+(Bt.ielt9?" leaflet-oldie":"")+(Bt.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var o=Ve(n,"position");o!=="absolute"&&o!=="relative"&&o!=="fixed"&&o!=="sticky"&&(n.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var n=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),Ue(this._mapPane,new Z(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(Vt(n.markerPane,"leaflet-zoom-hide"),Vt(n.shadowPane,"leaflet-zoom-hide"))},_resetView:function(n,o,c){Ue(this._mapPane,new Z(0,0));var f=!this._loaded;this._loaded=!0,o=this._limitZoom(o),this.fire("viewprereset");var x=this._zoom!==o;this._moveStart(x,c)._move(n,o)._moveEnd(x),this.fire("viewreset"),f&&this.fire("load")},_moveStart:function(n,o){return n&&this.fire("zoomstart"),o||this.fire("movestart"),this},_move:function(n,o,c,f){o===void 0&&(o=this._zoom);var x=this._zoom!==o;return this._zoom=o,this._lastCenter=n,this._pixelOrigin=this._getNewPixelOrigin(n),f?c&&c.pinch&&this.fire("zoom",c):((x||c&&c.pinch)&&this.fire("zoom",c),this.fire("move",c)),this},_moveEnd:function(n){return n&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return q(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(n){Ue(this._mapPane,this._getMapPanePos().subtract(n))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(n){this._targets={},this._targets[u(this._container)]=this;var o=n?Le:ie;o(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&o(window,"resize",this._onResize,this),Bt.any3d&&this.options.transform3DLimit&&(n?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){q(this._resizeRequest),this._resizeRequest=F(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var n=this._getMapPanePos();Math.max(Math.abs(n.x),Math.abs(n.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(n,o){for(var c=[],f,x=o==="mouseout"||o==="mouseover",E=n.target||n.srcElement,O=!1;E;){if(f=this._targets[u(E)],f&&(o==="click"||o==="preclick")&&this._draggableMoved(f)){O=!0;break}if(f&&f.listens(o,!0)&&(x&&!oa(E,n)||(c.push(f),x))||E===this._container)break;E=E.parentNode}return!c.length&&!O&&!x&&this.listens(o,!0)&&(c=[this]),c},_isClickDisabled:function(n){for(;n&&n!==this._container;){if(n._leaflet_disable_click)return!0;n=n.parentNode}},_handleDOMEvent:function(n){var o=n.target||n.srcElement;if(!(!this._loaded||o._leaflet_disable_events||n.type==="click"&&this._isClickDisabled(o))){var c=n.type;c==="mousedown"&&ta(o),this._fireDOMEvent(n,c)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(n,o,c){if(n.type==="click"){var f=r({},n);f.type="preclick",this._fireDOMEvent(f,f.type,c)}var x=this._findEventTargets(n,o);if(c){for(var E=[],O=0;O<c.length;O++)c[O].listens(o,!0)&&E.push(c[O]);x=E.concat(x)}if(x.length){o==="contextmenu"&&sn(n);var X=x[0],$={originalEvent:n};if(n.type!=="keypress"&&n.type!=="keydown"&&n.type!=="keyup"){var ut=X.getLatLng&&(!X._radius||X._radius<=10);$.containerPoint=ut?this.latLngToContainerPoint(X.getLatLng()):this.mouseEventToContainerPoint(n),$.layerPoint=this.containerPointToLayerPoint($.containerPoint),$.latlng=ut?X.getLatLng():this.layerPointToLatLng($.layerPoint)}for(O=0;O<x.length;O++)if(x[O].fire(o,$,!0),$.originalEvent._stopped||x[O].options.bubblingMouseEvents===!1&&w(this._mouseEvents,o)!==-1)return}},_draggableMoved:function(n){return n=n.dragging&&n.dragging.enabled()?n:this,n.dragging&&n.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var n=0,o=this._handlers.length;n<o;n++)this._handlers[n].disable()},whenReady:function(n,o){return this._loaded?n.call(o||this,{target:this}):this.on("load",n,o),this},_getMapPanePos:function(){return Oi(this._mapPane)||new Z(0,0)},_moved:function(){var n=this._getMapPanePos();return n&&!n.equals([0,0])},_getTopLeftPoint:function(n,o){var c=n&&o!==void 0?this._getNewPixelOrigin(n,o):this.getPixelOrigin();return c.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(n,o){var c=this.getSize()._divideBy(2);return this.project(n,o)._subtract(c)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(n,o,c){var f=this._getNewPixelOrigin(c,o);return this.project(n,o)._subtract(f)},_latLngBoundsToNewLayerBounds:function(n,o,c){var f=this._getNewPixelOrigin(c,o);return Gt([this.project(n.getSouthWest(),o)._subtract(f),this.project(n.getNorthWest(),o)._subtract(f),this.project(n.getSouthEast(),o)._subtract(f),this.project(n.getNorthEast(),o)._subtract(f)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(n){return this.latLngToLayerPoint(n).subtract(this._getCenterLayerPoint())},_limitCenter:function(n,o,c){if(!c)return n;var f=this.project(n,o),x=this.getSize().divideBy(2),E=new vt(f.subtract(x),f.add(x)),O=this._getBoundsOffset(E,c,o);return Math.abs(O.x)<=1&&Math.abs(O.y)<=1?n:this.unproject(f.add(O),o)},_limitOffset:function(n,o){if(!o)return n;var c=this.getPixelBounds(),f=new vt(c.min.add(n),c.max.add(n));return n.add(this._getBoundsOffset(f,o))},_getBoundsOffset:function(n,o,c){var f=Gt(this.project(o.getNorthEast(),c),this.project(o.getSouthWest(),c)),x=f.min.subtract(n.min),E=f.max.subtract(n.max),O=this._rebound(x.x,-E.x),X=this._rebound(x.y,-E.y);return new Z(O,X)},_rebound:function(n,o){return n+o>0?Math.round(n-o)/2:Math.max(0,Math.ceil(n))-Math.max(0,Math.floor(o))},_limitZoom:function(n){var o=this.getMinZoom(),c=this.getMaxZoom(),f=Bt.any3d?this.options.zoomSnap:1;return f&&(n=Math.round(n/f)*f),Math.max(o,Math.min(c,n))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){Pe(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(n,o){var c=this._getCenterOffset(n)._trunc();return(o&&o.animate)!==!0&&!this.getSize().contains(c)?!1:(this.panBy(c,o),!0)},_createAnimProxy:function(){var n=this._proxy=Dt("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(n),this.on("zoomanim",function(o){var c=Nt,f=this._proxy.style[c];cn(this._proxy,this.project(o.center,o.zoom),this.getZoomScale(o.zoom,1)),f===this._proxy.style[c]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){xt(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var n=this.getCenter(),o=this.getZoom();cn(this._proxy,this.project(n,o),this.getZoomScale(o,1))},_catchTransitionEnd:function(n){this._animatingZoom&&n.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(n,o,c){if(this._animatingZoom)return!0;if(c=c||{},!this._zoomAnimated||c.animate===!1||this._nothingToAnimate()||Math.abs(o-this._zoom)>this.options.zoomAnimationThreshold)return!1;var f=this.getZoomScale(o),x=this._getCenterOffset(n)._divideBy(1-1/f);return c.animate!==!0&&!this.getSize().contains(x)?!1:(F(function(){this._moveStart(!0,c.noMoveStart||!1)._animateZoom(n,o,!0)},this),!0)},_animateZoom:function(n,o,c,f){this._mapPane&&(c&&(this._animatingZoom=!0,this._animateToCenter=n,this._animateToZoom=o,Vt(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:n,zoom:o,noUpdate:f}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(l(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&Pe(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Gd(n,o){return new _e(n,o)}var Nn=nt.extend({options:{position:"topright"},initialize:function(n){S(this,n)},getPosition:function(){return this.options.position},setPosition:function(n){var o=this._map;return o&&o.removeControl(this),this.options.position=n,o&&o.addControl(this),this},getContainer:function(){return this._container},addTo:function(n){this.remove(),this._map=n;var o=this._container=this.onAdd(n),c=this.getPosition(),f=n._controlCorners[c];return Vt(o,"leaflet-control"),c.indexOf("bottom")!==-1?f.insertBefore(o,f.firstChild):f.appendChild(o),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(xt(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(n){this._map&&n&&n.screenX>0&&n.screenY>0&&this._map.getContainer().focus()}}),nr=function(n){return new Nn(n)};_e.include({addControl:function(n){return n.addTo(this),this},removeControl:function(n){return n.remove(),this},_initControlPos:function(){var n=this._controlCorners={},o="leaflet-",c=this._controlContainer=Dt("div",o+"control-container",this._container);function f(x,E){var O=o+x+" "+o+E;n[x+E]=Dt("div",O,c)}f("top","left"),f("top","right"),f("bottom","left"),f("bottom","right")},_clearControlPos:function(){for(var n in this._controlCorners)xt(this._controlCorners[n]);xt(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var Tc=Nn.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(n,o,c,f){return c<f?-1:f<c?1:0}},initialize:function(n,o,c){S(this,c),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var f in n)this._addLayer(n[f],f);for(f in o)this._addLayer(o[f],f,!0)},onAdd:function(n){this._initLayout(),this._update(),this._map=n,n.on("zoomend",this._checkDisabledLayers,this);for(var o=0;o<this._layers.length;o++)this._layers[o].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(n){return Nn.prototype.addTo.call(this,n),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var n=0;n<this._layers.length;n++)this._layers[n].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(n,o){return this._addLayer(n,o),this._map?this._update():this},addOverlay:function(n,o){return this._addLayer(n,o,!0),this._map?this._update():this},removeLayer:function(n){n.off("add remove",this._onLayerChange,this);var o=this._getLayer(u(n));return o&&this._layers.splice(this._layers.indexOf(o),1),this._map?this._update():this},expand:function(){Vt(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var n=this._map.getSize().y-(this._container.offsetTop+50);return n<this._section.clientHeight?(Vt(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=n+"px"):Pe(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return Pe(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var n="leaflet-control-layers",o=this._container=Dt("div",n),c=this.options.collapsed;o.setAttribute("aria-haspopup",!0),er(o),ra(o);var f=this._section=Dt("section",n+"-list");c&&(this._map.on("click",this.collapse,this),ie(o,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var x=this._layersLink=Dt("a",n+"-toggle",o);x.href="#",x.title="Layers",x.setAttribute("role","button"),ie(x,{keydown:function(E){E.keyCode===13&&this._expandSafely()},click:function(E){sn(E),this._expandSafely()}},this),c||this.expand(),this._baseLayersList=Dt("div",n+"-base",f),this._separator=Dt("div",n+"-separator",f),this._overlaysList=Dt("div",n+"-overlays",f),o.appendChild(f)},_getLayer:function(n){for(var o=0;o<this._layers.length;o++)if(this._layers[o]&&u(this._layers[o].layer)===n)return this._layers[o]},_addLayer:function(n,o,c){this._map&&n.on("add remove",this._onLayerChange,this),this._layers.push({layer:n,name:o,overlay:c}),this.options.sortLayers&&this._layers.sort(l(function(f,x){return this.options.sortFunction(f.layer,x.layer,f.name,x.name)},this)),this.options.autoZIndex&&n.setZIndex&&(this._lastZIndex++,n.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;yn(this._baseLayersList),yn(this._overlaysList),this._layerControlInputs=[];var n,o,c,f,x=0;for(c=0;c<this._layers.length;c++)f=this._layers[c],this._addItem(f),o=o||f.overlay,n=n||!f.overlay,x+=f.overlay?0:1;return this.options.hideSingleBase&&(n=n&&x>1,this._baseLayersList.style.display=n?"":"none"),this._separator.style.display=o&&n?"":"none",this},_onLayerChange:function(n){this._handlingClick||this._update();var o=this._getLayer(u(n.target)),c=o.overlay?n.type==="add"?"overlayadd":"overlayremove":n.type==="add"?"baselayerchange":null;c&&this._map.fire(c,o)},_createRadioElement:function(n,o){var c='<input type="radio" class="leaflet-control-layers-selector" name="'+n+'"'+(o?' checked="checked"':"")+"/>",f=document.createElement("div");return f.innerHTML=c,f.firstChild},_addItem:function(n){var o=document.createElement("label"),c=this._map.hasLayer(n.layer),f;n.overlay?(f=document.createElement("input"),f.type="checkbox",f.className="leaflet-control-layers-selector",f.defaultChecked=c):f=this._createRadioElement("leaflet-base-layers_"+u(this),c),this._layerControlInputs.push(f),f.layerId=u(n.layer),ie(f,"click",this._onInputClick,this);var x=document.createElement("span");x.innerHTML=" "+n.name;var E=document.createElement("span");o.appendChild(E),E.appendChild(f),E.appendChild(x);var O=n.overlay?this._overlaysList:this._baseLayersList;return O.appendChild(o),this._checkDisabledLayers(),o},_onInputClick:function(){if(!this._preventClick){var n=this._layerControlInputs,o,c,f=[],x=[];this._handlingClick=!0;for(var E=n.length-1;E>=0;E--)o=n[E],c=this._getLayer(o.layerId).layer,o.checked?f.push(c):o.checked||x.push(c);for(E=0;E<x.length;E++)this._map.hasLayer(x[E])&&this._map.removeLayer(x[E]);for(E=0;E<f.length;E++)this._map.hasLayer(f[E])||this._map.addLayer(f[E]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var n=this._layerControlInputs,o,c,f=this._map.getZoom(),x=n.length-1;x>=0;x--)o=n[x],c=this._getLayer(o.layerId).layer,o.disabled=c.options.minZoom!==void 0&&f<c.options.minZoom||c.options.maxZoom!==void 0&&f>c.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var n=this._section;this._preventClick=!0,ie(n,"click",sn),this.expand();var o=this;setTimeout(function(){Le(n,"click",sn),o._preventClick=!1})}}),Vd=function(n,o,c){return new Tc(n,o,c)},aa=Nn.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(n){var o="leaflet-control-zoom",c=Dt("div",o+" leaflet-bar"),f=this.options;return this._zoomInButton=this._createButton(f.zoomInText,f.zoomInTitle,o+"-in",c,this._zoomIn),this._zoomOutButton=this._createButton(f.zoomOutText,f.zoomOutTitle,o+"-out",c,this._zoomOut),this._updateDisabled(),n.on("zoomend zoomlevelschange",this._updateDisabled,this),c},onRemove:function(n){n.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(n){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(n.shiftKey?3:1))},_zoomOut:function(n){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(n.shiftKey?3:1))},_createButton:function(n,o,c,f,x){var E=Dt("a",c,f);return E.innerHTML=n,E.href="#",E.title=o,E.setAttribute("role","button"),E.setAttribute("aria-label",o),er(E),ie(E,"click",zi),ie(E,"click",x,this),ie(E,"click",this._refocusOnMap,this),E},_updateDisabled:function(){var n=this._map,o="leaflet-disabled";Pe(this._zoomInButton,o),Pe(this._zoomOutButton,o),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||n._zoom===n.getMinZoom())&&(Vt(this._zoomOutButton,o),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||n._zoom===n.getMaxZoom())&&(Vt(this._zoomInButton,o),this._zoomInButton.setAttribute("aria-disabled","true"))}});_e.mergeOptions({zoomControl:!0}),_e.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new aa,this.addControl(this.zoomControl))});var Wd=function(n){return new aa(n)},bc=Nn.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(n){var o="leaflet-control-scale",c=Dt("div",o),f=this.options;return this._addScales(f,o+"-line",c),n.on(f.updateWhenIdle?"moveend":"move",this._update,this),n.whenReady(this._update,this),c},onRemove:function(n){n.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(n,o,c){n.metric&&(this._mScale=Dt("div",o,c)),n.imperial&&(this._iScale=Dt("div",o,c))},_update:function(){var n=this._map,o=n.getSize().y/2,c=n.distance(n.containerPointToLatLng([0,o]),n.containerPointToLatLng([this.options.maxWidth,o]));this._updateScales(c)},_updateScales:function(n){this.options.metric&&n&&this._updateMetric(n),this.options.imperial&&n&&this._updateImperial(n)},_updateMetric:function(n){var o=this._getRoundNum(n),c=o<1e3?o+" m":o/1e3+" km";this._updateScale(this._mScale,c,o/n)},_updateImperial:function(n){var o=n*3.2808399,c,f,x;o>5280?(c=o/5280,f=this._getRoundNum(c),this._updateScale(this._iScale,f+" mi",f/c)):(x=this._getRoundNum(o),this._updateScale(this._iScale,x+" ft",x/o))},_updateScale:function(n,o,c){n.style.width=Math.round(this.options.maxWidth*c)+"px",n.innerHTML=o},_getRoundNum:function(n){var o=Math.pow(10,(Math.floor(n)+"").length-1),c=n/o;return c=c>=10?10:c>=5?5:c>=3?3:c>=2?2:1,o*c}}),Zd=function(n){return new bc(n)},Xd='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',la=Nn.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(Bt.inlineSvg?Xd+" ":"")+"Leaflet</a>"},initialize:function(n){S(this,n),this._attributions={}},onAdd:function(n){n.attributionControl=this,this._container=Dt("div","leaflet-control-attribution"),er(this._container);for(var o in n._layers)n._layers[o].getAttribution&&this.addAttribution(n._layers[o].getAttribution());return this._update(),n.on("layeradd",this._addAttribution,this),this._container},onRemove:function(n){n.off("layeradd",this._addAttribution,this)},_addAttribution:function(n){n.layer.getAttribution&&(this.addAttribution(n.layer.getAttribution()),n.layer.once("remove",function(){this.removeAttribution(n.layer.getAttribution())},this))},setPrefix:function(n){return this.options.prefix=n,this._update(),this},addAttribution:function(n){return n?(this._attributions[n]||(this._attributions[n]=0),this._attributions[n]++,this._update(),this):this},removeAttribution:function(n){return n?(this._attributions[n]&&(this._attributions[n]--,this._update()),this):this},_update:function(){if(this._map){var n=[];for(var o in this._attributions)this._attributions[o]&&n.push(o);var c=[];this.options.prefix&&c.push(this.options.prefix),n.length&&c.push(n.join(", ")),this._container.innerHTML=c.join(' <span aria-hidden="true">|</span> ')}}});_e.mergeOptions({attributionControl:!0}),_e.addInitHook(function(){this.options.attributionControl&&new la().addTo(this)});var qd=function(n){return new la(n)};Nn.Layers=Tc,Nn.Zoom=aa,Nn.Scale=bc,Nn.Attribution=la,nr.layers=Vd,nr.zoom=Wd,nr.scale=Zd,nr.attribution=qd;var qn=nt.extend({initialize:function(n){this._map=n},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});qn.addTo=function(n,o){return n.addHandler(o,this),this};var Yd={Events:tt},Ac=Bt.touch?"touchstart mousedown":"mousedown",gi=ct.extend({options:{clickTolerance:3},initialize:function(n,o,c,f){S(this,f),this._element=n,this._dragStartTarget=o||n,this._preventOutline=c},enable:function(){this._enabled||(ie(this._dragStartTarget,Ac,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(gi._dragging===this&&this.finishDrag(!0),Le(this._dragStartTarget,Ac,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(n){if(this._enabled&&(this._moved=!1,!Zn(this._element,"leaflet-zoom-anim"))){if(n.touches&&n.touches.length!==1){gi._dragging===this&&this.finishDrag();return}if(!(gi._dragging||n.shiftKey||n.which!==1&&n.button!==1&&!n.touches)&&(gi._dragging=this,this._preventOutline&&ta(this._element),Jo(),$s(),!this._moving)){this.fire("down");var o=n.touches?n.touches[0]:n,c=xc(this._element);this._startPoint=new Z(o.clientX,o.clientY),this._startPos=Oi(this._element),this._parentScale=ea(c);var f=n.type==="mousedown";ie(document,f?"mousemove":"touchmove",this._onMove,this),ie(document,f?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(n){if(this._enabled){if(n.touches&&n.touches.length>1){this._moved=!0;return}var o=n.touches&&n.touches.length===1?n.touches[0]:n,c=new Z(o.clientX,o.clientY)._subtract(this._startPoint);!c.x&&!c.y||Math.abs(c.x)+Math.abs(c.y)<this.options.clickTolerance||(c.x/=this._parentScale.x,c.y/=this._parentScale.y,sn(n),this._moved||(this.fire("dragstart"),this._moved=!0,Vt(document.body,"leaflet-dragging"),this._lastTarget=n.target||n.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),Vt(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(c),this._moving=!0,this._lastEvent=n,this._updatePosition())}},_updatePosition:function(){var n={originalEvent:this._lastEvent};this.fire("predrag",n),Ue(this._element,this._newPos),this.fire("drag",n)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(n){Pe(document.body,"leaflet-dragging"),this._lastTarget&&(Pe(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),Le(document,"mousemove touchmove",this._onMove,this),Le(document,"mouseup touchend touchcancel",this._onUp,this),$o(),Qs();var o=this._moved&&this._moving;this._moving=!1,gi._dragging=!1,o&&this.fire("dragend",{noInertia:n,distance:this._newPos.distanceTo(this._startPos)})}});function Cc(n,o,c){var f,x=[1,4,2,8],E,O,X,$,ut,At,qt,de;for(E=0,At=n.length;E<At;E++)n[E]._code=Bi(n[E],o);for(X=0;X<4;X++){for(qt=x[X],f=[],E=0,At=n.length,O=At-1;E<At;O=E++)$=n[E],ut=n[O],$._code&qt?ut._code&qt||(de=Hr(ut,$,qt,o,c),de._code=Bi(de,o),f.push(de)):(ut._code&qt&&(de=Hr(ut,$,qt,o,c),de._code=Bi(de,o),f.push(de)),f.push($));n=f}return n}function Pc(n,o){var c,f,x,E,O,X,$,ut,At;if(!n||n.length===0)throw new Error("latlngs not passed");Rn(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var qt=ft([0,0]),de=Q(n),mn=de.getNorthWest().distanceTo(de.getSouthWest())*de.getNorthEast().distanceTo(de.getNorthWest());mn<1700&&(qt=ca(n));var Qe=n.length,Ln=[];for(c=0;c<Qe;c++){var Sn=ft(n[c]);Ln.push(o.project(ft([Sn.lat-qt.lat,Sn.lng-qt.lng])))}for(X=$=ut=0,c=0,f=Qe-1;c<Qe;f=c++)x=Ln[c],E=Ln[f],O=x.y*E.x-E.y*x.x,$+=(x.x+E.x)*O,ut+=(x.y+E.y)*O,X+=O*3;X===0?At=Ln[0]:At=[$/X,ut/X];var ps=o.unproject(ot(At));return ft([ps.lat+qt.lat,ps.lng+qt.lng])}function ca(n){for(var o=0,c=0,f=0,x=0;x<n.length;x++){var E=ft(n[x]);o+=E.lat,c+=E.lng,f++}return ft([o/f,c/f])}var jd={__proto__:null,clipPolygon:Cc,polygonCenter:Pc,centroid:ca};function Rc(n,o){if(!o||!n.length)return n.slice();var c=o*o;return n=$d(n,c),n=Jd(n,c),n}function Lc(n,o,c){return Math.sqrt(ir(n,o,c,!0))}function Kd(n,o,c){return ir(n,o,c)}function Jd(n,o){var c=n.length,f=typeof Uint8Array<"u"?Uint8Array:Array,x=new f(c);x[0]=x[c-1]=1,ha(n,x,o,0,c-1);var E,O=[];for(E=0;E<c;E++)x[E]&&O.push(n[E]);return O}function ha(n,o,c,f,x){var E=0,O,X,$;for(X=f+1;X<=x-1;X++)$=ir(n[X],n[f],n[x],!0),$>E&&(O=X,E=$);E>c&&(o[O]=1,ha(n,o,c,f,O),ha(n,o,c,O,x))}function $d(n,o){for(var c=[n[0]],f=1,x=0,E=n.length;f<E;f++)Qd(n[f],n[x])>o&&(c.push(n[f]),x=f);return x<E-1&&c.push(n[E-1]),c}var Ic;function Dc(n,o,c,f,x){var E=f?Ic:Bi(n,c),O=Bi(o,c),X,$,ut;for(Ic=O;;){if(!(E|O))return[n,o];if(E&O)return!1;X=E||O,$=Hr(n,o,X,c,x),ut=Bi($,c),X===E?(n=$,E=ut):(o=$,O=ut)}}function Hr(n,o,c,f,x){var E=o.x-n.x,O=o.y-n.y,X=f.min,$=f.max,ut,At;return c&8?(ut=n.x+E*($.y-n.y)/O,At=$.y):c&4?(ut=n.x+E*(X.y-n.y)/O,At=X.y):c&2?(ut=$.x,At=n.y+O*($.x-n.x)/E):c&1&&(ut=X.x,At=n.y+O*(X.x-n.x)/E),new Z(ut,At,x)}function Bi(n,o){var c=0;return n.x<o.min.x?c|=1:n.x>o.max.x&&(c|=2),n.y<o.min.y?c|=4:n.y>o.max.y&&(c|=8),c}function Qd(n,o){var c=o.x-n.x,f=o.y-n.y;return c*c+f*f}function ir(n,o,c,f){var x=o.x,E=o.y,O=c.x-x,X=c.y-E,$=O*O+X*X,ut;return $>0&&(ut=((n.x-x)*O+(n.y-E)*X)/$,ut>1?(x=c.x,E=c.y):ut>0&&(x+=O*ut,E+=X*ut)),O=n.x-x,X=n.y-E,f?O*O+X*X:new Z(x,E)}function Rn(n){return!T(n[0])||typeof n[0][0]!="object"&&typeof n[0][0]<"u"}function Nc(n){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),Rn(n)}function Uc(n,o){var c,f,x,E,O,X,$,ut;if(!n||n.length===0)throw new Error("latlngs not passed");Rn(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var At=ft([0,0]),qt=Q(n),de=qt.getNorthWest().distanceTo(qt.getSouthWest())*qt.getNorthEast().distanceTo(qt.getNorthWest());de<1700&&(At=ca(n));var mn=n.length,Qe=[];for(c=0;c<mn;c++){var Ln=ft(n[c]);Qe.push(o.project(ft([Ln.lat-At.lat,Ln.lng-At.lng])))}for(c=0,f=0;c<mn-1;c++)f+=Qe[c].distanceTo(Qe[c+1])/2;if(f===0)ut=Qe[0];else for(c=0,E=0;c<mn-1;c++)if(O=Qe[c],X=Qe[c+1],x=O.distanceTo(X),E+=x,E>f){$=(E-f)/x,ut=[X.x-$*(X.x-O.x),X.y-$*(X.y-O.y)];break}var Sn=o.unproject(ot(ut));return ft([Sn.lat+At.lat,Sn.lng+At.lng])}var tf={__proto__:null,simplify:Rc,pointToSegmentDistance:Lc,closestPointOnSegment:Kd,clipSegment:Dc,_getEdgeIntersection:Hr,_getBitCode:Bi,_sqClosestPointOnSegment:ir,isFlat:Rn,_flat:Nc,polylineCenter:Uc},ua={project:function(n){return new Z(n.lng,n.lat)},unproject:function(n){return new st(n.y,n.x)},bounds:new vt([-180,-90],[180,90])},da={R:6378137,R_MINOR:6356752314245179e-9,bounds:new vt([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(n){var o=Math.PI/180,c=this.R,f=n.lat*o,x=this.R_MINOR/c,E=Math.sqrt(1-x*x),O=E*Math.sin(f),X=Math.tan(Math.PI/4-f/2)/Math.pow((1-O)/(1+O),E/2);return f=-c*Math.log(Math.max(X,1e-10)),new Z(n.lng*o*c,f)},unproject:function(n){for(var o=180/Math.PI,c=this.R,f=this.R_MINOR/c,x=Math.sqrt(1-f*f),E=Math.exp(-n.y/c),O=Math.PI/2-2*Math.atan(E),X=0,$=.1,ut;X<15&&Math.abs($)>1e-7;X++)ut=x*Math.sin(O),ut=Math.pow((1-ut)/(1+ut),x/2),$=Math.PI/2-2*Math.atan(E*ut)-O,O+=$;return new st(O*o,n.x*o/c)}},ef={__proto__:null,LonLat:ua,Mercator:da,SphericalMercator:$t},nf=r({},Ut,{code:"EPSG:3395",projection:da,transformation:function(){var n=.5/(Math.PI*da.R);return Qt(n,.5,-n,.5)}()}),Oc=r({},Ut,{code:"EPSG:4326",projection:ua,transformation:Qt(1/180,1,-1/180,.5)}),sf=r({},gt,{projection:ua,transformation:Qt(1,0,-1,0),scale:function(n){return Math.pow(2,n)},zoom:function(n){return Math.log(n)/Math.LN2},distance:function(n,o){var c=o.lng-n.lng,f=o.lat-n.lat;return Math.sqrt(c*c+f*f)},infinite:!0});gt.Earth=Ut,gt.EPSG3395=nf,gt.EPSG3857=we,gt.EPSG900913=G,gt.EPSG4326=Oc,gt.Simple=sf;var Un=ct.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(n){return n.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(n){return n&&n.removeLayer(this),this},getPane:function(n){return this._map.getPane(n?this.options[n]||n:this.options.pane)},addInteractiveTarget:function(n){return this._map._targets[u(n)]=this,this},removeInteractiveTarget:function(n){return delete this._map._targets[u(n)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(n){var o=n.target;if(o.hasLayer(this)){if(this._map=o,this._zoomAnimated=o._zoomAnimated,this.getEvents){var c=this.getEvents();o.on(c,this),this.once("remove",function(){o.off(c,this)},this)}this.onAdd(o),this.fire("add"),o.fire("layeradd",{layer:this})}}});_e.include({addLayer:function(n){if(!n._layerAdd)throw new Error("The provided object is not a Layer.");var o=u(n);return this._layers[o]?this:(this._layers[o]=n,n._mapToAdd=this,n.beforeAdd&&n.beforeAdd(this),this.whenReady(n._layerAdd,n),this)},removeLayer:function(n){var o=u(n);return this._layers[o]?(this._loaded&&n.onRemove(this),delete this._layers[o],this._loaded&&(this.fire("layerremove",{layer:n}),n.fire("remove")),n._map=n._mapToAdd=null,this):this},hasLayer:function(n){return u(n)in this._layers},eachLayer:function(n,o){for(var c in this._layers)n.call(o,this._layers[c]);return this},_addLayers:function(n){n=n?T(n)?n:[n]:[];for(var o=0,c=n.length;o<c;o++)this.addLayer(n[o])},_addZoomLimit:function(n){(!isNaN(n.options.maxZoom)||!isNaN(n.options.minZoom))&&(this._zoomBoundLayers[u(n)]=n,this._updateZoomLevels())},_removeZoomLimit:function(n){var o=u(n);this._zoomBoundLayers[o]&&(delete this._zoomBoundLayers[o],this._updateZoomLevels())},_updateZoomLevels:function(){var n=1/0,o=-1/0,c=this._getZoomSpan();for(var f in this._zoomBoundLayers){var x=this._zoomBoundLayers[f].options;n=x.minZoom===void 0?n:Math.min(n,x.minZoom),o=x.maxZoom===void 0?o:Math.max(o,x.maxZoom)}this._layersMaxZoom=o===-1/0?void 0:o,this._layersMinZoom=n===1/0?void 0:n,c!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var cs=Un.extend({initialize:function(n,o){S(this,o),this._layers={};var c,f;if(n)for(c=0,f=n.length;c<f;c++)this.addLayer(n[c])},addLayer:function(n){var o=this.getLayerId(n);return this._layers[o]=n,this._map&&this._map.addLayer(n),this},removeLayer:function(n){var o=n in this._layers?n:this.getLayerId(n);return this._map&&this._layers[o]&&this._map.removeLayer(this._layers[o]),delete this._layers[o],this},hasLayer:function(n){var o=typeof n=="number"?n:this.getLayerId(n);return o in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(n){var o=Array.prototype.slice.call(arguments,1),c,f;for(c in this._layers)f=this._layers[c],f[n]&&f[n].apply(f,o);return this},onAdd:function(n){this.eachLayer(n.addLayer,n)},onRemove:function(n){this.eachLayer(n.removeLayer,n)},eachLayer:function(n,o){for(var c in this._layers)n.call(o,this._layers[c]);return this},getLayer:function(n){return this._layers[n]},getLayers:function(){var n=[];return this.eachLayer(n.push,n),n},setZIndex:function(n){return this.invoke("setZIndex",n)},getLayerId:function(n){return u(n)}}),rf=function(n,o){return new cs(n,o)},ei=cs.extend({addLayer:function(n){return this.hasLayer(n)?this:(n.addEventParent(this),cs.prototype.addLayer.call(this,n),this.fire("layeradd",{layer:n}))},removeLayer:function(n){return this.hasLayer(n)?(n in this._layers&&(n=this._layers[n]),n.removeEventParent(this),cs.prototype.removeLayer.call(this,n),this.fire("layerremove",{layer:n})):this},setStyle:function(n){return this.invoke("setStyle",n)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var n=new jt;for(var o in this._layers){var c=this._layers[o];n.extend(c.getBounds?c.getBounds():c.getLatLng())}return n}}),of=function(n,o){return new ei(n,o)},hs=nt.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(n){S(this,n)},createIcon:function(n){return this._createIcon("icon",n)},createShadow:function(n){return this._createIcon("shadow",n)},_createIcon:function(n,o){var c=this._getIconUrl(n);if(!c){if(n==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var f=this._createImg(c,o&&o.tagName==="IMG"?o:null);return this._setIconStyles(f,n),(this.options.crossOrigin||this.options.crossOrigin==="")&&(f.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),f},_setIconStyles:function(n,o){var c=this.options,f=c[o+"Size"];typeof f=="number"&&(f=[f,f]);var x=ot(f),E=ot(o==="shadow"&&c.shadowAnchor||c.iconAnchor||x&&x.divideBy(2,!0));n.className="leaflet-marker-"+o+" "+(c.className||""),E&&(n.style.marginLeft=-E.x+"px",n.style.marginTop=-E.y+"px"),x&&(n.style.width=x.x+"px",n.style.height=x.y+"px")},_createImg:function(n,o){return o=o||document.createElement("img"),o.src=n,o},_getIconUrl:function(n){return Bt.retina&&this.options[n+"RetinaUrl"]||this.options[n+"Url"]}});function af(n){return new hs(n)}var sr=hs.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(n){return typeof sr.imagePath!="string"&&(sr.imagePath=this._detectIconPath()),(this.options.imagePath||sr.imagePath)+hs.prototype._getIconUrl.call(this,n)},_stripUrl:function(n){var o=function(c,f,x){var E=f.exec(c);return E&&E[x]};return n=o(n,/^url\((['"])?(.+)\1\)$/,2),n&&o(n,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var n=Dt("div","leaflet-default-icon-path",document.body),o=Ve(n,"background-image")||Ve(n,"backgroundImage");if(document.body.removeChild(n),o=this._stripUrl(o),o)return o;var c=document.querySelector('link[href$="leaflet.css"]');return c?c.href.substring(0,c.href.length-11-1):""}}),Fc=qn.extend({initialize:function(n){this._marker=n},addHooks:function(){var n=this._marker._icon;this._draggable||(this._draggable=new gi(n,n,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),Vt(n,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&Pe(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(n){var o=this._marker,c=o._map,f=this._marker.options.autoPanSpeed,x=this._marker.options.autoPanPadding,E=Oi(o._icon),O=c.getPixelBounds(),X=c.getPixelOrigin(),$=Gt(O.min._subtract(X).add(x),O.max._subtract(X).subtract(x));if(!$.contains(E)){var ut=ot((Math.max($.max.x,E.x)-$.max.x)/(O.max.x-$.max.x)-(Math.min($.min.x,E.x)-$.min.x)/(O.min.x-$.min.x),(Math.max($.max.y,E.y)-$.max.y)/(O.max.y-$.max.y)-(Math.min($.min.y,E.y)-$.min.y)/(O.min.y-$.min.y)).multiplyBy(f);c.panBy(ut,{animate:!1}),this._draggable._newPos._add(ut),this._draggable._startPos._add(ut),Ue(o._icon,this._draggable._newPos),this._onDrag(n),this._panRequest=F(this._adjustPan.bind(this,n))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(n){this._marker.options.autoPan&&(q(this._panRequest),this._panRequest=F(this._adjustPan.bind(this,n)))},_onDrag:function(n){var o=this._marker,c=o._shadow,f=Oi(o._icon),x=o._map.layerPointToLatLng(f);c&&Ue(c,f),o._latlng=x,n.latlng=x,n.oldLatLng=this._oldLatLng,o.fire("move",n).fire("drag",n)},_onDragEnd:function(n){q(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",n)}}),Gr=Un.extend({options:{icon:new sr,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(n,o){S(this,o),this._latlng=ft(n)},onAdd:function(n){this._zoomAnimated=this._zoomAnimated&&n.options.markerZoomAnimation,this._zoomAnimated&&n.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(n){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&n.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(n){var o=this._latlng;return this._latlng=ft(n),this.update(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},setZIndexOffset:function(n){return this.options.zIndexOffset=n,this.update()},getIcon:function(){return this.options.icon},setIcon:function(n){return this.options.icon=n,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var n=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(n)}return this},_initIcon:function(){var n=this.options,o="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),c=n.icon.createIcon(this._icon),f=!1;c!==this._icon&&(this._icon&&this._removeIcon(),f=!0,n.title&&(c.title=n.title),c.tagName==="IMG"&&(c.alt=n.alt||"")),Vt(c,o),n.keyboard&&(c.tabIndex="0",c.setAttribute("role","button")),this._icon=c,n.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&ie(c,"focus",this._panOnFocus,this);var x=n.icon.createShadow(this._shadow),E=!1;x!==this._shadow&&(this._removeShadow(),E=!0),x&&(Vt(x,o),x.alt=""),this._shadow=x,n.opacity<1&&this._updateOpacity(),f&&this.getPane().appendChild(this._icon),this._initInteraction(),x&&E&&this.getPane(n.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Le(this._icon,"focus",this._panOnFocus,this),xt(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&xt(this._shadow),this._shadow=null},_setPos:function(n){this._icon&&Ue(this._icon,n),this._shadow&&Ue(this._shadow,n),this._zIndex=n.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(n){this._icon&&(this._icon.style.zIndex=this._zIndex+n)},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center).round();this._setPos(o)},_initInteraction:function(){if(this.options.interactive&&(Vt(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),Fc)){var n=this.options.draggable;this.dragging&&(n=this.dragging.enabled(),this.dragging.disable()),this.dragging=new Fc(this),n&&this.dragging.enable()}},setOpacity:function(n){return this.options.opacity=n,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var n=this.options.opacity;this._icon&&$e(this._icon,n),this._shadow&&$e(this._shadow,n)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var n=this._map;if(n){var o=this.options.icon.options,c=o.iconSize?ot(o.iconSize):ot(0,0),f=o.iconAnchor?ot(o.iconAnchor):ot(0,0);n.panInside(this._latlng,{paddingTopLeft:f,paddingBottomRight:c.subtract(f)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function lf(n,o){return new Gr(n,o)}var vi=Un.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(n){this._renderer=n.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(n){return S(this,n),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&n&&Object.prototype.hasOwnProperty.call(n,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),Vr=vi.extend({options:{fill:!0,radius:10},initialize:function(n,o){S(this,o),this._latlng=ft(n),this._radius=this.options.radius},setLatLng:function(n){var o=this._latlng;return this._latlng=ft(n),this.redraw(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(n){return this.options.radius=this._radius=n,this.redraw()},getRadius:function(){return this._radius},setStyle:function(n){var o=n&&n.radius||this._radius;return vi.prototype.setStyle.call(this,n),this.setRadius(o),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var n=this._radius,o=this._radiusY||n,c=this._clickTolerance(),f=[n+c,o+c];this._pxBounds=new vt(this._point.subtract(f),this._point.add(f))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(n){return n.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function cf(n,o){return new Vr(n,o)}var fa=Vr.extend({initialize:function(n,o,c){if(typeof o=="number"&&(o=r({},c,{radius:o})),S(this,o),this._latlng=ft(n),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(n){return this._mRadius=n,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var n=[this._radius,this._radiusY||this._radius];return new jt(this._map.layerPointToLatLng(this._point.subtract(n)),this._map.layerPointToLatLng(this._point.add(n)))},setStyle:vi.prototype.setStyle,_project:function(){var n=this._latlng.lng,o=this._latlng.lat,c=this._map,f=c.options.crs;if(f.distance===Ut.distance){var x=Math.PI/180,E=this._mRadius/Ut.R/x,O=c.project([o+E,n]),X=c.project([o-E,n]),$=O.add(X).divideBy(2),ut=c.unproject($).lat,At=Math.acos((Math.cos(E*x)-Math.sin(o*x)*Math.sin(ut*x))/(Math.cos(o*x)*Math.cos(ut*x)))/x;(isNaN(At)||At===0)&&(At=E/Math.cos(Math.PI/180*o)),this._point=$.subtract(c.getPixelOrigin()),this._radius=isNaN(At)?0:$.x-c.project([ut,n-At]).x,this._radiusY=$.y-O.y}else{var qt=f.unproject(f.project(this._latlng).subtract([this._mRadius,0]));this._point=c.latLngToLayerPoint(this._latlng),this._radius=this._point.x-c.latLngToLayerPoint(qt).x}this._updateBounds()}});function hf(n,o,c){return new fa(n,o,c)}var ni=vi.extend({options:{smoothFactor:1,noClip:!1},initialize:function(n,o){S(this,o),this._setLatLngs(n)},getLatLngs:function(){return this._latlngs},setLatLngs:function(n){return this._setLatLngs(n),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(n){for(var o=1/0,c=null,f=ir,x,E,O=0,X=this._parts.length;O<X;O++)for(var $=this._parts[O],ut=1,At=$.length;ut<At;ut++){x=$[ut-1],E=$[ut];var qt=f(n,x,E,!0);qt<o&&(o=qt,c=f(n,x,E))}return c&&(c.distance=Math.sqrt(o)),c},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Uc(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(n,o){return o=o||this._defaultShape(),n=ft(n),o.push(n),this._bounds.extend(n),this.redraw()},_setLatLngs:function(n){this._bounds=new jt,this._latlngs=this._convertLatLngs(n)},_defaultShape:function(){return Rn(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(n){for(var o=[],c=Rn(n),f=0,x=n.length;f<x;f++)c?(o[f]=ft(n[f]),this._bounds.extend(o[f])):o[f]=this._convertLatLngs(n[f]);return o},_project:function(){var n=new vt;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,n),this._bounds.isValid()&&n.isValid()&&(this._rawPxBounds=n,this._updateBounds())},_updateBounds:function(){var n=this._clickTolerance(),o=new Z(n,n);this._rawPxBounds&&(this._pxBounds=new vt([this._rawPxBounds.min.subtract(o),this._rawPxBounds.max.add(o)]))},_projectLatlngs:function(n,o,c){var f=n[0]instanceof st,x=n.length,E,O;if(f){for(O=[],E=0;E<x;E++)O[E]=this._map.latLngToLayerPoint(n[E]),c.extend(O[E]);o.push(O)}else for(E=0;E<x;E++)this._projectLatlngs(n[E],o,c)},_clipPoints:function(){var n=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}var o=this._parts,c,f,x,E,O,X,$;for(c=0,x=0,E=this._rings.length;c<E;c++)for($=this._rings[c],f=0,O=$.length;f<O-1;f++)X=Dc($[f],$[f+1],n,f,!0),X&&(o[x]=o[x]||[],o[x].push(X[0]),(X[1]!==$[f+1]||f===O-2)&&(o[x].push(X[1]),x++))}},_simplifyPoints:function(){for(var n=this._parts,o=this.options.smoothFactor,c=0,f=n.length;c<f;c++)n[c]=Rc(n[c],o)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(n,o){var c,f,x,E,O,X,$=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(c=0,E=this._parts.length;c<E;c++)for(X=this._parts[c],f=0,O=X.length,x=O-1;f<O;x=f++)if(!(!o&&f===0)&&Lc(n,X[x],X[f])<=$)return!0;return!1}});function uf(n,o){return new ni(n,o)}ni._flat=Nc;var us=ni.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Pc(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(n){var o=ni.prototype._convertLatLngs.call(this,n),c=o.length;return c>=2&&o[0]instanceof st&&o[0].equals(o[c-1])&&o.pop(),o},_setLatLngs:function(n){ni.prototype._setLatLngs.call(this,n),Rn(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return Rn(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var n=this._renderer._bounds,o=this.options.weight,c=new Z(o,o);if(n=new vt(n.min.subtract(c),n.max.add(c)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}for(var f=0,x=this._rings.length,E;f<x;f++)E=Cc(this._rings[f],n,!0),E.length&&this._parts.push(E)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(n){var o=!1,c,f,x,E,O,X,$,ut;if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(E=0,$=this._parts.length;E<$;E++)for(c=this._parts[E],O=0,ut=c.length,X=ut-1;O<ut;X=O++)f=c[O],x=c[X],f.y>n.y!=x.y>n.y&&n.x<(x.x-f.x)*(n.y-f.y)/(x.y-f.y)+f.x&&(o=!o);return o||ni.prototype._containsPoint.call(this,n,!0)}});function df(n,o){return new us(n,o)}var ii=ei.extend({initialize:function(n,o){S(this,o),this._layers={},n&&this.addData(n)},addData:function(n){var o=T(n)?n:n.features,c,f,x;if(o){for(c=0,f=o.length;c<f;c++)x=o[c],(x.geometries||x.geometry||x.features||x.coordinates)&&this.addData(x);return this}var E=this.options;if(E.filter&&!E.filter(n))return this;var O=Wr(n,E);return O?(O.feature=qr(n),O.defaultOptions=O.options,this.resetStyle(O),E.onEachFeature&&E.onEachFeature(n,O),this.addLayer(O)):this},resetStyle:function(n){return n===void 0?this.eachLayer(this.resetStyle,this):(n.options=r({},n.defaultOptions),this._setLayerStyle(n,this.options.style),this)},setStyle:function(n){return this.eachLayer(function(o){this._setLayerStyle(o,n)},this)},_setLayerStyle:function(n,o){n.setStyle&&(typeof o=="function"&&(o=o(n.feature)),n.setStyle(o))}});function Wr(n,o){var c=n.type==="Feature"?n.geometry:n,f=c?c.coordinates:null,x=[],E=o&&o.pointToLayer,O=o&&o.coordsToLatLng||pa,X,$,ut,At;if(!f&&!c)return null;switch(c.type){case"Point":return X=O(f),zc(E,n,X,o);case"MultiPoint":for(ut=0,At=f.length;ut<At;ut++)X=O(f[ut]),x.push(zc(E,n,X,o));return new ei(x);case"LineString":case"MultiLineString":return $=Zr(f,c.type==="LineString"?0:1,O),new ni($,o);case"Polygon":case"MultiPolygon":return $=Zr(f,c.type==="Polygon"?1:2,O),new us($,o);case"GeometryCollection":for(ut=0,At=c.geometries.length;ut<At;ut++){var qt=Wr({geometry:c.geometries[ut],type:"Feature",properties:n.properties},o);qt&&x.push(qt)}return new ei(x);case"FeatureCollection":for(ut=0,At=c.features.length;ut<At;ut++){var de=Wr(c.features[ut],o);de&&x.push(de)}return new ei(x);default:throw new Error("Invalid GeoJSON object.")}}function zc(n,o,c,f){return n?n(o,c):new Gr(c,f&&f.markersInheritOptions&&f)}function pa(n){return new st(n[1],n[0],n[2])}function Zr(n,o,c){for(var f=[],x=0,E=n.length,O;x<E;x++)O=o?Zr(n[x],o-1,c):(c||pa)(n[x]),f.push(O);return f}function ma(n,o){return n=ft(n),n.alt!==void 0?[_(n.lng,o),_(n.lat,o),_(n.alt,o)]:[_(n.lng,o),_(n.lat,o)]}function Xr(n,o,c,f){for(var x=[],E=0,O=n.length;E<O;E++)x.push(o?Xr(n[E],Rn(n[E])?0:o-1,c,f):ma(n[E],f));return!o&&c&&x.length>0&&x.push(x[0].slice()),x}function ds(n,o){return n.feature?r({},n.feature,{geometry:o}):qr(o)}function qr(n){return n.type==="Feature"||n.type==="FeatureCollection"?n:{type:"Feature",properties:{},geometry:n}}var _a={toGeoJSON:function(n){return ds(this,{type:"Point",coordinates:ma(this.getLatLng(),n)})}};Gr.include(_a),fa.include(_a),Vr.include(_a),ni.include({toGeoJSON:function(n){var o=!Rn(this._latlngs),c=Xr(this._latlngs,o?1:0,!1,n);return ds(this,{type:(o?"Multi":"")+"LineString",coordinates:c})}}),us.include({toGeoJSON:function(n){var o=!Rn(this._latlngs),c=o&&!Rn(this._latlngs[0]),f=Xr(this._latlngs,c?2:o?1:0,!0,n);return o||(f=[f]),ds(this,{type:(c?"Multi":"")+"Polygon",coordinates:f})}}),cs.include({toMultiPoint:function(n){var o=[];return this.eachLayer(function(c){o.push(c.toGeoJSON(n).geometry.coordinates)}),ds(this,{type:"MultiPoint",coordinates:o})},toGeoJSON:function(n){var o=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(o==="MultiPoint")return this.toMultiPoint(n);var c=o==="GeometryCollection",f=[];return this.eachLayer(function(x){if(x.toGeoJSON){var E=x.toGeoJSON(n);if(c)f.push(E.geometry);else{var O=qr(E);O.type==="FeatureCollection"?f.push.apply(f,O.features):f.push(O)}}}),c?ds(this,{geometries:f,type:"GeometryCollection"}):{type:"FeatureCollection",features:f}}});function Bc(n,o){return new ii(n,o)}var ff=Bc,Yr=Un.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(n,o,c){this._url=n,this._bounds=Q(o),S(this,c)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(Vt(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){xt(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(n){return this.options.opacity=n,this._image&&this._updateOpacity(),this},setStyle:function(n){return n.opacity&&this.setOpacity(n.opacity),this},bringToFront:function(){return this._map&&fe(this._image),this},bringToBack:function(){return this._map&&Je(this._image),this},setUrl:function(n){return this._url=n,this._image&&(this._image.src=n),this},setBounds:function(n){return this._bounds=Q(n),this._map&&this._reset(),this},getEvents:function(){var n={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var n=this._url.tagName==="IMG",o=this._image=n?this._url:Dt("img");if(Vt(o,"leaflet-image-layer"),this._zoomAnimated&&Vt(o,"leaflet-zoom-animated"),this.options.className&&Vt(o,this.options.className),o.onselectstart=p,o.onmousemove=p,o.onload=l(this.fire,this,"load"),o.onerror=l(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(o.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),n){this._url=o.src;return}o.src=this._url,o.alt=this.options.alt},_animateZoom:function(n){var o=this._map.getZoomScale(n.zoom),c=this._map._latLngBoundsToNewLayerBounds(this._bounds,n.zoom,n.center).min;cn(this._image,c,o)},_reset:function(){var n=this._image,o=new vt(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),c=o.getSize();Ue(n,o.min),n.style.width=c.x+"px",n.style.height=c.y+"px"},_updateOpacity:function(){$e(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var n=this.options.errorOverlayUrl;n&&this._url!==n&&(this._url=n,this._image.src=n)},getCenter:function(){return this._bounds.getCenter()}}),pf=function(n,o,c){return new Yr(n,o,c)},kc=Yr.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var n=this._url.tagName==="VIDEO",o=this._image=n?this._url:Dt("video");if(Vt(o,"leaflet-image-layer"),this._zoomAnimated&&Vt(o,"leaflet-zoom-animated"),this.options.className&&Vt(o,this.options.className),o.onselectstart=p,o.onmousemove=p,o.onloadeddata=l(this.fire,this,"load"),n){for(var c=o.getElementsByTagName("source"),f=[],x=0;x<c.length;x++)f.push(c[x].src);this._url=c.length>0?f:[o.src];return}T(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(o.style,"objectFit")&&(o.style.objectFit="fill"),o.autoplay=!!this.options.autoplay,o.loop=!!this.options.loop,o.muted=!!this.options.muted,o.playsInline=!!this.options.playsInline;for(var E=0;E<this._url.length;E++){var O=Dt("source");O.src=this._url[E],o.appendChild(O)}}});function mf(n,o,c){return new kc(n,o,c)}var Hc=Yr.extend({_initImage:function(){var n=this._image=this._url;Vt(n,"leaflet-image-layer"),this._zoomAnimated&&Vt(n,"leaflet-zoom-animated"),this.options.className&&Vt(n,this.options.className),n.onselectstart=p,n.onmousemove=p}});function _f(n,o,c){return new Hc(n,o,c)}var Yn=Un.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(n,o){n&&(n instanceof st||T(n))?(this._latlng=ft(n),S(this,o)):(S(this,n),this._source=o),this.options.content&&(this._content=this.options.content)},openOn:function(n){return n=arguments.length?n:this._source._map,n.hasLayer(this)||n.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(n){return this._map?this.close():(arguments.length?this._source=n:n=this._source,this._prepareOpen(),this.openOn(n._map)),this},onAdd:function(n){this._zoomAnimated=n._zoomAnimated,this._container||this._initLayout(),n._fadeAnimated&&$e(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),n._fadeAnimated&&$e(this._container,1),this.bringToFront(),this.options.interactive&&(Vt(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(n){n._fadeAnimated?($e(this._container,0),this._removeTimeout=setTimeout(l(xt,void 0,this._container),200)):xt(this._container),this.options.interactive&&(Pe(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(n){return this._latlng=ft(n),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(n){return this._content=n,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var n={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&fe(this._container),this},bringToBack:function(){return this._map&&Je(this._container),this},_prepareOpen:function(n){var o=this._source;if(!o._map)return!1;if(o instanceof ei){o=null;var c=this._source._layers;for(var f in c)if(c[f]._map){o=c[f];break}if(!o)return!1;this._source=o}if(!n)if(o.getCenter)n=o.getCenter();else if(o.getLatLng)n=o.getLatLng();else if(o.getBounds)n=o.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(n),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var n=this._contentNode,o=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof o=="string")n.innerHTML=o;else{for(;n.hasChildNodes();)n.removeChild(n.firstChild);n.appendChild(o)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var n=this._map.latLngToLayerPoint(this._latlng),o=ot(this.options.offset),c=this._getAnchor();this._zoomAnimated?Ue(this._container,n.add(c)):o=o.add(n).add(c);var f=this._containerBottom=-o.y,x=this._containerLeft=-Math.round(this._containerWidth/2)+o.x;this._container.style.bottom=f+"px",this._container.style.left=x+"px"}},_getAnchor:function(){return[0,0]}});_e.include({_initOverlay:function(n,o,c,f){var x=o;return x instanceof n||(x=new n(f).setContent(o)),c&&x.setLatLng(c),x}}),Un.include({_initOverlay:function(n,o,c,f){var x=c;return x instanceof n?(S(x,f),x._source=this):(x=o&&!f?o:new n(f,this),x.setContent(c)),x}});var jr=Yn.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(n){return n=arguments.length?n:this._source._map,!n.hasLayer(this)&&n._popup&&n._popup.options.autoClose&&n.removeLayer(n._popup),n._popup=this,Yn.prototype.openOn.call(this,n)},onAdd:function(n){Yn.prototype.onAdd.call(this,n),n.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof vi||this._source.on("preclick",Fi))},onRemove:function(n){Yn.prototype.onRemove.call(this,n),n.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof vi||this._source.off("preclick",Fi))},getEvents:function(){var n=Yn.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(n.preclick=this.close),this.options.keepInView&&(n.moveend=this._adjustPan),n},_initLayout:function(){var n="leaflet-popup",o=this._container=Dt("div",n+" "+(this.options.className||"")+" leaflet-zoom-animated"),c=this._wrapper=Dt("div",n+"-content-wrapper",o);if(this._contentNode=Dt("div",n+"-content",c),er(o),ra(this._contentNode),ie(o,"contextmenu",Fi),this._tipContainer=Dt("div",n+"-tip-container",o),this._tip=Dt("div",n+"-tip",this._tipContainer),this.options.closeButton){var f=this._closeButton=Dt("a",n+"-close-button",o);f.setAttribute("role","button"),f.setAttribute("aria-label","Close popup"),f.href="#close",f.innerHTML='<span aria-hidden="true">&#215;</span>',ie(f,"click",function(x){sn(x),this.close()},this)}},_updateLayout:function(){var n=this._contentNode,o=n.style;o.width="",o.whiteSpace="nowrap";var c=n.offsetWidth;c=Math.min(c,this.options.maxWidth),c=Math.max(c,this.options.minWidth),o.width=c+1+"px",o.whiteSpace="",o.height="";var f=n.offsetHeight,x=this.options.maxHeight,E="leaflet-popup-scrolled";x&&f>x?(o.height=x+"px",Vt(n,E)):Pe(n,E),this._containerWidth=this._container.offsetWidth},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center),c=this._getAnchor();Ue(this._container,o.add(c))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var n=this._map,o=parseInt(Ve(this._container,"marginBottom"),10)||0,c=this._container.offsetHeight+o,f=this._containerWidth,x=new Z(this._containerLeft,-c-this._containerBottom);x._add(Oi(this._container));var E=n.layerPointToContainerPoint(x),O=ot(this.options.autoPanPadding),X=ot(this.options.autoPanPaddingTopLeft||O),$=ot(this.options.autoPanPaddingBottomRight||O),ut=n.getSize(),At=0,qt=0;E.x+f+$.x>ut.x&&(At=E.x+f-ut.x+$.x),E.x-At-X.x<0&&(At=E.x-X.x),E.y+c+$.y>ut.y&&(qt=E.y+c-ut.y+$.y),E.y-qt-X.y<0&&(qt=E.y-X.y),(At||qt)&&(this.options.keepInView&&(this._autopanning=!0),n.fire("autopanstart").panBy([At,qt]))}},_getAnchor:function(){return ot(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),gf=function(n,o){return new jr(n,o)};_e.mergeOptions({closePopupOnClick:!0}),_e.include({openPopup:function(n,o,c){return this._initOverlay(jr,n,o,c).openOn(this),this},closePopup:function(n){return n=arguments.length?n:this._popup,n&&n.close(),this}}),Un.include({bindPopup:function(n,o){return this._popup=this._initOverlay(jr,this._popup,n,o),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(n){return this._popup&&(this instanceof ei||(this._popup._source=this),this._popup._prepareOpen(n||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(n){return this._popup&&this._popup.setContent(n),this},getPopup:function(){return this._popup},_openPopup:function(n){if(!(!this._popup||!this._map)){zi(n);var o=n.layer||n.target;if(this._popup._source===o&&!(o instanceof vi)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(n.latlng);return}this._popup._source=o,this.openPopup(n.latlng)}},_movePopup:function(n){this._popup.setLatLng(n.latlng)},_onKeyPress:function(n){n.originalEvent.keyCode===13&&this._openPopup(n)}});var Kr=Yn.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(n){Yn.prototype.onAdd.call(this,n),this.setOpacity(this.options.opacity),n.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(n){Yn.prototype.onRemove.call(this,n),n.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var n=Yn.prototype.getEvents.call(this);return this.options.permanent||(n.preclick=this.close),n},_initLayout:function(){var n="leaflet-tooltip",o=n+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=Dt("div",o),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+u(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(n){var o,c,f=this._map,x=this._container,E=f.latLngToContainerPoint(f.getCenter()),O=f.layerPointToContainerPoint(n),X=this.options.direction,$=x.offsetWidth,ut=x.offsetHeight,At=ot(this.options.offset),qt=this._getAnchor();X==="top"?(o=$/2,c=ut):X==="bottom"?(o=$/2,c=0):X==="center"?(o=$/2,c=ut/2):X==="right"?(o=0,c=ut/2):X==="left"?(o=$,c=ut/2):O.x<E.x?(X="right",o=0,c=ut/2):(X="left",o=$+(At.x+qt.x)*2,c=ut/2),n=n.subtract(ot(o,c,!0)).add(At).add(qt),Pe(x,"leaflet-tooltip-right"),Pe(x,"leaflet-tooltip-left"),Pe(x,"leaflet-tooltip-top"),Pe(x,"leaflet-tooltip-bottom"),Vt(x,"leaflet-tooltip-"+X),Ue(x,n)},_updatePosition:function(){var n=this._map.latLngToLayerPoint(this._latlng);this._setPosition(n)},setOpacity:function(n){this.options.opacity=n,this._container&&$e(this._container,n)},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center);this._setPosition(o)},_getAnchor:function(){return ot(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),vf=function(n,o){return new Kr(n,o)};_e.include({openTooltip:function(n,o,c){return this._initOverlay(Kr,n,o,c).openOn(this),this},closeTooltip:function(n){return n.close(),this}}),Un.include({bindTooltip:function(n,o){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Kr,this._tooltip,n,o),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(n){if(!(!n&&this._tooltipHandlersAdded)){var o=n?"off":"on",c={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?c.add=this._openTooltip:(c.mouseover=this._openTooltip,c.mouseout=this.closeTooltip,c.click=this._openTooltip,this._map?this._addFocusListeners():c.add=this._addFocusListeners),this._tooltip.options.sticky&&(c.mousemove=this._moveTooltip),this[o](c),this._tooltipHandlersAdded=!n}},openTooltip:function(n){return this._tooltip&&(this instanceof ei||(this._tooltip._source=this),this._tooltip._prepareOpen(n)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(n){return this._tooltip&&this._tooltip.setContent(n),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(n){var o=typeof n.getElement=="function"&&n.getElement();o&&(ie(o,"focus",function(){this._tooltip._source=n,this.openTooltip()},this),ie(o,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(n){var o=typeof n.getElement=="function"&&n.getElement();o&&o.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(n){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var o=this;this._map.once("moveend",function(){o._openOnceFlag=!1,o._openTooltip(n)});return}this._tooltip._source=n.layer||n.target,this.openTooltip(this._tooltip.options.sticky?n.latlng:void 0)}},_moveTooltip:function(n){var o=n.latlng,c,f;this._tooltip.options.sticky&&n.originalEvent&&(c=this._map.mouseEventToContainerPoint(n.originalEvent),f=this._map.containerPointToLayerPoint(c),o=this._map.layerPointToLatLng(f)),this._tooltip.setLatLng(o)}});var Gc=hs.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(n){var o=n&&n.tagName==="DIV"?n:document.createElement("div"),c=this.options;if(c.html instanceof Element?(yn(o),o.appendChild(c.html)):o.innerHTML=c.html!==!1?c.html:"",c.bgPos){var f=ot(c.bgPos);o.style.backgroundPosition=-f.x+"px "+-f.y+"px"}return this._setIconStyles(o,"icon"),o},createShadow:function(){return null}});function xf(n){return new Gc(n)}hs.Default=sr;var rr=Un.extend({options:{tileSize:256,opacity:1,updateWhenIdle:Bt.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(n){S(this,n)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(n){n._addZoomLimit(this)},onRemove:function(n){this._removeAllTiles(),xt(this._container),n._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(fe(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Je(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(n){return this.options.opacity=n,this._updateOpacity(),this},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var n=this._clampZoom(this._map.getZoom());n!==this._tileZoom&&(this._tileZoom=n,this._updateLevels()),this._update()}return this},getEvents:function(){var n={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=d(this._onMoveEnd,this.options.updateInterval,this)),n.move=this._onMove),this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},createTile:function(){return document.createElement("div")},getTileSize:function(){var n=this.options.tileSize;return n instanceof Z?n:new Z(n,n)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(n){for(var o=this.getPane().children,c=-n(-1/0,1/0),f=0,x=o.length,E;f<x;f++)E=o[f].style.zIndex,o[f]!==this._container&&E&&(c=n(c,+E));isFinite(c)&&(this.options.zIndex=c+n(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!Bt.ielt9){$e(this._container,this.options.opacity);var n=+new Date,o=!1,c=!1;for(var f in this._tiles){var x=this._tiles[f];if(!(!x.current||!x.loaded)){var E=Math.min(1,(n-x.loaded)/200);$e(x.el,E),E<1?o=!0:(x.active?c=!0:this._onOpaqueTile(x),x.active=!0)}}c&&!this._noPrune&&this._pruneTiles(),o&&(q(this._fadeFrame),this._fadeFrame=F(this._updateOpacity,this))}},_onOpaqueTile:p,_initContainer:function(){this._container||(this._container=Dt("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var n=this._tileZoom,o=this.options.maxZoom;if(n!==void 0){for(var c in this._levels)c=Number(c),this._levels[c].el.children.length||c===n?(this._levels[c].el.style.zIndex=o-Math.abs(n-c),this._onUpdateLevel(c)):(xt(this._levels[c].el),this._removeTilesAtZoom(c),this._onRemoveLevel(c),delete this._levels[c]);var f=this._levels[n],x=this._map;return f||(f=this._levels[n]={},f.el=Dt("div","leaflet-tile-container leaflet-zoom-animated",this._container),f.el.style.zIndex=o,f.origin=x.project(x.unproject(x.getPixelOrigin()),n).round(),f.zoom=n,this._setZoomTransform(f,x.getCenter(),x.getZoom()),p(f.el.offsetWidth),this._onCreateLevel(f)),this._level=f,f}},_onUpdateLevel:p,_onRemoveLevel:p,_onCreateLevel:p,_pruneTiles:function(){if(this._map){var n,o,c=this._map.getZoom();if(c>this.options.maxZoom||c<this.options.minZoom){this._removeAllTiles();return}for(n in this._tiles)o=this._tiles[n],o.retain=o.current;for(n in this._tiles)if(o=this._tiles[n],o.current&&!o.active){var f=o.coords;this._retainParent(f.x,f.y,f.z,f.z-5)||this._retainChildren(f.x,f.y,f.z,f.z+2)}for(n in this._tiles)this._tiles[n].retain||this._removeTile(n)}},_removeTilesAtZoom:function(n){for(var o in this._tiles)this._tiles[o].coords.z===n&&this._removeTile(o)},_removeAllTiles:function(){for(var n in this._tiles)this._removeTile(n)},_invalidateAll:function(){for(var n in this._levels)xt(this._levels[n].el),this._onRemoveLevel(Number(n)),delete this._levels[n];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(n,o,c,f){var x=Math.floor(n/2),E=Math.floor(o/2),O=c-1,X=new Z(+x,+E);X.z=+O;var $=this._tileCoordsToKey(X),ut=this._tiles[$];return ut&&ut.active?(ut.retain=!0,!0):(ut&&ut.loaded&&(ut.retain=!0),O>f?this._retainParent(x,E,O,f):!1)},_retainChildren:function(n,o,c,f){for(var x=2*n;x<2*n+2;x++)for(var E=2*o;E<2*o+2;E++){var O=new Z(x,E);O.z=c+1;var X=this._tileCoordsToKey(O),$=this._tiles[X];if($&&$.active){$.retain=!0;continue}else $&&$.loaded&&($.retain=!0);c+1<f&&this._retainChildren(x,E,c+1,f)}},_resetView:function(n){var o=n&&(n.pinch||n.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),o,o)},_animateZoom:function(n){this._setView(n.center,n.zoom,!0,n.noUpdate)},_clampZoom:function(n){var o=this.options;return o.minNativeZoom!==void 0&&n<o.minNativeZoom?o.minNativeZoom:o.maxNativeZoom!==void 0&&o.maxNativeZoom<n?o.maxNativeZoom:n},_setView:function(n,o,c,f){var x=Math.round(o);this.options.maxZoom!==void 0&&x>this.options.maxZoom||this.options.minZoom!==void 0&&x<this.options.minZoom?x=void 0:x=this._clampZoom(x);var E=this.options.updateWhenZooming&&x!==this._tileZoom;(!f||E)&&(this._tileZoom=x,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),x!==void 0&&this._update(n),c||this._pruneTiles(),this._noPrune=!!c),this._setZoomTransforms(n,o)},_setZoomTransforms:function(n,o){for(var c in this._levels)this._setZoomTransform(this._levels[c],n,o)},_setZoomTransform:function(n,o,c){var f=this._map.getZoomScale(c,n.zoom),x=n.origin.multiplyBy(f).subtract(this._map._getNewPixelOrigin(o,c)).round();Bt.any3d?cn(n.el,x,f):Ue(n.el,x)},_resetGrid:function(){var n=this._map,o=n.options.crs,c=this._tileSize=this.getTileSize(),f=this._tileZoom,x=this._map.getPixelWorldBounds(this._tileZoom);x&&(this._globalTileRange=this._pxBoundsToTileRange(x)),this._wrapX=o.wrapLng&&!this.options.noWrap&&[Math.floor(n.project([0,o.wrapLng[0]],f).x/c.x),Math.ceil(n.project([0,o.wrapLng[1]],f).x/c.y)],this._wrapY=o.wrapLat&&!this.options.noWrap&&[Math.floor(n.project([o.wrapLat[0],0],f).y/c.x),Math.ceil(n.project([o.wrapLat[1],0],f).y/c.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(n){var o=this._map,c=o._animatingZoom?Math.max(o._animateToZoom,o.getZoom()):o.getZoom(),f=o.getZoomScale(c,this._tileZoom),x=o.project(n,this._tileZoom).floor(),E=o.getSize().divideBy(f*2);return new vt(x.subtract(E),x.add(E))},_update:function(n){var o=this._map;if(o){var c=this._clampZoom(o.getZoom());if(n===void 0&&(n=o.getCenter()),this._tileZoom!==void 0){var f=this._getTiledPixelBounds(n),x=this._pxBoundsToTileRange(f),E=x.getCenter(),O=[],X=this.options.keepBuffer,$=new vt(x.getBottomLeft().subtract([X,-X]),x.getTopRight().add([X,-X]));if(!(isFinite(x.min.x)&&isFinite(x.min.y)&&isFinite(x.max.x)&&isFinite(x.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var ut in this._tiles){var At=this._tiles[ut].coords;(At.z!==this._tileZoom||!$.contains(new Z(At.x,At.y)))&&(this._tiles[ut].current=!1)}if(Math.abs(c-this._tileZoom)>1){this._setView(n,c);return}for(var qt=x.min.y;qt<=x.max.y;qt++)for(var de=x.min.x;de<=x.max.x;de++){var mn=new Z(de,qt);if(mn.z=this._tileZoom,!!this._isValidTile(mn)){var Qe=this._tiles[this._tileCoordsToKey(mn)];Qe?Qe.current=!0:O.push(mn)}}if(O.sort(function(Sn,ps){return Sn.distanceTo(E)-ps.distanceTo(E)}),O.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var Ln=document.createDocumentFragment();for(de=0;de<O.length;de++)this._addTile(O[de],Ln);this._level.el.appendChild(Ln)}}}},_isValidTile:function(n){var o=this._map.options.crs;if(!o.infinite){var c=this._globalTileRange;if(!o.wrapLng&&(n.x<c.min.x||n.x>c.max.x)||!o.wrapLat&&(n.y<c.min.y||n.y>c.max.y))return!1}if(!this.options.bounds)return!0;var f=this._tileCoordsToBounds(n);return Q(this.options.bounds).overlaps(f)},_keyToBounds:function(n){return this._tileCoordsToBounds(this._keyToTileCoords(n))},_tileCoordsToNwSe:function(n){var o=this._map,c=this.getTileSize(),f=n.scaleBy(c),x=f.add(c),E=o.unproject(f,n.z),O=o.unproject(x,n.z);return[E,O]},_tileCoordsToBounds:function(n){var o=this._tileCoordsToNwSe(n),c=new jt(o[0],o[1]);return this.options.noWrap||(c=this._map.wrapLatLngBounds(c)),c},_tileCoordsToKey:function(n){return n.x+":"+n.y+":"+n.z},_keyToTileCoords:function(n){var o=n.split(":"),c=new Z(+o[0],+o[1]);return c.z=+o[2],c},_removeTile:function(n){var o=this._tiles[n];o&&(xt(o.el),delete this._tiles[n],this.fire("tileunload",{tile:o.el,coords:this._keyToTileCoords(n)}))},_initTile:function(n){Vt(n,"leaflet-tile");var o=this.getTileSize();n.style.width=o.x+"px",n.style.height=o.y+"px",n.onselectstart=p,n.onmousemove=p,Bt.ielt9&&this.options.opacity<1&&$e(n,this.options.opacity)},_addTile:function(n,o){var c=this._getTilePos(n),f=this._tileCoordsToKey(n),x=this.createTile(this._wrapCoords(n),l(this._tileReady,this,n));this._initTile(x),this.createTile.length<2&&F(l(this._tileReady,this,n,null,x)),Ue(x,c),this._tiles[f]={el:x,coords:n,current:!0},o.appendChild(x),this.fire("tileloadstart",{tile:x,coords:n})},_tileReady:function(n,o,c){o&&this.fire("tileerror",{error:o,tile:c,coords:n});var f=this._tileCoordsToKey(n);c=this._tiles[f],c&&(c.loaded=+new Date,this._map._fadeAnimated?($e(c.el,0),q(this._fadeFrame),this._fadeFrame=F(this._updateOpacity,this)):(c.active=!0,this._pruneTiles()),o||(Vt(c.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:c.el,coords:n})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),Bt.ielt9||!this._map._fadeAnimated?F(this._pruneTiles,this):setTimeout(l(this._pruneTiles,this),250)))},_getTilePos:function(n){return n.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(n){var o=new Z(this._wrapX?m(n.x,this._wrapX):n.x,this._wrapY?m(n.y,this._wrapY):n.y);return o.z=n.z,o},_pxBoundsToTileRange:function(n){var o=this.getTileSize();return new vt(n.min.unscaleBy(o).floor(),n.max.unscaleBy(o).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var n in this._tiles)if(!this._tiles[n].loaded)return!1;return!0}});function yf(n){return new rr(n)}var fs=rr.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(n,o){this._url=n,o=S(this,o),o.detectRetina&&Bt.retina&&o.maxZoom>0?(o.tileSize=Math.floor(o.tileSize/2),o.zoomReverse?(o.zoomOffset--,o.minZoom=Math.min(o.maxZoom,o.minZoom+1)):(o.zoomOffset++,o.maxZoom=Math.max(o.minZoom,o.maxZoom-1)),o.minZoom=Math.max(0,o.minZoom)):o.zoomReverse?o.minZoom=Math.min(o.maxZoom,o.minZoom):o.maxZoom=Math.max(o.minZoom,o.maxZoom),typeof o.subdomains=="string"&&(o.subdomains=o.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(n,o){return this._url===n&&o===void 0&&(o=!0),this._url=n,o||this.redraw(),this},createTile:function(n,o){var c=document.createElement("img");return ie(c,"load",l(this._tileOnLoad,this,o,c)),ie(c,"error",l(this._tileOnError,this,o,c)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(c.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(c.referrerPolicy=this.options.referrerPolicy),c.alt="",c.src=this.getTileUrl(n),c},getTileUrl:function(n){var o={r:Bt.retina?"@2x":"",s:this._getSubdomain(n),x:n.x,y:n.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var c=this._globalTileRange.max.y-n.y;this.options.tms&&(o.y=c),o["-y"]=c}return A(this._url,r(o,this.options))},_tileOnLoad:function(n,o){Bt.ielt9?setTimeout(l(n,this,null,o),0):n(null,o)},_tileOnError:function(n,o,c){var f=this.options.errorTileUrl;f&&o.getAttribute("src")!==f&&(o.src=f),n(c,o)},_onTileRemove:function(n){n.tile.onload=null},_getZoomForUrl:function(){var n=this._tileZoom,o=this.options.maxZoom,c=this.options.zoomReverse,f=this.options.zoomOffset;return c&&(n=o-n),n+f},_getSubdomain:function(n){var o=Math.abs(n.x+n.y)%this.options.subdomains.length;return this.options.subdomains[o]},_abortLoading:function(){var n,o;for(n in this._tiles)if(this._tiles[n].coords.z!==this._tileZoom&&(o=this._tiles[n].el,o.onload=p,o.onerror=p,!o.complete)){o.src=B;var c=this._tiles[n].coords;xt(o),delete this._tiles[n],this.fire("tileabort",{tile:o,coords:c})}},_removeTile:function(n){var o=this._tiles[n];if(o)return o.el.setAttribute("src",B),rr.prototype._removeTile.call(this,n)},_tileReady:function(n,o,c){if(!(!this._map||c&&c.getAttribute("src")===B))return rr.prototype._tileReady.call(this,n,o,c)}});function Vc(n,o){return new fs(n,o)}var Wc=fs.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(n,o){this._url=n;var c=r({},this.defaultWmsParams);for(var f in o)f in this.options||(c[f]=o[f]);o=S(this,o);var x=o.detectRetina&&Bt.retina?2:1,E=this.getTileSize();c.width=E.x*x,c.height=E.y*x,this.wmsParams=c},onAdd:function(n){this._crs=this.options.crs||n.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var o=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[o]=this._crs.code,fs.prototype.onAdd.call(this,n)},getTileUrl:function(n){var o=this._tileCoordsToNwSe(n),c=this._crs,f=Gt(c.project(o[0]),c.project(o[1])),x=f.min,E=f.max,O=(this._wmsVersion>=1.3&&this._crs===Oc?[x.y,x.x,E.y,E.x]:[x.x,x.y,E.x,E.y]).join(","),X=fs.prototype.getTileUrl.call(this,n);return X+y(this.wmsParams,X,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+O},setParams:function(n,o){return r(this.wmsParams,n),o||this.redraw(),this}});function Mf(n,o){return new Wc(n,o)}fs.WMS=Wc,Vc.wms=Mf;var si=Un.extend({options:{padding:.1},initialize:function(n){S(this,n),u(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),Vt(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var n={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(n.zoomanim=this._onAnimZoom),n},_onAnimZoom:function(n){this._updateTransform(n.center,n.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(n,o){var c=this._map.getZoomScale(o,this._zoom),f=this._map.getSize().multiplyBy(.5+this.options.padding),x=this._map.project(this._center,o),E=f.multiplyBy(-c).add(x).subtract(this._map._getNewPixelOrigin(n,o));Bt.any3d?cn(this._container,E,c):Ue(this._container,E)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var n in this._layers)this._layers[n]._reset()},_onZoomEnd:function(){for(var n in this._layers)this._layers[n]._project()},_updatePaths:function(){for(var n in this._layers)this._layers[n]._update()},_update:function(){var n=this.options.padding,o=this._map.getSize(),c=this._map.containerPointToLayerPoint(o.multiplyBy(-n)).round();this._bounds=new vt(c,c.add(o.multiplyBy(1+n*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Zc=si.extend({options:{tolerance:0},getEvents:function(){var n=si.prototype.getEvents.call(this);return n.viewprereset=this._onViewPreReset,n},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){si.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var n=this._container=document.createElement("canvas");ie(n,"mousemove",this._onMouseMove,this),ie(n,"click dblclick mousedown mouseup contextmenu",this._onClick,this),ie(n,"mouseout",this._handleMouseOut,this),n._leaflet_disable_events=!0,this._ctx=n.getContext("2d")},_destroyContainer:function(){q(this._redrawRequest),delete this._ctx,xt(this._container),Le(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var n;this._redrawBounds=null;for(var o in this._layers)n=this._layers[o],n._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){si.prototype._update.call(this);var n=this._bounds,o=this._container,c=n.getSize(),f=Bt.retina?2:1;Ue(o,n.min),o.width=f*c.x,o.height=f*c.y,o.style.width=c.x+"px",o.style.height=c.y+"px",Bt.retina&&this._ctx.scale(2,2),this._ctx.translate(-n.min.x,-n.min.y),this.fire("update")}},_reset:function(){si.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(n){this._updateDashArray(n),this._layers[u(n)]=n;var o=n._order={layer:n,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=o),this._drawLast=o,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(n){this._requestRedraw(n)},_removePath:function(n){var o=n._order,c=o.next,f=o.prev;c?c.prev=f:this._drawLast=f,f?f.next=c:this._drawFirst=c,delete n._order,delete this._layers[u(n)],this._requestRedraw(n)},_updatePath:function(n){this._extendRedrawBounds(n),n._project(),n._update(),this._requestRedraw(n)},_updateStyle:function(n){this._updateDashArray(n),this._requestRedraw(n)},_updateDashArray:function(n){if(typeof n.options.dashArray=="string"){var o=n.options.dashArray.split(/[, ]+/),c=[],f,x;for(x=0;x<o.length;x++){if(f=Number(o[x]),isNaN(f))return;c.push(f)}n.options._dashArray=c}else n.options._dashArray=n.options.dashArray},_requestRedraw:function(n){this._map&&(this._extendRedrawBounds(n),this._redrawRequest=this._redrawRequest||F(this._redraw,this))},_extendRedrawBounds:function(n){if(n._pxBounds){var o=(n.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new vt,this._redrawBounds.extend(n._pxBounds.min.subtract([o,o])),this._redrawBounds.extend(n._pxBounds.max.add([o,o]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var n=this._redrawBounds;if(n){var o=n.getSize();this._ctx.clearRect(n.min.x,n.min.y,o.x,o.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var n,o=this._redrawBounds;if(this._ctx.save(),o){var c=o.getSize();this._ctx.beginPath(),this._ctx.rect(o.min.x,o.min.y,c.x,c.y),this._ctx.clip()}this._drawing=!0;for(var f=this._drawFirst;f;f=f.next)n=f.layer,(!o||n._pxBounds&&n._pxBounds.intersects(o))&&n._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(n,o){if(this._drawing){var c,f,x,E,O=n._parts,X=O.length,$=this._ctx;if(X){for($.beginPath(),c=0;c<X;c++){for(f=0,x=O[c].length;f<x;f++)E=O[c][f],$[f?"lineTo":"moveTo"](E.x,E.y);o&&$.closePath()}this._fillStroke($,n)}}},_updateCircle:function(n){if(!(!this._drawing||n._empty())){var o=n._point,c=this._ctx,f=Math.max(Math.round(n._radius),1),x=(Math.max(Math.round(n._radiusY),1)||f)/f;x!==1&&(c.save(),c.scale(1,x)),c.beginPath(),c.arc(o.x,o.y/x,f,0,Math.PI*2,!1),x!==1&&c.restore(),this._fillStroke(c,n)}},_fillStroke:function(n,o){var c=o.options;c.fill&&(n.globalAlpha=c.fillOpacity,n.fillStyle=c.fillColor||c.color,n.fill(c.fillRule||"evenodd")),c.stroke&&c.weight!==0&&(n.setLineDash&&n.setLineDash(o.options&&o.options._dashArray||[]),n.globalAlpha=c.opacity,n.lineWidth=c.weight,n.strokeStyle=c.color,n.lineCap=c.lineCap,n.lineJoin=c.lineJoin,n.stroke())},_onClick:function(n){for(var o=this._map.mouseEventToLayerPoint(n),c,f,x=this._drawFirst;x;x=x.next)c=x.layer,c.options.interactive&&c._containsPoint(o)&&(!(n.type==="click"||n.type==="preclick")||!this._map._draggableMoved(c))&&(f=c);this._fireEvent(f?[f]:!1,n)},_onMouseMove:function(n){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var o=this._map.mouseEventToLayerPoint(n);this._handleMouseHover(n,o)}},_handleMouseOut:function(n){var o=this._hoveredLayer;o&&(Pe(this._container,"leaflet-interactive"),this._fireEvent([o],n,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(n,o){if(!this._mouseHoverThrottled){for(var c,f,x=this._drawFirst;x;x=x.next)c=x.layer,c.options.interactive&&c._containsPoint(o)&&(f=c);f!==this._hoveredLayer&&(this._handleMouseOut(n),f&&(Vt(this._container,"leaflet-interactive"),this._fireEvent([f],n,"mouseover"),this._hoveredLayer=f)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,n),this._mouseHoverThrottled=!0,setTimeout(l(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(n,o,c){this._map._fireDOMEvent(o,c||o.type,n)},_bringToFront:function(n){var o=n._order;if(o){var c=o.next,f=o.prev;if(c)c.prev=f;else return;f?f.next=c:c&&(this._drawFirst=c),o.prev=this._drawLast,this._drawLast.next=o,o.next=null,this._drawLast=o,this._requestRedraw(n)}},_bringToBack:function(n){var o=n._order;if(o){var c=o.next,f=o.prev;if(f)f.next=c;else return;c?c.prev=f:f&&(this._drawLast=f),o.prev=null,o.next=this._drawFirst,this._drawFirst.prev=o,this._drawFirst=o,this._requestRedraw(n)}}});function Xc(n){return Bt.canvas?new Zc(n):null}var or=function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(n){return document.createElement("<lvml:"+n+' class="lvml">')}}catch{}return function(n){return document.createElement("<"+n+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}}(),Sf={_initContainer:function(){this._container=Dt("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(si.prototype._update.call(this),this.fire("update"))},_initPath:function(n){var o=n._container=or("shape");Vt(o,"leaflet-vml-shape "+(this.options.className||"")),o.coordsize="1 1",n._path=or("path"),o.appendChild(n._path),this._updateStyle(n),this._layers[u(n)]=n},_addPath:function(n){var o=n._container;this._container.appendChild(o),n.options.interactive&&n.addInteractiveTarget(o)},_removePath:function(n){var o=n._container;xt(o),n.removeInteractiveTarget(o),delete this._layers[u(n)]},_updateStyle:function(n){var o=n._stroke,c=n._fill,f=n.options,x=n._container;x.stroked=!!f.stroke,x.filled=!!f.fill,f.stroke?(o||(o=n._stroke=or("stroke")),x.appendChild(o),o.weight=f.weight+"px",o.color=f.color,o.opacity=f.opacity,f.dashArray?o.dashStyle=T(f.dashArray)?f.dashArray.join(" "):f.dashArray.replace(/( *, *)/g," "):o.dashStyle="",o.endcap=f.lineCap.replace("butt","flat"),o.joinstyle=f.lineJoin):o&&(x.removeChild(o),n._stroke=null),f.fill?(c||(c=n._fill=or("fill")),x.appendChild(c),c.color=f.fillColor||f.color,c.opacity=f.fillOpacity):c&&(x.removeChild(c),n._fill=null)},_updateCircle:function(n){var o=n._point.round(),c=Math.round(n._radius),f=Math.round(n._radiusY||c);this._setPath(n,n._empty()?"M0 0":"AL "+o.x+","+o.y+" "+c+","+f+" 0,"+65535*360)},_setPath:function(n,o){n._path.v=o},_bringToFront:function(n){fe(n._container)},_bringToBack:function(n){Je(n._container)}},Jr=Bt.vml?or:je,ar=si.extend({_initContainer:function(){this._container=Jr("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=Jr("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){xt(this._container),Le(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){si.prototype._update.call(this);var n=this._bounds,o=n.getSize(),c=this._container;(!this._svgSize||!this._svgSize.equals(o))&&(this._svgSize=o,c.setAttribute("width",o.x),c.setAttribute("height",o.y)),Ue(c,n.min),c.setAttribute("viewBox",[n.min.x,n.min.y,o.x,o.y].join(" ")),this.fire("update")}},_initPath:function(n){var o=n._path=Jr("path");n.options.className&&Vt(o,n.options.className),n.options.interactive&&Vt(o,"leaflet-interactive"),this._updateStyle(n),this._layers[u(n)]=n},_addPath:function(n){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(n._path),n.addInteractiveTarget(n._path)},_removePath:function(n){xt(n._path),n.removeInteractiveTarget(n._path),delete this._layers[u(n)]},_updatePath:function(n){n._project(),n._update()},_updateStyle:function(n){var o=n._path,c=n.options;o&&(c.stroke?(o.setAttribute("stroke",c.color),o.setAttribute("stroke-opacity",c.opacity),o.setAttribute("stroke-width",c.weight),o.setAttribute("stroke-linecap",c.lineCap),o.setAttribute("stroke-linejoin",c.lineJoin),c.dashArray?o.setAttribute("stroke-dasharray",c.dashArray):o.removeAttribute("stroke-dasharray"),c.dashOffset?o.setAttribute("stroke-dashoffset",c.dashOffset):o.removeAttribute("stroke-dashoffset")):o.setAttribute("stroke","none"),c.fill?(o.setAttribute("fill",c.fillColor||c.color),o.setAttribute("fill-opacity",c.fillOpacity),o.setAttribute("fill-rule",c.fillRule||"evenodd")):o.setAttribute("fill","none"))},_updatePoly:function(n,o){this._setPath(n,oe(n._parts,o))},_updateCircle:function(n){var o=n._point,c=Math.max(Math.round(n._radius),1),f=Math.max(Math.round(n._radiusY),1)||c,x="a"+c+","+f+" 0 1,0 ",E=n._empty()?"M0 0":"M"+(o.x-c)+","+o.y+x+c*2+",0 "+x+-c*2+",0 ";this._setPath(n,E)},_setPath:function(n,o){n._path.setAttribute("d",o)},_bringToFront:function(n){fe(n._path)},_bringToBack:function(n){Je(n._path)}});Bt.vml&&ar.include(Sf);function qc(n){return Bt.svg||Bt.vml?new ar(n):null}_e.include({getRenderer:function(n){var o=n.options.renderer||this._getPaneRenderer(n.options.pane)||this.options.renderer||this._renderer;return o||(o=this._renderer=this._createRenderer()),this.hasLayer(o)||this.addLayer(o),o},_getPaneRenderer:function(n){if(n==="overlayPane"||n===void 0)return!1;var o=this._paneRenderers[n];return o===void 0&&(o=this._createRenderer({pane:n}),this._paneRenderers[n]=o),o},_createRenderer:function(n){return this.options.preferCanvas&&Xc(n)||qc(n)}});var Yc=us.extend({initialize:function(n,o){us.prototype.initialize.call(this,this._boundsToLatLngs(n),o)},setBounds:function(n){return this.setLatLngs(this._boundsToLatLngs(n))},_boundsToLatLngs:function(n){return n=Q(n),[n.getSouthWest(),n.getNorthWest(),n.getNorthEast(),n.getSouthEast()]}});function wf(n,o){return new Yc(n,o)}ar.create=Jr,ar.pointsToPath=oe,ii.geometryToLayer=Wr,ii.coordsToLatLng=pa,ii.coordsToLatLngs=Zr,ii.latLngToCoords=ma,ii.latLngsToCoords=Xr,ii.getFeature=ds,ii.asFeature=qr,_e.mergeOptions({boxZoom:!0});var jc=qn.extend({initialize:function(n){this._map=n,this._container=n._container,this._pane=n._panes.overlayPane,this._resetStateTimeout=0,n.on("unload",this._destroy,this)},addHooks:function(){ie(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){Le(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){xt(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(n){if(!n.shiftKey||n.which!==1&&n.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),$s(),Jo(),this._startPoint=this._map.mouseEventToContainerPoint(n),ie(document,{contextmenu:zi,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(n){this._moved||(this._moved=!0,this._box=Dt("div","leaflet-zoom-box",this._container),Vt(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(n);var o=new vt(this._point,this._startPoint),c=o.getSize();Ue(this._box,o.min),this._box.style.width=c.x+"px",this._box.style.height=c.y+"px"},_finish:function(){this._moved&&(xt(this._box),Pe(this._container,"leaflet-crosshair")),Qs(),$o(),Le(document,{contextmenu:zi,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(n){if(!(n.which!==1&&n.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(l(this._resetState,this),0);var o=new jt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(o).fire("boxzoomend",{boxZoomBounds:o})}},_onKeyDown:function(n){n.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});_e.addInitHook("addHandler","boxZoom",jc),_e.mergeOptions({doubleClickZoom:!0});var Kc=qn.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(n){var o=this._map,c=o.getZoom(),f=o.options.zoomDelta,x=n.originalEvent.shiftKey?c-f:c+f;o.options.doubleClickZoom==="center"?o.setZoom(x):o.setZoomAround(n.containerPoint,x)}});_e.addInitHook("addHandler","doubleClickZoom",Kc),_e.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var Jc=qn.extend({addHooks:function(){if(!this._draggable){var n=this._map;this._draggable=new gi(n._mapPane,n._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),n.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),n.on("zoomend",this._onZoomEnd,this),n.whenReady(this._onZoomEnd,this))}Vt(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){Pe(this._map._container,"leaflet-grab"),Pe(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var n=this._map;if(n._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var o=Q(this._map.options.maxBounds);this._offsetLimit=Gt(this._map.latLngToContainerPoint(o.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(o.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;n.fire("movestart").fire("dragstart"),n.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(n){if(this._map.options.inertia){var o=this._lastTime=+new Date,c=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(c),this._times.push(o),this._prunePositions(o)}this._map.fire("move",n).fire("drag",n)},_prunePositions:function(n){for(;this._positions.length>1&&n-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var n=this._map.getSize().divideBy(2),o=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=o.subtract(n).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(n,o){return n-(n-o)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var n=this._draggable._newPos.subtract(this._draggable._startPos),o=this._offsetLimit;n.x<o.min.x&&(n.x=this._viscousLimit(n.x,o.min.x)),n.y<o.min.y&&(n.y=this._viscousLimit(n.y,o.min.y)),n.x>o.max.x&&(n.x=this._viscousLimit(n.x,o.max.x)),n.y>o.max.y&&(n.y=this._viscousLimit(n.y,o.max.y)),this._draggable._newPos=this._draggable._startPos.add(n)}},_onPreDragWrap:function(){var n=this._worldWidth,o=Math.round(n/2),c=this._initialWorldOffset,f=this._draggable._newPos.x,x=(f-o+c)%n+o-c,E=(f+o+c)%n-o-c,O=Math.abs(x+c)<Math.abs(E+c)?x:E;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=O},_onDragEnd:function(n){var o=this._map,c=o.options,f=!c.inertia||n.noInertia||this._times.length<2;if(o.fire("dragend",n),f)o.fire("moveend");else{this._prunePositions(+new Date);var x=this._lastPos.subtract(this._positions[0]),E=(this._lastTime-this._times[0])/1e3,O=c.easeLinearity,X=x.multiplyBy(O/E),$=X.distanceTo([0,0]),ut=Math.min(c.inertiaMaxSpeed,$),At=X.multiplyBy(ut/$),qt=ut/(c.inertiaDeceleration*O),de=At.multiplyBy(-qt/2).round();!de.x&&!de.y?o.fire("moveend"):(de=o._limitOffset(de,o.options.maxBounds),F(function(){o.panBy(de,{duration:qt,easeLinearity:O,noMoveStart:!0,animate:!0})}))}}});_e.addInitHook("addHandler","dragging",Jc),_e.mergeOptions({keyboard:!0,keyboardPanDelta:80});var $c=qn.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(n){this._map=n,this._setPanDelta(n.options.keyboardPanDelta),this._setZoomDelta(n.options.zoomDelta)},addHooks:function(){var n=this._map._container;n.tabIndex<=0&&(n.tabIndex="0"),ie(n,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),Le(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var n=document.body,o=document.documentElement,c=n.scrollTop||o.scrollTop,f=n.scrollLeft||o.scrollLeft;this._map._container.focus(),window.scrollTo(f,c)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(n){var o=this._panKeys={},c=this.keyCodes,f,x;for(f=0,x=c.left.length;f<x;f++)o[c.left[f]]=[-1*n,0];for(f=0,x=c.right.length;f<x;f++)o[c.right[f]]=[n,0];for(f=0,x=c.down.length;f<x;f++)o[c.down[f]]=[0,n];for(f=0,x=c.up.length;f<x;f++)o[c.up[f]]=[0,-1*n]},_setZoomDelta:function(n){var o=this._zoomKeys={},c=this.keyCodes,f,x;for(f=0,x=c.zoomIn.length;f<x;f++)o[c.zoomIn[f]]=n;for(f=0,x=c.zoomOut.length;f<x;f++)o[c.zoomOut[f]]=-n},_addHooks:function(){ie(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){Le(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(n){if(!(n.altKey||n.ctrlKey||n.metaKey)){var o=n.keyCode,c=this._map,f;if(o in this._panKeys){if(!c._panAnim||!c._panAnim._inProgress)if(f=this._panKeys[o],n.shiftKey&&(f=ot(f).multiplyBy(3)),c.options.maxBounds&&(f=c._limitOffset(ot(f),c.options.maxBounds)),c.options.worldCopyJump){var x=c.wrapLatLng(c.unproject(c.project(c.getCenter()).add(f)));c.panTo(x)}else c.panBy(f)}else if(o in this._zoomKeys)c.setZoom(c.getZoom()+(n.shiftKey?3:1)*this._zoomKeys[o]);else if(o===27&&c._popup&&c._popup.options.closeOnEscapeKey)c.closePopup();else return;zi(n)}}});_e.addInitHook("addHandler","keyboard",$c),_e.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Qc=qn.extend({addHooks:function(){ie(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){Le(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(n){var o=wc(n),c=this._map.options.wheelDebounceTime;this._delta+=o,this._lastMousePos=this._map.mouseEventToContainerPoint(n),this._startTime||(this._startTime=+new Date);var f=Math.max(c-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(l(this._performZoom,this),f),zi(n)},_performZoom:function(){var n=this._map,o=n.getZoom(),c=this._map.options.zoomSnap||0;n._stop();var f=this._delta/(this._map.options.wheelPxPerZoomLevel*4),x=4*Math.log(2/(1+Math.exp(-Math.abs(f))))/Math.LN2,E=c?Math.ceil(x/c)*c:x,O=n._limitZoom(o+(this._delta>0?E:-E))-o;this._delta=0,this._startTime=null,O&&(n.options.scrollWheelZoom==="center"?n.setZoom(o+O):n.setZoomAround(this._lastMousePos,o+O))}});_e.addInitHook("addHandler","scrollWheelZoom",Qc);var Ef=600;_e.mergeOptions({tapHold:Bt.touchNative&&Bt.safari&&Bt.mobile,tapTolerance:15});var th=qn.extend({addHooks:function(){ie(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){Le(this._map._container,"touchstart",this._onDown,this)},_onDown:function(n){if(clearTimeout(this._holdTimeout),n.touches.length===1){var o=n.touches[0];this._startPos=this._newPos=new Z(o.clientX,o.clientY),this._holdTimeout=setTimeout(l(function(){this._cancel(),this._isTapValid()&&(ie(document,"touchend",sn),ie(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",o))},this),Ef),ie(document,"touchend touchcancel contextmenu",this._cancel,this),ie(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function n(){Le(document,"touchend",sn),Le(document,"touchend touchcancel",n)},_cancel:function(){clearTimeout(this._holdTimeout),Le(document,"touchend touchcancel contextmenu",this._cancel,this),Le(document,"touchmove",this._onMove,this)},_onMove:function(n){var o=n.touches[0];this._newPos=new Z(o.clientX,o.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(n,o){var c=new MouseEvent(n,{bubbles:!0,cancelable:!0,view:window,screenX:o.screenX,screenY:o.screenY,clientX:o.clientX,clientY:o.clientY});c._simulated=!0,o.target.dispatchEvent(c)}});_e.addInitHook("addHandler","tapHold",th),_e.mergeOptions({touchZoom:Bt.touch,bounceAtZoomLimits:!0});var eh=qn.extend({addHooks:function(){Vt(this._map._container,"leaflet-touch-zoom"),ie(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){Pe(this._map._container,"leaflet-touch-zoom"),Le(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(n){var o=this._map;if(!(!n.touches||n.touches.length!==2||o._animatingZoom||this._zooming)){var c=o.mouseEventToContainerPoint(n.touches[0]),f=o.mouseEventToContainerPoint(n.touches[1]);this._centerPoint=o.getSize()._divideBy(2),this._startLatLng=o.containerPointToLatLng(this._centerPoint),o.options.touchZoom!=="center"&&(this._pinchStartLatLng=o.containerPointToLatLng(c.add(f)._divideBy(2))),this._startDist=c.distanceTo(f),this._startZoom=o.getZoom(),this._moved=!1,this._zooming=!0,o._stop(),ie(document,"touchmove",this._onTouchMove,this),ie(document,"touchend touchcancel",this._onTouchEnd,this),sn(n)}},_onTouchMove:function(n){if(!(!n.touches||n.touches.length!==2||!this._zooming)){var o=this._map,c=o.mouseEventToContainerPoint(n.touches[0]),f=o.mouseEventToContainerPoint(n.touches[1]),x=c.distanceTo(f)/this._startDist;if(this._zoom=o.getScaleZoom(x,this._startZoom),!o.options.bounceAtZoomLimits&&(this._zoom<o.getMinZoom()&&x<1||this._zoom>o.getMaxZoom()&&x>1)&&(this._zoom=o._limitZoom(this._zoom)),o.options.touchZoom==="center"){if(this._center=this._startLatLng,x===1)return}else{var E=c._add(f)._divideBy(2)._subtract(this._centerPoint);if(x===1&&E.x===0&&E.y===0)return;this._center=o.unproject(o.project(this._pinchStartLatLng,this._zoom).subtract(E),this._zoom)}this._moved||(o._moveStart(!0,!1),this._moved=!0),q(this._animRequest);var O=l(o._move,o,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=F(O,this,!0),sn(n)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,q(this._animRequest),Le(document,"touchmove",this._onTouchMove,this),Le(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});_e.addInitHook("addHandler","touchZoom",eh),_e.BoxZoom=jc,_e.DoubleClickZoom=Kc,_e.Drag=Jc,_e.Keyboard=$c,_e.ScrollWheelZoom=Qc,_e.TapHold=th,_e.TouchZoom=eh,e.Bounds=vt,e.Browser=Bt,e.CRS=gt,e.Canvas=Zc,e.Circle=fa,e.CircleMarker=Vr,e.Class=nt,e.Control=Nn,e.DivIcon=Gc,e.DivOverlay=Yn,e.DomEvent=Hd,e.DomUtil=Bd,e.Draggable=gi,e.Evented=ct,e.FeatureGroup=ei,e.GeoJSON=ii,e.GridLayer=rr,e.Handler=qn,e.Icon=hs,e.ImageOverlay=Yr,e.LatLng=st,e.LatLngBounds=jt,e.Layer=Un,e.LayerGroup=cs,e.LineUtil=tf,e.Map=_e,e.Marker=Gr,e.Mixin=Yd,e.Path=vi,e.Point=Z,e.PolyUtil=jd,e.Polygon=us,e.Polyline=ni,e.Popup=jr,e.PosAnimation=Ec,e.Projection=ef,e.Rectangle=Yc,e.Renderer=si,e.SVG=ar,e.SVGOverlay=Hc,e.TileLayer=fs,e.Tooltip=Kr,e.Transformation=Me,e.Util=j,e.VideoOverlay=kc,e.bind=l,e.bounds=Gt,e.canvas=Xc,e.circle=hf,e.circleMarker=cf,e.control=nr,e.divIcon=xf,e.extend=r,e.featureGroup=of,e.geoJSON=Bc,e.geoJson=ff,e.gridLayer=yf,e.icon=af,e.imageOverlay=pf,e.latLng=ft,e.latLngBounds=Q,e.layerGroup=rf,e.map=Gd,e.marker=lf,e.point=ot,e.polygon=df,e.polyline=uf,e.popup=gf,e.rectangle=wf,e.setOptions=S,e.stamp=u,e.svg=qc,e.svgOverlay=_f,e.tileLayer=Vc,e.tooltip=vf,e.transformation=Qt,e.version=i,e.videoOverlay=mf;var Tf=window.L;e.noConflict=function(){return window.L=Tf,this},window.L=e})}(vr,vr.exports)),vr.exports}var Ty=Ey();const Xi=Sy(Ty),by=[[73.67,15.79],[73.78,15.81],[73.92,15.79],[74.08,15.77],[74.22,15.74],[74.32,15.68],[74.35,15.56],[74.35,15.42],[74.34,15.3],[74.3,15.16],[74.24,15.04],[74.12,14.95],[74,14.96],[73.92,15.04],[73.88,15.14],[73.84,15.24],[73.8,15.34],[73.77,15.42],[73.75,15.48],[73.73,15.54],[73.71,15.6],[73.69,15.66],[73.67,15.72],[73.67,15.79]],Ay=[[73.8,15.5],[73.84,15.51],[73.9,15.5],[73.96,15.49],[74.04,15.48],[74.12,15.46]],Cy=[[73.8,15.4],[73.86,15.39],[73.94,15.38],[74.02,15.36],[74.1,15.34],[74.16,15.32]];function Ja(s,t,e,i,r=18){const d=r+(s-73.64)/.7399999999999949*(e-r*2),m=r+(15.84-t)/(15.84-14.92)*(i-r*2);return{x:d,y:m}}function Tu(s,t){const e=s.getContext("2d");if(!e)return;const i=s.width,r=s.height;e.fillStyle="#d7e4ea",e.fillRect(0,0,i,r),e.beginPath(),by.forEach(([a,l],h)=>{const u=Ja(a,l,i,r,22);h===0?e.moveTo(u.x,u.y):e.lineTo(u.x,u.y)}),e.closePath(),e.fillStyle="#f4f1e8",e.fill(),e.strokeStyle="#121212",e.stroke();for(const a of[Ay,Cy])e.beginPath(),a.forEach(([l,h],u)=>{const d=Ja(l,h,i,r,22);u===0?e.moveTo(d.x,d.y):e.lineTo(d.x,d.y)}),e.strokeStyle="#7aa0b5",e.stroke();for(const a of Ci){const l=Ja(a.lon,a.lat,i,r,22);e.beginPath(),e.arc(l.x,l.y,a.id===t?6:4,0,Math.PI*2),e.fillStyle=a.playable?"#121212":"#9a9a9a",e.fill()}}let ze=null;function Py(s,t){return`<span class="pin pin-${t}">${String(s.n).padStart(2,"0")}</span>`}function Ry(s,t,e,i,r){ze==null||ze.remove(),ze=null,s.innerHTML="",t.classList.add("hidden"),s.classList.remove("hidden");try{ze=Xi.map(s,{zoomControl:!0,attributionControl:!0}).setView([15.38,74.02],10);const a=Xi.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:"&copy; OpenStreetMap"});let l=0;a.on("tileerror",()=>{l+=1,l>6&&(ze==null||ze.remove(),ze=null,s.classList.add("hidden"),t.classList.remove("hidden"),Tu(t,e))}),a.addTo(ze);const h=Ci.map(d=>[d.lat,d.lon]);Xi.polyline(h,{color:"#ff5a1f",weight:4,opacity:.9}).addTo(ze),Xi.polyline(h,{color:"#ffd27a",weight:1.5,opacity:.9}).addTo(ze);for(const d of Ci){const m=i(d),p=d.id===e?"active":m==="Play"?"open":m==="Preview"?"locked":"soon",_=Xi.marker([d.lat,d.lon],{icon:Xi.divIcon({className:"pin-wrap",html:Py(d,p),iconSize:[28,28],iconAnchor:[14,14]})}).addTo(ze),v=d.playable?`<button type="button" class="map-go" data-circuit="${d.id}">${m==="Play"?"Ride":"Preview"}</button>`:"<em>Coming soon</em>";_.bindPopup(`<strong>${String(d.n).padStart(2,"0")} ${d.name}</strong><br>${d.lat.toFixed(4)}°N, ${d.lon.toFixed(4)}°E<br>${d.difficulty} · ${m}<br>${v}`),_.on("popupopen",()=>{const M=s.querySelector(`.map-go[data-circuit="${d.id}"]`);M==null||M.addEventListener("click",()=>r(d.id))})}const u=Xi.latLngBounds(Ci.map(d=>[d.lat,d.lon]));window.setTimeout(()=>{ze==null||ze.invalidateSize(),ze==null||ze.fitBounds(u,{padding:[18,18]})},80)}catch{s.classList.add("hidden"),t.classList.remove("hidden"),Tu(t,e)}}function Ly(){window.setTimeout(()=>ze==null?void 0:ze.invalidateSize(),40)}const Wl=2.42,Zl=2.92,bu=4.6,Au=1.15,fc=22,Iy=3200,Dy=(()=>{const s=new Uint8Array([92,78,70,255,168,150,132,255,226,214,196,255,255,255,255,255]),t=new oc(s,4,1);return t.minFilter=an,t.magFilter=an,t.needsUpdate=!0,t.colorSpace=rn,t})();function Cu(s,t){return Of(s,Math.max(0,Math.min(1,t)))}function Ge(s,t){const e=s.length/1e3,i=t/e,r=Math.max(0,Math.min(1,i)),a=Cu(s,r),l=Cu(s,Math.min(1,r+.004)),h=l.x-a.x,u=l.z-a.z||.001,d=Math.hypot(h,u)||1,m=h/d,p=u/d;let _=a.x,v=a.z;return i<0?(_+=m*t,v+=p*t):i>1&&(_+=m*(t-e),v+=p*(t-e)),{x:_,y:a.y,z:v,tx:m,tz:p,rx:-p,rz:m}}function le(s,t,e=0){return new H(s.x+s.rx*t,s.y+e,s.z+s.rz*t)}function bi(s,t,e,i,r){const a=s.length/1e3,l=-42,h=a+fc,u=Math.ceil((h-l)/1),d=[],m=[],p=[];for(let M=0;M<=u;M++){const S=l+(h-l)*M/u,y=Ge(s,S),g=le(y,t,i),A=le(y,e,i);if(d.push(g.x,g.y,g.z,A.x,A.y,A.z),m.push(0,S/8,1,S/8),M<u){const T=M*2;p.push(T,T+1,T+2,T+1,T+3,T+2)}}const _=new ln;_.setAttribute("position",new ge(d,3)),_.setAttribute("uv",new ge(m,2)),_.setIndex(p),_.computeVertexNormals();const v=new z(_,r);return v.receiveShadow=!0,v}function mr(s,t,e={}){const{roughness:i,metalness:r,...a}=e;return new Qi({color:s,map:t,gradientMap:Dy,side:Oe,...a})}function Pu(s,t){const e=s.length/1e3,i=-42,r=e+fc,a=Math.ceil((r-i)/.9),l=[],h=[],u=[],d=t*(Wl-.08),m=t*Zl,p=s.kerb==="laterite";for(let v=0;v<=a;v++){const M=i+(r-i)*v/a,S=Ge(s,M),y=le(S,d,.05),g=le(S,m,.05),A=le(S,d,.22),T=le(S,m,.22);l.push(y.x,y.y,y.z,g.x,g.y,g.z,A.x,A.y,A.z,T.x,T.y,T.z);const B=Math.floor(M/1.15)%2===0?[.82,.22,.18]:p?[.78,.42,.28]:[.96,.94,.9];for(let I=0;I<4;I++)h.push(B[0],B[1],B[2]);if(v<a){const I=v*4,D=I+4;u.push(I+2,D+2,I+3,I+3,D+2,D+3),u.push(I,I+2,D,D,I+2,D+2),u.push(I+1,D+1,I+3,I+3,D+1,D+3)}}const _=new ln;return _.setAttribute("position",new ge(l,3)),_.setAttribute("color",new ge(h,3)),_.setIndex(u),_.computeVertexNormals(),new z(_,new Td({vertexColors:!0,roughness:.62,side:Oe}))}function Ru(s,t){const e=s.length/1e3,i=[];for(let l=-42;l<e+fc;l+=6)for(let h=0;h<4;h++)i.push({meters:l+h*.55});const r=new yx(new Ct(.12,.02,.5),new ce({color:16250090}),i.length),a=new nn;return i.forEach((l,h)=>{const u=Ge(s,l.meters);a.position.copy(le(u,t,.12)),a.rotation.set(0,Math.atan2(u.tx,u.tz),0),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}),r.instanceMatrix.needsUpdate=!0,r}function Ny(s){const t=document.createElement("canvas");t.width=1024,t.height=512;const e=t.getContext("2d");if(e){const r=e.createLinearGradient(0,0,0,512);if(r.addColorStop(0,s.id==="baga"?s.sky[0]:"#ef6a32"),r.addColorStop(.38,s.id==="baga"?s.sky[1]:"#f4a24e"),r.addColorStop(.62,s.id==="baga"?s.sky[2]:"#f8d48a"),r.addColorStop(1,s.id==="baga"?"#2a1838":"#7eb8cc"),e.fillStyle=r,e.fillRect(0,0,1024,512),s.id!=="baga"){const a=e.createRadialGradient(740,250,8,740,250,120);a.addColorStop(0,"rgba(255, 248, 214, 1)"),a.addColorStop(.22,"rgba(255, 196, 90, 0.95)"),a.addColorStop(1,"rgba(255, 150, 60, 0)"),e.fillStyle=a,e.fillRect(600,120,280,260),e.fillStyle="rgba(255,255,255,0.78)";const l=(h,u,d)=>{e.beginPath(),e.ellipse(h,u,70*d,22*d,0,0,Math.PI*2),e.ellipse(h+36*d,u+6,42*d,16*d,0,0,Math.PI*2),e.ellipse(h-34*d,u+8,38*d,14*d,0,0,Math.PI*2),e.fill()};l(160,150,1.1),l(430,120,.9),l(860,170,1),l(620,190,.7),e.fillStyle="rgba(78, 92, 108, 0.72)",e.beginPath(),e.moveTo(0,318),e.lineTo(90,268),e.lineTo(180,300),e.lineTo(280,248),e.lineTo(390,292),e.lineTo(520,236),e.lineTo(640,286),e.lineTo(760,250),e.lineTo(900,300),e.lineTo(1024,270),e.lineTo(1024,512),e.lineTo(0,512),e.fill(),e.fillStyle="rgba(46, 78, 92, 0.55)",e.fillRect(0,340,1024,40)}s.id==="baga"&&(e.fillStyle="rgba(255, 120, 180, 0.18)",e.fillRect(0,280,1024,80))}const i=new _d(t);return i.colorSpace=rn,new z(new Wt(420,20,12),new ce({map:i,side:vn,fog:!1}))}const Lu={beach:[15783842,15189130,16183268],market:[15188602,14256490,15983300,8298680],strip:[2892856,3811912,1909808],fontainhas:[15774761,2777814,14042418,16249834,15239482],ghat:[7175522,9075298]};class Uy{constructor(t,e,i,r){He(this,"renderer");He(this,"scene",new md);He(this,"camera",new An(56,1,.1,720));He(this,"scooter");He(this,"circuit");He(this,"obstacles",new Map);He(this,"palms",[]);He(this,"water",null);He(this,"falls",null);He(this,"canvas");He(this,"lastLane",0);He(this,"scenery",[]);He(this,"shake",0);He(this,"horizon",new Se);He(this,"sparks",[]);this.canvas=t,this.circuit=e,this.renderer=new pd({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Bu,this.renderer.outputColorSpace=rn,this.scooter=Vl(e.rto.replace("-"," "),i,r),this.build(),this.resize()}build(){const t=this.circuit;this.scene.fog=new rc(t.fog,70,320),this.scene.background=new he(t.sky[1]),this.scene.add(Ny(t)),this.scene.add(new Ad(16774372,6969928,1.05));const e=new Cd(t.id==="baga"?16763040:16773586,1.3);e.position.set(-18,32,12),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),this.scene.add(e);const i=t.id==="valpoi"?vu():t.id==="morjim"?gu():t.id==="baga"?yu(t.ground,"#00000022"):ny(),r=new z(new ke(900,900),mr(16777215,i));if(r.rotation.x=-Math.PI/2,r.position.y=t.id==="valpoi"?-10:-.08,this.scene.add(r),this.scene.add(bi(t,-42,42,-.22,mr(16777215,i))),t.sea){this.water=xu();const d=new ce({map:this.water,color:8308958,side:Oe});this.scene.add(bi(t,-78,-5.6,.02,d)),this.scene.add(bi(t,-6.4,-5.15,.05,new ce({color:16250090,side:Oe})))}const a=t.id==="baga"?.28:.82,l=t.id==="baga"?.22:.04,h=bi(t,-Wl,Wl,.08,mr(16777215,ey(),{roughness:a,metalness:l}));this.scene.add(h),this.scene.add(Ru(t,-1.15)),this.scene.add(Ru(t,1.15)),this.scene.add(Pu(t,-1)),this.scene.add(Pu(t,1));const u=t.id==="morjim"?gu():t.id==="valpoi"?vu():yu("#d9d0c2","#c8bba8");if(this.scene.add(bi(t,-bu,-Zl,.16,mr(16777215,u))),this.scene.add(bi(t,Zl,bu,.16,mr(16777215,u))),t.id==="morjim"||t.id==="panjim"){const d=Ge(t,86),m=le(d,6,30),p=new z(new Wt(9,16,12),new ce({color:16765562,transparent:!0,opacity:.28,fog:!1,depthWrite:!1})),_=new z(new Wt(5.4,18,14),new ce({color:16774084,fog:!1}));p.position.copy(m),_.position.copy(m),this.scene.add(p,_)}this.hills(),this.buildHorizon(),this.buildSparks(),this.dress(),this.scooter.traverse(d=>{d instanceof z&&(d.castShadow=!0)}),this.scene.add(this.scooter)}hills(){const t=this.circuit,e=t.id==="valpoi"?2776116:t.id==="baga"?2760760:8362660;for(let i=0;i<10;i++){const r=new z(new Wt(22+i%3*8,12,8),new hi({color:e})),a=Ge(t,30+i*48),l=i%2===0?-1:1;if(r.position.copy(le(a,l*(t.id==="valpoi"?42:78),t.id==="valpoi"?10:1.5)),r.scale.set(1.3,t.id==="valpoi"?.85:.32,1.1),this.scene.add(r),t.id==="valpoi"){const h=new z(new Wt(14,8,6),new hi({color:4027200}));h.position.copy(le(a,l*28,6)),h.scale.set(1.6,.55,1),this.scene.add(h)}}}dress(){const t=this.circuit,e=Lu[t.houses]||Lu.beach,i=t.length/1e3;let r=0;for(let l=16;l<i-6;l+=t.id==="valpoi"?16:14){const h=Ge(t,l),u=r%2===0?-1:1;if(t.id==="valpoi"){const d=uy();d.scale.setScalar(1.15+r%3*.12),d.position.copy(le(h,u*16.5)),this.scene.add(d)}else if(t.palms||t.id==="morjim"){const d=hy();d.scale.setScalar(1.45);const m=t.sea?r%3===0?1:-1:u;if(d.position.copy(le(h,m*(t.sea?6.6:6.1))),this.scene.add(d),this.palms.push(d),this.scenery.push({node:d,z:l}),r%2===0){const p=xy();p.position.copy(le(h,m*5.4)),this.scene.add(p),this.scenery.push({node:p,z:l})}}if(t.houses!=="ghat"){const d=fy(e[r%e.length],t.houses==="fontainhas",t.houses==="fontainhas"?"#3d4f9a":t.houses==="strip"?"#1a1a1a":"#2f6b45");r+=1;const m=t.sea?1:u,p=t.id==="panjim"&&m<0?-9.6:m*(t.id==="panjim"?9.2:10.2),_=le(h,t.id==="panjim"?p:m*10.2);d.position.copy(_),d.lookAt(h.x,_.y,h.z),this.scene.add(d),this.scenery.push({node:d,z:l})}else r+=1}const a=[["goashirts.com","GOA, LIKE NOWHERE ELSE"],["PATRAO","goashirts"],["SUSEGAD","goashirts"],["PAACH MINTAN PAVLO","goashirts"],["Cafe Tato","PITSTOP"],["Healthkey Lab","PITSTOP"]];for(let l=22;l<i-10;l+=22){const h=Ge(t,l),u=vy();u.position.copy(le(h,0,0)),u.rotation.y=Math.atan2(h.tx,h.tz)+Math.PI,this.scene.add(u),this.scenery.push({node:u,z:l})}a.forEach((l,h)=>{const u=Ge(t,28+h*Math.max(42,i/8)),d=Su(l),m=h%2===0?1:-1,p=t.sea?1:m,_=le(u,p*7.6);d.position.copy(_),d.lookAt(u.x,_.y+1.2,u.z),d.rotateY(p*(Math.PI/9)),this.scene.add(d),this.scenery.push({node:d,z:28+h*Math.max(42,i/8)})}),t.signs.forEach((l,h)=>{const u=Ge(t,50+h*70),d=new z(new ke(2.5,.62),new ce({map:ty(l),side:Oe})),m=le(u,-5.4,1.7);d.position.copy(m),d.lookAt(u.x,m.y,u.z),this.scene.add(d)}),t.id==="morjim"&&this.beachShacks(),t.id==="mapusa"&&this.mapusaMarket(),t.id==="panjim"&&this.panjimLandmarks(),t.id==="valpoi"&&this.valpoiFalls(),t.id==="baga"&&this.bagaNeon();for(const l of[36,t.length/2e3,t.length/1e3-8]){const h=Ge(t,l),u=my(l<40?"CHECKPOINT":l>t.length/1e3-20?"FINISH":"PITSTOP");u.position.copy(le(h,0,0)),u.rotation.y=Math.atan2(h.tx,h.tz),this.scene.add(u);const d=_y();d.position.copy(le(h,7.6,0)),d.rotation.y=Math.atan2(h.tx,h.tz),this.scene.add(d)}}beachShacks(){const t=this.circuit.length/1e3;for(let e=24;e<t;e+=36){const i=Ge(this.circuit,e),r=yy();r.position.copy(le(i,12.2)),r.lookAt(i.x,r.position.y,i.z),this.scene.add(r)}}mapusaMarket(){const t=[13777711,14726179,3111482,3104666];for(let u=0;u<10;u++){const d=Ge(this.circuit,30+u*28),m=new Se,p=new z(new Ct(2.6,.08,2.2),new hi({color:t[u%t.length]}));p.position.y=2.1;const _=new z(new Ct(2.6,.5,.08),new hi({color:t[(u+1)%t.length]}));_.position.set(0,1.85,1.05),m.add(p,_),m.position.copy(le(d,u%2===0?7.4:-7.4)),this.scene.add(m)}const e=Ge(this.circuit,this.circuit.length/1e3*.72),i=new Se,r=new hi({color:16250094}),a=new z(new Ct(.45,3.6,.45),r);a.position.set(-1.6,1.8,0);const l=a.clone();l.position.x=1.6;const h=new z(new $n(1.6,.22,8,16,Math.PI),r);h.position.y=3.5,i.add(a,l,h),i.position.copy(le(e,10)),this.scene.add(i)}panjimLandmarks(){const t=Ge(this.circuit,96);this.water=this.water||xu();const e=bi(this.circuit,-48,-13.2,.02,new ce({map:this.water,color:5230796,side:Oe}));this.scene.add(bi(this.circuit,-13.5,-12.9,.07,new ce({color:16250090,side:Oe}))),this.scene.add(e);const i=new hi({color:16052714});for(let y=18;y<this.circuit.length/1e3-8;y+=3.2){const g=Ge(this.circuit,y),A=new z(new Ct(.12,.95,.12),i);if(A.position.copy(le(g,-12.7,.62)),this.scene.add(A),Math.round(y)%10<4){const T=new z(new Ct(.08,.08,3.1),i);T.position.copy(le(g,-12.7,1.05)),T.rotation.y=Math.atan2(g.tx,g.tz),this.scene.add(T)}}const r=le(Ge(this.circuit,90),16,0),a=new Se,l=new hi({color:16250094}),h=new z(new Ct(6.2,5.2,8),l);h.position.y=2.6;const u=new z(new Ct(2,9.4,2),l);u.position.set(0,4.7,3.1);const d=new z(new Wt(1.15,10,8),l);d.position.set(0,9.6,3.1);const m=new z(new Ct(.12,1.1,.12),l);m.position.set(0,10.7,3.1);const p=new z(new Ct(.7,.12,.12),l);p.position.set(0,10.85,3.1),a.add(h,u,d,m,p),a.position.copy(r),this.scene.add(a);const _=new Se,v=new ce({color:16251903,fog:!1}),M=new z(new Ct(42,.7,3.2),v);M.position.y=7.2;const S=new z(new Ct(1.1,18,1.2),v);S.position.y=12,_.add(M,S);for(const y of[-1,1])for(let g=1;g<=4;g++){const A=new z(new Ct(.06,.06,8+g*1.4),v);A.position.set(y*(3+g*3.2),12.4-g*1.1,0),A.rotation.z=y*(.72-g*.08),_.add(A)}_.scale.setScalar(.72),_.position.copy(le(t,-11,3.4)),_.rotation.y=Math.atan2(t.tx,t.tz)+Math.PI/2,this.scene.add(_)}buildHorizon(){const t=this.circuit,e=t.id==="baga"?3811400:t.id==="valpoi"?3107388:7177364;for(let i=0;i<7;i++){const r=new z(new Wt(16+i%3*5,10,8),new ce({color:e,fog:!1}));r.scale.set(1.6,.42,.7),r.position.set(-48+i*16,4.5,118),this.horizon.add(r)}if(t.id!=="baga"){const i=new z(new Wt(7.5,16,12),new ce({color:16773570,fog:!1}));i.position.set(28,22,130);const r=new z(new Wt(13,12,10),new ce({color:16761962,transparent:!0,opacity:.28,fog:!1,depthWrite:!1}));r.position.copy(i.position),this.horizon.add(r,i);for(const[a,l,h,u]of[[-30,18,120,1.2],[8,24,126,1],[46,16,118,.9]]){const d=new Se;for(const[m,p,_]of[[0,0,1],[4,.4,.7],[-3.6,.2,.65]]){const v=new z(new Wt(4.2*_,8,6),new ce({color:16774890,fog:!1}));v.scale.set(1.5,.55,.8),v.position.set(m,p,0),d.add(v)}d.position.set(a,l,h),d.scale.setScalar(u),this.horizon.add(d)}}if(t.id==="panjim"||t.id==="morjim"){const i=new z(new ke(90,16),new ce({color:t.id==="panjim"?3065024:4114644,fog:!1}));i.rotation.x=-Math.PI/2,i.position.set(0,.4,108),this.horizon.add(i)}if(t.id==="panjim"){const i=new Se,r=new ce({color:12891290,fog:!1}),a=new z(new Ct(16,4.2,3),r);a.position.y=2.1;const l=new z(new Re(1.6,1.8,7,8),r);l.position.set(-5,3.5,0),i.add(a,l),i.position.set(-22,1.2,112),this.horizon.add(i)}this.scene.add(this.horizon)}buildSparks(){const t=new ce({color:16765562,transparent:!0,opacity:.9}),e=new ce({color:15258288,transparent:!0,opacity:.45});for(let i=0;i<16;i++){const r=new z(new Wt(i%3===0?.028:.016,5,4),i%3===0?e:t);r.visible=!1,this.sparks.push(r),this.scene.add(r)}}valpoiFalls(){const t=new hi({color:6122066}),e=new hi({color:3107384});this.falls=ry();for(let i=0;i<7;i++){const r=Ge(this.circuit,18+i*48),a=i%2===0?-1:1,l=new Se;for(let p=0;p<5;p++){const _=new z(new Wo(1.7+p%3*.3,0),p%2?t:e);_.position.set((p-2)*1.05,1.2+p%3*2.1,0),_.scale.set(1.1,1.35,.8),_.rotation.set(p*.4,p*.7,p*.2),l.add(_)}const h=new z(new Wt(2.6,8,6),e);h.scale.set(1.4,.38,.75),h.position.y=9.2,l.add(h),l.position.copy(le(r,a*12.4,0)),l.lookAt(r.x,l.position.y,r.z);const u=new z(new ke(3.6,11.2),new ce({map:this.falls,color:16777215,transparent:!0,opacity:.96,side:Oe}));u.position.copy(le(r,a*9.1,5.6)),u.lookAt(r.x,u.position.y,r.z);const d=new z(new ke(1.3,10.8),new ce({color:12183540,transparent:!0,opacity:.85,side:Oe}));d.position.copy(le(r,a*8.95,5.4)),d.lookAt(r.x,d.position.y,r.z);const m=new z(new Vo(2.2,14),new ce({color:8308958}));m.rotation.x=-Math.PI/2,m.position.copy(le(r,a*8.6,.14)),this.scene.add(l,u,d,m)}}bagaNeon(){const t=["PITSTOP","BAGA","TITOS"];for(let i=0;i<8;i++){const r=Ge(this.circuit,22+i*36),a=new z(new Ct(2.6,.45,.16),new Td({color:i%2?16732120:5231359,emissive:i%2?16732120:5231359,emissiveIntensity:1.6}));if(a.position.copy(le(r,i%2===0?8.2:-8.2,3.1)),a.lookAt(r.x,a.position.y,r.z),this.scene.add(a),i<t.length){const l=Su([t[i],"OPEN LATE"]);l.position.copy(le(r,-7.4)),l.lookAt(r.x,1.2,r.z),this.scene.add(l)}}const e=this.circuit.length/1e3;for(let i=12;i<e;i+=4.5){const r=Ge(this.circuit,i),a=Math.sin(i/4.5*.7)*.18;for(const l of[-1,1]){const h=new z(new Wt(.11,8,6),new ce({color:16769440}));h.position.copy(le(r,l*5.5,3.35+a)),this.scene.add(h)}}}sync(t,e,i,r,a=0,l=0){const h=Ge(this.circuit,t/1e3),u=e/1e3*Au,d=i/Iy;this.horizon.position.copy(le(h,0,0)),this.horizon.rotation.y=Math.atan2(h.tx,h.tz),this.scooter.position.copy(le(h,u,.04+d)),this.scooter.rotation.y=Math.atan2(h.tx,h.tz);const m=this.scooter.userData.rider,_=xa.clamp((e-this.lastLane)*.012,-.32,.32)+e/1e3*.1;this.scooter.rotation.z=xa.lerp(this.scooter.rotation.z,_,.22),m.rotation.z=xa.lerp(m.rotation.z,_*.55,.22),this.lastLane=e;const v=this.camera.aspect<.8,M=le(h,u*.18,(v?2.35:2.5)+d*.04);M.x-=h.tx*(v?5.9:5.5),M.z-=h.tz*(v?5.9:5.5),this.camera.position.lengthSq()<.01?this.camera.position.copy(M):this.camera.position.lerp(M,.32);const S=le(h,u*.1,1.12+d*.02);S.x+=h.tx*11,S.z+=h.tz*11,this.camera.lookAt(S);const y=v?60:54,g=Math.min(1,Math.max(0,(a-430)/200))+(l>0?.35:0);this.camera.fov=y+g*8,this.camera.updateProjectionMatrix(),l>70&&(this.shake=.08),this.shake>.002&&(this.camera.position.x+=(Math.random()-.5)*this.shake,this.camera.position.y+=(Math.random()-.5)*this.shake*.6,this.shake*=.82);const A=this.scooter.userData.flame;if(A){const D=l>0||a>540;for(const U of A)U.visible=D,U.scale.setScalar(l>0?1.35:1)}const T=l>0||a>575;this.sparks.forEach((D,U)=>{if(D.visible=T,!T)return;const R=.85+U%6*.22,C=(U%5-2)*.07;D.position.copy(le(h,u+C,.06+U%3*.03)),D.position.x-=h.tx*R,D.position.z-=h.tz*R});const w=this.scooter.userData.spin;if(w)for(const D of w)D.rotation.x+=.25+a*4e-4;const B=t/1e3;for(const D of this.scenery)D.node.visible=D.z>B-28&&D.z<B+92;const I=new Set;for(const D of r){if(D.z<t-8e3||D.z>t+7e4)continue;I.add(D.id);let U=this.obstacles.get(D.id);U||(U=ay(D.kind,`${this.circuit.rto} ${D.id}`),U.traverse(q=>{q instanceof z&&(q.castShadow=!0)}),this.obstacles.set(D.id,U),this.scene.add(U));const R=Ge(this.circuit,D.z/1e3);U.position.copy(le(R,D.lane*Au,D.kind==="pothole"?.02:.04)),U.rotation.y=Math.atan2(R.tx,R.tz);const C=D.z+((D.depth??2200)>>1);U.visible=C>t-400&&D.z>t-2200;const F=U.userData.spin;if(F)for(const q of F)q.rotation.x+=.18}for(const[D,U]of this.obstacles)I.has(D)||(this.scene.remove(U),this.obstacles.delete(D))}resize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/Math.max(1,e),this.camera.fov=this.camera.aspect<.8?60:54,this.camera.updateProjectionMatrix()}screenState(){const t=this.renderer.domElement.clientWidth||window.innerWidth,e=this.renderer.domElement.clientHeight||window.innerHeight,i=this.scooter.position.clone().project(this.camera),r=this.scooter.position.clone();r.y+=1.7,r.project(this.camera);const a=this.scooter.position.clone();a.y-=.05,a.project(this.camera);const l=h=>({x:(h.x*.5+.5)*t,y:(-h.y*.5+.5)*e});return{body:l(i),helmet:l(r),feet:l(a),width:t,height:e}}render(t=0){this.water&&(this.water.offset.x=t*4e-5%1,this.water.offset.y=t*2e-5%1),this.falls&&(this.falls.offset.y=t*35e-5%1);const e=Math.sin(t*.0014)*.05;for(const i of this.palms){const r=i.userData.crown;r&&(r.rotation.z=e)}this.renderer.render(this.scene,this.camera)}dispose(){this.renderer.dispose(),this.obstacles.clear(),this.palms=[]}}const Oy=/(^|\.)github\.io$/.test(location.hostname)?"https://goashirts-paach-mintan-pavlo.onrender.com":"";function qs(s,t={},e=8e3){const i=new AbortController,r=setTimeout(()=>i.abort(),e);return fetch(Oy+s,{...t,signal:i.signal}).finally(()=>clearTimeout(r))}const Rd=document.querySelector("#view"),Ys=document.querySelector("#attract"),Fy=document.querySelector("#hud"),pc=document.querySelector("#pitstop"),Xo=document.querySelector("#result"),mc=document.querySelector("#garage"),_c=document.querySelector("#map"),Ld=document.querySelector("#board"),as=localStorage.getItem("ggp-player")||crypto.randomUUID();localStorage.setItem("ggp-player",as);const mt={circuitId:new URLSearchParams(location.search).get("circuit")||"morjim",mode:"attract",tee:localStorage.getItem("ggp-tee")||"patrao",helmet:localStorage.getItem("ggp-helmet")||"black",invite:localStorage.getItem("ggp-invite")==="1",cleared:JSON.parse(localStorage.getItem("ggp-cleared")||"[]"),token:"",seed:1,events:[],lastBits:0,pitChoice:null,pending:null};let on=null,Xe=null,te=Fo(mt.circuitId,1),qo=zo(),$a=0,Iu=performance.now(),Id=0;const Vn={left:!1,right:!1,jump:!1};let xr=null;function No(s){var t;return((t=Uu.find(e=>e.id===s))==null?void 0:t.name)||"PATRAO"}function Du(s){if(!s.playable)return!1;if(s.n===1)return!0;const t=Nu().find(e=>e.n===s.n-1);return!!t&&mt.cleared.includes(t.id)}function zy(s){return`${s.lat.toFixed(4)}°N, ${s.lon.toFixed(4)}°E`}function By(s){const t=Number(localStorage.getItem(`ggp-best-${s}`)||0);return t>0?String(t):"—"}function Dd(){const s=is(mt.circuitId);document.querySelector("#attract-name").textContent=s.name,document.querySelector("#attract-gps").textContent=zy(s),document.querySelector("#attract-best").textContent=`Personal best ${By(s.id)}`,document.querySelector("#hud-circuit").textContent=s.name,Ys.classList.remove("hidden"),Xo.classList.add("hidden"),pc.classList.add("hidden")}function Uo(s){mt.circuitId=s,on==null||on.dispose(),on=new Uy(Rd,is(s),No(mt.tee),mt.helmet),te=Fo(s,mt.seed||1),qo=zo(),mt.mode="attract",mt.events=[],mt.lastBits=0,mt.pitChoice=null,Dd(),on.sync(te.z,te.laneMilli,te.jumpY,te.obstacles,te.speed,te.boost)}function Nd(){document.querySelector("#hud-hearts").textContent="♥ ".repeat(te.hearts).trim()||"—",document.querySelector("#hud-score").textContent=String(te.score);const s=Math.min(100,Math.round(te.z/te.length*100));document.querySelector("#hud-progress").textContent=`${s}%`,document.querySelector("#hud-kmh").textContent=String(Yf(te.speed)),document.querySelector("#hud-place").textContent=`${te.place}/8`;const t=document.querySelector("#speedlines"),e=te.boost>0||te.speed>540;t.classList.toggle("on",e&&mt.mode==="run")}async function Yo(){const s=is(mt.circuitId);if(s.playable){try{const t=await qs("/api/ggp/runs/start",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:as,circuitId:s.id})});if(t.ok){const e=await t.json();mt.token=e.token,mt.seed=e.seed}else mt.token="",mt.seed=Date.now()/1e3|0}catch{mt.token="",mt.seed=1}te=Fo(s.id,mt.seed),qo=zo(),mt.mode="run",mt.events=[],mt.lastBits=0,mt.pitChoice=null,Ys.classList.add("hidden"),Xo.classList.add("hidden"),Nd()}}function ky(){const s=Xl(mt.circuitId);mt.mode="pitstop",Id=performance.now(),document.querySelector("#pit-q").textContent=s.q,document.querySelector("#pit-timer").textContent="6";const t=document.querySelector("#pit-options");t.innerHTML="",s.options.forEach((e,i)=>{const r=document.createElement("button");r.type="button",r.textContent=e,r.addEventListener("click",()=>gc(i)),t.appendChild(r)}),pc.classList.remove("hidden")}function gc(s){mt.mode==="pitstop"&&(s!==null&&(mt.pitChoice=s,ep(te,s)),pc.classList.add("hidden"),mt.mode="run")}function Hy(){te.state==="pavlo"&&!mt.cleared.includes(mt.circuitId)&&(mt.cleared.push(mt.circuitId),localStorage.setItem("ggp-cleared",JSON.stringify(mt.cleared)));const s=Number(localStorage.getItem(`ggp-best-${mt.circuitId}`)||0);te.score>s&&localStorage.setItem(`ggp-best-${mt.circuitId}`,String(te.score))}async function Gy(){const s=np(te);mt.pending=s,Hy(),mt.mode="result",document.querySelector("#result-kicker").textContent=s.finishState==="PAVLO"?"Circuit clear":"Falya",document.querySelector("#result-title").textContent=s.finishState==="PAVLO"?"Pavlo":"Ride again",document.querySelector("#result-score").textContent=`${s.score} · ${(s.finishMs/1e3).toFixed(1)}s · ${te.hearts} hearts`;const t=document.querySelector("#result-sponsor");s.pitstopCorrect?(t.textContent=`Pitstop bonus · ${Xl(mt.circuitId).sponsor}`,t.classList.remove("hidden")):t.classList.add("hidden"),Xo.classList.remove("hidden"),Ys.classList.add("hidden"),mt.token&&await Ud()}async function Ud(){if(!mt.pending||!mt.token)return;const s=localStorage.getItem("ggp-username")||"";try{await qs("/api/ggp/runs/submit",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({token:mt.token,playerId:as,username:s,events:mt.events,pitstopChoice:mt.pitChoice,...mt.pending,circuitId:mt.circuitId})})}catch{}}function vc(s){const t=Nu(),e=t.findIndex(r=>r.id===mt.circuitId),i=t[(e+s+t.length)%t.length];Uo(i.id)}function Vy(){return mt.mode==="attract"?qo(te):{left:Vn.left,right:Vn.right,jump:Vn.jump}}function Od(s){const t=Math.min(.05,(s-Iu)/1e3);if(Iu=s,Xe&&!mc.classList.contains("hidden"))Xe.render(s);else if(on&&(mt.mode==="attract"||mt.mode==="run")){for($a+=t;$a>=1/60;){const e=Vy();if(mt.mode==="run"){const i=ip(e);i!==mt.lastBits&&(mt.events.push({f:te.frame,v:i}),mt.lastBits=i)}if(tp(te,e),te.fx.some(i=>i.k==="pitstop")&&mt.mode==="run"&&ky(),te.fx=[],$a-=1/60,te.state!=="run")break}on.sync(te.z,te.laneMilli,te.jumpY,te.obstacles,te.speed,te.boost),on.render(s),mt.mode==="run"&&Nd(),te.state!=="run"&&mt.mode==="run"&&Gy(),te.state!=="run"&&mt.mode==="attract"&&(te=Fo(mt.circuitId,mt.seed||1),qo=zo())}else on&&(mt.mode==="pitstop"&&on.sync(te.z,te.laneMilli,te.jumpY,te.obstacles,te.speed,te.boost),on.render(s));if(mt.mode==="pitstop"){const e=Math.max(0,6-(s-Id)/1e3);document.querySelector("#pit-timer").textContent=String(Math.ceil(e)),e<=0&&gc(null)}requestAnimationFrame(Od)}function Wy(s,t){if(!xr)return;const e=s-xr.x,i=t-xr.y;if(xr=null,!(Math.hypot(e,i)<28)){if(mt.mode==="attract"){Math.abs(i)>Math.abs(e)?vc(i<0?1:-1):Yo();return}mt.mode==="run"&&(Math.abs(e)>Math.abs(i)?e<0?Qa("left"):Qa("right"):i<0&&Qa("jump"))}}function Qa(s){Vn[s]=!0,window.setTimeout(()=>{Vn[s]=!1},220)}function Oo(){const s=document.querySelector("#tee-row"),t=document.querySelector("#helmet-row"),e=document.querySelector("#vehicle-row");s.innerHTML="",Uu.forEach(i=>{const r=document.createElement("button");r.type="button",r.textContent=i.name,r.className=mt.tee===i.id?"on":"",r.addEventListener("click",()=>{mt.tee=i.id,localStorage.setItem("ggp-tee",i.id),Xe==null||Xe.setLook(No(mt.tee),mt.helmet),Oo()}),s.appendChild(r)}),t.innerHTML="",Ff.forEach(i=>{const r=document.createElement("button");r.type="button";const a=i.locked&&!mt.invite;r.textContent=a?`${i.name} · invite`:i.name,r.disabled=a,r.className=mt.helmet===i.id?"on":"",r.addEventListener("click",()=>{mt.helmet=i.id,localStorage.setItem("ggp-helmet",i.id),Xe==null||Xe.setLook(No(mt.tee),mt.helmet),Oo()}),t.appendChild(r)}),e.innerHTML="",zf.forEach(i=>{const r=document.createElement("button");r.type="button",r.textContent=i.locked?`${i.name} · upcoming`:i.name,r.disabled=i.locked,r.className=i.locked?"":"on",e.appendChild(r)}),document.querySelector("#invite-code").textContent=localStorage.getItem("ggp-code")||"GOA-····"}function Zy(){mt.mode="panel",mc.classList.remove("hidden"),Ys.classList.add("hidden");const s=document.querySelector("#garage-stage");Xe==null||Xe.dispose(),Xe=new My(s,No(mt.tee),mt.helmet),Oo()}function Ir(){mc.classList.add("hidden"),_c.classList.add("hidden"),Ld.classList.add("hidden"),Xe==null||Xe.dispose(),Xe=null,mt.pending&&Xo.classList.contains("hidden")===!1?mt.mode="result":te.state==="run"&&Ys.classList.contains("hidden")?mt.mode="run":(mt.mode="attract",Dd())}function Fd(){const s=document.querySelector("#leaflet-map"),t=document.querySelector("#map-canvas");Ry(s,t,mt.circuitId,i=>i.playable?Du(i)?"Play":"Preview":"Coming soon",i=>{Ir(),Uo(i)}),Ly();const e=document.querySelector("#map-list");e.innerHTML="",Ci.forEach(i=>{const r=document.createElement("li");if(i.playable){const a=document.createElement("button");a.type="button";const l=Du(i)?"Play":"Preview";a.textContent=`${String(i.n).padStart(2,"0")} ${i.name} · ${i.difficulty} · ${l}`,a.addEventListener("click",()=>{Ir(),Uo(i.id)}),r.appendChild(a)}else r.textContent=`${String(i.n).padStart(2,"0")} ${i.name} · ${i.lat.toFixed(3)}°N ${i.lon.toFixed(3)}°E · ${i.difficulty} · Coming soon`;e.appendChild(r)})}async function zd(s){var i;const t=document.querySelector("#board-list"),e=document.querySelector("#board-you");t.innerHTML="",e.textContent="Loading";try{const r=new URLSearchParams({scope:s,circuitId:mt.circuitId,playerId:as}),l=await(await qs(`/api/ggp/leaderboard?${r}`)).json();(i=l.entries)!=null&&i.length?e.textContent=l.you?`You are #${l.you.rank}`:"":e.textContent="The board is open. Finish a circuit and claim a name.";for(const h of l.entries||[]){const u=document.createElement("li");u.textContent=`${h.rank}. ${h.nickname} · ${h.score}`,t.appendChild(u)}}catch{e.textContent="Board unavailable offline."}}document.querySelector("#play-btn").addEventListener("click",()=>Yo());document.querySelector("#prev-circuit").addEventListener("click",()=>vc(-1));document.querySelector("#next-circuit").addEventListener("click",()=>vc(1));document.querySelector("#open-map").addEventListener("click",()=>{_c.classList.remove("hidden"),Ys.classList.add("hidden"),mt.mode="panel",Fd()});document.querySelector("#pit-skip").addEventListener("click",()=>gc(null));document.querySelector("#again-btn").addEventListener("click",()=>Yo());document.querySelector("#result-garage").addEventListener("click",Zy);document.querySelector("#result-map").addEventListener("click",()=>{_c.classList.remove("hidden"),Fd()});document.querySelector("#result-board").addEventListener("click",()=>{Ld.classList.remove("hidden"),zd("season")});document.querySelector("#garage-close").addEventListener("click",Ir);document.querySelector("#map-close").addEventListener("click",Ir);document.querySelector("#board-close").addEventListener("click",Ir);document.querySelectorAll(".board-tabs button").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll(".board-tabs button").forEach(t=>t.classList.remove("on")),s.classList.add("on"),zd(s.dataset.scope==="circuit"?"circuit":"season")})});document.querySelector("#claim-form").addEventListener("submit",async s=>{s.preventDefault();const t=document.querySelector("#claim-user").value.trim(),e=document.querySelector("#claim-email").value.trim(),i=document.querySelector("#claim-opt").checked,r=document.querySelector("#claim-msg");try{const a=await qs("/api/ggp/players/claim",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:as,username:t,email:e,optIn:i})}),l=await a.json();if(!a.ok){r.textContent=l.error==="taken"?"That name is taken.":"Use 3–16 letters, numbers, or _.";return}localStorage.setItem("ggp-username",l.username),r.textContent=`Riding as ${l.username}`,await Ud()}catch{r.textContent="Saved on this phone. Board syncs when the server is back."}});document.querySelector("#invite-form").addEventListener("submit",async s=>{s.preventDefault();const t=document.querySelector("#invite-input").value.trim().toUpperCase(),e=document.querySelector("#invite-msg");try{const i=await qs("/api/ggp/invite/redeem",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:as,code:t})}),r=await i.json();if(!i.ok){e.textContent="That invite code did not unlock a skin.";return}mt.invite=!0,localStorage.setItem("ggp-invite","1"),e.textContent=r.message||"Invite helmet unlocked. Cosmetic only.",Oo()}catch{e.textContent="Invite check needs the server."}});window.addEventListener("keydown",s=>{(s.key==="ArrowLeft"||s.key==="a"||s.key==="A")&&(Vn.left=!0),(s.key==="ArrowRight"||s.key==="d"||s.key==="D")&&(Vn.right=!0),(s.key==="ArrowUp"||s.key===" "||s.key==="w"||s.key==="W")&&(Vn.jump=!0,s.preventDefault()),mt.mode==="attract"&&(s.key==="Enter"||s.key==="ArrowLeft"||s.key==="ArrowRight")&&Yo()});window.addEventListener("keyup",s=>{(s.key==="ArrowLeft"||s.key==="a"||s.key==="A")&&(Vn.left=!1),(s.key==="ArrowRight"||s.key==="d"||s.key==="D")&&(Vn.right=!1),(s.key==="ArrowUp"||s.key===" "||s.key==="w"||s.key==="W")&&(Vn.jump=!1)});Rd.addEventListener("pointerdown",s=>{xr={x:s.clientX,y:s.clientY}});window.addEventListener("pointerup",s=>Wy(s.clientX,s.clientY));window.addEventListener("resize",()=>{on==null||on.resize(),Xe==null||Xe.resize()});async function Xy(){try{const t=await qs("/api/ggp/session",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:as})});if(t.ok){const e=await t.json();e.inviteCode&&localStorage.setItem("ggp-code",e.inviteCode),e.inviteUnlocked&&(mt.invite=!0,localStorage.setItem("ggp-invite","1")),Array.isArray(e.cleared)&&(mt.cleared=e.cleared,localStorage.setItem("ggp-cleared",JSON.stringify(mt.cleared)))}}catch{}const s=is(mt.circuitId);Uo(s.playable?s.id:"morjim"),requestAnimationFrame(Od)}new URLSearchParams(location.search).get("qa")==="1"&&(window.__ggp=()=>te,window.__ggpView=()=>(on==null?void 0:on.screenState())??null);Xy();Fy.classList.remove("hidden");new URLSearchParams(location.search).get("embed")==="1"&&document.body.classList.add("embed");
