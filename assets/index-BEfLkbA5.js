var rp=Object.defineProperty;var op=(s,t,e)=>t in s?rp(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var ae=(s,t,e)=>op(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function e(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=e(r);fetch(r.href,a)}})();const Oi=[fr("morjim",1,"Morjim Circuit","North Goa",15.6305,73.733,"GA-03","Ashwem–Morjim Beach Rd","Easy","Golden beach road, palms, light traffic.",{sky:["#f08a3c","#f7c98a","#7ec4d4"],fog:"#f0c898",ground:"#d8c39a",sea:!0,palms:!0,houses:"beach",kerb:"laterite",length:206e4,speed:430,signs:["MORJIM BEACH 500 M","ASHWEM 2 KM","MANDREM 6 KM"]}),fr("mapusa",2,"Mapusa Circuit","Bardez",15.5915,73.809,"GA-03","Mapusa Market → Bodgeshwar Temple Rd","Easy","Friday market stalls and the Bodgeshwar temple arch.",{sky:["#8eb7d8","#f0d2a0","#f6e2c0"],fog:"#efc49a",ground:"#c9845a",palms:!1,houses:"market",kerb:"laterite",length:208e4,speed:445,signs:["MAPUSA 4 KM","BODGESHWAR 1 KM","PANAJI 13 KM"]}),fr("baga",3,"Baga Circuit","Calangute–Baga",15.5553,73.7517,"GA-03","Tito's Lane & Baga Strip","Medium","Neon dusk, pitstop bars, roadwork barriers.",{sky:["#1a1430","#6a2a58","#f0a060"],fog:"#3a2448",ground:"#2a2430",palms:!0,houses:"strip",kerb:"barrier",length:218e4,speed:460,signs:["BAGA BEACH 500 M","CALANGUTE 2 KM","CANDOLIM 4 KM"]}),fr("panjim",4,"Panjim Circuit","Capital",15.4989,73.8278,"GA-01","DB Marg → Fontainhas → Panjim Church","Medium","Fontainhas houses, Mandovi riverfront, Panjim Church.",{sky:["#f08a3c","#f6c27a","#8ec4d4"],fog:"#f0c49a",ground:"#c9845a",palms:!0,houses:"fontainhas",kerb:"stone",length:228e4,speed:475,signs:["PANJIM 12 KM","FONTAINHAS 1 KM","PANAJI CHURCH 400 M"]}),fr("valpoi",5,"Valpoi Circuit","Sattari",15.5326,74.1363,"GA-04","Valpoi Ghat Road","Hard","Western Ghats canopy, climbs, misty falls.",{sky:["#9eb8c8","#d5e0d4","#6f8f78"],fog:"#c5d2c4",ground:"#3f6a3a",palms:!1,houses:"ghat",kerb:"stone",length:242e4,speed:490,signs:["VALPOI 8 KM","SANQUELIM 14 KM","CHORLA 22 KM"]}),Oe(6,"arambol","Arambol Circuit","North Goa",15.6869,73.7045,"GA-03","Easy"),Oe(7,"ashwem","Ashwem Circuit","North Goa",15.647,73.718,"GA-03","Easy"),Oe(8,"mandrem","Mandrem Circuit","North Goa",15.658,73.713,"GA-03","Easy"),Oe(9,"anjuna","Anjuna Circuit","North Goa",15.5736,73.741,"GA-03","Medium"),Oe(10,"vagator","Vagator Circuit","North Goa",15.5977,73.7445,"GA-03","Medium"),Oe(11,"chapora","Chapora Circuit","North Goa",15.605,73.736,"GA-03","Medium"),Oe(12,"calangute","Calangute Circuit","North Goa",15.5439,73.7553,"GA-03","Medium"),Oe(13,"candolim","Candolim Circuit","North Goa",15.518,73.7626,"GA-03","Medium"),Oe(14,"sinquerim","Sinquerim Circuit","North Goa",15.498,73.768,"GA-03","Medium"),Oe(15,"assagao","Assagao Circuit","North Goa",15.593,73.772,"GA-03","Medium"),Oe(16,"siolim","Siolim Circuit","North Goa",15.624,73.763,"GA-03","Medium"),Oe(17,"oldgoa","Old Goa Circuit","Ilhas",15.5009,73.9116,"GA-01","Medium"),Oe(18,"donapaula","Dona Paula Circuit","Tiswadi",15.456,73.805,"GA-01","Medium"),Oe(19,"vasco","Vasco Circuit","Mormugao",15.3982,73.8113,"GA-06","Hard"),Oe(20,"margao","Margao Circuit","Salcete",15.2832,73.9862,"GA-02","Hard"),Oe(21,"colva","Colva Circuit","Salcete",15.279,73.922,"GA-02","Medium"),Oe(22,"benaulim","Benaulim Circuit","Salcete",15.264,73.928,"GA-02","Medium"),Oe(23,"palolem","Palolem Circuit","Canacona",15.01,74.0232,"GA-10","Hard"),Oe(24,"agonda","Agonda Circuit","Canacona",15.045,73.988,"GA-10","Hard"),Oe(25,"chorla","Chorla Ghat MTB","Sattari",15.654,74.176,"GA-04","Hard"),Oe(26,"dudhsagar","Dudhsagar Circuit","Dharbandora",15.3144,74.3143,"GA-09","Hard"),Oe(27,"tambdisurla","Tambdi Surla Circuit","Sanguem",15.439,74.253,"GA-09","Hard"),Oe(28,"netravali","Netravali Circuit","Sanguem",15.088,74.24,"GA-09","Hard"),Oe(29,"mollem","Mollem Circuit","Dharbandora",15.38,74.23,"GA-09","Hard"),Oe(30,"bondla","Bondla Circuit","Ponda",15.44,74.1,"GA-05","Hard")];function fr(s,t,e,i,r,a,l,c,u,f,m){return{id:s,n:t,name:e,region:i,lat:r,lon:a,rto:l,route:c,difficulty:u,blurb:f,playable:!0,...m}}function Oe(s,t,e,i,r,a,l,c){return{id:t,n:s,name:e,region:i,lat:r,lon:a,rto:l,difficulty:c,playable:!1,comingSoon:!0}}function as(s){return Oi.find(t=>t.id===s)||Oi[0]}function rf(){return Oi.filter(s=>s.playable)}function ap(s,t){const e=Math.max(0,Math.min(1,t)),i=e*(s.length/1e3);if(s.id==="morjim")return{x:Math.sin(e*Math.PI*2.2)*18+Math.sin(e*Math.PI*5)*4,y:1.4+Math.sin(e*Math.PI*3.2)*2.1+Math.sin(e*Math.PI*8)*.55,z:i};if(s.id==="mapusa")return{x:Math.sin(e*Math.PI*4.4)*22+Math.sin(e*Math.PI*9)*6,y:2.2+Math.sin(e*Math.PI*5)*1.8,z:i};if(s.id==="baga"){let a=0;if(e>.34&&e<.7){const l=Math.sin((e-.34)/.36*Math.PI),c=(e-.34)/.36*Math.PI*2;a=Math.sin(c)*11*l}return{x:a+Math.sin(e*Math.PI*1.2)*6,y:1.5+Math.sin(e*Math.PI*4)*1.6,z:i}}if(s.id==="panjim")return{x:Math.sin(e*Math.PI*1.6)*28+Math.sin(e*Math.PI*3.2)*8,y:2.4+Math.sin(e*Math.PI*3.4)*2.3+Math.sin(e*Math.PI*7.5)*.7,z:i};const r=Math.sin(e*Math.PI)*46+Math.sin(e*Math.PI*3)*10;return{x:Math.sin(e*Math.PI*3.4)*34+Math.sin(e*Math.PI*7)*8,y:18+r,z:i}}const of=[{id:"patrao",name:"PATRAO",price:"₹599"},{id:"susegad",name:"SUSEGAD",price:"₹599"},{id:"pavlo",name:"PAACH MINTAN PAVLO",price:"₹599"},{id:"goemkar",name:"GOEMKAR",price:"₹599"}],lp=[{id:"black",name:"Black lid",locked:!1},{id:"white",name:"White lid",locked:!1},{id:"invite",name:"Invite gold",locked:!0}],cp=[{id:"scooter",name:"GA 01 Red Scooter",locked:!1},{id:"cruiser",name:"Cruiser Bike",locked:!0},{id:"mtb",name:"Downhill MTB",locked:!0}],hp={morjim:{q:"Morjim beach is a nesting shore for which animal, called kasav in Konkani?",options:["Olive ridley turtle","King cobra","Indian bison"],answer:0,sponsor:"Cafe Tato"},mapusa:{q:"Mapusa's Friday market sits in which taluka?",options:["Bardez","Canacona","Sanguem"],answer:0,sponsor:"Healthkey Lab"},baga:{q:"Baga beach lies just north of which neighbouring beach town?",options:["Calangute","Palolem","Agonda"],answer:0,sponsor:"Crown Medical"},panjim:{q:"Which river meets the Arabian Sea beside Panjim?",options:["Mandovi","Zuari","Chapora"],answer:0,sponsor:"Cafe Tato"},valpoi:{q:"Valpoi is the main town of which Goa taluka in the Western Ghats?",options:["Sattari","Mormugao","Tiswadi"],answer:0,sponsor:"Healthkey Lab"}},up=[{q:"What does susegad describe?",options:["A relaxed Goan pace","A fishing net","A temple drum"],answer:0},{q:"GA 01 is the RTO code for which city?",options:["Panaji","Margao","Vasco"],answer:0},{q:"The Zuari is one of Goa's two main...",options:["Rivers","Forts","Islands"],answer:0},{q:"Fontainhas is the Latin Quarter of which city?",options:["Panjim","Margao","Mapusa"],answer:0},{q:"Dudhsagar Falls stands on which river?",options:["Mandovi","Sal","Talpona"],answer:0},{q:"Bodgeshwar temple is a landmark of which town?",options:["Mapusa","Colva","Ponda"],answer:0}];function lc(s){return hp[s]||up[0]}const af=60,Rr=170,fp=3,dp=90,wh=520,pp=30,mp=150,_p=10,gp=160*af,vp={cow:{half:280,depth:2e3,fatal:!0},bus:{half:380,depth:6200,fatal:!0,pace:42},taxi:{half:240,depth:2200,fatal:!0,pace:68},hatch:{half:230,depth:2e3,fatal:!0,pace:74},jeep:{half:250,depth:2300,fatal:!0,pace:62},delivery:{half:200,depth:1600,fatal:!0,pace:58},barrier:{half:260,depth:1400,fatal:!0,jumpable:!0},pothole:{half:240,depth:1200,fatal:!1,jumpable:!0},breaker:{half:280,depth:1e3,fatal:!1,jumpable:!0},boost:{half:260,depth:1600,fatal:!1},ramp:{half:300,depth:2200,fatal:!1,jumpable:!0},rival:{half:190,depth:1700,fatal:!0,pace:250}};function xp(s){return Math.round(s*.216)}function yp(s){let t=s+1831565813>>>0,e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,[t,(e^e>>>14)>>>0]}function Ai(s,t,e,i){const r=vp[t];return{id:s,kind:t,z:e,lane:i,half:r.half,depth:r.depth,fatal:!!r.fatal,jumpable:!!r.jumpable,pace:r.pace||0,passed:!1,taken:!1}}function Mp(s,t){return Math.abs(s.lane*1e3-t*1e3)<s.half+Rr}function Sp(s,t){const e=s.depth>>1;return t>=s.z-e-200&&t<=s.z+e+200}function lf(s,t,e){for(const i of s)if(!(!i.fatal||i.jumpable)&&Sp(i,t)&&Mp(i,e))return!0;return!1}function Th(s,t){let e=[!1,!0,!1];for(let i=0;i<=t;i+=700){const r=[-1,0,1].map(l=>!lf(s,i,l)),a=[!1,!1,!1];for(let l=0;l<3;l++)e[l]&&(r[l]&&(a[l]=!0),l>0&&r[l-1]&&(a[l-1]=!0),l<2&&r[l+1]&&(a[l+1]=!0));if(e=a,!e[0]&&!e[1]&&!e[2])return!1}return!0}function wp(s,t){const e=as(s);let i=t>>>0||1;const r=p=>{const _=yp(i);return i=_[0],_[1]%p},a=[];let l=1,c=18e3;const u=e.id==="morjim"?["cow","taxi","pothole","delivery","breaker"]:e.id==="baga"?["delivery","barrier","bus","taxi","pothole","hatch"]:e.id==="valpoi"?["cow","bus","pothole","jeep","cow"]:["bus","cow","taxi","pothole","breaker","barrier","hatch"],f=e.id==="morjim"?52e3:e.id==="valpoi"?46e3:5e4;for(;c<e.length-22e3;){c+=f+r(7e3);const p=u[r(u.length)],_=[-1,0,1];r(2)&&_.reverse();let g=!1;for(const M of _){const S=Ai(l,p,c,M);if(a.push(S),![-1,0,1].some(v=>!lf(a,c,v))||!Th(a,e.length)){a.pop();continue}l+=1,g=!0;break}g&&p==="bus"&&(c+=2400)}a.some(p=>p.kind==="cow")||a.push(Ai(l++,"cow",42e3,-1)),a.some(p=>p.kind==="bus")||a.push(Ai(l++,"bus",78e3,1)),u.includes("pothole")&&!a.some(p=>p.kind==="pothole")&&a.push(Ai(l++,"pothole",56e3,-1)),u.includes("barrier")&&!a.some(p=>p.kind==="barrier")&&a.push(Ai(l++,"barrier",98e3,1));const m=[1,-1,0,1,-1,1,-1];for(let p=0;p<m.length;p++){const _=Ai(l++,"rival",36e3+p*28e3,m[p]);_.pace=220+p%3*18,a.push(_)}for(let p=7e4;p<e.length-4e4;p+=16e4)a.push(Ai(l++,"boost",p,p%32e4===7e4?0:1));for(let p=12e4;p<e.length-8e4;p+=28e4)a.push(Ai(l++,"ramp",p,0));return a.sort((p,_)=>p.z-_.z||p.lane-_.lane),Th(a,e.length)?a:a.filter(p=>p.jumpable||p.lane!==0)}function Yo(s,t,e){const i=as(s),r=t>>>0||1;return{circuitId:i.id,seed:r,frame:0,z:0,speed:i.speed,laneMilli:0,targetLane:0,score:0,hearts:fp,invuln:0,jumpY:0,jumpVel:0,jumpBuffer:0,jumpCount:0,boost:0,place:8,state:"run",reason:"",length:i.length,obstacles:wp(i.id,r),pitstop:!1,pitstopAsked:!1,pitstopCorrect:!1,fx:[],heldLeft:!1,heldRight:!1,heldJump:!1}}function Tp(s,t){return s.invuln>0?(t.passed=!0,!1):(s.hearts-=1,s.invuln=dp,t.passed=!0,s.fx.push({k:"bump",text:s.hearts===2?"ARRE!":"EASY GHE!"}),s.hearts<=0?(s.hearts=0,s.state="falya",s.reason="crash",s.fx.push({k:"crash",text:"FALYA YETAM"}),!0):!1)}function bp(s,t){if(s.state!=="run")return s;const e=!!(t!=null&&t.left),i=!!(t!=null&&t.right),r=!!(t!=null&&t.jump),a=e&&!s.heldLeft,l=i&&!s.heldRight,c=r&&!s.heldJump;s.heldLeft=e,s.heldRight=i,s.heldJump=r,a&&!l?s.targetLane=Math.max(-1,s.targetLane-1):l&&!a&&(s.targetLane=Math.min(1,s.targetLane+1));const u=s.targetLane*1e3,f=u-s.laneMilli;Math.abs(f)<=210?s.laneMilli=u:s.laneMilli+=f>0?210:-210,c?s.jumpBuffer=_p:s.jumpBuffer>0&&(s.jumpBuffer-=1);const m=s.jumpY<=0&&s.jumpVel<=0;s.jumpBuffer>0&&m&&(s.jumpVel=wh,s.jumpY=1,s.jumpBuffer=0,s.jumpCount+=1,s.fx.push({k:"jump",text:""})),(s.jumpY>0||s.jumpVel>0)&&(s.jumpY+=s.jumpVel,s.jumpVel-=pp,s.jumpY<=0&&(s.jumpY=0,s.jumpVel=0));const p=s.jumpY>=mp,_=as(s.circuitId),g=s.z/_.length,M=g<.18?36:g<.52?96:g<.84?150:176,S=_.speed+M+(s.boost>0?78:0);s.speed<S?s.speed+=7:s.speed>S&&(s.speed-=5),s.speed>625&&(s.speed=625),s.boost>0&&(s.boost-=1),s.z+=s.speed,s.score+=Math.floor(s.speed/40),s.invuln>0&&(s.invuln-=1);const y=Math.floor(_.length*.5),v=y+48e3;!s.pitstopAsked&&s.z>=y&&s.z<=v&&s.targetLane===1&&(s.pitstopAsked=!0,s.pitstop=!0,s.fx.push({k:"pitstop",text:"PITSTOP"}));for(const I of s.obstacles)I.pace&&!I.passed&&(I.z+=I.pace);const E=s.z+1400,T=s.z+80;let w=!1;for(const I of s.obstacles){const U=I.depth>>1;if(T>I.z+U){I.passed=!0;continue}if(E<I.z-U||I.passed)continue;const N=Math.abs(s.laneMilli-I.lane*1e3);if(N>=I.half+Rr){!I.taken&&N<I.half+Rr+220&&I.kind!=="boost"&&I.kind!=="ramp"&&(I.taken=!0,s.boost=Math.max(s.boost,36),s.score+=40,s.fx.push({k:"near",text:"NEAR MISS"}));continue}if(I.kind==="ramp"&&m){s.jumpVel=wh,s.jumpY=1,s.jumpCount+=1,I.passed=!0,s.score+=140,s.fx.push({k:"ramp",text:"RAMP"});continue}if(I.kind==="boost"&&!I.taken){I.taken=!0,I.passed=!0,s.boost=90,s.score+=80,s.fx.push({k:"boost",text:"BOOST"});continue}if(p&&I.jumpable){I.passed=!0,s.score+=80;continue}if(I.fatal){if(w=Tp(s,I),w)break}else I.taken||(I.taken=!0,s.score=Math.max(0,s.score-20),s.fx.push({k:"rattle",text:""}))}let B=0;for(const I of s.obstacles)I.kind==="rival"&&I.z>s.z+600&&(B+=1);return s.place=1+B,s.state==="run"&&s.z>=_.length&&(s.state="pavlo",s.reason="clear",s.score+=2500,s.fx.push({k:"pavlo",text:"PAVLO!"})),s.score<0&&(s.score=0),s.frame+=1,s.state==="run"&&s.frame>=gp&&(s.state="falya",s.reason="late"),s}function Ep(s,t){if(!s.pitstopAsked||s.pitstopCorrect)return!1;const e=lc(s.circuitId);return t===e.answer?(s.pitstopCorrect=!0,s.score+=1500,!0):!1}function Ap(s){return{score:s.score|0,finishMs:Math.round(s.frame*1e3/af),distance:s.z|0,finishState:s.state==="pavlo"?"PAVLO":"FALYA",reason:s.reason||"",hearts:s.hearts|0,jumpCount:s.jumpCount|0,pitstopCorrect:!!s.pitstopCorrect,circuitId:s.circuitId}}function Cp(s){return(s.left?1:0)|(s.right?2:0)|(s.jump?4:0)}function bh(s,t){for(const e of s.obstacles){if(!e.fatal||e.passed||Math.abs(t*1e3-e.lane*1e3)>=e.half+Rr)continue;const i=e.z-(e.depth>>1);if(!(e.z+(e.depth>>1)<s.z)&&i-s.z<16e3)return!0}return!1}function jo(){let s=!1,t=!1;return e=>{let i=e.targetLane;if(bh(e,i)){for(const c of[-1,0,1])if(!bh(e,c)){i=c;break}}let r=!1,a=!1;s||(i<e.targetLane?r=!0:i>e.targetLane&&(a=!0)),s=r||a;let l=!1;if(!t)for(const c of e.obstacles){if(!c.jumpable||c.passed||c.taken||Math.abs(e.laneMilli-c.lane*1e3)>=c.half+Rr)continue;const u=c.z-(c.depth>>1)-(e.z+1400);u>-200&&u<Math.max(2600,e.speed*9)&&(l=!0)}return t=l,{left:r,right:a,jump:l}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cc="170",Pp=0,Eh=1,Rp=2,cf=1,hf=2,gi=3,zi=0,dn=1,Ne=2,yi=0,Fs=1,pl=2,Ah=3,Ch=4,Lp=5,ns=100,Ip=101,Dp=102,Up=103,Np=104,Op=200,Fp=201,zp=202,Bp=203,ml=204,_l=205,kp=206,Hp=207,Gp=208,Vp=209,Wp=210,Zp=211,Xp=212,qp=213,Yp=214,gl=0,vl=1,xl=2,ks=3,yl=4,Ml=5,Sl=6,wl=7,hc=0,jp=1,Kp=2,Fi=0,Jp=1,$p=2,Qp=3,uf=4,tm=5,em=6,nm=7,ff=300,Hs=301,Gs=302,Tl=303,bl=304,Ko=306,qn=1e3,ti=1001,El=1002,ln=1003,im=1004,so=1005,ei=1006,Ia=1007,ss=1008,wi=1009,df=1010,pf=1011,Lr=1012,uc=1013,rs=1014,ni=1015,Mi=1016,fc=1017,dc=1018,Vs=1020,mf=35902,_f=1021,gf=1022,Vn=1023,vf=1024,xf=1025,zs=1026,Ws=1027,pc=1028,mc=1029,yf=1030,_c=1031,gc=1033,No=33776,Oo=33777,Fo=33778,zo=33779,Al=35840,Cl=35841,Pl=35842,Rl=35843,Ll=36196,Il=37492,Dl=37496,Ul=37808,Nl=37809,Ol=37810,Fl=37811,zl=37812,Bl=37813,kl=37814,Hl=37815,Gl=37816,Vl=37817,Wl=37818,Zl=37819,Xl=37820,ql=37821,Bo=36492,Yl=36494,jl=36495,Mf=36283,Kl=36284,Jl=36285,$l=36286,sm=3200,rm=3201,Jo=0,om=1,Ni="",Ye="srgb",qs="srgb-linear",$o="linear",Pe="srgb",vs=7680,Ph=519,am=512,lm=513,cm=514,Sf=515,hm=516,um=517,fm=518,dm=519,Rh=35044,Lh="300 es",xi=2e3,Vo=2001;class Ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let a=0,l=r.length;a<l;a++)r[a].call(this,t);t.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ih=1234567;const br=Math.PI/180,Ir=180/Math.PI;function ls(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[s&255]+un[s>>8&255]+un[s>>16&255]+un[s>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function on(s,t,e){return Math.max(t,Math.min(e,s))}function vc(s,t){return(s%t+t)%t}function pm(s,t,e,i,r){return i+(s-t)*(r-i)/(e-t)}function mm(s,t,e){return s!==t?(e-s)/(t-s):0}function Er(s,t,e){return(1-e)*s+e*t}function _m(s,t,e,i){return Er(s,t,1-Math.exp(-e*i))}function gm(s,t=1){return t-Math.abs(vc(s,t*2)-t)}function vm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function xm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function ym(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Mm(s,t){return s+Math.random()*(t-s)}function Sm(s){return s*(.5-Math.random())}function wm(s){s!==void 0&&(Ih=s);let t=Ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tm(s){return s*br}function bm(s){return s*Ir}function Em(s){return(s&s-1)===0&&s!==0}function Am(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Cm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Pm(s,t,e,i,r){const a=Math.cos,l=Math.sin,c=a(e/2),u=l(e/2),f=a((t+i)/2),m=l((t+i)/2),p=a((t-i)/2),_=l((t-i)/2),g=a((i-t)/2),M=l((i-t)/2);switch(r){case"XYX":s.set(c*m,u*p,u*_,c*f);break;case"YZY":s.set(u*_,c*m,u*p,c*f);break;case"ZXZ":s.set(u*p,u*_,c*m,c*f);break;case"XZX":s.set(c*m,u*M,u*g,c*f);break;case"YXY":s.set(u*g,c*m,u*M,c*f);break;case"ZYZ":s.set(u*M,u*g,c*m,c*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ds(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ro={DEG2RAD:br,RAD2DEG:Ir,generateUUID:ls,clamp:on,euclideanModulo:vc,mapLinear:pm,inverseLerp:mm,lerp:Er,damp:_m,pingpong:gm,smoothstep:vm,smootherstep:xm,randInt:ym,randFloat:Mm,randFloatSpread:Sm,seededRandom:wm,degToRad:Tm,radToDeg:bm,isPowerOfTwo:Em,ceilPowerOfTwo:Am,floorPowerOfTwo:Cm,setQuaternionFromProperEuler:Pm,normalize:gn,denormalize:Ds};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(on(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),a=this.x-t.x,l=this.y-t.y;return this.x=a*i-l*r+t.x,this.y=a*r+l*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ce{constructor(t,e,i,r,a,l,c,u,f){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,a,l,c,u,f)}set(t,e,i,r,a,l,c,u,f){const m=this.elements;return m[0]=t,m[1]=r,m[2]=c,m[3]=e,m[4]=a,m[5]=u,m[6]=i,m[7]=l,m[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,a=this.elements,l=i[0],c=i[3],u=i[6],f=i[1],m=i[4],p=i[7],_=i[2],g=i[5],M=i[8],S=r[0],y=r[3],v=r[6],E=r[1],T=r[4],w=r[7],B=r[2],I=r[5],U=r[8];return a[0]=l*S+c*E+u*B,a[3]=l*y+c*T+u*I,a[6]=l*v+c*w+u*U,a[1]=f*S+m*E+p*B,a[4]=f*y+m*T+p*I,a[7]=f*v+m*w+p*U,a[2]=_*S+g*E+M*B,a[5]=_*y+g*T+M*I,a[8]=_*v+g*w+M*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],l=t[4],c=t[5],u=t[6],f=t[7],m=t[8];return e*l*m-e*c*f-i*a*m+i*c*u+r*a*f-r*l*u}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],l=t[4],c=t[5],u=t[6],f=t[7],m=t[8],p=m*l-c*f,_=c*u-m*a,g=f*a-l*u,M=e*p+i*_+r*g;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/M;return t[0]=p*S,t[1]=(r*f-m*i)*S,t[2]=(c*i-r*l)*S,t[3]=_*S,t[4]=(m*e-r*u)*S,t[5]=(r*a-c*e)*S,t[6]=g*S,t[7]=(i*u-f*e)*S,t[8]=(l*e-i*a)*S,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,a,l,c){const u=Math.cos(a),f=Math.sin(a);return this.set(i*u,i*f,-i*(u*l+f*c)+l+t,-r*f,r*u,-r*(-f*l+u*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(Da.makeScale(t,e)),this}rotate(t){return this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Da=new ce;function wf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rm(){const s=Dr("canvas");return s.style.display="block",s}const Dh={};function yr(s){s in Dh||(Dh[s]=!0,console.warn(s))}function Lm(s,t,e){return new Promise(function(i,r){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function Im(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Dm(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const xe={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Pe&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Pe&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?$o:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Bs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Uh=[.64,.33,.3,.6,.15,.06],Nh=[.2126,.7152,.0722],Oh=[.3127,.329],Fh=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe.define({[qs]:{primaries:Uh,whitePoint:Oh,transfer:$o,toXYZ:Fh,fromXYZ:zh,luminanceCoefficients:Nh,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:Uh,whitePoint:Oh,transfer:Pe,toXYZ:Fh,fromXYZ:zh,luminanceCoefficients:Nh,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});let xs;class Um{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xs===void 0&&(xs=Dr("canvas")),xs.width=t.width,xs.height=t.height;const i=xs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=xs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Dr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),a=r.data;for(let l=0;l<a.length;l++)a[l]=Si(a[l]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Si(e[i]/255)*255):e[i]=Si(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nm=0;class Tf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let l=0,c=r.length;l<c;l++)r[l].isDataTexture?a.push(Ua(r[l].image)):a.push(Ua(r[l]))}else a=Ua(r);i.url=a}return e||(t.images[this.uuid]=i),i}}function Ua(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Um.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Om=0;class cn extends Ys{constructor(t=cn.DEFAULT_IMAGE,e=cn.DEFAULT_MAPPING,i=ti,r=ti,a=ei,l=ss,c=Vn,u=wi,f=cn.DEFAULT_ANISOTROPY,m=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ls(),this.name="",this.source=new Tf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=l,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=u,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qn:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case El:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qn:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case El:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=ff;cn.DEFAULT_ANISOTROPY=1;class Ve{constructor(t=0,e=0,i=0,r=1){Ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,a=this.w,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*r+l[12]*a,this.y=l[1]*e+l[5]*i+l[9]*r+l[13]*a,this.z=l[2]*e+l[6]*i+l[10]*r+l[14]*a,this.w=l[3]*e+l[7]*i+l[11]*r+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,a;const u=t.elements,f=u[0],m=u[4],p=u[8],_=u[1],g=u[5],M=u[9],S=u[2],y=u[6],v=u[10];if(Math.abs(m-_)<.01&&Math.abs(p-S)<.01&&Math.abs(M-y)<.01){if(Math.abs(m+_)<.1&&Math.abs(p+S)<.1&&Math.abs(M+y)<.1&&Math.abs(f+g+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(f+1)/2,w=(g+1)/2,B=(v+1)/2,I=(m+_)/4,U=(p+S)/4,N=(M+y)/4;return T>w&&T>B?T<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(T),r=I/i,a=U/i):w>B?w<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(w),i=I/r,a=N/r):B<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(B),i=U/a,r=N/a),this.set(i,r,a,e),this}let E=Math.sqrt((y-M)*(y-M)+(p-S)*(p-S)+(_-m)*(_-m));return Math.abs(E)<.001&&(E=1),this.x=(y-M)/E,this.y=(p-S)/E,this.z=(_-m)/E,this.w=Math.acos((f+g+v-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fm extends Ys{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);const r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new cn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const l=i.count;for(let c=0;c<l;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Tf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends Fm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class bf extends cn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zm extends cn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Br{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,a,l,c){let u=i[r+0],f=i[r+1],m=i[r+2],p=i[r+3];const _=a[l+0],g=a[l+1],M=a[l+2],S=a[l+3];if(c===0){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=p;return}if(c===1){t[e+0]=_,t[e+1]=g,t[e+2]=M,t[e+3]=S;return}if(p!==S||u!==_||f!==g||m!==M){let y=1-c;const v=u*_+f*g+m*M+p*S,E=v>=0?1:-1,T=1-v*v;if(T>Number.EPSILON){const B=Math.sqrt(T),I=Math.atan2(B,v*E);y=Math.sin(y*I)/B,c=Math.sin(c*I)/B}const w=c*E;if(u=u*y+_*w,f=f*y+g*w,m=m*y+M*w,p=p*y+S*w,y===1-c){const B=1/Math.sqrt(u*u+f*f+m*m+p*p);u*=B,f*=B,m*=B,p*=B}}t[e]=u,t[e+1]=f,t[e+2]=m,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,r,a,l){const c=i[r],u=i[r+1],f=i[r+2],m=i[r+3],p=a[l],_=a[l+1],g=a[l+2],M=a[l+3];return t[e]=c*M+m*p+u*g-f*_,t[e+1]=u*M+m*_+f*p-c*g,t[e+2]=f*M+m*g+c*_-u*p,t[e+3]=m*M-c*p-u*_-f*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,a=t._z,l=t._order,c=Math.cos,u=Math.sin,f=c(i/2),m=c(r/2),p=c(a/2),_=u(i/2),g=u(r/2),M=u(a/2);switch(l){case"XYZ":this._x=_*m*p+f*g*M,this._y=f*g*p-_*m*M,this._z=f*m*M+_*g*p,this._w=f*m*p-_*g*M;break;case"YXZ":this._x=_*m*p+f*g*M,this._y=f*g*p-_*m*M,this._z=f*m*M-_*g*p,this._w=f*m*p+_*g*M;break;case"ZXY":this._x=_*m*p-f*g*M,this._y=f*g*p+_*m*M,this._z=f*m*M+_*g*p,this._w=f*m*p-_*g*M;break;case"ZYX":this._x=_*m*p-f*g*M,this._y=f*g*p+_*m*M,this._z=f*m*M-_*g*p,this._w=f*m*p+_*g*M;break;case"YZX":this._x=_*m*p+f*g*M,this._y=f*g*p+_*m*M,this._z=f*m*M-_*g*p,this._w=f*m*p-_*g*M;break;case"XZY":this._x=_*m*p-f*g*M,this._y=f*g*p-_*m*M,this._z=f*m*M+_*g*p,this._w=f*m*p+_*g*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],a=e[8],l=e[1],c=e[5],u=e[9],f=e[2],m=e[6],p=e[10],_=i+c+p;if(_>0){const g=.5/Math.sqrt(_+1);this._w=.25/g,this._x=(m-u)*g,this._y=(a-f)*g,this._z=(l-r)*g}else if(i>c&&i>p){const g=2*Math.sqrt(1+i-c-p);this._w=(m-u)/g,this._x=.25*g,this._y=(r+l)/g,this._z=(a+f)/g}else if(c>p){const g=2*Math.sqrt(1+c-i-p);this._w=(a-f)/g,this._x=(r+l)/g,this._y=.25*g,this._z=(u+m)/g}else{const g=2*Math.sqrt(1+p-i-c);this._w=(l-r)/g,this._x=(a+f)/g,this._y=(u+m)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,a=t._z,l=t._w,c=e._x,u=e._y,f=e._z,m=e._w;return this._x=i*m+l*c+r*f-a*u,this._y=r*m+l*u+a*c-i*f,this._z=a*m+l*f+i*u-r*c,this._w=l*m-i*c-r*u-a*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,a=this._z,l=this._w;let c=l*t._w+i*t._x+r*t._y+a*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=l,this._x=i,this._y=r,this._z=a,this;const u=1-c*c;if(u<=Number.EPSILON){const g=1-e;return this._w=g*l+e*this._w,this._x=g*i+e*this._x,this._y=g*r+e*this._y,this._z=g*a+e*this._z,this.normalize(),this}const f=Math.sqrt(u),m=Math.atan2(f,c),p=Math.sin((1-e)*m)/f,_=Math.sin(e*m)/f;return this._w=l*p+this._w*_,this._x=i*p+this._x*_,this._y=r*p+this._y*_,this._z=a*p+this._z*_,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,i=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*r,this.y=a[1]*e+a[4]*i+a[7]*r,this.z=a[2]*e+a[5]*i+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,a=t.elements,l=1/(a[3]*e+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*r+a[12])*l,this.y=(a[1]*e+a[5]*i+a[9]*r+a[13])*l,this.z=(a[2]*e+a[6]*i+a[10]*r+a[14])*l,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,a=t.x,l=t.y,c=t.z,u=t.w,f=2*(l*r-c*i),m=2*(c*e-a*r),p=2*(a*i-l*e);return this.x=e+u*f+l*p-c*m,this.y=i+u*m+c*f-a*p,this.z=r+u*p+a*m-l*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r,this.y=a[1]*e+a[5]*i+a[9]*r,this.z=a[2]*e+a[6]*i+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,a=t.z,l=e.x,c=e.y,u=e.z;return this.x=r*u-a*c,this.y=a*l-i*u,this.z=i*c-r*l,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(on(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Na=new H,Bh=new Br;class cs{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,c=a.count;l<c;l++)t.isMesh===!0?t.getVertexPosition(l,Bn):Bn.fromBufferAttribute(a,l),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}const r=t.children;for(let a=0,l=r.length;a<l;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),ao.subVectors(this.max,dr),ys.subVectors(t.a,dr),Ms.subVectors(t.b,dr),Ss.subVectors(t.c,dr),Ci.subVectors(Ms,ys),Pi.subVectors(Ss,Ms),qi.subVectors(ys,Ss);let e=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-qi.z,qi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,qi.z,0,-qi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-qi.y,qi.x,0];return!Oa(e,ys,Ms,Ss,ao)||(e=[1,0,0,0,1,0,0,0,1],!Oa(e,ys,Ms,Ss,ao))?!1:(lo.crossVectors(Ci,Pi),e=[lo.x,lo.y,lo.z],Oa(e,ys,Ms,Ss,ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ui=[new H,new H,new H,new H,new H,new H,new H,new H],Bn=new H,oo=new cs,ys=new H,Ms=new H,Ss=new H,Ci=new H,Pi=new H,qi=new H,dr=new H,ao=new H,lo=new H,Yi=new H;function Oa(s,t,e,i,r){for(let a=0,l=s.length-3;a<=l;a+=3){Yi.fromArray(s,a);const c=r.x*Math.abs(Yi.x)+r.y*Math.abs(Yi.y)+r.z*Math.abs(Yi.z),u=t.dot(Yi),f=e.dot(Yi),m=i.dot(Yi);if(Math.max(-Math.max(u,f,m),Math.min(u,f,m))>c)return!1}return!0}const Bm=new cs,pr=new H,Fa=new H;class js{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Bm.setFromPoints(t).getCenter(i);let r=0;for(let a=0,l=t.length;a<l;a++)r=Math.max(r,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);const e=pr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(pr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Fa)),this.expandByPoint(pr.copy(t.center).sub(Fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fi=new H,za=new H,co=new H,Ri=new H,Ba=new H,ho=new H,ka=new H;class Ef{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){za.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(za);const a=t.distanceTo(e)*.5,l=-this.direction.dot(co),c=Ri.dot(this.direction),u=-Ri.dot(co),f=Ri.lengthSq(),m=Math.abs(1-l*l);let p,_,g,M;if(m>0)if(p=l*u-c,_=l*c-u,M=a*m,p>=0)if(_>=-M)if(_<=M){const S=1/m;p*=S,_*=S,g=p*(p+l*_+2*c)+_*(l*p+_+2*u)+f}else _=a,p=Math.max(0,-(l*_+c)),g=-p*p+_*(_+2*u)+f;else _=-a,p=Math.max(0,-(l*_+c)),g=-p*p+_*(_+2*u)+f;else _<=-M?(p=Math.max(0,-(-l*a+c)),_=p>0?-a:Math.min(Math.max(-a,-u),a),g=-p*p+_*(_+2*u)+f):_<=M?(p=0,_=Math.min(Math.max(-a,-u),a),g=_*(_+2*u)+f):(p=Math.max(0,-(l*a+c)),_=p>0?a:Math.min(Math.max(-a,-u),a),g=-p*p+_*(_+2*u)+f);else _=l>0?-a:a,p=Math.max(0,-(l*_+c)),g=-p*p+_*(_+2*u)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(za).addScaledVector(co,_),g}intersectSphere(t,e){fi.subVectors(t.center,this.origin);const i=fi.dot(this.direction),r=fi.dot(fi)-i*i,a=t.radius*t.radius;if(r>a)return null;const l=Math.sqrt(a-r),c=i-l,u=i+l;return u<0?null:c<0?this.at(u,e):this.at(c,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,a,l,c,u;const f=1/this.direction.x,m=1/this.direction.y,p=1/this.direction.z,_=this.origin;return f>=0?(i=(t.min.x-_.x)*f,r=(t.max.x-_.x)*f):(i=(t.max.x-_.x)*f,r=(t.min.x-_.x)*f),m>=0?(a=(t.min.y-_.y)*m,l=(t.max.y-_.y)*m):(a=(t.max.y-_.y)*m,l=(t.min.y-_.y)*m),i>l||a>r||((a>i||isNaN(i))&&(i=a),(l<r||isNaN(r))&&(r=l),p>=0?(c=(t.min.z-_.z)*p,u=(t.max.z-_.z)*p):(c=(t.max.z-_.z)*p,u=(t.min.z-_.z)*p),i>u||c>r)||((c>i||i!==i)&&(i=c),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,i,r,a){Ba.subVectors(e,t),ho.subVectors(i,t),ka.crossVectors(Ba,ho);let l=this.direction.dot(ka),c;if(l>0){if(r)return null;c=1}else if(l<0)c=-1,l=-l;else return null;Ri.subVectors(this.origin,t);const u=c*this.direction.dot(ho.crossVectors(Ri,ho));if(u<0)return null;const f=c*this.direction.dot(Ba.cross(Ri));if(f<0||u+f>l)return null;const m=-c*Ri.dot(ka);return m<0?null:this.at(m/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie{constructor(t,e,i,r,a,l,c,u,f,m,p,_,g,M,S,y){Ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,a,l,c,u,f,m,p,_,g,M,S,y)}set(t,e,i,r,a,l,c,u,f,m,p,_,g,M,S,y){const v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=r,v[1]=a,v[5]=l,v[9]=c,v[13]=u,v[2]=f,v[6]=m,v[10]=p,v[14]=_,v[3]=g,v[7]=M,v[11]=S,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ie().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/ws.setFromMatrixColumn(t,0).length(),a=1/ws.setFromMatrixColumn(t,1).length(),l=1/ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*l,e[9]=i[9]*l,e[10]=i[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,a=t.z,l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r),m=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){const _=l*m,g=l*p,M=c*m,S=c*p;e[0]=u*m,e[4]=-u*p,e[8]=f,e[1]=g+M*f,e[5]=_-S*f,e[9]=-c*u,e[2]=S-_*f,e[6]=M+g*f,e[10]=l*u}else if(t.order==="YXZ"){const _=u*m,g=u*p,M=f*m,S=f*p;e[0]=_+S*c,e[4]=M*c-g,e[8]=l*f,e[1]=l*p,e[5]=l*m,e[9]=-c,e[2]=g*c-M,e[6]=S+_*c,e[10]=l*u}else if(t.order==="ZXY"){const _=u*m,g=u*p,M=f*m,S=f*p;e[0]=_-S*c,e[4]=-l*p,e[8]=M+g*c,e[1]=g+M*c,e[5]=l*m,e[9]=S-_*c,e[2]=-l*f,e[6]=c,e[10]=l*u}else if(t.order==="ZYX"){const _=l*m,g=l*p,M=c*m,S=c*p;e[0]=u*m,e[4]=M*f-g,e[8]=_*f+S,e[1]=u*p,e[5]=S*f+_,e[9]=g*f-M,e[2]=-f,e[6]=c*u,e[10]=l*u}else if(t.order==="YZX"){const _=l*u,g=l*f,M=c*u,S=c*f;e[0]=u*m,e[4]=S-_*p,e[8]=M*p+g,e[1]=p,e[5]=l*m,e[9]=-c*m,e[2]=-f*m,e[6]=g*p+M,e[10]=_-S*p}else if(t.order==="XZY"){const _=l*u,g=l*f,M=c*u,S=c*f;e[0]=u*m,e[4]=-p,e[8]=f*m,e[1]=_*p+S,e[5]=l*m,e[9]=g*p-M,e[2]=M*p-g,e[6]=c*m,e[10]=S*p+_}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(km,t,Hm)}lookAt(t,e,i){const r=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Li.crossVectors(i,An),Li.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Li.crossVectors(i,An)),Li.normalize(),uo.crossVectors(An,Li),r[0]=Li.x,r[4]=uo.x,r[8]=An.x,r[1]=Li.y,r[5]=uo.y,r[9]=An.y,r[2]=Li.z,r[6]=uo.z,r[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,a=this.elements,l=i[0],c=i[4],u=i[8],f=i[12],m=i[1],p=i[5],_=i[9],g=i[13],M=i[2],S=i[6],y=i[10],v=i[14],E=i[3],T=i[7],w=i[11],B=i[15],I=r[0],U=r[4],N=r[8],R=r[12],A=r[1],O=r[5],k=r[9],q=r[13],et=r[2],rt=r[6],tt=r[10],lt=r[14],X=r[3],Mt=r[7],at=r[11],vt=r[15];return a[0]=l*I+c*A+u*et+f*X,a[4]=l*U+c*O+u*rt+f*Mt,a[8]=l*N+c*k+u*tt+f*at,a[12]=l*R+c*q+u*lt+f*vt,a[1]=m*I+p*A+_*et+g*X,a[5]=m*U+p*O+_*rt+g*Mt,a[9]=m*N+p*k+_*tt+g*at,a[13]=m*R+p*q+_*lt+g*vt,a[2]=M*I+S*A+y*et+v*X,a[6]=M*U+S*O+y*rt+v*Mt,a[10]=M*N+S*k+y*tt+v*at,a[14]=M*R+S*q+y*lt+v*vt,a[3]=E*I+T*A+w*et+B*X,a[7]=E*U+T*O+w*rt+B*Mt,a[11]=E*N+T*k+w*tt+B*at,a[15]=E*R+T*q+w*lt+B*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],a=t[12],l=t[1],c=t[5],u=t[9],f=t[13],m=t[2],p=t[6],_=t[10],g=t[14],M=t[3],S=t[7],y=t[11],v=t[15];return M*(+a*u*p-r*f*p-a*c*_+i*f*_+r*c*g-i*u*g)+S*(+e*u*g-e*f*_+a*l*_-r*l*g+r*f*m-a*u*m)+y*(+e*f*p-e*c*g-a*l*p+i*l*g+a*c*m-i*f*m)+v*(-r*c*m-e*u*p+e*c*_+r*l*p-i*l*_+i*u*m)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],l=t[4],c=t[5],u=t[6],f=t[7],m=t[8],p=t[9],_=t[10],g=t[11],M=t[12],S=t[13],y=t[14],v=t[15],E=p*y*f-S*_*f+S*u*g-c*y*g-p*u*v+c*_*v,T=M*_*f-m*y*f-M*u*g+l*y*g+m*u*v-l*_*v,w=m*S*f-M*p*f+M*c*g-l*S*g-m*c*v+l*p*v,B=M*p*u-m*S*u-M*c*_+l*S*_+m*c*y-l*p*y,I=e*E+i*T+r*w+a*B;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/I;return t[0]=E*U,t[1]=(S*_*a-p*y*a-S*r*g+i*y*g+p*r*v-i*_*v)*U,t[2]=(c*y*a-S*u*a+S*r*f-i*y*f-c*r*v+i*u*v)*U,t[3]=(p*u*a-c*_*a-p*r*f+i*_*f+c*r*g-i*u*g)*U,t[4]=T*U,t[5]=(m*y*a-M*_*a+M*r*g-e*y*g-m*r*v+e*_*v)*U,t[6]=(M*u*a-l*y*a-M*r*f+e*y*f+l*r*v-e*u*v)*U,t[7]=(l*_*a-m*u*a+m*r*f-e*_*f-l*r*g+e*u*g)*U,t[8]=w*U,t[9]=(M*p*a-m*S*a-M*i*g+e*S*g+m*i*v-e*p*v)*U,t[10]=(l*S*a-M*c*a+M*i*f-e*S*f-l*i*v+e*c*v)*U,t[11]=(m*c*a-l*p*a-m*i*f+e*p*f+l*i*g-e*c*g)*U,t[12]=B*U,t[13]=(m*S*r-M*p*r+M*i*_-e*S*_-m*i*y+e*p*y)*U,t[14]=(M*c*r-l*S*r-M*i*u+e*S*u+l*i*y-e*c*y)*U,t[15]=(l*p*r-m*c*r+m*i*u-e*p*u-l*i*_+e*c*_)*U,this}scale(t){const e=this.elements,i=t.x,r=t.y,a=t.z;return e[0]*=i,e[4]*=r,e[8]*=a,e[1]*=i,e[5]*=r,e[9]*=a,e[2]*=i,e[6]*=r,e[10]*=a,e[3]*=i,e[7]*=r,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),a=1-i,l=t.x,c=t.y,u=t.z,f=a*l,m=a*c;return this.set(f*l+i,f*c-r*u,f*u+r*c,0,f*c+r*u,m*c+i,m*u-r*l,0,f*u-r*c,m*u+r*l,a*u*u+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,a,l){return this.set(1,i,a,0,t,1,l,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,a=e._x,l=e._y,c=e._z,u=e._w,f=a+a,m=l+l,p=c+c,_=a*f,g=a*m,M=a*p,S=l*m,y=l*p,v=c*p,E=u*f,T=u*m,w=u*p,B=i.x,I=i.y,U=i.z;return r[0]=(1-(S+v))*B,r[1]=(g+w)*B,r[2]=(M-T)*B,r[3]=0,r[4]=(g-w)*I,r[5]=(1-(_+v))*I,r[6]=(y+E)*I,r[7]=0,r[8]=(M+T)*U,r[9]=(y-E)*U,r[10]=(1-(_+S))*U,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let a=ws.set(r[0],r[1],r[2]).length();const l=ws.set(r[4],r[5],r[6]).length(),c=ws.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),t.x=r[12],t.y=r[13],t.z=r[14],kn.copy(this);const f=1/a,m=1/l,p=1/c;return kn.elements[0]*=f,kn.elements[1]*=f,kn.elements[2]*=f,kn.elements[4]*=m,kn.elements[5]*=m,kn.elements[6]*=m,kn.elements[8]*=p,kn.elements[9]*=p,kn.elements[10]*=p,e.setFromRotationMatrix(kn),i.x=a,i.y=l,i.z=c,this}makePerspective(t,e,i,r,a,l,c=xi){const u=this.elements,f=2*a/(e-t),m=2*a/(i-r),p=(e+t)/(e-t),_=(i+r)/(i-r);let g,M;if(c===xi)g=-(l+a)/(l-a),M=-2*l*a/(l-a);else if(c===Vo)g=-l/(l-a),M=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return u[0]=f,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=m,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,r,a,l,c=xi){const u=this.elements,f=1/(e-t),m=1/(i-r),p=1/(l-a),_=(e+t)*f,g=(i+r)*m;let M,S;if(c===xi)M=(l+a)*p,S=-2*p;else if(c===Vo)M=a*p,S=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return u[0]=2*f,u[4]=0,u[8]=0,u[12]=-_,u[1]=0,u[5]=2*m,u[9]=0,u[13]=-g,u[2]=0,u[6]=0,u[10]=S,u[14]=-M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ws=new H,kn=new Ie,km=new H(0,0,0),Hm=new H(1,1,1),Li=new H,uo=new H,An=new H,kh=new Ie,Hh=new Br;class Yn{constructor(t=0,e=0,i=0,r=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,a=r[0],l=r[4],c=r[8],u=r[1],f=r[5],m=r[9],p=r[2],_=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(on(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-m,g),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(_,f),this._z=0);break;case"YXZ":this._x=Math.asin(-on(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(u,f)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(on(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-on(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(_,g),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(on(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,f),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(_,f),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-m,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Af{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gm=0;const Gh=new H,Ts=new Br,di=new Ie,fo=new H,mr=new H,Vm=new H,Wm=new Br,Vh=new H(1,0,0),Wh=new H(0,1,0),Zh=new H(0,0,1),Xh={type:"added"},Zm={type:"removed"},bs={type:"childadded",child:null},Ha={type:"childremoved",child:null};class Ke extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new H,e=new Yn,i=new Br,r=new H(1,1,1);function a(){i.setFromEuler(e,!1)}function l(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ie},normalMatrix:{value:new ce}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Af,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(Wh,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return Gh.copy(t).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(Wh,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fo.copy(t):fo.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(mr,fo,this.up):di.lookAt(fo,mr,this.up),this.quaternion.setFromRotationMatrix(di),r&&(di.extractRotation(r.matrixWorld),Ts.setFromRotationMatrix(di),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xh),bs.child=t,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zm),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xh),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const l=this.children[i].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,Vm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Wm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const u=c.shapes;if(Array.isArray(u))for(let f=0,m=u.length;f<m;f++){const p=u[f];a(t.shapes,p)}else a(t.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let u=0,f=this.material.length;u<f;u++)c.push(a(t.materials,this.material[u]));r.material=c}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){const u=this.animations[c];r.animations.push(a(t.animations,u))}}if(e){const c=l(t.geometries),u=l(t.materials),f=l(t.textures),m=l(t.images),p=l(t.shapes),_=l(t.skeletons),g=l(t.animations),M=l(t.nodes);c.length>0&&(i.geometries=c),u.length>0&&(i.materials=u),f.length>0&&(i.textures=f),m.length>0&&(i.images=m),p.length>0&&(i.shapes=p),_.length>0&&(i.skeletons=_),g.length>0&&(i.animations=g),M.length>0&&(i.nodes=M)}return i.object=r,i;function l(c){const u=[];for(const f in c){const m=c[f];delete m.metadata,u.push(m)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ke.DEFAULT_UP=new H(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new H,pi=new H,Ga=new H,mi=new H,Es=new H,As=new H,qh=new H,Va=new H,Wa=new H,Za=new H,Xa=new Ve,qa=new Ve,Ya=new Ve;class Gn{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Hn.subVectors(t,e),r.cross(Hn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,e,i,r,a){Hn.subVectors(r,e),pi.subVectors(i,e),Ga.subVectors(t,e);const l=Hn.dot(Hn),c=Hn.dot(pi),u=Hn.dot(Ga),f=pi.dot(pi),m=pi.dot(Ga),p=l*f-c*c;if(p===0)return a.set(0,0,0),null;const _=1/p,g=(f*u-c*m)*_,M=(l*m-c*u)*_;return a.set(1-g-M,M,g)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,i,r,a,l,c,u){return this.getBarycoord(t,e,i,r,mi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,mi.x),u.addScaledVector(l,mi.y),u.addScaledVector(c,mi.z),u)}static getInterpolatedAttribute(t,e,i,r,a,l){return Xa.setScalar(0),qa.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(t,e),qa.fromBufferAttribute(t,i),Ya.fromBufferAttribute(t,r),l.setScalar(0),l.addScaledVector(Xa,a.x),l.addScaledVector(qa,a.y),l.addScaledVector(Ya,a.z),l}static isFrontFacing(t,e,i,r){return Hn.subVectors(i,e),pi.subVectors(t,e),Hn.cross(pi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Hn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,a){return Gn.getInterpolation(t,this.a,this.b,this.c,e,i,r,a)}containsPoint(t){return Gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,a=this.c;let l,c;Es.subVectors(r,i),As.subVectors(a,i),Va.subVectors(t,i);const u=Es.dot(Va),f=As.dot(Va);if(u<=0&&f<=0)return e.copy(i);Wa.subVectors(t,r);const m=Es.dot(Wa),p=As.dot(Wa);if(m>=0&&p<=m)return e.copy(r);const _=u*p-m*f;if(_<=0&&u>=0&&m<=0)return l=u/(u-m),e.copy(i).addScaledVector(Es,l);Za.subVectors(t,a);const g=Es.dot(Za),M=As.dot(Za);if(M>=0&&g<=M)return e.copy(a);const S=g*f-u*M;if(S<=0&&f>=0&&M<=0)return c=f/(f-M),e.copy(i).addScaledVector(As,c);const y=m*M-g*p;if(y<=0&&p-m>=0&&g-M>=0)return qh.subVectors(a,r),c=(p-m)/(p-m+(g-M)),e.copy(r).addScaledVector(qh,c);const v=1/(y+S+_);return l=S*v,c=_*v,e.copy(i).addScaledVector(Es,l).addScaledVector(As,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},po={h:0,s:0,l:0};function ja(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ie{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=xe.workingColorSpace){if(t=vc(t,1),e=on(e,0,1),i=on(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,l=2*i-a;this.r=ja(l,a,t+1/3),this.g=ja(l,a,t),this.b=ja(l,a,t-1/3)}return xe.toWorkingColorSpace(this,r),this}setStyle(t,e=Ye){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const l=r[1],c=r[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=r[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){const i=Cf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return xe.fromWorkingColorSpace(fn.copy(this),t),Math.round(on(fn.r*255,0,255))*65536+Math.round(on(fn.g*255,0,255))*256+Math.round(on(fn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(fn.copy(this),e);const i=fn.r,r=fn.g,a=fn.b,l=Math.max(i,r,a),c=Math.min(i,r,a);let u,f;const m=(c+l)/2;if(c===l)u=0,f=0;else{const p=l-c;switch(f=m<=.5?p/(l+c):p/(2-l-c),l){case i:u=(r-a)/p+(r<a?6:0);break;case r:u=(a-i)/p+2;break;case a:u=(i-r)/p+4;break}u/=6}return t.h=u,t.s=f,t.l=m,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Ye){xe.fromWorkingColorSpace(fn.copy(this),t);const e=fn.r,i=fn.g,r=fn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(po);const i=Er(Ii.h,po.h,e),r=Er(Ii.s,po.s,e),a=Er(Ii.l,po.l,e);return this.setHSL(i,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*r,this.g=a[1]*e+a[4]*i+a[7]*r,this.b=a[2]*e+a[5]*i+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new ie;ie.NAMES=Cf;let Xm=0;class ki extends Ys{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=ls(),this.name="",this.blending=Fs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=_l,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ml&&(i.blendSrc=this.blendSrc),this.blendDst!==_l&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}if(e){const a=r(t.textures),l=r(t.images);a.length>0&&(i.textures=a),l.length>0&&(i.images=l)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ne extends ki{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qe=new H,mo=new yt;class bn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rh,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ds(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=gn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,a){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array),r=gn(r,this.array),a=gn(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rh&&(t.usage=this.usage),t}}class Pf extends bn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Rf extends bn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ge extends bn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let qm=0;const Un=new Ie,Ka=new Ke,Cs=new H,Cn=new cs,_r=new cs,rn=new H;class We extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wf(t)?Rf:Pf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new ce().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,i){return Un.makeTranslation(t,e,i),this.applyMatrix4(Un),this}scale(t,e,i){return Un.makeScale(t,e,i),this.applyMatrix4(Un),this}lookAt(t){return Ka.lookAt(t),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,a=t.length;r<a;r++){const l=t[r];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new ge(i,3))}else{for(let i=0,r=e.count;i<r;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const a=e[i];Cn.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let a=0,l=e.length;a<l;a++){const c=e[a];_r.setFromBufferAttribute(c),this.morphTargetsRelative?(rn.addVectors(Cn.min,_r.min),Cn.expandByPoint(rn),rn.addVectors(Cn.max,_r.max),Cn.expandByPoint(rn)):(Cn.expandByPoint(_r.min),Cn.expandByPoint(_r.max))}Cn.getCenter(i);let r=0;for(let a=0,l=t.count;a<l;a++)rn.fromBufferAttribute(t,a),r=Math.max(r,i.distanceToSquared(rn));if(e)for(let a=0,l=e.length;a<l;a++){const c=e[a],u=this.morphTargetsRelative;for(let f=0,m=c.count;f<m;f++)rn.fromBufferAttribute(c,f),u&&(Cs.fromBufferAttribute(t,f),rn.add(Cs)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));const l=this.getAttribute("tangent"),c=[],u=[];for(let N=0;N<i.count;N++)c[N]=new H,u[N]=new H;const f=new H,m=new H,p=new H,_=new yt,g=new yt,M=new yt,S=new H,y=new H;function v(N,R,A){f.fromBufferAttribute(i,N),m.fromBufferAttribute(i,R),p.fromBufferAttribute(i,A),_.fromBufferAttribute(a,N),g.fromBufferAttribute(a,R),M.fromBufferAttribute(a,A),m.sub(f),p.sub(f),g.sub(_),M.sub(_);const O=1/(g.x*M.y-M.x*g.y);isFinite(O)&&(S.copy(m).multiplyScalar(M.y).addScaledVector(p,-g.y).multiplyScalar(O),y.copy(p).multiplyScalar(g.x).addScaledVector(m,-M.x).multiplyScalar(O),c[N].add(S),c[R].add(S),c[A].add(S),u[N].add(y),u[R].add(y),u[A].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let N=0,R=E.length;N<R;++N){const A=E[N],O=A.start,k=A.count;for(let q=O,et=O+k;q<et;q+=3)v(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const T=new H,w=new H,B=new H,I=new H;function U(N){B.fromBufferAttribute(r,N),I.copy(B);const R=c[N];T.copy(R),T.sub(B.multiplyScalar(B.dot(R))).normalize(),w.crossVectors(I,R);const O=w.dot(u[N])<0?-1:1;l.setXYZW(N,T.x,T.y,T.z,O)}for(let N=0,R=E.length;N<R;++N){const A=E[N],O=A.start,k=A.count;for(let q=O,et=O+k;q<et;q+=3)U(t.getX(q+0)),U(t.getX(q+1)),U(t.getX(q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let _=0,g=i.count;_<g;_++)i.setXYZ(_,0,0,0);const r=new H,a=new H,l=new H,c=new H,u=new H,f=new H,m=new H,p=new H;if(t)for(let _=0,g=t.count;_<g;_+=3){const M=t.getX(_+0),S=t.getX(_+1),y=t.getX(_+2);r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,S),l.fromBufferAttribute(e,y),m.subVectors(l,a),p.subVectors(r,a),m.cross(p),c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,y),c.add(m),u.add(m),f.add(m),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(S,u.x,u.y,u.z),i.setXYZ(y,f.x,f.y,f.z)}else for(let _=0,g=e.count;_<g;_+=3)r.fromBufferAttribute(e,_+0),a.fromBufferAttribute(e,_+1),l.fromBufferAttribute(e,_+2),m.subVectors(l,a),p.subVectors(r,a),m.cross(p),i.setXYZ(_+0,m.x,m.y,m.z),i.setXYZ(_+1,m.x,m.y,m.z),i.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(c,u){const f=c.array,m=c.itemSize,p=c.normalized,_=new f.constructor(u.length*m);let g=0,M=0;for(let S=0,y=u.length;S<y;S++){c.isInterleavedBufferAttribute?g=u[S]*c.data.stride+c.offset:g=u[S]*m;for(let v=0;v<m;v++)_[M++]=f[g++]}return new bn(_,m,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new We,i=this.index.array,r=this.attributes;for(const c in r){const u=r[c],f=t(u,i);e.setAttribute(c,f)}const a=this.morphAttributes;for(const c in a){const u=[],f=a[c];for(let m=0,p=f.length;m<p;m++){const _=f[m],g=t(_,i);u.push(g)}e.morphAttributes[c]=u}e.morphTargetsRelative=this.morphTargetsRelative;const l=this.groups;for(let c=0,u=l.length;c<u;c++){const f=l[c];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const f in u)u[f]!==void 0&&(t[f]=u[f]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const u in i){const f=i[u];t.data.attributes[u]=f.toJSON(t.data)}const r={};let a=!1;for(const u in this.morphAttributes){const f=this.morphAttributes[u],m=[];for(let p=0,_=f.length;p<_;p++){const g=f[p];m.push(g.toJSON(t.data))}m.length>0&&(r[u]=m,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));const c=this.boundingSphere;return c!==null&&(t.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const f in r){const m=r[f];this.setAttribute(f,m.clone(e))}const a=t.morphAttributes;for(const f in a){const m=[],p=a[f];for(let _=0,g=p.length;_<g;_++)m.push(p[_].clone(e));this.morphAttributes[f]=m}this.morphTargetsRelative=t.morphTargetsRelative;const l=t.groups;for(let f=0,m=l.length;f<m;f++){const p=l[f];this.addGroup(p.start,p.count,p.materialIndex)}const c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());const u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yh=new Ie,ji=new Ef,_o=new js,jh=new H,go=new H,vo=new H,xo=new H,Ja=new H,yo=new H,Kh=new H,Mo=new H;class z extends Ke{constructor(t=new We,e=new ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){const c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,l=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const c=this.morphTargetInfluences;if(a&&c){yo.set(0,0,0);for(let u=0,f=a.length;u<f;u++){const m=c[u],p=a[u];m!==0&&(Ja.fromBufferAttribute(p,t),l?yo.addScaledVector(Ja,m):yo.addScaledVector(Ja.sub(e),m))}e.add(yo)}return e}raycast(t,e){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_o.copy(i.boundingSphere),_o.applyMatrix4(a),ji.copy(t.ray).recast(t.near),!(_o.containsPoint(ji.origin)===!1&&(ji.intersectSphere(_o,jh)===null||ji.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Yh.copy(a).invert(),ji.copy(t.ray).applyMatrix4(Yh),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,i){let r;const a=this.geometry,l=this.material,c=a.index,u=a.attributes.position,f=a.attributes.uv,m=a.attributes.uv1,p=a.attributes.normal,_=a.groups,g=a.drawRange;if(c!==null)if(Array.isArray(l))for(let M=0,S=_.length;M<S;M++){const y=_[M],v=l[y.materialIndex],E=Math.max(y.start,g.start),T=Math.min(c.count,Math.min(y.start+y.count,g.start+g.count));for(let w=E,B=T;w<B;w+=3){const I=c.getX(w),U=c.getX(w+1),N=c.getX(w+2);r=So(this,v,t,i,f,m,p,I,U,N),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=y.materialIndex,e.push(r))}}else{const M=Math.max(0,g.start),S=Math.min(c.count,g.start+g.count);for(let y=M,v=S;y<v;y+=3){const E=c.getX(y),T=c.getX(y+1),w=c.getX(y+2);r=So(this,l,t,i,f,m,p,E,T,w),r&&(r.faceIndex=Math.floor(y/3),e.push(r))}}else if(u!==void 0)if(Array.isArray(l))for(let M=0,S=_.length;M<S;M++){const y=_[M],v=l[y.materialIndex],E=Math.max(y.start,g.start),T=Math.min(u.count,Math.min(y.start+y.count,g.start+g.count));for(let w=E,B=T;w<B;w+=3){const I=w,U=w+1,N=w+2;r=So(this,v,t,i,f,m,p,I,U,N),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=y.materialIndex,e.push(r))}}else{const M=Math.max(0,g.start),S=Math.min(u.count,g.start+g.count);for(let y=M,v=S;y<v;y+=3){const E=y,T=y+1,w=y+2;r=So(this,l,t,i,f,m,p,E,T,w),r&&(r.faceIndex=Math.floor(y/3),e.push(r))}}}}function Ym(s,t,e,i,r,a,l,c){let u;if(t.side===dn?u=i.intersectTriangle(l,a,r,!0,c):u=i.intersectTriangle(r,a,l,t.side===zi,c),u===null)return null;Mo.copy(c),Mo.applyMatrix4(s.matrixWorld);const f=e.ray.origin.distanceTo(Mo);return f<e.near||f>e.far?null:{distance:f,point:Mo.clone(),object:s}}function So(s,t,e,i,r,a,l,c,u,f){s.getVertexPosition(c,go),s.getVertexPosition(u,vo),s.getVertexPosition(f,xo);const m=Ym(s,t,e,i,go,vo,xo,Kh);if(m){const p=new H;Gn.getBarycoord(Kh,go,vo,xo,p),r&&(m.uv=Gn.getInterpolatedAttribute(r,c,u,f,p,new yt)),a&&(m.uv1=Gn.getInterpolatedAttribute(a,c,u,f,p,new yt)),l&&(m.normal=Gn.getInterpolatedAttribute(l,c,u,f,p,new H),m.normal.dot(i.direction)>0&&m.normal.multiplyScalar(-1));const _={a:c,b:u,c:f,normal:new H,materialIndex:0};Gn.getNormal(go,vo,xo,_.normal),m.face=_,m.barycoord=p}return m}class St extends We{constructor(t=1,e=1,i=1,r=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:a,depthSegments:l};const c=this;r=Math.floor(r),a=Math.floor(a),l=Math.floor(l);const u=[],f=[],m=[],p=[];let _=0,g=0;M("z","y","x",-1,-1,i,e,t,l,a,0),M("z","y","x",1,-1,i,e,-t,l,a,1),M("x","z","y",1,1,t,i,e,r,l,2),M("x","z","y",1,-1,t,i,-e,r,l,3),M("x","y","z",1,-1,t,e,i,r,a,4),M("x","y","z",-1,-1,t,e,-i,r,a,5),this.setIndex(u),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(m,3)),this.setAttribute("uv",new ge(p,2));function M(S,y,v,E,T,w,B,I,U,N,R){const A=w/U,O=B/N,k=w/2,q=B/2,et=I/2,rt=U+1,tt=N+1;let lt=0,X=0;const Mt=new H;for(let at=0;at<tt;at++){const vt=at*O-q;for(let Gt=0;Gt<rt;Gt++){const Jt=Gt*A-k;Mt[S]=Jt*E,Mt[y]=vt*T,Mt[v]=et,f.push(Mt.x,Mt.y,Mt.z),Mt[S]=0,Mt[y]=0,Mt[v]=I>0?1:-1,m.push(Mt.x,Mt.y,Mt.z),p.push(Gt/U),p.push(1-at/N),lt+=1}}for(let at=0;at<N;at++)for(let vt=0;vt<U;vt++){const Gt=_+vt+rt*at,Jt=_+vt+rt*(at+1),Q=_+(vt+1)+rt*(at+1),st=_+(vt+1)+rt*at;u.push(Gt,Jt,st),u.push(Jt,Q,st),X+=6}c.addGroup(g,X,R),g+=X,_+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new St(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zs(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const r=s[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function vn(s){const t={};for(let e=0;e<s.length;e++){const i=Zs(s[e]);for(const r in i)t[r]=i[r]}return t}function jm(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Lf(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const Wo={clone:Zs,merge:vn};var Km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tn extends ki{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Km,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const l=this.uniforms[r].value;l&&l.isTexture?e.uniforms[r]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[r]={type:"m4",value:l.toArray()}:e.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class If extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new H,Jh=new yt,$h=new yt;class Ln extends If{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,Jh,$h),e.subVectors($h,Jh)}setViewOffset(t,e,i,r,a,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(br*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,a=-.5*r;const l=this.view;if(this.view!==null&&this.view.enabled){const u=l.fullWidth,f=l.fullHeight;a+=l.offsetX*r/u,e-=l.offsetY*i/f,r*=l.width/u,i*=l.height/f}const c=this.filmOffset;c!==0&&(a+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ps=-90,Rs=1;class $m extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ln(Ps,Rs,t,e);r.layers=this.layers,this.add(r);const a=new Ln(Ps,Rs,t,e);a.layers=this.layers,this.add(a);const l=new Ln(Ps,Rs,t,e);l.layers=this.layers,this.add(l);const c=new Ln(Ps,Rs,t,e);c.layers=this.layers,this.add(c);const u=new Ln(Ps,Rs,t,e);u.layers=this.layers,this.add(u);const f=new Ln(Ps,Rs,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,a,l,c,u]=e;for(const f of e)this.remove(f);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,l,c,u,f,m]=this.children,p=t.getRenderTarget(),_=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;const S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,a),t.setRenderTarget(i,1,r),t.render(e,l),t.setRenderTarget(i,2,r),t.render(e,c),t.setRenderTarget(i,3,r),t.render(e,u),t.setRenderTarget(i,4,r),t.render(e,f),i.texture.generateMipmaps=S,t.setRenderTarget(i,5,r),t.render(e,m),t.setRenderTarget(p,_,g),t.xr.enabled=M,i.texture.needsPMREMUpdate=!0}}class Df extends cn{constructor(t,e,i,r,a,l,c,u,f,m){t=t!==void 0?t:[],e=e!==void 0?e:Hs,super(t,e,i,r,a,l,c,u,f,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qm extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Df(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ei}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new St(5,5,5),a=new Tn({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:yi});a.uniforms.tEquirect.value=e;const l=new z(r,a),c=e.minFilter;return e.minFilter===ss&&(e.minFilter=ei),new $m(1,10,this).update(t,l),e.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,e,i,r){const a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,i,r);t.setRenderTarget(a)}}const $a=new H,t_=new H,e_=new ce;class ts{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=$a.subVectors(i,e).cross(t_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta($a),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||e_.getNormalMatrix(t),r=this.coplanarPoint($a).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new js,wo=new H;class xc{constructor(t=new ts,e=new ts,i=new ts,r=new ts,a=new ts,l=new ts){this.planes=[t,e,i,r,a,l]}set(t,e,i,r,a,l){const c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(r),c[4].copy(a),c[5].copy(l),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xi){const i=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],u=r[3],f=r[4],m=r[5],p=r[6],_=r[7],g=r[8],M=r[9],S=r[10],y=r[11],v=r[12],E=r[13],T=r[14],w=r[15];if(i[0].setComponents(u-a,_-f,y-g,w-v).normalize(),i[1].setComponents(u+a,_+f,y+g,w+v).normalize(),i[2].setComponents(u+l,_+m,y+M,w+E).normalize(),i[3].setComponents(u-l,_-m,y-M,w-E).normalize(),i[4].setComponents(u-c,_-p,y-S,w-T).normalize(),e===xi)i[5].setComponents(u+c,_+p,y+S,w+T).normalize();else if(e===Vo)i[5].setComponents(c,p,S,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(wo.x=r.normal.x>0?t.max.x:t.min.x,wo.y=r.normal.y>0?t.max.y:t.min.y,wo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Uf(){let s=null,t=!1,e=null,i=null;function r(a,l){e(a,l),i=s.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(r),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function n_(s){const t=new WeakMap;function e(c,u){const f=c.array,m=c.usage,p=f.byteLength,_=s.createBuffer();s.bindBuffer(u,_),s.bufferData(u,f,m),c.onUploadCallback();let g;if(f instanceof Float32Array)g=s.FLOAT;else if(f instanceof Uint16Array)c.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=s.SHORT;else if(f instanceof Uint32Array)g=s.UNSIGNED_INT;else if(f instanceof Int32Array)g=s.INT;else if(f instanceof Int8Array)g=s.BYTE;else if(f instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function i(c,u,f){const m=u.array,p=u.updateRanges;if(s.bindBuffer(f,c),p.length===0)s.bufferSubData(f,0,m);else{p.sort((g,M)=>g.start-M.start);let _=0;for(let g=1;g<p.length;g++){const M=p[_],S=p[g];S.start<=M.start+M.count+1?M.count=Math.max(M.count,S.start+S.count-M.start):(++_,p[_]=S)}p.length=_+1;for(let g=0,M=p.length;g<M;g++){const S=p[g];s.bufferSubData(f,S.start*m.BYTES_PER_ELEMENT,m,S.start,S.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=t.get(c);u&&(s.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const m=t.get(c);(!m||m.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const f=t.get(c);if(f===void 0)t.set(c,e(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,u),f.version=c.version}}return{get:r,remove:a,update:l}}class Fe extends We{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const a=t/2,l=e/2,c=Math.floor(i),u=Math.floor(r),f=c+1,m=u+1,p=t/c,_=e/u,g=[],M=[],S=[],y=[];for(let v=0;v<m;v++){const E=v*_-l;for(let T=0;T<f;T++){const w=T*p-a;M.push(w,-E,0),S.push(0,0,1),y.push(T/c),y.push(1-v/u)}}for(let v=0;v<u;v++)for(let E=0;E<c;E++){const T=E+f*v,w=E+f*(v+1),B=E+1+f*(v+1),I=E+1+f*v;g.push(T,w,I),g.push(w,B,I)}this.setIndex(g),this.setAttribute("position",new ge(M,3)),this.setAttribute("normal",new ge(S,3)),this.setAttribute("uv",new ge(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.widthSegments,t.heightSegments)}}var i_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s_=`#ifdef USE_ALPHAHASH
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
#endif`,r_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c_=`#ifdef USE_AOMAP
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
#endif`,h_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u_=`#ifdef USE_BATCHING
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
#endif`,f_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,__=`#ifdef USE_IRIDESCENCE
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
#endif`,g_=`#ifdef USE_BUMPMAP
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,w_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,T_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,E_=`#define PI 3.141592653589793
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
} // validated`,A_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,C_=`vec3 transformedNormal = objectNormal;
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
#endif`,P_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D_="gl_FragColor = linearToOutputTexel( gl_FragColor );",U_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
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
#endif`,k_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W_=`#ifdef USE_GRADIENTMAP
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
}`,Z_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y_=`uniform bool receiveShadow;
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
#endif`,j_=`#ifdef USE_ENVMAP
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
#endif`,K_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tg=`PhysicalMaterial material;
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
#endif`,eg=`struct PhysicalMaterial {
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
}`,ng=`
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fg=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hg=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`#include <common>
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
}`,c0=`#if DEPTH_PACKING == 3200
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
}`,h0=`#define DISTANCE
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
}`,u0=`#define DISTANCE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,g0=`uniform vec3 diffuse;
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
}`,v0=`#define LAMBERT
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
}`,x0=`#define LAMBERT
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
}`,y0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,S0=`#define NORMAL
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
}`,w0=`#define NORMAL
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
}`,T0=`#define PHONG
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
}`,b0=`#define PHONG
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
}`,E0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,C0=`#define TOON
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
}`,P0=`#define TOON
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
}`,R0=`uniform float size;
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
}`,L0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,D0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,N0=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:i_,alphahash_pars_fragment:s_,alphamap_fragment:r_,alphamap_pars_fragment:o_,alphatest_fragment:a_,alphatest_pars_fragment:l_,aomap_fragment:c_,aomap_pars_fragment:h_,batching_pars_vertex:u_,batching_vertex:f_,begin_vertex:d_,beginnormal_vertex:p_,bsdfs:m_,iridescence_fragment:__,bumpmap_pars_fragment:g_,clipping_planes_fragment:v_,clipping_planes_pars_fragment:x_,clipping_planes_pars_vertex:y_,clipping_planes_vertex:M_,color_fragment:S_,color_pars_fragment:w_,color_pars_vertex:T_,color_vertex:b_,common:E_,cube_uv_reflection_fragment:A_,defaultnormal_vertex:C_,displacementmap_pars_vertex:P_,displacementmap_vertex:R_,emissivemap_fragment:L_,emissivemap_pars_fragment:I_,colorspace_fragment:D_,colorspace_pars_fragment:U_,envmap_fragment:N_,envmap_common_pars_fragment:O_,envmap_pars_fragment:F_,envmap_pars_vertex:z_,envmap_physical_pars_fragment:j_,envmap_vertex:B_,fog_vertex:k_,fog_pars_vertex:H_,fog_fragment:G_,fog_pars_fragment:V_,gradientmap_pars_fragment:W_,lightmap_pars_fragment:Z_,lights_lambert_fragment:X_,lights_lambert_pars_fragment:q_,lights_pars_begin:Y_,lights_toon_fragment:K_,lights_toon_pars_fragment:J_,lights_phong_fragment:$_,lights_phong_pars_fragment:Q_,lights_physical_fragment:tg,lights_physical_pars_fragment:eg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:lg,map_fragment:cg,map_pars_fragment:hg,map_particle_fragment:ug,map_particle_pars_fragment:fg,metalnessmap_fragment:dg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:_g,morphnormal_vertex:gg,morphtarget_pars_vertex:vg,morphtarget_vertex:xg,normal_fragment_begin:yg,normal_fragment_maps:Mg,normal_pars_fragment:Sg,normal_pars_vertex:wg,normal_vertex:Tg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Cg,iridescence_pars_fragment:Pg,opaque_fragment:Rg,packing:Lg,premultiplied_alpha_fragment:Ig,project_vertex:Dg,dithering_fragment:Ug,dithering_pars_fragment:Ng,roughnessmap_fragment:Og,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:zg,shadowmap_pars_vertex:Bg,shadowmap_vertex:kg,shadowmask_pars_fragment:Hg,skinbase_vertex:Gg,skinning_pars_vertex:Vg,skinning_vertex:Wg,skinnormal_vertex:Zg,specularmap_fragment:Xg,specularmap_pars_fragment:qg,tonemapping_fragment:Yg,tonemapping_pars_fragment:jg,transmission_fragment:Kg,transmission_pars_fragment:Jg,uv_pars_fragment:$g,uv_pars_vertex:Qg,uv_vertex:t0,worldpos_vertex:e0,background_vert:n0,background_frag:i0,backgroundCube_vert:s0,backgroundCube_frag:r0,cube_vert:o0,cube_frag:a0,depth_vert:l0,depth_frag:c0,distanceRGBA_vert:h0,distanceRGBA_frag:u0,equirect_vert:f0,equirect_frag:d0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:_0,meshbasic_frag:g0,meshlambert_vert:v0,meshlambert_frag:x0,meshmatcap_vert:y0,meshmatcap_frag:M0,meshnormal_vert:S0,meshnormal_frag:w0,meshphong_vert:T0,meshphong_frag:b0,meshphysical_vert:E0,meshphysical_frag:A0,meshtoon_vert:C0,meshtoon_frag:P0,points_vert:R0,points_frag:L0,shadow_vert:I0,shadow_frag:D0,sprite_vert:U0,sprite_frag:N0},Tt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Qn={basic:{uniforms:vn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:vn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:vn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:vn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:vn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:vn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:vn([Tt.points,Tt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:vn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:vn([Tt.common,Tt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:vn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:vn([Tt.sprite,Tt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:vn([Tt.common,Tt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:vn([Tt.lights,Tt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Qn.physical={uniforms:vn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const To={r:0,b:0,g:0},Ji=new Yn,O0=new Ie;function F0(s,t,e,i,r,a,l){const c=new ie(0);let u=a===!0?0:1,f,m,p=null,_=0,g=null;function M(E){let T=E.isScene===!0?E.background:null;return T&&T.isTexture&&(T=(E.backgroundBlurriness>0?e:t).get(T)),T}function S(E){let T=!1;const w=M(E);w===null?v(c,u):w&&w.isColor&&(v(w,1),T=!0);const B=s.xr.getEnvironmentBlendMode();B==="additive"?i.buffers.color.setClear(0,0,0,1,l):B==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,l),(s.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(E,T){const w=M(T);w&&(w.isCubeTexture||w.mapping===Ko)?(m===void 0&&(m=new z(new St(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Zs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(B,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),Ji.copy(T.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),m.material.uniforms.envMap.value=w,m.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(O0.makeRotationFromEuler(Ji)),m.material.toneMapped=xe.getTransfer(w.colorSpace)!==Pe,(p!==w||_!==w.version||g!==s.toneMapping)&&(m.material.needsUpdate=!0,p=w,_=w.version,g=s.toneMapping),m.layers.enableAll(),E.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(f===void 0&&(f=new z(new Fe(2,2),new Tn({name:"BackgroundMaterial",uniforms:Zs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=w,f.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,f.material.toneMapped=xe.getTransfer(w.colorSpace)!==Pe,w.matrixAutoUpdate===!0&&w.updateMatrix(),f.material.uniforms.uvTransform.value.copy(w.matrix),(p!==w||_!==w.version||g!==s.toneMapping)&&(f.material.needsUpdate=!0,p=w,_=w.version,g=s.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null))}function v(E,T){E.getRGB(To,Lf(s)),i.buffers.color.setClear(To.r,To.g,To.b,T,l)}return{getClearColor:function(){return c},setClearColor:function(E,T=1){c.set(E),u=T,v(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(E){u=E,v(c,u)},render:S,addToRenderList:y}}function z0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=_(null);let a=r,l=!1;function c(A,O,k,q,et){let rt=!1;const tt=p(q,k,O);a!==tt&&(a=tt,f(a.object)),rt=g(A,q,k,et),rt&&M(A,q,k,et),et!==null&&t.update(et,s.ELEMENT_ARRAY_BUFFER),(rt||l)&&(l=!1,w(A,O,k,q),et!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function u(){return s.createVertexArray()}function f(A){return s.bindVertexArray(A)}function m(A){return s.deleteVertexArray(A)}function p(A,O,k){const q=k.wireframe===!0;let et=i[A.id];et===void 0&&(et={},i[A.id]=et);let rt=et[O.id];rt===void 0&&(rt={},et[O.id]=rt);let tt=rt[q];return tt===void 0&&(tt=_(u()),rt[q]=tt),tt}function _(A){const O=[],k=[],q=[];for(let et=0;et<e;et++)O[et]=0,k[et]=0,q[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:k,attributeDivisors:q,object:A,attributes:{},index:null}}function g(A,O,k,q){const et=a.attributes,rt=O.attributes;let tt=0;const lt=k.getAttributes();for(const X in lt)if(lt[X].location>=0){const at=et[X];let vt=rt[X];if(vt===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(vt=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(vt=A.instanceColor)),at===void 0||at.attribute!==vt||vt&&at.data!==vt.data)return!0;tt++}return a.attributesNum!==tt||a.index!==q}function M(A,O,k,q){const et={},rt=O.attributes;let tt=0;const lt=k.getAttributes();for(const X in lt)if(lt[X].location>=0){let at=rt[X];at===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(at=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(at=A.instanceColor));const vt={};vt.attribute=at,at&&at.data&&(vt.data=at.data),et[X]=vt,tt++}a.attributes=et,a.attributesNum=tt,a.index=q}function S(){const A=a.newAttributes;for(let O=0,k=A.length;O<k;O++)A[O]=0}function y(A){v(A,0)}function v(A,O){const k=a.newAttributes,q=a.enabledAttributes,et=a.attributeDivisors;k[A]=1,q[A]===0&&(s.enableVertexAttribArray(A),q[A]=1),et[A]!==O&&(s.vertexAttribDivisor(A,O),et[A]=O)}function E(){const A=a.newAttributes,O=a.enabledAttributes;for(let k=0,q=O.length;k<q;k++)O[k]!==A[k]&&(s.disableVertexAttribArray(k),O[k]=0)}function T(A,O,k,q,et,rt,tt){tt===!0?s.vertexAttribIPointer(A,O,k,et,rt):s.vertexAttribPointer(A,O,k,q,et,rt)}function w(A,O,k,q){S();const et=q.attributes,rt=k.getAttributes(),tt=O.defaultAttributeValues;for(const lt in rt){const X=rt[lt];if(X.location>=0){let Mt=et[lt];if(Mt===void 0&&(lt==="instanceMatrix"&&A.instanceMatrix&&(Mt=A.instanceMatrix),lt==="instanceColor"&&A.instanceColor&&(Mt=A.instanceColor)),Mt!==void 0){const at=Mt.normalized,vt=Mt.itemSize,Gt=t.get(Mt);if(Gt===void 0)continue;const Jt=Gt.buffer,Q=Gt.type,st=Gt.bytesPerElement,dt=Q===s.INT||Q===s.UNSIGNED_INT||Mt.gpuType===uc;if(Mt.isInterleavedBufferAttribute){const gt=Mt.data,Nt=gt.stride,Kt=Mt.offset;if(gt.isInstancedInterleavedBuffer){for(let te=0;te<X.locationSize;te++)v(X.location+te,gt.meshPerAttribute);A.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let te=0;te<X.locationSize;te++)y(X.location+te);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let te=0;te<X.locationSize;te++)T(X.location+te,vt/X.locationSize,Q,at,Nt*st,(Kt+vt/X.locationSize*te)*st,dt)}else{if(Mt.isInstancedBufferAttribute){for(let gt=0;gt<X.locationSize;gt++)v(X.location+gt,Mt.meshPerAttribute);A.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let gt=0;gt<X.locationSize;gt++)y(X.location+gt);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let gt=0;gt<X.locationSize;gt++)T(X.location+gt,vt/X.locationSize,Q,at,vt*st,vt/X.locationSize*gt*st,dt)}}else if(tt!==void 0){const at=tt[lt];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv(X.location,at);break;case 3:s.vertexAttrib3fv(X.location,at);break;case 4:s.vertexAttrib4fv(X.location,at);break;default:s.vertexAttrib1fv(X.location,at)}}}}E()}function B(){N();for(const A in i){const O=i[A];for(const k in O){const q=O[k];for(const et in q)m(q[et].object),delete q[et];delete O[k]}delete i[A]}}function I(A){if(i[A.id]===void 0)return;const O=i[A.id];for(const k in O){const q=O[k];for(const et in q)m(q[et].object),delete q[et];delete O[k]}delete i[A.id]}function U(A){for(const O in i){const k=i[O];if(k[A.id]===void 0)continue;const q=k[A.id];for(const et in q)m(q[et].object),delete q[et];delete k[A.id]}}function N(){R(),l=!0,a!==r&&(a=r,f(a.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:N,resetDefaultState:R,dispose:B,releaseStatesOfGeometry:I,releaseStatesOfProgram:U,initAttributes:S,enableAttribute:y,disableUnusedAttributes:E}}function B0(s,t,e){let i;function r(f){i=f}function a(f,m){s.drawArrays(i,f,m),e.update(m,i,1)}function l(f,m,p){p!==0&&(s.drawArraysInstanced(i,f,m,p),e.update(m,i,p))}function c(f,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,m,0,p);let g=0;for(let M=0;M<p;M++)g+=m[M];e.update(g,i,1)}function u(f,m,p,_){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let M=0;M<f.length;M++)l(f[M],m[M],_[M]);else{g.multiDrawArraysInstancedWEBGL(i,f,0,m,0,_,0,p);let M=0;for(let S=0;S<p;S++)M+=m[S]*_[S];e.update(M,i,1)}}this.setMode=r,this.render=a,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function k0(s,t,e,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");r=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(U){return!(U!==Vn&&i.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(U){const N=U===Mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==wi&&i.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==ni&&!N)}function u(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp";const m=u(f);m!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",m,"instead."),f=m);const p=e.logarithmicDepthBuffer===!0,_=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),B=M>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:c,precision:f,logarithmicDepthBuffer:p,reverseDepthBuffer:_,maxTextures:g,maxVertexTextures:M,maxTextureSize:S,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:w,vertexTextures:B,maxSamples:I}}function H0(s){const t=this;let e=null,i=0,r=!1,a=!1;const l=new ts,c=new ce,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(p,_){const g=p.length!==0||_||i!==0||r;return r=_,i=p.length,g},this.beginShadows=function(){a=!0,m(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,_){e=m(p,_,0)},this.setState=function(p,_,g){const M=p.clippingPlanes,S=p.clipIntersection,y=p.clipShadows,v=s.get(p);if(!r||M===null||M.length===0||a&&!y)a?m(null):f();else{const E=a?0:i,T=E*4;let w=v.clippingState||null;u.value=w,w=m(M,_,T,g);for(let B=0;B!==T;++B)w[B]=e[B];v.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function f(){u.value!==e&&(u.value=e,u.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function m(p,_,g,M){const S=p!==null?p.length:0;let y=null;if(S!==0){if(y=u.value,M!==!0||y===null){const v=g+S*4,E=_.matrixWorldInverse;c.getNormalMatrix(E),(y===null||y.length<v)&&(y=new Float32Array(v));for(let T=0,w=g;T!==S;++T,w+=4)l.copy(p[T]).applyMatrix4(E,c),l.normal.toArray(y,w),y[w+3]=l.constant}u.value=y,u.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,y}}function G0(s){let t=new WeakMap;function e(l,c){return c===Tl?l.mapping=Hs:c===bl&&(l.mapping=Gs),l}function i(l){if(l&&l.isTexture){const c=l.mapping;if(c===Tl||c===bl)if(t.has(l)){const u=t.get(l).texture;return e(u,l.mapping)}else{const u=l.image;if(u&&u.height>0){const f=new Qm(u.height);return f.fromEquirectangularTexture(s,l),t.set(l,f),l.addEventListener("dispose",r),e(f.texture,l.mapping)}else return null}}return l}function r(l){const c=l.target;c.removeEventListener("dispose",r);const u=t.get(c);u!==void 0&&(t.delete(c),u.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}class yc extends If{constructor(t=-1,e=1,i=1,r=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-t,l=i+t,c=r+e,u=r-e;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,l=a+f*this.view.width,c-=m*this.view.offsetY,u=c-m*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Us=4,Qh=[.125,.215,.35,.446,.526,.582],is=20,Qa=new yc,tu=new ie;let tl=null,el=0,nl=0,il=!1;const es=(1+Math.sqrt(5))/2,Ls=1/es,eu=[new H(-es,Ls,0),new H(es,Ls,0),new H(-Ls,0,es),new H(Ls,0,es),new H(0,es,-Ls),new H(0,es,Ls),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class nu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){tl=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,r,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tl,el,nl),this._renderer.xr.enabled=il,t.scissorTest=!1,bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tl=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Mi,format:Vn,colorSpace:qs,depthBuffer:!1},r=iu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V0(a)),this._blurMaterial=W0(a,t,e)}return r}_compileMaterial(t){const e=new z(this._lodPlanes[0],t);this._renderer.compile(e,Qa)}_sceneToCubeUV(t,e,i,r){const c=new Ln(90,1,e,i),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,p=m.autoClear,_=m.toneMapping;m.getClearColor(tu),m.toneMapping=Fi,m.autoClear=!1;const g=new ne({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),M=new z(new St,g);let S=!1;const y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,S=!0):(g.color.copy(tu),S=!0);for(let v=0;v<6;v++){const E=v%3;E===0?(c.up.set(0,u[v],0),c.lookAt(f[v],0,0)):E===1?(c.up.set(0,0,u[v]),c.lookAt(0,f[v],0)):(c.up.set(0,u[v],0),c.lookAt(0,0,f[v]));const T=this._cubeSize;bo(r,E*T,v>2?T:0,T,T),m.setRenderTarget(r),S&&m.render(M,c),m.render(t,c)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=_,m.autoClear=p,t.background=y}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Hs||t.mapping===Gs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=su());const a=r?this._cubemapMaterial:this._equirectMaterial,l=new z(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=t;const u=this._cubeSize;bo(e,0,0,3*u,2*u),i.setRenderTarget(e),i.render(l,Qa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=eu[(r-a-1)%eu.length];this._blur(t,a-1,a,l,c)}e.autoClear=i}_blur(t,e,i,r,a){const l=this._pingPongRenderTarget;this._halfBlur(t,l,e,i,r,"latitudinal",a),this._halfBlur(l,t,i,i,r,"longitudinal",a)}_halfBlur(t,e,i,r,a,l,c){const u=this._renderer,f=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,p=new z(this._lodPlanes[r],f),_=f.uniforms,g=this._sizeLods[i]-1,M=isFinite(a)?Math.PI/(2*g):2*Math.PI/(2*is-1),S=a/M,y=isFinite(a)?1+Math.floor(m*S):is;y>is&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${is}`);const v=[];let E=0;for(let U=0;U<is;++U){const N=U/S,R=Math.exp(-N*N/2);v.push(R),U===0?E+=R:U<y&&(E+=2*R)}for(let U=0;U<v.length;U++)v[U]=v[U]/E;_.envMap.value=t.texture,_.samples.value=y,_.weights.value=v,_.latitudinal.value=l==="latitudinal",c&&(_.poleAxis.value=c);const{_lodMax:T}=this;_.dTheta.value=M,_.mipInt.value=T-i;const w=this._sizeLods[r],B=3*w*(r>T-Us?r-T+Us:0),I=4*(this._cubeSize-w);bo(e,B,I,3*w,2*w),u.setRenderTarget(e),u.render(p,Qa)}}function V0(s){const t=[],e=[],i=[];let r=s;const a=s-Us+1+Qh.length;for(let l=0;l<a;l++){const c=Math.pow(2,r);e.push(c);let u=1/c;l>s-Us?u=Qh[l-s+Us-1]:l===0&&(u=0),i.push(u);const f=1/(c-2),m=-f,p=1+f,_=[m,m,p,m,p,p,m,m,p,p,m,p],g=6,M=6,S=3,y=2,v=1,E=new Float32Array(S*M*g),T=new Float32Array(y*M*g),w=new Float32Array(v*M*g);for(let I=0;I<g;I++){const U=I%3*2/3-1,N=I>2?0:-1,R=[U,N,0,U+2/3,N,0,U+2/3,N+1,0,U,N,0,U+2/3,N+1,0,U,N+1,0];E.set(R,S*M*I),T.set(_,y*M*I);const A=[I,I,I,I,I,I];w.set(A,v*M*I)}const B=new We;B.setAttribute("position",new bn(E,S)),B.setAttribute("uv",new bn(T,y)),B.setAttribute("faceIndex",new bn(w,v)),t.push(B),r>Us&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function iu(s,t,e){const i=new Zn(s,t,e);return i.texture.mapping=Ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bo(s,t,e,i,r){s.viewport.set(t,e,i,r),s.scissor.set(t,e,i,r)}function W0(s,t,e){const i=new Float32Array(is),r=new H(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function su(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function ru(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Mc(){return`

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
	`}function Z0(s){let t=new WeakMap,e=null;function i(c){if(c&&c.isTexture){const u=c.mapping,f=u===Tl||u===bl,m=u===Hs||u===Gs;if(f||m){let p=t.get(c);const _=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==_)return e===null&&(e=new nu(s)),p=f?e.fromEquirectangular(c,p):e.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{const g=c.image;return f&&g&&g.height>0||m&&g&&r(g)?(e===null&&(e=new nu(s)),p=f?e.fromEquirectangular(c):e.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",a),p.texture):null}}}return c}function r(c){let u=0;const f=6;for(let m=0;m<f;m++)c[m]!==void 0&&u++;return u===f}function a(c){const u=c.target;u.removeEventListener("dispose",a);const f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function l(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:l}}function X0(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&yr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function q0(s,t,e,i){const r={},a=new WeakMap;function l(p){const _=p.target;_.index!==null&&t.remove(_.index);for(const M in _.attributes)t.remove(_.attributes[M]);for(const M in _.morphAttributes){const S=_.morphAttributes[M];for(let y=0,v=S.length;y<v;y++)t.remove(S[y])}_.removeEventListener("dispose",l),delete r[_.id];const g=a.get(_);g&&(t.remove(g),a.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(p,_){return r[_.id]===!0||(_.addEventListener("dispose",l),r[_.id]=!0,e.memory.geometries++),_}function u(p){const _=p.attributes;for(const M in _)t.update(_[M],s.ARRAY_BUFFER);const g=p.morphAttributes;for(const M in g){const S=g[M];for(let y=0,v=S.length;y<v;y++)t.update(S[y],s.ARRAY_BUFFER)}}function f(p){const _=[],g=p.index,M=p.attributes.position;let S=0;if(g!==null){const E=g.array;S=g.version;for(let T=0,w=E.length;T<w;T+=3){const B=E[T+0],I=E[T+1],U=E[T+2];_.push(B,I,I,U,U,B)}}else if(M!==void 0){const E=M.array;S=M.version;for(let T=0,w=E.length/3-1;T<w;T+=3){const B=T+0,I=T+1,U=T+2;_.push(B,I,I,U,U,B)}}else return;const y=new(wf(_)?Rf:Pf)(_,1);y.version=S;const v=a.get(p);v&&t.remove(v),a.set(p,y)}function m(p){const _=a.get(p);if(_){const g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return a.get(p)}return{get:c,update:u,getWireframeAttribute:m}}function Y0(s,t,e){let i;function r(_){i=_}let a,l;function c(_){a=_.type,l=_.bytesPerElement}function u(_,g){s.drawElements(i,g,a,_*l),e.update(g,i,1)}function f(_,g,M){M!==0&&(s.drawElementsInstanced(i,g,a,_*l,M),e.update(g,i,M))}function m(_,g,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,a,_,0,M);let y=0;for(let v=0;v<M;v++)y+=g[v];e.update(y,i,1)}function p(_,g,M,S){if(M===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<_.length;v++)f(_[v]/l,g[v],S[v]);else{y.multiDrawElementsInstancedWEBGL(i,g,0,a,_,0,S,0,M);let v=0;for(let E=0;E<M;E++)v+=g[E]*S[E];e.update(v,i,1)}}this.setMode=r,this.setIndex=c,this.render=u,this.renderInstances=f,this.renderMultiDraw=m,this.renderMultiDrawInstances=p}function j0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,l,c){switch(e.calls++,l){case s.TRIANGLES:e.triangles+=c*(a/3);break;case s.LINES:e.lines+=c*(a/2);break;case s.LINE_STRIP:e.lines+=c*(a-1);break;case s.LINE_LOOP:e.lines+=c*a;break;case s.POINTS:e.points+=c*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function K0(s,t,e){const i=new WeakMap,r=new Ve;function a(l,c,u){const f=l.morphTargetInfluences,m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=m!==void 0?m.length:0;let _=i.get(c);if(_===void 0||_.count!==p){let A=function(){N.dispose(),i.delete(c),c.removeEventListener("dispose",A)};var g=A;_!==void 0&&_.texture.dispose();const M=c.morphAttributes.position!==void 0,S=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],E=c.morphAttributes.normal||[],T=c.morphAttributes.color||[];let w=0;M===!0&&(w=1),S===!0&&(w=2),y===!0&&(w=3);let B=c.attributes.position.count*w,I=1;B>t.maxTextureSize&&(I=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);const U=new Float32Array(B*I*4*p),N=new bf(U,B,I,p);N.type=ni,N.needsUpdate=!0;const R=w*4;for(let O=0;O<p;O++){const k=v[O],q=E[O],et=T[O],rt=B*I*4*O;for(let tt=0;tt<k.count;tt++){const lt=tt*R;M===!0&&(r.fromBufferAttribute(k,tt),U[rt+lt+0]=r.x,U[rt+lt+1]=r.y,U[rt+lt+2]=r.z,U[rt+lt+3]=0),S===!0&&(r.fromBufferAttribute(q,tt),U[rt+lt+4]=r.x,U[rt+lt+5]=r.y,U[rt+lt+6]=r.z,U[rt+lt+7]=0),y===!0&&(r.fromBufferAttribute(et,tt),U[rt+lt+8]=r.x,U[rt+lt+9]=r.y,U[rt+lt+10]=r.z,U[rt+lt+11]=et.itemSize===4?r.w:1)}}_={count:p,texture:N,size:new yt(B,I)},i.set(c,_),c.addEventListener("dispose",A)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",l.morphTexture,e);else{let M=0;for(let y=0;y<f.length;y++)M+=f[y];const S=c.morphTargetsRelative?1:1-M;u.getUniforms().setValue(s,"morphTargetBaseInfluence",S),u.getUniforms().setValue(s,"morphTargetInfluences",f)}u.getUniforms().setValue(s,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:a}}function J0(s,t,e,i){let r=new WeakMap;function a(u){const f=i.render.frame,m=u.geometry,p=t.get(u,m);if(r.get(p)!==f&&(t.update(p),r.set(p,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==f&&(e.update(u.instanceMatrix,s.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,s.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){const _=u.skeleton;r.get(_)!==f&&(_.update(),r.set(_,f))}return p}function l(){r=new WeakMap}function c(u){const f=u.target;f.removeEventListener("dispose",c),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}class Nf extends cn{constructor(t,e,i,r,a,l,c,u,f,m=zs){if(m!==zs&&m!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&m===zs&&(i=rs),i===void 0&&m===Ws&&(i=Vs),super(null,r,a,l,c,u,m,i,f),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=c!==void 0?c:ln,this.minFilter=u!==void 0?u:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Of=new cn,ou=new Nf(1,1),Ff=new bf,zf=new zm,Bf=new Df,au=[],lu=[],cu=new Float32Array(16),hu=new Float32Array(9),uu=new Float32Array(4);function Ks(s,t,e){const i=s[0];if(i<=0||i>0)return s;const r=t*e;let a=au[r];if(a===void 0&&(a=new Float32Array(r),au[r]=a),t!==0){i.toArray(a,0);for(let l=1,c=0;l!==t;++l)c+=e,s[l].toArray(a,c)}return a}function Je(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function $e(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Qo(s,t){let e=lu[t];e===void 0&&(e=new Int32Array(t),lu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function $0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;s.uniform2fv(this.addr,t),$e(e,t)}}function tv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;s.uniform3fv(this.addr,t),$e(e,t)}}function ev(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;s.uniform4fv(this.addr,t),$e(e,t)}}function nv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,i))return;uu.set(i),s.uniformMatrix2fv(this.addr,!1,uu),$e(e,i)}}function iv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,i))return;hu.set(i),s.uniformMatrix3fv(this.addr,!1,hu),$e(e,i)}}function sv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,i))return;cu.set(i),s.uniformMatrix4fv(this.addr,!1,cu),$e(e,i)}}function rv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ov(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;s.uniform2iv(this.addr,t),$e(e,t)}}function av(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;s.uniform3iv(this.addr,t),$e(e,t)}}function lv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;s.uniform4iv(this.addr,t),$e(e,t)}}function cv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function hv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;s.uniform2uiv(this.addr,t),$e(e,t)}}function uv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;s.uniform3uiv(this.addr,t),$e(e,t)}}function fv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;s.uniform4uiv(this.addr,t),$e(e,t)}}function dv(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let a;this.type===s.SAMPLER_2D_SHADOW?(ou.compareFunction=Sf,a=ou):a=Of,e.setTexture2D(t||a,r)}function pv(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||zf,r)}function mv(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Bf,r)}function _v(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Ff,r)}function gv(s){switch(s){case 5126:return $0;case 35664:return Q0;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return ov;case 35668:case 35672:return av;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return _v}}function vv(s,t){s.uniform1fv(this.addr,t)}function xv(s,t){const e=Ks(t,this.size,2);s.uniform2fv(this.addr,e)}function yv(s,t){const e=Ks(t,this.size,3);s.uniform3fv(this.addr,e)}function Mv(s,t){const e=Ks(t,this.size,4);s.uniform4fv(this.addr,e)}function Sv(s,t){const e=Ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function wv(s,t){const e=Ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Tv(s,t){const e=Ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function bv(s,t){s.uniform1iv(this.addr,t)}function Ev(s,t){s.uniform2iv(this.addr,t)}function Av(s,t){s.uniform3iv(this.addr,t)}function Cv(s,t){s.uniform4iv(this.addr,t)}function Pv(s,t){s.uniform1uiv(this.addr,t)}function Rv(s,t){s.uniform2uiv(this.addr,t)}function Lv(s,t){s.uniform3uiv(this.addr,t)}function Iv(s,t){s.uniform4uiv(this.addr,t)}function Dv(s,t,e){const i=this.cache,r=t.length,a=Qo(e,r);Je(i,a)||(s.uniform1iv(this.addr,a),$e(i,a));for(let l=0;l!==r;++l)e.setTexture2D(t[l]||Of,a[l])}function Uv(s,t,e){const i=this.cache,r=t.length,a=Qo(e,r);Je(i,a)||(s.uniform1iv(this.addr,a),$e(i,a));for(let l=0;l!==r;++l)e.setTexture3D(t[l]||zf,a[l])}function Nv(s,t,e){const i=this.cache,r=t.length,a=Qo(e,r);Je(i,a)||(s.uniform1iv(this.addr,a),$e(i,a));for(let l=0;l!==r;++l)e.setTextureCube(t[l]||Bf,a[l])}function Ov(s,t,e){const i=this.cache,r=t.length,a=Qo(e,r);Je(i,a)||(s.uniform1iv(this.addr,a),$e(i,a));for(let l=0;l!==r;++l)e.setTexture2DArray(t[l]||Ff,a[l])}function Fv(s){switch(s){case 5126:return vv;case 35664:return xv;case 35665:return yv;case 35666:return Mv;case 35674:return Sv;case 35675:return wv;case 35676:return Tv;case 5124:case 35670:return bv;case 35667:case 35671:return Ev;case 35668:case 35672:return Av;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Rv;case 36295:return Lv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Ov}}class zv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=gv(e.type)}}class Bv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}}class kv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let a=0,l=r.length;a!==l;++a){const c=r[a];c.setValue(t,e[c.id],i)}}}const sl=/(\w+)(\])?(\[|\.)?/g;function fu(s,t){s.seq.push(t),s.map[t.id]=t}function Hv(s,t,e){const i=s.name,r=i.length;for(sl.lastIndex=0;;){const a=sl.exec(i),l=sl.lastIndex;let c=a[1];const u=a[2]==="]",f=a[3];if(u&&(c=c|0),f===void 0||f==="["&&l+2===r){fu(e,f===void 0?new zv(c,s,t):new Bv(c,s,t));break}else{let p=e.map[c];p===void 0&&(p=new kv(c),fu(e,p)),e=p}}}class ko{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);Hv(a,l,this)}}setValue(t,e,i,r){const a=this.map[e];a!==void 0&&a.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let a=0,l=e.length;a!==l;++a){const c=e[a],u=i[c.id];u.needsUpdate!==!1&&c.setValue(t,u.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,a=t.length;r!==a;++r){const l=t[r];l.id in e&&i.push(l)}return i}}function du(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Gv=37297;let Vv=0;function Wv(s,t){const e=s.split(`
`),i=[],r=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let l=r;l<a;l++){const c=l+1;i.push(`${c===t?">":" "} ${c}: ${e[l]}`)}return i.join(`
`)}const pu=new ce;function Zv(s){xe._getMatrix(pu,xe.workingColorSpace,s);const t=`mat3( ${pu.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case $o:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function mu(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),r=s.getShaderInfoLog(t).trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Wv(s.getShaderSource(t),l)}else return r}function Xv(s,t){const e=Zv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qv(s,t){let e;switch(t){case Jp:e="Linear";break;case $p:e="Reinhard";break;case Qp:e="Cineon";break;case uf:e="ACESFilmic";break;case em:e="AgX";break;case nm:e="Neutral";break;case tm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Eo=new H;function Yv(){xe.getLuminanceCoefficients(Eo);const s=Eo.x.toFixed(4),t=Eo.y.toFixed(4),e=Eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function Kv(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jv(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=s.getActiveAttrib(t,r),l=a.name;let c=1;a.type===s.FLOAT_MAT2&&(c=2),a.type===s.FLOAT_MAT3&&(c=3),a.type===s.FLOAT_MAT4&&(c=4),e[l]={type:a.type,location:s.getAttribLocation(t,l),locationSize:c}}return e}function Mr(s){return s!==""}function _u(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $v=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(s){return s.replace($v,tx)}const Qv=new Map;function tx(s,t){let e=ue[t];if(e===void 0){const i=Qv.get(t);if(i!==void 0)e=ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}const ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(s){return s.replace(ex,nx)}function nx(s,t,e,i){let r="";for(let a=parseInt(t);a<parseInt(e);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function xu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function ix(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===cf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===hf?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function sx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Hs:case Gs:t="ENVMAP_TYPE_CUBE";break;case Ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Gs:t="ENVMAP_MODE_REFRACTION";break}return t}function ox(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case hc:t="ENVMAP_BLENDING_MULTIPLY";break;case jp:t="ENVMAP_BLENDING_MIX";break;case Kp:t="ENVMAP_BLENDING_ADD";break}return t}function ax(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function lx(s,t,e,i){const r=s.getContext(),a=e.defines;let l=e.vertexShader,c=e.fragmentShader;const u=ix(e),f=sx(e),m=rx(e),p=ox(e),_=ax(e),g=jv(e),M=Kv(a),S=r.createProgram();let y,v,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Mr).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Mr).join(`
`),v.length>0&&(v+=`
`)):(y=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+m:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),v=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMap?"#define "+p:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?ue.tonemapping_pars_fragment:"",e.toneMapping!==Fi?qv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Xv("linearToOutputTexel",e.outputColorSpace),Yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mr).join(`
`)),l=Ql(l),l=_u(l,e),l=gu(l,e),c=Ql(c),c=_u(c,e),c=gu(c,e),l=vu(l),c=vu(c),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,y=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const T=E+y+l,w=E+v+c,B=du(r,r.VERTEX_SHADER,T),I=du(r,r.FRAGMENT_SHADER,w);r.attachShader(S,B),r.attachShader(S,I),e.index0AttributeName!==void 0?r.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function U(O){if(s.debug.checkShaderErrors){const k=r.getProgramInfoLog(S).trim(),q=r.getShaderInfoLog(B).trim(),et=r.getShaderInfoLog(I).trim();let rt=!0,tt=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(rt=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,S,B,I);else{const lt=mu(r,B,"vertex"),X=mu(r,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+k+`
`+lt+`
`+X)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(q===""||et==="")&&(tt=!1);tt&&(O.diagnostics={runnable:rt,programLog:k,vertexShader:{log:q,prefix:y},fragmentShader:{log:et,prefix:v}})}r.deleteShader(B),r.deleteShader(I),N=new ko(r,S),R=Jv(r,S)}let N;this.getUniforms=function(){return N===void 0&&U(this),N};let R;this.getAttributes=function(){return R===void 0&&U(this),R};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(S,Gv)),A},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vv++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=B,this.fragmentShader=I,this}let cx=0;class hx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),a=this._getShaderStage(i),l=this._getShaderCacheForMaterial(t);return l.has(r)===!1&&(l.add(r),r.usedTimes++),l.has(a)===!1&&(l.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ux(t),e.set(t,i)),i}}class ux{constructor(t){this.id=cx++,this.code=t,this.usedTimes=0}}function fx(s,t,e,i,r,a,l){const c=new Af,u=new hx,f=new Set,m=[],p=r.logarithmicDepthBuffer,_=r.vertexTextures;let g=r.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(R){return f.add(R),R===0?"uv":`uv${R}`}function y(R,A,O,k,q){const et=k.fog,rt=q.geometry,tt=R.isMeshStandardMaterial?k.environment:null,lt=(R.isMeshStandardMaterial?e:t).get(R.envMap||tt),X=lt&&lt.mapping===Ko?lt.image.height:null,Mt=M[R.type];R.precision!==null&&(g=r.getMaxPrecision(R.precision),g!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",g,"instead."));const at=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,vt=at!==void 0?at.length:0;let Gt=0;rt.morphAttributes.position!==void 0&&(Gt=1),rt.morphAttributes.normal!==void 0&&(Gt=2),rt.morphAttributes.color!==void 0&&(Gt=3);let Jt,Q,st,dt;if(Mt){const Se=Qn[Mt];Jt=Se.vertexShader,Q=Se.fragmentShader}else Jt=R.vertexShader,Q=R.fragmentShader,u.update(R),st=u.getVertexShaderID(R),dt=u.getFragmentShaderID(R);const gt=s.getRenderTarget(),Nt=s.state.buffers.depth.getReversed(),Kt=q.isInstancedMesh===!0,te=q.isBatchedMesh===!0,we=!!R.map,ee=!!R.matcap,Te=!!lt,V=!!R.aoMap,Qe=!!R.lightMap,he=!!R.bumpMap,le=!!R.normalMap,kt=!!R.displacementMap,Me=!!R.emissiveMap,Ht=!!R.metalnessMap,D=!!R.roughnessMap,C=R.anisotropy>0,j=R.clearcoat>0,ot=R.dispersion>0,ht=R.iridescence>0,it=R.sheen>0,zt=R.transmission>0,bt=C&&!!R.anisotropyMap,Rt=j&&!!R.clearcoatMap,me=j&&!!R.clearcoatNormalMap,_t=j&&!!R.clearcoatRoughnessMap,It=ht&&!!R.iridescenceMap,Zt=ht&&!!R.iridescenceThicknessMap,Yt=it&&!!R.sheenColorMap,Lt=it&&!!R.sheenRoughnessMap,_e=!!R.specularMap,$t=!!R.specularColorMap,Ae=!!R.specularIntensityMap,G=zt&&!!R.transmissionMap,wt=zt&&!!R.thicknessMap,nt=!!R.gradientMap,ct=!!R.alphaMap,Ct=R.alphaTest>0,Et=!!R.alphaHash,se=!!R.extensions;let ze=Fi;R.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(ze=s.toneMapping);const tn={shaderID:Mt,shaderType:R.type,shaderName:R.name,vertexShader:Jt,fragmentShader:Q,defines:R.defines,customVertexShaderID:st,customFragmentShaderID:dt,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:g,batching:te,batchingColor:te&&q._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&q.instanceColor!==null,instancingMorph:Kt&&q.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:gt===null?s.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:qs,alphaToCoverage:!!R.alphaToCoverage,map:we,matcap:ee,envMap:Te,envMapMode:Te&&lt.mapping,envMapCubeUVHeight:X,aoMap:V,lightMap:Qe,bumpMap:he,normalMap:le,displacementMap:_&&kt,emissiveMap:Me,normalMapObjectSpace:le&&R.normalMapType===om,normalMapTangentSpace:le&&R.normalMapType===Jo,metalnessMap:Ht,roughnessMap:D,anisotropy:C,anisotropyMap:bt,clearcoat:j,clearcoatMap:Rt,clearcoatNormalMap:me,clearcoatRoughnessMap:_t,dispersion:ot,iridescence:ht,iridescenceMap:It,iridescenceThicknessMap:Zt,sheen:it,sheenColorMap:Yt,sheenRoughnessMap:Lt,specularMap:_e,specularColorMap:$t,specularIntensityMap:Ae,transmission:zt,transmissionMap:G,thicknessMap:wt,gradientMap:nt,opaque:R.transparent===!1&&R.blending===Fs&&R.alphaToCoverage===!1,alphaMap:ct,alphaTest:Ct,alphaHash:Et,combine:R.combine,mapUv:we&&S(R.map.channel),aoMapUv:V&&S(R.aoMap.channel),lightMapUv:Qe&&S(R.lightMap.channel),bumpMapUv:he&&S(R.bumpMap.channel),normalMapUv:le&&S(R.normalMap.channel),displacementMapUv:kt&&S(R.displacementMap.channel),emissiveMapUv:Me&&S(R.emissiveMap.channel),metalnessMapUv:Ht&&S(R.metalnessMap.channel),roughnessMapUv:D&&S(R.roughnessMap.channel),anisotropyMapUv:bt&&S(R.anisotropyMap.channel),clearcoatMapUv:Rt&&S(R.clearcoatMap.channel),clearcoatNormalMapUv:me&&S(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&S(R.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&S(R.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&S(R.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&S(R.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&S(R.sheenRoughnessMap.channel),specularMapUv:_e&&S(R.specularMap.channel),specularColorMapUv:$t&&S(R.specularColorMap.channel),specularIntensityMapUv:Ae&&S(R.specularIntensityMap.channel),transmissionMapUv:G&&S(R.transmissionMap.channel),thicknessMapUv:wt&&S(R.thicknessMap.channel),alphaMapUv:ct&&S(R.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(le||C),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!rt.attributes.uv&&(we||ct),fog:!!et,useFog:R.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Nt,skinning:q.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Gt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:ze,decodeVideoTexture:we&&R.map.isVideoTexture===!0&&xe.getTransfer(R.map.colorSpace)===Pe,decodeVideoTextureEmissive:Me&&R.emissiveMap.isVideoTexture===!0&&xe.getTransfer(R.emissiveMap.colorSpace)===Pe,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Ne,flipSided:R.side===dn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:se&&R.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&R.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return tn.vertexUv1s=f.has(1),tn.vertexUv2s=f.has(2),tn.vertexUv3s=f.has(3),f.clear(),tn}function v(R){const A=[];if(R.shaderID?A.push(R.shaderID):(A.push(R.customVertexShaderID),A.push(R.customFragmentShaderID)),R.defines!==void 0)for(const O in R.defines)A.push(O),A.push(R.defines[O]);return R.isRawShaderMaterial===!1&&(E(A,R),T(A,R),A.push(s.outputColorSpace)),A.push(R.customProgramCacheKey),A.join()}function E(R,A){R.push(A.precision),R.push(A.outputColorSpace),R.push(A.envMapMode),R.push(A.envMapCubeUVHeight),R.push(A.mapUv),R.push(A.alphaMapUv),R.push(A.lightMapUv),R.push(A.aoMapUv),R.push(A.bumpMapUv),R.push(A.normalMapUv),R.push(A.displacementMapUv),R.push(A.emissiveMapUv),R.push(A.metalnessMapUv),R.push(A.roughnessMapUv),R.push(A.anisotropyMapUv),R.push(A.clearcoatMapUv),R.push(A.clearcoatNormalMapUv),R.push(A.clearcoatRoughnessMapUv),R.push(A.iridescenceMapUv),R.push(A.iridescenceThicknessMapUv),R.push(A.sheenColorMapUv),R.push(A.sheenRoughnessMapUv),R.push(A.specularMapUv),R.push(A.specularColorMapUv),R.push(A.specularIntensityMapUv),R.push(A.transmissionMapUv),R.push(A.thicknessMapUv),R.push(A.combine),R.push(A.fogExp2),R.push(A.sizeAttenuation),R.push(A.morphTargetsCount),R.push(A.morphAttributeCount),R.push(A.numDirLights),R.push(A.numPointLights),R.push(A.numSpotLights),R.push(A.numSpotLightMaps),R.push(A.numHemiLights),R.push(A.numRectAreaLights),R.push(A.numDirLightShadows),R.push(A.numPointLightShadows),R.push(A.numSpotLightShadows),R.push(A.numSpotLightShadowsWithMaps),R.push(A.numLightProbes),R.push(A.shadowMapType),R.push(A.toneMapping),R.push(A.numClippingPlanes),R.push(A.numClipIntersection),R.push(A.depthPacking)}function T(R,A){c.disableAll(),A.supportsVertexTextures&&c.enable(0),A.instancing&&c.enable(1),A.instancingColor&&c.enable(2),A.instancingMorph&&c.enable(3),A.matcap&&c.enable(4),A.envMap&&c.enable(5),A.normalMapObjectSpace&&c.enable(6),A.normalMapTangentSpace&&c.enable(7),A.clearcoat&&c.enable(8),A.iridescence&&c.enable(9),A.alphaTest&&c.enable(10),A.vertexColors&&c.enable(11),A.vertexAlphas&&c.enable(12),A.vertexUv1s&&c.enable(13),A.vertexUv2s&&c.enable(14),A.vertexUv3s&&c.enable(15),A.vertexTangents&&c.enable(16),A.anisotropy&&c.enable(17),A.alphaHash&&c.enable(18),A.batching&&c.enable(19),A.dispersion&&c.enable(20),A.batchingColor&&c.enable(21),R.push(c.mask),c.disableAll(),A.fog&&c.enable(0),A.useFog&&c.enable(1),A.flatShading&&c.enable(2),A.logarithmicDepthBuffer&&c.enable(3),A.reverseDepthBuffer&&c.enable(4),A.skinning&&c.enable(5),A.morphTargets&&c.enable(6),A.morphNormals&&c.enable(7),A.morphColors&&c.enable(8),A.premultipliedAlpha&&c.enable(9),A.shadowMapEnabled&&c.enable(10),A.doubleSided&&c.enable(11),A.flipSided&&c.enable(12),A.useDepthPacking&&c.enable(13),A.dithering&&c.enable(14),A.transmission&&c.enable(15),A.sheen&&c.enable(16),A.opaque&&c.enable(17),A.pointsUvs&&c.enable(18),A.decodeVideoTexture&&c.enable(19),A.decodeVideoTextureEmissive&&c.enable(20),A.alphaToCoverage&&c.enable(21),R.push(c.mask)}function w(R){const A=M[R.type];let O;if(A){const k=Qn[A];O=Wo.clone(k.uniforms)}else O=R.uniforms;return O}function B(R,A){let O;for(let k=0,q=m.length;k<q;k++){const et=m[k];if(et.cacheKey===A){O=et,++O.usedTimes;break}}return O===void 0&&(O=new lx(s,A,R,a),m.push(O)),O}function I(R){if(--R.usedTimes===0){const A=m.indexOf(R);m[A]=m[m.length-1],m.pop(),R.destroy()}}function U(R){u.remove(R)}function N(){u.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:w,acquireProgram:B,releaseProgram:I,releaseShaderCache:U,programs:m,dispose:N}}function dx(){let s=new WeakMap;function t(l){return s.has(l)}function e(l){let c=s.get(l);return c===void 0&&(c={},s.set(l,c)),c}function i(l){s.delete(l)}function r(l,c,u){s.get(l)[c]=u}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:a}}function px(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function yu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Mu(){const s=[];let t=0;const e=[],i=[],r=[];function a(){t=0,e.length=0,i.length=0,r.length=0}function l(p,_,g,M,S,y){let v=s[t];return v===void 0?(v={id:p.id,object:p,geometry:_,material:g,groupOrder:M,renderOrder:p.renderOrder,z:S,group:y},s[t]=v):(v.id=p.id,v.object=p,v.geometry=_,v.material=g,v.groupOrder=M,v.renderOrder=p.renderOrder,v.z=S,v.group=y),t++,v}function c(p,_,g,M,S,y){const v=l(p,_,g,M,S,y);g.transmission>0?i.push(v):g.transparent===!0?r.push(v):e.push(v)}function u(p,_,g,M,S,y){const v=l(p,_,g,M,S,y);g.transmission>0?i.unshift(v):g.transparent===!0?r.unshift(v):e.unshift(v)}function f(p,_){e.length>1&&e.sort(p||px),i.length>1&&i.sort(_||yu),r.length>1&&r.sort(_||yu)}function m(){for(let p=t,_=s.length;p<_;p++){const g=s[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:r,init:a,push:c,unshift:u,finish:m,sort:f}}function mx(){let s=new WeakMap;function t(i,r){const a=s.get(i);let l;return a===void 0?(l=new Mu,s.set(i,[l])):r>=a.length?(l=new Mu,a.push(l)):l=a[r],l}function e(){s=new WeakMap}return{get:t,dispose:e}}function _x(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new ie};break;case"SpotLight":e={position:new H,direction:new H,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function gx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let vx=0;function xx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function yx(s){const t=new _x,e=gx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new H);const r=new H,a=new Ie,l=new Ie;function c(f){let m=0,p=0,_=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let g=0,M=0,S=0,y=0,v=0,E=0,T=0,w=0,B=0,I=0,U=0;f.sort(xx);for(let R=0,A=f.length;R<A;R++){const O=f[R],k=O.color,q=O.intensity,et=O.distance,rt=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)m+=k.r*q,p+=k.g*q,_+=k.b*q;else if(O.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(O.sh.coefficients[tt],q);U++}else if(O.isDirectionalLight){const tt=t.get(O);if(tt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const lt=O.shadow,X=e.get(O);X.shadowIntensity=lt.intensity,X.shadowBias=lt.bias,X.shadowNormalBias=lt.normalBias,X.shadowRadius=lt.radius,X.shadowMapSize=lt.mapSize,i.directionalShadow[g]=X,i.directionalShadowMap[g]=rt,i.directionalShadowMatrix[g]=O.shadow.matrix,E++}i.directional[g]=tt,g++}else if(O.isSpotLight){const tt=t.get(O);tt.position.setFromMatrixPosition(O.matrixWorld),tt.color.copy(k).multiplyScalar(q),tt.distance=et,tt.coneCos=Math.cos(O.angle),tt.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),tt.decay=O.decay,i.spot[S]=tt;const lt=O.shadow;if(O.map&&(i.spotLightMap[B]=O.map,B++,lt.updateMatrices(O),O.castShadow&&I++),i.spotLightMatrix[S]=lt.matrix,O.castShadow){const X=e.get(O);X.shadowIntensity=lt.intensity,X.shadowBias=lt.bias,X.shadowNormalBias=lt.normalBias,X.shadowRadius=lt.radius,X.shadowMapSize=lt.mapSize,i.spotShadow[S]=X,i.spotShadowMap[S]=rt,w++}S++}else if(O.isRectAreaLight){const tt=t.get(O);tt.color.copy(k).multiplyScalar(q),tt.halfWidth.set(O.width*.5,0,0),tt.halfHeight.set(0,O.height*.5,0),i.rectArea[y]=tt,y++}else if(O.isPointLight){const tt=t.get(O);if(tt.color.copy(O.color).multiplyScalar(O.intensity),tt.distance=O.distance,tt.decay=O.decay,O.castShadow){const lt=O.shadow,X=e.get(O);X.shadowIntensity=lt.intensity,X.shadowBias=lt.bias,X.shadowNormalBias=lt.normalBias,X.shadowRadius=lt.radius,X.shadowMapSize=lt.mapSize,X.shadowCameraNear=lt.camera.near,X.shadowCameraFar=lt.camera.far,i.pointShadow[M]=X,i.pointShadowMap[M]=rt,i.pointShadowMatrix[M]=O.shadow.matrix,T++}i.point[M]=tt,M++}else if(O.isHemisphereLight){const tt=t.get(O);tt.skyColor.copy(O.color).multiplyScalar(q),tt.groundColor.copy(O.groundColor).multiplyScalar(q),i.hemi[v]=tt,v++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=p,i.ambient[2]=_;const N=i.hash;(N.directionalLength!==g||N.pointLength!==M||N.spotLength!==S||N.rectAreaLength!==y||N.hemiLength!==v||N.numDirectionalShadows!==E||N.numPointShadows!==T||N.numSpotShadows!==w||N.numSpotMaps!==B||N.numLightProbes!==U)&&(i.directional.length=g,i.spot.length=S,i.rectArea.length=y,i.point.length=M,i.hemi.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=w+B-I,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=U,N.directionalLength=g,N.pointLength=M,N.spotLength=S,N.rectAreaLength=y,N.hemiLength=v,N.numDirectionalShadows=E,N.numPointShadows=T,N.numSpotShadows=w,N.numSpotMaps=B,N.numLightProbes=U,i.version=vx++)}function u(f,m){let p=0,_=0,g=0,M=0,S=0;const y=m.matrixWorldInverse;for(let v=0,E=f.length;v<E;v++){const T=f[v];if(T.isDirectionalLight){const w=i.directional[p];w.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(y),p++}else if(T.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(y),w.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(y),g++}else if(T.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(y),l.identity(),a.copy(T.matrixWorld),a.premultiply(y),l.extractRotation(a),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(l),w.halfHeight.applyMatrix4(l),M++}else if(T.isPointLight){const w=i.point[_];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(y),_++}else if(T.isHemisphereLight){const w=i.hemi[S];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(y),S++}}}return{setup:c,setupView:u,state:i}}function Su(s){const t=new yx(s),e=[],i=[];function r(m){f.camera=m,e.length=0,i.length=0}function a(m){e.push(m)}function l(m){i.push(m)}function c(){t.setup(e)}function u(m){t.setupView(e,m)}const f={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:l}}function Mx(s){let t=new WeakMap;function e(r,a=0){const l=t.get(r);let c;return l===void 0?(c=new Su(s),t.set(r,[c])):a>=l.length?(c=new Su(s),l.push(c)):c=l[a],c}function i(){t=new WeakMap}return{get:e,dispose:i}}class Sx extends ki{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wx extends ki{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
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
}`;function Ex(s,t,e){let i=new xc;const r=new yt,a=new yt,l=new Ve,c=new Sx({depthPacking:rm}),u=new wx,f={},m=e.maxTextureSize,p={[zi]:dn,[dn]:zi,[Ne]:Ne},_=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Tx,fragmentShader:bx}),g=_.clone();g.defines.HORIZONTAL_PASS=1;const M=new We;M.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new z(M,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cf;let v=this.type;this.render=function(I,U,N){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;const R=s.getRenderTarget(),A=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),k=s.state;k.setBlending(yi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const q=v!==gi&&this.type===gi,et=v===gi&&this.type!==gi;for(let rt=0,tt=I.length;rt<tt;rt++){const lt=I[rt],X=lt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const Mt=X.getFrameExtents();if(r.multiply(Mt),a.copy(X.mapSize),(r.x>m||r.y>m)&&(r.x>m&&(a.x=Math.floor(m/Mt.x),r.x=a.x*Mt.x,X.mapSize.x=a.x),r.y>m&&(a.y=Math.floor(m/Mt.y),r.y=a.y*Mt.y,X.mapSize.y=a.y)),X.map===null||q===!0||et===!0){const vt=this.type!==gi?{minFilter:ln,magFilter:ln}:{};X.map!==null&&X.map.dispose(),X.map=new Zn(r.x,r.y,vt),X.map.texture.name=lt.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const at=X.getViewportCount();for(let vt=0;vt<at;vt++){const Gt=X.getViewport(vt);l.set(a.x*Gt.x,a.y*Gt.y,a.x*Gt.z,a.y*Gt.w),k.viewport(l),X.updateMatrices(lt,vt),i=X.getFrustum(),w(U,N,X.camera,lt,this.type)}X.isPointLightShadow!==!0&&this.type===gi&&E(X,N),X.needsUpdate=!1}v=this.type,y.needsUpdate=!1,s.setRenderTarget(R,A,O)};function E(I,U){const N=t.update(S);_.defines.VSM_SAMPLES!==I.blurSamples&&(_.defines.VSM_SAMPLES=I.blurSamples,g.defines.VSM_SAMPLES=I.blurSamples,_.needsUpdate=!0,g.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Zn(r.x,r.y)),_.uniforms.shadow_pass.value=I.map.texture,_.uniforms.resolution.value=I.mapSize,_.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(U,null,N,_,S,null),g.uniforms.shadow_pass.value=I.mapPass.texture,g.uniforms.resolution.value=I.mapSize,g.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(U,null,N,g,S,null)}function T(I,U,N,R){let A=null;const O=N.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(O!==void 0)A=O;else if(A=N.isPointLight===!0?u:c,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const k=A.uuid,q=U.uuid;let et=f[k];et===void 0&&(et={},f[k]=et);let rt=et[q];rt===void 0&&(rt=A.clone(),et[q]=rt,U.addEventListener("dispose",B)),A=rt}if(A.visible=U.visible,A.wireframe=U.wireframe,R===gi?A.side=U.shadowSide!==null?U.shadowSide:U.side:A.side=U.shadowSide!==null?U.shadowSide:p[U.side],A.alphaMap=U.alphaMap,A.alphaTest=U.alphaTest,A.map=U.map,A.clipShadows=U.clipShadows,A.clippingPlanes=U.clippingPlanes,A.clipIntersection=U.clipIntersection,A.displacementMap=U.displacementMap,A.displacementScale=U.displacementScale,A.displacementBias=U.displacementBias,A.wireframeLinewidth=U.wireframeLinewidth,A.linewidth=U.linewidth,N.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const k=s.properties.get(A);k.light=N}return A}function w(I,U,N,R,A){if(I.visible===!1)return;if(I.layers.test(U.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&A===gi)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,I.matrixWorld);const q=t.update(I),et=I.material;if(Array.isArray(et)){const rt=q.groups;for(let tt=0,lt=rt.length;tt<lt;tt++){const X=rt[tt],Mt=et[X.materialIndex];if(Mt&&Mt.visible){const at=T(I,Mt,R,A);I.onBeforeShadow(s,I,U,N,q,at,X),s.renderBufferDirect(N,null,q,at,I,X),I.onAfterShadow(s,I,U,N,q,at,X)}}}else if(et.visible){const rt=T(I,et,R,A);I.onBeforeShadow(s,I,U,N,q,rt,null),s.renderBufferDirect(N,null,q,rt,I,null),I.onAfterShadow(s,I,U,N,q,rt,null)}}const k=I.children;for(let q=0,et=k.length;q<et;q++)w(k[q],U,N,R,A)}function B(I){I.target.removeEventListener("dispose",B);for(const N in f){const R=f[N],A=I.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}const Ax={[gl]:vl,[xl]:Sl,[yl]:wl,[ks]:Ml,[vl]:gl,[Sl]:xl,[wl]:yl,[Ml]:ks};function Cx(s,t){function e(){let G=!1;const wt=new Ve;let nt=null;const ct=new Ve(0,0,0,0);return{setMask:function(Ct){nt!==Ct&&!G&&(s.colorMask(Ct,Ct,Ct,Ct),nt=Ct)},setLocked:function(Ct){G=Ct},setClear:function(Ct,Et,se,ze,tn){tn===!0&&(Ct*=ze,Et*=ze,se*=ze),wt.set(Ct,Et,se,ze),ct.equals(wt)===!1&&(s.clearColor(Ct,Et,se,ze),ct.copy(wt))},reset:function(){G=!1,nt=null,ct.set(-1,0,0,0)}}}function i(){let G=!1,wt=!1,nt=null,ct=null,Ct=null;return{setReversed:function(Et){if(wt!==Et){const se=t.get("EXT_clip_control");wt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);const ze=Ct;Ct=null,this.setClear(ze)}wt=Et},getReversed:function(){return wt},setTest:function(Et){Et?gt(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(Et){nt!==Et&&!G&&(s.depthMask(Et),nt=Et)},setFunc:function(Et){if(wt&&(Et=Ax[Et]),ct!==Et){switch(Et){case gl:s.depthFunc(s.NEVER);break;case vl:s.depthFunc(s.ALWAYS);break;case xl:s.depthFunc(s.LESS);break;case ks:s.depthFunc(s.LEQUAL);break;case yl:s.depthFunc(s.EQUAL);break;case Ml:s.depthFunc(s.GEQUAL);break;case Sl:s.depthFunc(s.GREATER);break;case wl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=Et}},setLocked:function(Et){G=Et},setClear:function(Et){Ct!==Et&&(wt&&(Et=1-Et),s.clearDepth(Et),Ct=Et)},reset:function(){G=!1,nt=null,ct=null,Ct=null,wt=!1}}}function r(){let G=!1,wt=null,nt=null,ct=null,Ct=null,Et=null,se=null,ze=null,tn=null;return{setTest:function(Se){G||(Se?gt(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(Se){wt!==Se&&!G&&(s.stencilMask(Se),wt=Se)},setFunc:function(Se,pn,On){(nt!==Se||ct!==pn||Ct!==On)&&(s.stencilFunc(Se,pn,On),nt=Se,ct=pn,Ct=On)},setOp:function(Se,pn,On){(Et!==Se||se!==pn||ze!==On)&&(s.stencilOp(Se,pn,On),Et=Se,se=pn,ze=On)},setLocked:function(Se){G=Se},setClear:function(Se){tn!==Se&&(s.clearStencil(Se),tn=Se)},reset:function(){G=!1,wt=null,nt=null,ct=null,Ct=null,Et=null,se=null,ze=null,tn=null}}}const a=new e,l=new i,c=new r,u=new WeakMap,f=new WeakMap;let m={},p={},_=new WeakMap,g=[],M=null,S=!1,y=null,v=null,E=null,T=null,w=null,B=null,I=null,U=new ie(0,0,0),N=0,R=!1,A=null,O=null,k=null,q=null,et=null;const rt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,lt=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(X)[1]),tt=lt>=1):X.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),tt=lt>=2);let Mt=null,at={};const vt=s.getParameter(s.SCISSOR_BOX),Gt=s.getParameter(s.VIEWPORT),Jt=new Ve().fromArray(vt),Q=new Ve().fromArray(Gt);function st(G,wt,nt,ct){const Ct=new Uint8Array(4),Et=s.createTexture();s.bindTexture(G,Et),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let se=0;se<nt;se++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(wt,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(wt+se,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return Et}const dt={};dt[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),dt[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),dt[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),gt(s.DEPTH_TEST),l.setFunc(ks),he(!1),le(Eh),gt(s.CULL_FACE),V(yi);function gt(G){m[G]!==!0&&(s.enable(G),m[G]=!0)}function Nt(G){m[G]!==!1&&(s.disable(G),m[G]=!1)}function Kt(G,wt){return p[G]!==wt?(s.bindFramebuffer(G,wt),p[G]=wt,G===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=wt),G===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=wt),!0):!1}function te(G,wt){let nt=g,ct=!1;if(G){nt=_.get(wt),nt===void 0&&(nt=[],_.set(wt,nt));const Ct=G.textures;if(nt.length!==Ct.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,se=Ct.length;Et<se;Et++)nt[Et]=s.COLOR_ATTACHMENT0+Et;nt.length=Ct.length,ct=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,ct=!0);ct&&s.drawBuffers(nt)}function we(G){return M!==G?(s.useProgram(G),M=G,!0):!1}const ee={[ns]:s.FUNC_ADD,[Ip]:s.FUNC_SUBTRACT,[Dp]:s.FUNC_REVERSE_SUBTRACT};ee[Up]=s.MIN,ee[Np]=s.MAX;const Te={[Op]:s.ZERO,[Fp]:s.ONE,[zp]:s.SRC_COLOR,[ml]:s.SRC_ALPHA,[Wp]:s.SRC_ALPHA_SATURATE,[Gp]:s.DST_COLOR,[kp]:s.DST_ALPHA,[Bp]:s.ONE_MINUS_SRC_COLOR,[_l]:s.ONE_MINUS_SRC_ALPHA,[Vp]:s.ONE_MINUS_DST_COLOR,[Hp]:s.ONE_MINUS_DST_ALPHA,[Zp]:s.CONSTANT_COLOR,[Xp]:s.ONE_MINUS_CONSTANT_COLOR,[qp]:s.CONSTANT_ALPHA,[Yp]:s.ONE_MINUS_CONSTANT_ALPHA};function V(G,wt,nt,ct,Ct,Et,se,ze,tn,Se){if(G===yi){S===!0&&(Nt(s.BLEND),S=!1);return}if(S===!1&&(gt(s.BLEND),S=!0),G!==Lp){if(G!==y||Se!==R){if((v!==ns||w!==ns)&&(s.blendEquation(s.FUNC_ADD),v=ns,w=ns),Se)switch(G){case Fs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pl:s.blendFunc(s.ONE,s.ONE);break;case Ah:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ch:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ah:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ch:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}E=null,T=null,B=null,I=null,U.set(0,0,0),N=0,y=G,R=Se}return}Ct=Ct||wt,Et=Et||nt,se=se||ct,(wt!==v||Ct!==w)&&(s.blendEquationSeparate(ee[wt],ee[Ct]),v=wt,w=Ct),(nt!==E||ct!==T||Et!==B||se!==I)&&(s.blendFuncSeparate(Te[nt],Te[ct],Te[Et],Te[se]),E=nt,T=ct,B=Et,I=se),(ze.equals(U)===!1||tn!==N)&&(s.blendColor(ze.r,ze.g,ze.b,tn),U.copy(ze),N=tn),y=G,R=!1}function Qe(G,wt){G.side===Ne?Nt(s.CULL_FACE):gt(s.CULL_FACE);let nt=G.side===dn;wt&&(nt=!nt),he(nt),G.blending===Fs&&G.transparent===!1?V(yi):V(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),a.setMask(G.colorWrite);const ct=G.stencilWrite;c.setTest(ct),ct&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Me(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function he(G){A!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),A=G)}function le(G){G!==Pp?(gt(s.CULL_FACE),G!==O&&(G===Eh?s.cullFace(s.BACK):G===Rp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),O=G}function kt(G){G!==k&&(tt&&s.lineWidth(G),k=G)}function Me(G,wt,nt){G?(gt(s.POLYGON_OFFSET_FILL),(q!==wt||et!==nt)&&(s.polygonOffset(wt,nt),q=wt,et=nt)):Nt(s.POLYGON_OFFSET_FILL)}function Ht(G){G?gt(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function D(G){G===void 0&&(G=s.TEXTURE0+rt-1),Mt!==G&&(s.activeTexture(G),Mt=G)}function C(G,wt,nt){nt===void 0&&(Mt===null?nt=s.TEXTURE0+rt-1:nt=Mt);let ct=at[nt];ct===void 0&&(ct={type:void 0,texture:void 0},at[nt]=ct),(ct.type!==G||ct.texture!==wt)&&(Mt!==nt&&(s.activeTexture(nt),Mt=nt),s.bindTexture(G,wt||dt[G]),ct.type=G,ct.texture=wt)}function j(){const G=at[Mt];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ot(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function bt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Rt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Zt(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(G){Jt.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Jt.copy(G))}function Lt(G){Q.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),Q.copy(G))}function _e(G,wt){let nt=f.get(wt);nt===void 0&&(nt=new WeakMap,f.set(wt,nt));let ct=nt.get(G);ct===void 0&&(ct=s.getUniformBlockIndex(wt,G.name),nt.set(G,ct))}function $t(G,wt){const ct=f.get(wt).get(G);u.get(wt)!==ct&&(s.uniformBlockBinding(wt,ct,G.__bindingPointIndex),u.set(wt,ct))}function Ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),l.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},Mt=null,at={},p={},_=new WeakMap,g=[],M=null,S=!1,y=null,v=null,E=null,T=null,w=null,B=null,I=null,U=new ie(0,0,0),N=0,R=!1,A=null,O=null,k=null,q=null,et=null,Jt.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:gt,disable:Nt,bindFramebuffer:Kt,drawBuffers:te,useProgram:we,setBlending:V,setMaterial:Qe,setFlipSided:he,setCullFace:le,setLineWidth:kt,setPolygonOffset:Me,setScissorTest:Ht,activeTexture:D,bindTexture:C,unbindTexture:j,compressedTexImage2D:ot,compressedTexImage3D:ht,texImage2D:It,texImage3D:Zt,updateUBOMapping:_e,uniformBlockBinding:$t,texStorage2D:me,texStorage3D:_t,texSubImage2D:it,texSubImage3D:zt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Rt,scissor:Yt,viewport:Lt,reset:Ae}}function wu(s,t,e,i){const r=Px(i);switch(e){case _f:return s*t;case vf:return s*t;case xf:return s*t*2;case pc:return s*t/r.components*r.byteLength;case mc:return s*t/r.components*r.byteLength;case yf:return s*t*2/r.components*r.byteLength;case _c:return s*t*2/r.components*r.byteLength;case gf:return s*t*3/r.components*r.byteLength;case Vn:return s*t*4/r.components*r.byteLength;case gc:return s*t*4/r.components*r.byteLength;case No:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fo:case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Rl:return Math.max(s,16)*Math.max(t,8)/4;case Al:case Pl:return Math.max(s,8)*Math.max(t,8)/2;case Ll:case Il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Bo:case Yl:case jl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Mf:case Kl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Jl:case $l:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Px(s){switch(s){case wi:case df:return{byteLength:1,components:1};case Lr:case pf:case Mi:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case rs:case uc:case ni:return{byteLength:4,components:1};case mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Rx(s,t,e,i,r,a,l){const c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new yt,m=new WeakMap;let p;const _=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(D,C){return g?new OffscreenCanvas(D,C):Dr("canvas")}function S(D,C,j){let ot=1;const ht=Ht(D);if((ht.width>j||ht.height>j)&&(ot=j/Math.max(ht.width,ht.height)),ot<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const it=Math.floor(ot*ht.width),zt=Math.floor(ot*ht.height);p===void 0&&(p=M(it,zt));const bt=C?M(it,zt):p;return bt.width=it,bt.height=zt,bt.getContext("2d").drawImage(D,0,0,it,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+it+"x"+zt+")."),bt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),D;return D}function y(D){return D.generateMipmaps}function v(D){s.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(D,C,j,ot,ht=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let it=C;if(C===s.RED&&(j===s.FLOAT&&(it=s.R32F),j===s.HALF_FLOAT&&(it=s.R16F),j===s.UNSIGNED_BYTE&&(it=s.R8)),C===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(it=s.R8UI),j===s.UNSIGNED_SHORT&&(it=s.R16UI),j===s.UNSIGNED_INT&&(it=s.R32UI),j===s.BYTE&&(it=s.R8I),j===s.SHORT&&(it=s.R16I),j===s.INT&&(it=s.R32I)),C===s.RG&&(j===s.FLOAT&&(it=s.RG32F),j===s.HALF_FLOAT&&(it=s.RG16F),j===s.UNSIGNED_BYTE&&(it=s.RG8)),C===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(it=s.RG8UI),j===s.UNSIGNED_SHORT&&(it=s.RG16UI),j===s.UNSIGNED_INT&&(it=s.RG32UI),j===s.BYTE&&(it=s.RG8I),j===s.SHORT&&(it=s.RG16I),j===s.INT&&(it=s.RG32I)),C===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(it=s.RGB8UI),j===s.UNSIGNED_SHORT&&(it=s.RGB16UI),j===s.UNSIGNED_INT&&(it=s.RGB32UI),j===s.BYTE&&(it=s.RGB8I),j===s.SHORT&&(it=s.RGB16I),j===s.INT&&(it=s.RGB32I)),C===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),j===s.UNSIGNED_INT&&(it=s.RGBA32UI),j===s.BYTE&&(it=s.RGBA8I),j===s.SHORT&&(it=s.RGBA16I),j===s.INT&&(it=s.RGBA32I)),C===s.RGB&&j===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),C===s.RGBA){const zt=ht?$o:xe.getTransfer(ot);j===s.FLOAT&&(it=s.RGBA32F),j===s.HALF_FLOAT&&(it=s.RGBA16F),j===s.UNSIGNED_BYTE&&(it=zt===Pe?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function w(D,C){let j;return D?C===null||C===rs||C===Vs?j=s.DEPTH24_STENCIL8:C===ni?j=s.DEPTH32F_STENCIL8:C===Lr&&(j=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===rs||C===Vs?j=s.DEPTH_COMPONENT24:C===ni?j=s.DEPTH_COMPONENT32F:C===Lr&&(j=s.DEPTH_COMPONENT16),j}function B(D,C){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==ln&&D.minFilter!==ei?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function I(D){const C=D.target;C.removeEventListener("dispose",I),N(C),C.isVideoTexture&&m.delete(C)}function U(D){const C=D.target;C.removeEventListener("dispose",U),A(C)}function N(D){const C=i.get(D);if(C.__webglInit===void 0)return;const j=D.source,ot=_.get(j);if(ot){const ht=ot[C.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&R(D),Object.keys(ot).length===0&&_.delete(j)}i.remove(D)}function R(D){const C=i.get(D);s.deleteTexture(C.__webglTexture);const j=D.source,ot=_.get(j);delete ot[C.__cacheKey],l.memory.textures--}function A(D){const C=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(C.__webglFramebuffer[ot]))for(let ht=0;ht<C.__webglFramebuffer[ot].length;ht++)s.deleteFramebuffer(C.__webglFramebuffer[ot][ht]);else s.deleteFramebuffer(C.__webglFramebuffer[ot]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ot])}else{if(Array.isArray(C.__webglFramebuffer))for(let ot=0;ot<C.__webglFramebuffer.length;ot++)s.deleteFramebuffer(C.__webglFramebuffer[ot]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ot=0;ot<C.__webglColorRenderbuffer.length;ot++)C.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ot]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const j=D.textures;for(let ot=0,ht=j.length;ot<ht;ot++){const it=i.get(j[ot]);it.__webglTexture&&(s.deleteTexture(it.__webglTexture),l.memory.textures--),i.remove(j[ot])}i.remove(D)}let O=0;function k(){O=0}function q(){const D=O;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),O+=1,D}function et(D){const C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function rt(D,C){const j=i.get(D);if(D.isVideoTexture&&kt(D),D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){const ot=D.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(j,D,C);return}}e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+C)}function tt(D,C){const j=i.get(D);if(D.version>0&&j.__version!==D.version){Q(j,D,C);return}e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+C)}function lt(D,C){const j=i.get(D);if(D.version>0&&j.__version!==D.version){Q(j,D,C);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+C)}function X(D,C){const j=i.get(D);if(D.version>0&&j.__version!==D.version){st(j,D,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+C)}const Mt={[qn]:s.REPEAT,[ti]:s.CLAMP_TO_EDGE,[El]:s.MIRRORED_REPEAT},at={[ln]:s.NEAREST,[im]:s.NEAREST_MIPMAP_NEAREST,[so]:s.NEAREST_MIPMAP_LINEAR,[ei]:s.LINEAR,[Ia]:s.LINEAR_MIPMAP_NEAREST,[ss]:s.LINEAR_MIPMAP_LINEAR},vt={[am]:s.NEVER,[dm]:s.ALWAYS,[lm]:s.LESS,[Sf]:s.LEQUAL,[cm]:s.EQUAL,[fm]:s.GEQUAL,[hm]:s.GREATER,[um]:s.NOTEQUAL};function Gt(D,C){if(C.type===ni&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===ei||C.magFilter===Ia||C.magFilter===so||C.magFilter===ss||C.minFilter===ei||C.minFilter===Ia||C.minFilter===so||C.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,Mt[C.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Mt[C.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Mt[C.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,at[C.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,at[C.minFilter]),C.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,vt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ln||C.minFilter!==so&&C.minFilter!==ss||C.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Jt(D,C){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",I));const ot=C.source;let ht=_.get(ot);ht===void 0&&(ht={},_.set(ot,ht));const it=et(C);if(it!==D.__cacheKey){ht[it]===void 0&&(ht[it]={texture:s.createTexture(),usedTimes:0},l.memory.textures++,j=!0),ht[it].usedTimes++;const zt=ht[D.__cacheKey];zt!==void 0&&(ht[D.__cacheKey].usedTimes--,zt.usedTimes===0&&R(C)),D.__cacheKey=it,D.__webglTexture=ht[it].texture}return j}function Q(D,C,j){let ot=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ot=s.TEXTURE_3D);const ht=Jt(D,C),it=C.source;e.bindTexture(ot,D.__webglTexture,s.TEXTURE0+j);const zt=i.get(it);if(it.version!==zt.__version||ht===!0){e.activeTexture(s.TEXTURE0+j);const bt=xe.getPrimaries(xe.workingColorSpace),Rt=C.colorSpace===Ni?null:xe.getPrimaries(C.colorSpace),me=C.colorSpace===Ni||bt===Rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let _t=S(C.image,!1,r.maxTextureSize);_t=Me(C,_t);const It=a.convert(C.format,C.colorSpace),Zt=a.convert(C.type);let Yt=T(C.internalFormat,It,Zt,C.colorSpace,C.isVideoTexture);Gt(ot,C);let Lt;const _e=C.mipmaps,$t=C.isVideoTexture!==!0,Ae=zt.__version===void 0||ht===!0,G=it.dataReady,wt=B(C,_t);if(C.isDepthTexture)Yt=w(C.format===Ws,C.type),Ae&&($t?e.texStorage2D(s.TEXTURE_2D,1,Yt,_t.width,_t.height):e.texImage2D(s.TEXTURE_2D,0,Yt,_t.width,_t.height,0,It,Zt,null));else if(C.isDataTexture)if(_e.length>0){$t&&Ae&&e.texStorage2D(s.TEXTURE_2D,wt,Yt,_e[0].width,_e[0].height);for(let nt=0,ct=_e.length;nt<ct;nt++)Lt=_e[nt],$t?G&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Lt.width,Lt.height,It,Zt,Lt.data):e.texImage2D(s.TEXTURE_2D,nt,Yt,Lt.width,Lt.height,0,It,Zt,Lt.data);C.generateMipmaps=!1}else $t?(Ae&&e.texStorage2D(s.TEXTURE_2D,wt,Yt,_t.width,_t.height),G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t.width,_t.height,It,Zt,_t.data)):e.texImage2D(s.TEXTURE_2D,0,Yt,_t.width,_t.height,0,It,Zt,_t.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){$t&&Ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,wt,Yt,_e[0].width,_e[0].height,_t.depth);for(let nt=0,ct=_e.length;nt<ct;nt++)if(Lt=_e[nt],C.format!==Vn)if(It!==null)if($t){if(G)if(C.layerUpdates.size>0){const Ct=wu(Lt.width,Lt.height,C.format,C.type);for(const Et of C.layerUpdates){const se=Lt.data.subarray(Et*Ct/Lt.data.BYTES_PER_ELEMENT,(Et+1)*Ct/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,Et,Lt.width,Lt.height,1,It,se)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,Lt.width,Lt.height,_t.depth,It,Lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,Yt,Lt.width,Lt.height,_t.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?G&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,Lt.width,Lt.height,_t.depth,It,Zt,Lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,Yt,Lt.width,Lt.height,_t.depth,0,It,Zt,Lt.data)}else{$t&&Ae&&e.texStorage2D(s.TEXTURE_2D,wt,Yt,_e[0].width,_e[0].height);for(let nt=0,ct=_e.length;nt<ct;nt++)Lt=_e[nt],C.format!==Vn?It!==null?$t?G&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,Lt.width,Lt.height,It,Lt.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,Yt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?G&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Lt.width,Lt.height,It,Zt,Lt.data):e.texImage2D(s.TEXTURE_2D,nt,Yt,Lt.width,Lt.height,0,It,Zt,Lt.data)}else if(C.isDataArrayTexture)if($t){if(Ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,wt,Yt,_t.width,_t.height,_t.depth),G)if(C.layerUpdates.size>0){const nt=wu(_t.width,_t.height,C.format,C.type);for(const ct of C.layerUpdates){const Ct=_t.data.subarray(ct*nt/_t.data.BYTES_PER_ELEMENT,(ct+1)*nt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ct,_t.width,_t.height,1,It,Zt,Ct)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,It,Zt,_t.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Yt,_t.width,_t.height,_t.depth,0,It,Zt,_t.data);else if(C.isData3DTexture)$t?(Ae&&e.texStorage3D(s.TEXTURE_3D,wt,Yt,_t.width,_t.height,_t.depth),G&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,It,Zt,_t.data)):e.texImage3D(s.TEXTURE_3D,0,Yt,_t.width,_t.height,_t.depth,0,It,Zt,_t.data);else if(C.isFramebufferTexture){if(Ae)if($t)e.texStorage2D(s.TEXTURE_2D,wt,Yt,_t.width,_t.height);else{let nt=_t.width,ct=_t.height;for(let Ct=0;Ct<wt;Ct++)e.texImage2D(s.TEXTURE_2D,Ct,Yt,nt,ct,0,It,Zt,null),nt>>=1,ct>>=1}}else if(_e.length>0){if($t&&Ae){const nt=Ht(_e[0]);e.texStorage2D(s.TEXTURE_2D,wt,Yt,nt.width,nt.height)}for(let nt=0,ct=_e.length;nt<ct;nt++)Lt=_e[nt],$t?G&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,It,Zt,Lt):e.texImage2D(s.TEXTURE_2D,nt,Yt,It,Zt,Lt);C.generateMipmaps=!1}else if($t){if(Ae){const nt=Ht(_t);e.texStorage2D(s.TEXTURE_2D,wt,Yt,nt.width,nt.height)}G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,It,Zt,_t)}else e.texImage2D(s.TEXTURE_2D,0,Yt,It,Zt,_t);y(C)&&v(ot),zt.__version=it.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function st(D,C,j){if(C.image.length!==6)return;const ot=Jt(D,C),ht=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+j);const it=i.get(ht);if(ht.version!==it.__version||ot===!0){e.activeTexture(s.TEXTURE0+j);const zt=xe.getPrimaries(xe.workingColorSpace),bt=C.colorSpace===Ni?null:xe.getPrimaries(C.colorSpace),Rt=C.colorSpace===Ni||zt===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const me=C.isCompressedTexture||C.image[0].isCompressedTexture,_t=C.image[0]&&C.image[0].isDataTexture,It=[];for(let ct=0;ct<6;ct++)!me&&!_t?It[ct]=S(C.image[ct],!0,r.maxCubemapSize):It[ct]=_t?C.image[ct].image:C.image[ct],It[ct]=Me(C,It[ct]);const Zt=It[0],Yt=a.convert(C.format,C.colorSpace),Lt=a.convert(C.type),_e=T(C.internalFormat,Yt,Lt,C.colorSpace),$t=C.isVideoTexture!==!0,Ae=it.__version===void 0||ot===!0,G=ht.dataReady;let wt=B(C,Zt);Gt(s.TEXTURE_CUBE_MAP,C);let nt;if(me){$t&&Ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,wt,_e,Zt.width,Zt.height);for(let ct=0;ct<6;ct++){nt=It[ct].mipmaps;for(let Ct=0;Ct<nt.length;Ct++){const Et=nt[Ct];C.format!==Vn?Yt!==null?$t?G&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct,0,0,Et.width,Et.height,Yt,Et.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct,_e,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct,0,0,Et.width,Et.height,Yt,Lt,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct,_e,Et.width,Et.height,0,Yt,Lt,Et.data)}}}else{if(nt=C.mipmaps,$t&&Ae){nt.length>0&&wt++;const ct=Ht(It[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,wt,_e,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(_t){$t?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,It[ct].width,It[ct].height,Yt,Lt,It[ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,_e,It[ct].width,It[ct].height,0,Yt,Lt,It[ct].data);for(let Ct=0;Ct<nt.length;Ct++){const se=nt[Ct].image[ct].image;$t?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct+1,0,0,se.width,se.height,Yt,Lt,se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct+1,_e,se.width,se.height,0,Yt,Lt,se.data)}}else{$t?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Yt,Lt,It[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,_e,Yt,Lt,It[ct]);for(let Ct=0;Ct<nt.length;Ct++){const Et=nt[Ct];$t?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct+1,0,0,Yt,Lt,Et.image[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct+1,_e,Yt,Lt,Et.image[ct])}}}y(C)&&v(s.TEXTURE_CUBE_MAP),it.__version=ht.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function dt(D,C,j,ot,ht,it){const zt=a.convert(j.format,j.colorSpace),bt=a.convert(j.type),Rt=T(j.internalFormat,zt,bt,j.colorSpace),me=i.get(C),_t=i.get(j);if(_t.__renderTarget=C,!me.__hasExternalTextures){const It=Math.max(1,C.width>>it),Zt=Math.max(1,C.height>>it);ht===s.TEXTURE_3D||ht===s.TEXTURE_2D_ARRAY?e.texImage3D(ht,it,Rt,It,Zt,C.depth,0,zt,bt,null):e.texImage2D(ht,it,Rt,It,Zt,0,zt,bt,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),le(C)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,ht,_t.__webglTexture,0,he(C)):(ht===s.TEXTURE_2D||ht>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,ht,_t.__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function gt(D,C,j){if(s.bindRenderbuffer(s.RENDERBUFFER,D),C.depthBuffer){const ot=C.depthTexture,ht=ot&&ot.isDepthTexture?ot.type:null,it=w(C.stencilBuffer,ht),zt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=he(C);le(C)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,bt,it,C.width,C.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,bt,it,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,it,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,zt,s.RENDERBUFFER,D)}else{const ot=C.textures;for(let ht=0;ht<ot.length;ht++){const it=ot[ht],zt=a.convert(it.format,it.colorSpace),bt=a.convert(it.type),Rt=T(it.internalFormat,zt,bt,it.colorSpace),me=he(C);j&&le(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,Rt,C.width,C.height):le(C)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,Rt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Rt,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ot=i.get(C.depthTexture);ot.__renderTarget=C,(!ot.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),rt(C.depthTexture,0);const ht=ot.__webglTexture,it=he(C);if(C.depthTexture.format===zs)le(C)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ht,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ht,0);else if(C.depthTexture.format===Ws)le(C)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ht,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Kt(D){const C=i.get(D),j=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){const ot=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ot){const ht=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ot.removeEventListener("dispose",ht)};ot.addEventListener("dispose",ht),C.__depthDisposeCallback=ht}C.__boundDepthTexture=ot}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Nt(C.__webglFramebuffer,D)}else if(j){C.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[ot]),C.__webglDepthbuffer[ot]===void 0)C.__webglDepthbuffer[ot]=s.createRenderbuffer(),gt(C.__webglDepthbuffer[ot],D,!1);else{const ht=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=C.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,it)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),gt(C.__webglDepthbuffer,D,!1);else{const ot=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function te(D,C,j){const ot=i.get(D);C!==void 0&&dt(ot.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Kt(D)}function we(D){const C=D.texture,j=i.get(D),ot=i.get(C);D.addEventListener("dispose",U);const ht=D.textures,it=D.isWebGLCubeRenderTarget===!0,zt=ht.length>1;if(zt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=C.version,l.memory.textures++),it){j.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer[bt]=[];for(let Rt=0;Rt<C.mipmaps.length;Rt++)j.__webglFramebuffer[bt][Rt]=s.createFramebuffer()}else j.__webglFramebuffer[bt]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer=[];for(let bt=0;bt<C.mipmaps.length;bt++)j.__webglFramebuffer[bt]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(zt)for(let bt=0,Rt=ht.length;bt<Rt;bt++){const me=i.get(ht[bt]);me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture(),l.memory.textures++)}if(D.samples>0&&le(D)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let bt=0;bt<ht.length;bt++){const Rt=ht[bt];j.__webglColorRenderbuffer[bt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[bt]);const me=a.convert(Rt.format,Rt.colorSpace),_t=a.convert(Rt.type),It=T(Rt.internalFormat,me,_t,Rt.colorSpace,D.isXRRenderTarget===!0),Zt=he(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,It,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,j.__webglColorRenderbuffer[bt])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),gt(j.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),Gt(s.TEXTURE_CUBE_MAP,C);for(let bt=0;bt<6;bt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Rt=0;Rt<C.mipmaps.length;Rt++)dt(j.__webglFramebuffer[bt][Rt],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Rt);else dt(j.__webglFramebuffer[bt],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);y(C)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let bt=0,Rt=ht.length;bt<Rt;bt++){const me=ht[bt],_t=i.get(me);e.bindTexture(s.TEXTURE_2D,_t.__webglTexture),Gt(s.TEXTURE_2D,me),dt(j.__webglFramebuffer,D,me,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,0),y(me)&&v(s.TEXTURE_2D)}e.unbindTexture()}else{let bt=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(bt=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(bt,ot.__webglTexture),Gt(bt,C),C.mipmaps&&C.mipmaps.length>0)for(let Rt=0;Rt<C.mipmaps.length;Rt++)dt(j.__webglFramebuffer[Rt],D,C,s.COLOR_ATTACHMENT0,bt,Rt);else dt(j.__webglFramebuffer,D,C,s.COLOR_ATTACHMENT0,bt,0);y(C)&&v(bt),e.unbindTexture()}D.depthBuffer&&Kt(D)}function ee(D){const C=D.textures;for(let j=0,ot=C.length;j<ot;j++){const ht=C[j];if(y(ht)){const it=E(D),zt=i.get(ht).__webglTexture;e.bindTexture(it,zt),v(it),e.unbindTexture()}}}const Te=[],V=[];function Qe(D){if(D.samples>0){if(le(D)===!1){const C=D.textures,j=D.width,ot=D.height;let ht=s.COLOR_BUFFER_BIT;const it=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,zt=i.get(D),bt=C.length>1;if(bt)for(let Rt=0;Rt<C.length;Rt++)e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Rt=0;Rt<C.length;Rt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ht|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ht|=s.STENCIL_BUFFER_BIT)),bt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,zt.__webglColorRenderbuffer[Rt]);const me=i.get(C[Rt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,me,0)}s.blitFramebuffer(0,0,j,ot,0,0,j,ot,ht,s.NEAREST),u===!0&&(Te.length=0,V.length=0,Te.push(s.COLOR_ATTACHMENT0+Rt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Te.push(it),V.push(it),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),bt)for(let Rt=0;Rt<C.length;Rt++){e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,zt.__webglColorRenderbuffer[Rt]);const me=i.get(C[Rt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,me,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&u){const C=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function he(D){return Math.min(r.maxSamples,D.samples)}function le(D){const C=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function kt(D){const C=l.render.frame;m.get(D)!==C&&(m.set(D,C),D.update())}function Me(D,C){const j=D.colorSpace,ot=D.format,ht=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==qs&&j!==Ni&&(xe.getTransfer(j)===Pe?(ot!==Vn||ht!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),C}function Ht(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(f.width=D.displayWidth,f.height=D.displayHeight):(f.width=D.width,f.height=D.height),f}this.allocateTextureUnit=q,this.resetTextureUnits=k,this.setTexture2D=rt,this.setTexture2DArray=tt,this.setTexture3D=lt,this.setTextureCube=X,this.rebindTextures=te,this.setupRenderTarget=we,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=le}function Lx(s,t){function e(i,r=Ni){let a;const l=xe.getTransfer(r);if(i===wi)return s.UNSIGNED_BYTE;if(i===fc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===dc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===mf)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===df)return s.BYTE;if(i===pf)return s.SHORT;if(i===Lr)return s.UNSIGNED_SHORT;if(i===uc)return s.INT;if(i===rs)return s.UNSIGNED_INT;if(i===ni)return s.FLOAT;if(i===Mi)return s.HALF_FLOAT;if(i===_f)return s.ALPHA;if(i===gf)return s.RGB;if(i===Vn)return s.RGBA;if(i===vf)return s.LUMINANCE;if(i===xf)return s.LUMINANCE_ALPHA;if(i===zs)return s.DEPTH_COMPONENT;if(i===Ws)return s.DEPTH_STENCIL;if(i===pc)return s.RED;if(i===mc)return s.RED_INTEGER;if(i===yf)return s.RG;if(i===_c)return s.RG_INTEGER;if(i===gc)return s.RGBA_INTEGER;if(i===No||i===Oo||i===Fo||i===zo)if(l===Pe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===No)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===No)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===Cl||i===Pl||i===Rl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Al)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Il||i===Dl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ll||i===Il)return l===Pe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Dl)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ul||i===Nl||i===Ol||i===Fl||i===zl||i===Bl||i===kl||i===Hl||i===Gl||i===Vl||i===Wl||i===Zl||i===Xl||i===ql)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ul)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nl)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fl)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kl)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hl)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vl)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ql)return l===Pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bo||i===Yl||i===jl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Bo)return l===Pe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mf||i===Kl||i===Jl||i===$l)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Bo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Kl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$l)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class Ix extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ye extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dx={type:"move"};class rl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,a=null,l=null;const c=this._targetRay,u=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){l=!0;for(const S of t.hand.values()){const y=e.getJointPose(S,i),v=this._getHandJoint(f,S);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const m=f.joints["index-finger-tip"],p=f.joints["thumb-tip"],_=m.position.distanceTo(p.position),g=.02,M=.005;f.inputState.pinching&&_>g+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&_<=g-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1));c!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Dx)))}return c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ye;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nx=`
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

}`;class Ox{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const r=new cn,a=t.properties.get(r);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Tn({vertexShader:Ux,fragmentShader:Nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new z(new Fe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fx extends Ys{constructor(t,e){super();const i=this;let r=null,a=1,l=null,c="local-floor",u=1,f=null,m=null,p=null,_=null,g=null,M=null;const S=new Ox,y=e.getContextAttributes();let v=null,E=null;const T=[],w=[],B=new yt;let I=null;const U=new Ln;U.viewport=new Ve;const N=new Ln;N.viewport=new Ve;const R=[U,N],A=new Ix;let O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let st=T[Q];return st===void 0&&(st=new rl,T[Q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Q){let st=T[Q];return st===void 0&&(st=new rl,T[Q]=st),st.getGripSpace()},this.getHand=function(Q){let st=T[Q];return st===void 0&&(st=new rl,T[Q]=st),st.getHandSpace()};function q(Q){const st=w.indexOf(Q.inputSource);if(st===-1)return;const dt=T[st];dt!==void 0&&(dt.update(Q.inputSource,Q.frame,f||l),dt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function et(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",et),r.removeEventListener("inputsourceschange",rt);for(let Q=0;Q<T.length;Q++){const st=w[Q];st!==null&&(w[Q]=null,T[Q].disconnect(st))}O=null,k=null,S.reset(),t.setRenderTarget(v),g=null,_=null,p=null,r=null,E=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){c=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(Q){f=Q},this.getBaseLayer=function(){return _!==null?_:g},this.getBinding=function(){return p},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",et),r.addEventListener("inputsourceschange",rt),y.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(B),r.renderState.layers===void 0){const st={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(r,e,st),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Zn(g.framebufferWidth,g.framebufferHeight,{format:Vn,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let st=null,dt=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=y.stencil?Ws:zs,dt=y.stencil?Vs:rs);const Nt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:a};p=new XRWebGLBinding(r,e),_=p.createProjectionLayer(Nt),r.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),E=new Zn(_.textureWidth,_.textureHeight,{format:Vn,type:wi,depthTexture:new Nf(_.textureWidth,_.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(u),f=null,l=await r.requestReferenceSpace(c),Jt.setContext(r),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function rt(Q){for(let st=0;st<Q.removed.length;st++){const dt=Q.removed[st],gt=w.indexOf(dt);gt>=0&&(w[gt]=null,T[gt].disconnect(dt))}for(let st=0;st<Q.added.length;st++){const dt=Q.added[st];let gt=w.indexOf(dt);if(gt===-1){for(let Kt=0;Kt<T.length;Kt++)if(Kt>=w.length){w.push(dt),gt=Kt;break}else if(w[Kt]===null){w[Kt]=dt,gt=Kt;break}if(gt===-1)break}const Nt=T[gt];Nt&&Nt.connect(dt)}}const tt=new H,lt=new H;function X(Q,st,dt){tt.setFromMatrixPosition(st.matrixWorld),lt.setFromMatrixPosition(dt.matrixWorld);const gt=tt.distanceTo(lt),Nt=st.projectionMatrix.elements,Kt=dt.projectionMatrix.elements,te=Nt[14]/(Nt[10]-1),we=Nt[14]/(Nt[10]+1),ee=(Nt[9]+1)/Nt[5],Te=(Nt[9]-1)/Nt[5],V=(Nt[8]-1)/Nt[0],Qe=(Kt[8]+1)/Kt[0],he=te*V,le=te*Qe,kt=gt/(-V+Qe),Me=kt*-V;if(st.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Me),Q.translateZ(kt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Nt[10]===-1)Q.projectionMatrix.copy(st.projectionMatrix),Q.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Ht=te+kt,D=we+kt,C=he-Me,j=le+(gt-Me),ot=ee*we/D*Ht,ht=Te*we/D*Ht;Q.projectionMatrix.makePerspective(C,j,ot,ht,Ht,D),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Mt(Q,st){st===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(st.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let st=Q.near,dt=Q.far;S.texture!==null&&(S.depthNear>0&&(st=S.depthNear),S.depthFar>0&&(dt=S.depthFar)),A.near=N.near=U.near=st,A.far=N.far=U.far=dt,(O!==A.near||k!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),O=A.near,k=A.far),U.layers.mask=Q.layers.mask|2,N.layers.mask=Q.layers.mask|4,A.layers.mask=U.layers.mask|N.layers.mask;const gt=Q.parent,Nt=A.cameras;Mt(A,gt);for(let Kt=0;Kt<Nt.length;Kt++)Mt(Nt[Kt],gt);Nt.length===2?X(A,U,N):A.projectionMatrix.copy(U.projectionMatrix),at(Q,A,gt)};function at(Q,st,dt){dt===null?Q.matrix.copy(st.matrixWorld):(Q.matrix.copy(dt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(st.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(st.projectionMatrix),Q.projectionMatrixInverse.copy(st.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ir*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(_===null&&g===null))return u},this.setFoveation=function(Q){u=Q,_!==null&&(_.fixedFoveation=Q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Q)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(A)};let vt=null;function Gt(Q,st){if(m=st.getViewerPose(f||l),M=st,m!==null){const dt=m.views;g!==null&&(t.setRenderTargetFramebuffer(E,g.framebuffer),t.setRenderTarget(E));let gt=!1;dt.length!==A.cameras.length&&(A.cameras.length=0,gt=!0);for(let Kt=0;Kt<dt.length;Kt++){const te=dt[Kt];let we=null;if(g!==null)we=g.getViewport(te);else{const Te=p.getViewSubImage(_,te);we=Te.viewport,Kt===0&&(t.setRenderTargetTextures(E,Te.colorTexture,_.ignoreDepthValues?void 0:Te.depthStencilTexture),t.setRenderTarget(E))}let ee=R[Kt];ee===void 0&&(ee=new Ln,ee.layers.enable(Kt),ee.viewport=new Ve,R[Kt]=ee),ee.matrix.fromArray(te.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(te.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(we.x,we.y,we.width,we.height),Kt===0&&(A.matrix.copy(ee.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),gt===!0&&A.cameras.push(ee)}const Nt=r.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){const Kt=p.getDepthInformation(dt[0]);Kt&&Kt.isValid&&Kt.texture&&S.init(t,Kt,r.renderState)}}for(let dt=0;dt<T.length;dt++){const gt=w[dt],Nt=T[dt];gt!==null&&Nt!==void 0&&Nt.update(gt,st,f||l)}vt&&vt(Q,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),M=null}const Jt=new Uf;Jt.setAnimationLoop(Gt),this.setAnimationLoop=function(Q){vt=Q},this.dispose=function(){}}}const $i=new Yn,zx=new Ie;function Bx(s,t){function e(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function i(y,v){v.color.getRGB(y.fogColor.value,Lf(s)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function r(y,v,E,T,w){v.isMeshBasicMaterial||v.isMeshLambertMaterial?a(y,v):v.isMeshToonMaterial?(a(y,v),p(y,v)):v.isMeshPhongMaterial?(a(y,v),m(y,v)):v.isMeshStandardMaterial?(a(y,v),_(y,v),v.isMeshPhysicalMaterial&&g(y,v,w)):v.isMeshMatcapMaterial?(a(y,v),M(y,v)):v.isMeshDepthMaterial?a(y,v):v.isMeshDistanceMaterial?(a(y,v),S(y,v)):v.isMeshNormalMaterial?a(y,v):v.isLineBasicMaterial?(l(y,v),v.isLineDashedMaterial&&c(y,v)):v.isPointsMaterial?u(y,v,E,T):v.isSpriteMaterial?f(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function a(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,e(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===dn&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,e(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===dn&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,e(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,e(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const E=t.get(v),T=E.envMap,w=E.envMapRotation;T&&(y.envMap.value=T,$i.copy(w),$i.x*=-1,$i.y*=-1,$i.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),y.envMapRotation.value.setFromMatrix4(zx.makeRotationFromEuler($i)),y.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,y.aoMapTransform))}function l(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform))}function c(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function u(y,v,E,T){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*E,y.scale.value=T*.5,v.map&&(y.map.value=v.map,e(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function f(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function m(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function p(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function _(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function g(y,v,E){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===dn&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=E.texture,y.transmissionSamplerSize.value.set(E.width,E.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,v){v.matcap&&(y.matcap.value=v.matcap)}function S(y,v){const E=t.get(v).light;y.referencePosition.value.setFromMatrixPosition(E.matrixWorld),y.nearDistance.value=E.shadow.camera.near,y.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function kx(s,t,e,i){let r={},a={},l=[];const c=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function u(E,T){const w=T.program;i.uniformBlockBinding(E,w)}function f(E,T){let w=r[E.id];w===void 0&&(M(E),w=m(E),r[E.id]=w,E.addEventListener("dispose",y));const B=T.program;i.updateUBOMapping(E,B);const I=t.render.frame;a[E.id]!==I&&(_(E),a[E.id]=I)}function m(E){const T=p();E.__bindingPointIndex=T;const w=s.createBuffer(),B=E.__size,I=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,B,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,w),w}function p(){for(let E=0;E<c;E++)if(l.indexOf(E)===-1)return l.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(E){const T=r[E.id],w=E.uniforms,B=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let I=0,U=w.length;I<U;I++){const N=Array.isArray(w[I])?w[I]:[w[I]];for(let R=0,A=N.length;R<A;R++){const O=N[R];if(g(O,I,R,B)===!0){const k=O.__offset,q=Array.isArray(O.value)?O.value:[O.value];let et=0;for(let rt=0;rt<q.length;rt++){const tt=q[rt],lt=S(tt);typeof tt=="number"||typeof tt=="boolean"?(O.__data[0]=tt,s.bufferSubData(s.UNIFORM_BUFFER,k+et,O.__data)):tt.isMatrix3?(O.__data[0]=tt.elements[0],O.__data[1]=tt.elements[1],O.__data[2]=tt.elements[2],O.__data[3]=0,O.__data[4]=tt.elements[3],O.__data[5]=tt.elements[4],O.__data[6]=tt.elements[5],O.__data[7]=0,O.__data[8]=tt.elements[6],O.__data[9]=tt.elements[7],O.__data[10]=tt.elements[8],O.__data[11]=0):(tt.toArray(O.__data,et),et+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,O.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(E,T,w,B){const I=E.value,U=T+"_"+w;if(B[U]===void 0)return typeof I=="number"||typeof I=="boolean"?B[U]=I:B[U]=I.clone(),!0;{const N=B[U];if(typeof I=="number"||typeof I=="boolean"){if(N!==I)return B[U]=I,!0}else if(N.equals(I)===!1)return N.copy(I),!0}return!1}function M(E){const T=E.uniforms;let w=0;const B=16;for(let U=0,N=T.length;U<N;U++){const R=Array.isArray(T[U])?T[U]:[T[U]];for(let A=0,O=R.length;A<O;A++){const k=R[A],q=Array.isArray(k.value)?k.value:[k.value];for(let et=0,rt=q.length;et<rt;et++){const tt=q[et],lt=S(tt),X=w%B,Mt=X%lt.boundary,at=X+Mt;w+=Mt,at!==0&&B-at<lt.storage&&(w+=B-at),k.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=w,w+=lt.storage}}}const I=w%B;return I>0&&(w+=B-I),E.__size=w,E.__cache={},this}function S(E){const T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=48,T.storage=48):E.isMatrix4?(T.boundary=64,T.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),T}function y(E){const T=E.target;T.removeEventListener("dispose",y);const w=l.indexOf(T.__bindingPointIndex);l.splice(w,1),s.deleteBuffer(r[T.id]),delete r[T.id],delete a[T.id]}function v(){for(const E in r)s.deleteBuffer(r[E]);l=[],r={},a={}}return{bind:u,update:f,dispose:v}}class kf{constructor(t={}){const{canvas:e=Rm(),context:i=null,depth:r=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:_=!1}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=l;const M=new Uint32Array(4),S=new Int32Array(4);let y=null,v=null;const E=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=Fi,this.toneMappingExposure=1;const w=this;let B=!1,I=0,U=0,N=null,R=-1,A=null;const O=new Ve,k=new Ve;let q=null;const et=new ie(0);let rt=0,tt=e.width,lt=e.height,X=1,Mt=null,at=null;const vt=new Ve(0,0,tt,lt),Gt=new Ve(0,0,tt,lt);let Jt=!1;const Q=new xc;let st=!1,dt=!1;const gt=new Ie,Nt=new Ie,Kt=new H,te=new Ve,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ee=!1;function Te(){return N===null?X:1}let V=i;function Qe(P,W){return e.getContext(P,W)}try{const P={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${cc}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Et,!1),V===null){const W="webgl2";if(V=Qe(W,P),V===null)throw Qe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let he,le,kt,Me,Ht,D,C,j,ot,ht,it,zt,bt,Rt,me,_t,It,Zt,Yt,Lt,_e,$t,Ae,G;function wt(){he=new X0(V),he.init(),$t=new Lx(V,he),le=new k0(V,he,t,$t),kt=new Cx(V,he),le.reverseDepthBuffer&&_&&kt.buffers.depth.setReversed(!0),Me=new j0(V),Ht=new dx,D=new Rx(V,he,kt,Ht,le,$t,Me),C=new G0(w),j=new Z0(w),ot=new n_(V),Ae=new z0(V,ot),ht=new q0(V,ot,Me,Ae),it=new J0(V,ht,ot,Me),Yt=new K0(V,le,D),_t=new H0(Ht),zt=new fx(w,C,j,he,le,Ae,_t),bt=new Bx(w,Ht),Rt=new mx,me=new Mx(he),Zt=new F0(w,C,j,kt,it,g,u),It=new Ex(w,it,le),G=new kx(V,Me,le,kt),Lt=new B0(V,he,Me),_e=new Y0(V,he,Me),Me.programs=zt.programs,w.capabilities=le,w.extensions=he,w.properties=Ht,w.renderLists=Rt,w.shadowMap=It,w.state=kt,w.info=Me}wt();const nt=new Fx(w,V);this.xr=nt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const P=he.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=he.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(P){P!==void 0&&(X=P,this.setSize(tt,lt,!1))},this.getSize=function(P){return P.set(tt,lt)},this.setSize=function(P,W,K=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=P,lt=W,e.width=Math.floor(P*X),e.height=Math.floor(W*X),K===!0&&(e.style.width=P+"px",e.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(tt*X,lt*X).floor()},this.setDrawingBufferSize=function(P,W,K){tt=P,lt=W,X=K,e.width=Math.floor(P*K),e.height=Math.floor(W*K),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(O)},this.getViewport=function(P){return P.copy(vt)},this.setViewport=function(P,W,K,J){P.isVector4?vt.set(P.x,P.y,P.z,P.w):vt.set(P,W,K,J),kt.viewport(O.copy(vt).multiplyScalar(X).round())},this.getScissor=function(P){return P.copy(Gt)},this.setScissor=function(P,W,K,J){P.isVector4?Gt.set(P.x,P.y,P.z,P.w):Gt.set(P,W,K,J),kt.scissor(k.copy(Gt).multiplyScalar(X).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(P){kt.setScissorTest(Jt=P)},this.setOpaqueSort=function(P){Mt=P},this.setTransparentSort=function(P){at=P},this.getClearColor=function(P){return P.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(P=!0,W=!0,K=!0){let J=0;if(P){let Z=!1;if(N!==null){const mt=N.texture.format;Z=mt===gc||mt===_c||mt===mc}if(Z){const mt=N.texture.type,At=mt===wi||mt===rs||mt===Lr||mt===Vs||mt===fc||mt===dc,Ot=Zt.getClearColor(),Ft=Zt.getClearAlpha(),Qt=Ot.r,re=Ot.g,Ut=Ot.b;At?(M[0]=Qt,M[1]=re,M[2]=Ut,M[3]=Ft,V.clearBufferuiv(V.COLOR,0,M)):(S[0]=Qt,S[1]=re,S[2]=Ut,S[3]=Ft,V.clearBufferiv(V.COLOR,0,S))}else J|=V.COLOR_BUFFER_BIT}W&&(J|=V.DEPTH_BUFFER_BIT),K&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Rt.dispose(),me.dispose(),Ht.dispose(),C.dispose(),j.dispose(),it.dispose(),Ae.dispose(),G.dispose(),zt.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Hr),nt.removeEventListener("sessionend",Gr),oi.stop()};function ct(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const P=Me.autoReset,W=It.enabled,K=It.autoUpdate,J=It.needsUpdate,Z=It.type;wt(),Me.autoReset=P,It.enabled=W,It.autoUpdate=K,It.needsUpdate=J,It.type=Z}function Et(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function se(P){const W=P.target;W.removeEventListener("dispose",se),ze(W)}function ze(P){tn(P),Ht.remove(P)}function tn(P){const W=Ht.get(P).programs;W!==void 0&&(W.forEach(function(K){zt.releaseProgram(K)}),P.isShaderMaterial&&zt.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,K,J,Z,mt){W===null&&(W=we);const At=Z.isMesh&&Z.matrixWorld.determinant()<0,Ot=Ti(P,W,K,J,Z);kt.setMaterial(J,At);let Ft=K.index,Qt=1;if(J.wireframe===!0){if(Ft=ht.getWireframeAttribute(K),Ft===void 0)return;Qt=2}const re=K.drawRange,Ut=K.attributes.position;let fe=re.start*Qt,be=(re.start+re.count)*Qt;mt!==null&&(fe=Math.max(fe,mt.start*Qt),be=Math.min(be,(mt.start+mt.count)*Qt)),Ft!==null?(fe=Math.max(fe,0),be=Math.min(be,Ft.count)):Ut!=null&&(fe=Math.max(fe,0),be=Math.min(be,Ut.count));const Ce=be-fe;if(Ce<0||Ce===1/0)return;Ae.setup(Z,J,Ot,K,Ft);let Ze,Dt=Lt;if(Ft!==null&&(Ze=ot.get(Ft),Dt=_e,Dt.setIndex(Ze)),Z.isMesh)J.wireframe===!0?(kt.setLineWidth(J.wireframeLinewidth*Te()),Dt.setMode(V.LINES)):Dt.setMode(V.TRIANGLES);else if(Z.isLine){let xt=J.linewidth;xt===void 0&&(xt=1),kt.setLineWidth(xt*Te()),Z.isLineSegments?Dt.setMode(V.LINES):Z.isLineLoop?Dt.setMode(V.LINE_LOOP):Dt.setMode(V.LINE_STRIP)}else Z.isPoints?Dt.setMode(V.POINTS):Z.isSprite&&Dt.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Dt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const xt=Z._multiDrawStarts,Mn=Z._multiDrawCounts,pe=Z._multiDrawCount,en=Ft?ot.get(Ft).bytesPerElement:1,jn=Ht.get(J).currentProgram.getUniforms();for(let Wt=0;Wt<pe;Wt++)jn.setValue(V,"_gl_DrawID",Wt),Dt.render(xt[Wt]/en,Mn[Wt])}else if(Z.isInstancedMesh)Dt.renderInstances(fe,Ce,Z.count);else if(K.isInstancedBufferGeometry){const xt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Mn=Math.min(K.instanceCount,xt);Dt.renderInstances(fe,Ce,Mn)}else Dt.render(fe,Ce)};function Se(P,W,K){P.transparent===!0&&P.side===Ne&&P.forceSinglePass===!1?(P.side=dn,P.needsUpdate=!0,Gi(P,W,K),P.side=zi,P.needsUpdate=!0,Gi(P,W,K),P.side=Ne):Gi(P,W,K)}this.compile=function(P,W,K=null){K===null&&(K=P),v=me.get(K),v.init(W),T.push(v),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(v.pushLight(Z),Z.castShadow&&v.pushShadow(Z))}),P!==K&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(v.pushLight(Z),Z.castShadow&&v.pushShadow(Z))}),v.setupLights();const J=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const mt=Z.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){const Ot=mt[At];Se(Ot,K,Z),J.add(Ot)}else Se(mt,K,Z),J.add(mt)}),T.pop(),v=null,J},this.compileAsync=function(P,W,K=null){const J=this.compile(P,W,K);return new Promise(Z=>{function mt(){if(J.forEach(function(At){Ht.get(At).currentProgram.isReady()&&J.delete(At)}),J.size===0){Z(P);return}setTimeout(mt,10)}he.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let pn=null;function On(P){pn&&pn(P)}function Hr(){oi.stop()}function Gr(){oi.start()}const oi=new Uf;oi.setAnimationLoop(On),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(P){pn=P,nt.setAnimationLoop(P),P===null?oi.stop():oi.start()},nt.addEventListener("sessionstart",Hr),nt.addEventListener("sessionend",Gr),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(W),W=nt.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,W,N),v=me.get(P,T.length),v.init(W),T.push(v),Nt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Q.setFromProjectionMatrix(Nt),dt=this.localClippingEnabled,st=_t.init(this.clippingPlanes,dt),y=Rt.get(P,E.length),y.init(),E.push(y),nt.enabled===!0&&nt.isPresenting===!0){const mt=w.xr.getDepthSensingMesh();mt!==null&&yn(mt,W,-1/0,w.sortObjects)}yn(P,W,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(Mt,at),ee=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ee&&Zt.addToRenderList(y,P),this.info.render.frame++,st===!0&&_t.beginShadows();const K=v.state.shadowsArray;It.render(K,P,W),st===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=y.opaque,Z=y.transmissive;if(v.setupLights(),W.isArrayCamera){const mt=W.cameras;if(Z.length>0)for(let At=0,Ot=mt.length;At<Ot;At++){const Ft=mt[At];Qs(J,Z,P,Ft)}ee&&Zt.render(P);for(let At=0,Ot=mt.length;At<Ot;At++){const Ft=mt[At];Bt(y,P,Ft,Ft.viewport)}}else Z.length>0&&Qs(J,Z,P,W),ee&&Zt.render(P),Bt(y,P,W);N!==null&&(D.updateMultisampleRenderTarget(N),D.updateRenderTargetMipmap(N)),P.isScene===!0&&P.onAfterRender(w,P,W),Ae.resetDefaultState(),R=-1,A=null,T.pop(),T.length>0?(v=T[T.length-1],st===!0&&_t.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,E.pop(),E.length>0?y=E[E.length-1]:y=null};function yn(P,W,K,J){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Q.intersectsSprite(P)){J&&te.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Nt);const At=it.update(P),Ot=P.material;Ot.visible&&y.push(P,At,Ot,K,te.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Q.intersectsObject(P))){const At=it.update(P),Ot=P.material;if(J&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),te.copy(P.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),te.copy(At.boundingSphere.center)),te.applyMatrix4(P.matrixWorld).applyMatrix4(Nt)),Array.isArray(Ot)){const Ft=At.groups;for(let Qt=0,re=Ft.length;Qt<re;Qt++){const Ut=Ft[Qt],fe=Ot[Ut.materialIndex];fe&&fe.visible&&y.push(P,At,fe,K,te.z,Ut)}}else Ot.visible&&y.push(P,At,Ot,K,te.z,null)}}const mt=P.children;for(let At=0,Ot=mt.length;At<Ot;At++)yn(mt[At],W,K,J)}function Bt(P,W,K,J){const Z=P.opaque,mt=P.transmissive,At=P.transparent;v.setupLightsView(K),st===!0&&_t.setGlobalState(w.clippingPlanes,K),J&&kt.viewport(O.copy(J)),Z.length>0&&Hi(Z,W,K),mt.length>0&&Hi(mt,W,K),At.length>0&&Hi(At,W,K),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function Qs(P,W,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[J.id]===void 0&&(v.state.transmissionRenderTarget[J.id]=new Zn(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?Mi:wi,minFilter:ss,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));const mt=v.state.transmissionRenderTarget[J.id],At=J.viewport||O;mt.setSize(At.z,At.w);const Ot=w.getRenderTarget();w.setRenderTarget(mt),w.getClearColor(et),rt=w.getClearAlpha(),rt<1&&w.setClearColor(16777215,.5),w.clear(),ee&&Zt.render(K);const Ft=w.toneMapping;w.toneMapping=Fi;const Qt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),v.setupLightsView(J),st===!0&&_t.setGlobalState(w.clippingPlanes,J),Hi(P,K,J),D.updateMultisampleRenderTarget(mt),D.updateRenderTargetMipmap(mt),he.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Ut=0,fe=W.length;Ut<fe;Ut++){const be=W[Ut],Ce=be.object,Ze=be.geometry,Dt=be.material,xt=be.group;if(Dt.side===Ne&&Ce.layers.test(J.layers)){const Mn=Dt.side;Dt.side=dn,Dt.needsUpdate=!0,tr(Ce,K,J,Ze,Dt,xt),Dt.side=Mn,Dt.needsUpdate=!0,re=!0}}re===!0&&(D.updateMultisampleRenderTarget(mt),D.updateRenderTargetMipmap(mt))}w.setRenderTarget(Ot),w.setClearColor(et,rt),Qt!==void 0&&(J.viewport=Qt),w.toneMapping=Ft}function Hi(P,W,K){const J=W.isScene===!0?W.overrideMaterial:null;for(let Z=0,mt=P.length;Z<mt;Z++){const At=P[Z],Ot=At.object,Ft=At.geometry,Qt=J===null?At.material:J,re=At.group;Ot.layers.test(K.layers)&&tr(Ot,W,K,Ft,Qt,re)}}function tr(P,W,K,J,Z,mt){P.onBeforeRender(w,W,K,J,Z,mt),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(w,W,K,J,P,mt),Z.transparent===!0&&Z.side===Ne&&Z.forceSinglePass===!1?(Z.side=dn,Z.needsUpdate=!0,w.renderBufferDirect(K,W,J,Z,P,mt),Z.side=zi,Z.needsUpdate=!0,w.renderBufferDirect(K,W,J,Z,P,mt),Z.side=Ne):w.renderBufferDirect(K,W,J,Z,P,mt),P.onAfterRender(w,W,K,J,Z,mt)}function Gi(P,W,K){W.isScene!==!0&&(W=we);const J=Ht.get(P),Z=v.state.lights,mt=v.state.shadowsArray,At=Z.state.version,Ot=zt.getParameters(P,Z.state,mt,W,K),Ft=zt.getProgramCacheKey(Ot);let Qt=J.programs;J.environment=P.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(P.isMeshStandardMaterial?j:C).get(P.envMap||J.environment),J.envMapRotation=J.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Qt===void 0&&(P.addEventListener("dispose",se),Qt=new Map,J.programs=Qt);let re=Qt.get(Ft);if(re!==void 0){if(J.currentProgram===re&&J.lightsStateVersion===At)return er(P,Ot),re}else Ot.uniforms=zt.getUniforms(P),P.onBeforeCompile(Ot,w),re=zt.acquireProgram(Ot,Ft),Qt.set(Ft,re),J.uniforms=Ot.uniforms;const Ut=J.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ut.clippingPlanes=_t.uniform),er(P,Ot),J.needsLights=ca(P),J.lightsStateVersion=At,J.needsLights&&(Ut.ambientLightColor.value=Z.state.ambient,Ut.lightProbe.value=Z.state.probe,Ut.directionalLights.value=Z.state.directional,Ut.directionalLightShadows.value=Z.state.directionalShadow,Ut.spotLights.value=Z.state.spot,Ut.spotLightShadows.value=Z.state.spotShadow,Ut.rectAreaLights.value=Z.state.rectArea,Ut.ltc_1.value=Z.state.rectAreaLTC1,Ut.ltc_2.value=Z.state.rectAreaLTC2,Ut.pointLights.value=Z.state.point,Ut.pointLightShadows.value=Z.state.pointShadow,Ut.hemisphereLights.value=Z.state.hemi,Ut.directionalShadowMap.value=Z.state.directionalShadowMap,Ut.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ut.spotShadowMap.value=Z.state.spotShadowMap,Ut.spotLightMatrix.value=Z.state.spotLightMatrix,Ut.spotLightMap.value=Z.state.spotLightMap,Ut.pointShadowMap.value=Z.state.pointShadowMap,Ut.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.currentProgram=re,J.uniformsList=null,re}function us(P){if(P.uniformsList===null){const W=P.currentProgram.getUniforms();P.uniformsList=ko.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function er(P,W){const K=Ht.get(P);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function Ti(P,W,K,J,Z){W.isScene!==!0&&(W=we),D.resetTextureUnits();const mt=W.fog,At=J.isMeshStandardMaterial?W.environment:null,Ot=N===null?w.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:qs,Ft=(J.isMeshStandardMaterial?j:C).get(J.envMap||At),Qt=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,re=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ut=!!K.morphAttributes.position,fe=!!K.morphAttributes.normal,be=!!K.morphAttributes.color;let Ce=Fi;J.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ce=w.toneMapping);const Ze=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Dt=Ze!==void 0?Ze.length:0,xt=Ht.get(J),Mn=v.state.lights;if(st===!0&&(dt===!0||P!==A)){const Sn=P===A&&J.id===R;_t.setState(J,P,Sn)}let pe=!1;J.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==Mn.state.version||xt.outputColorSpace!==Ot||Z.isBatchedMesh&&xt.batching===!1||!Z.isBatchedMesh&&xt.batching===!0||Z.isBatchedMesh&&xt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&xt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&xt.instancing===!1||!Z.isInstancedMesh&&xt.instancing===!0||Z.isSkinnedMesh&&xt.skinning===!1||!Z.isSkinnedMesh&&xt.skinning===!0||Z.isInstancedMesh&&xt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&xt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&xt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&xt.instancingMorph===!1&&Z.morphTexture!==null||xt.envMap!==Ft||J.fog===!0&&xt.fog!==mt||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==_t.numPlanes||xt.numIntersection!==_t.numIntersection)||xt.vertexAlphas!==Qt||xt.vertexTangents!==re||xt.morphTargets!==Ut||xt.morphNormals!==fe||xt.morphColors!==be||xt.toneMapping!==Ce||xt.morphTargetsCount!==Dt)&&(pe=!0):(pe=!0,xt.__version=J.version);let en=xt.currentProgram;pe===!0&&(en=Gi(J,W,Z));let jn=!1,Wt=!1,Re=!1;const Ee=en.getUniforms(),mn=xt.uniforms;if(kt.useProgram(en.program)&&(jn=!0,Wt=!0,Re=!0),J.id!==R&&(R=J.id,Wt=!0),jn||A!==P){kt.buffers.depth.getReversed()?(gt.copy(P.projectionMatrix),Im(gt),Dm(gt),Ee.setValue(V,"projectionMatrix",gt)):Ee.setValue(V,"projectionMatrix",P.projectionMatrix),Ee.setValue(V,"viewMatrix",P.matrixWorldInverse);const En=Ee.map.cameraPosition;En!==void 0&&En.setValue(V,Kt.setFromMatrixPosition(P.matrixWorld)),le.logarithmicDepthBuffer&&Ee.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ee.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),A!==P&&(A=P,Wt=!0,Re=!0)}if(Z.isSkinnedMesh){Ee.setOptional(V,Z,"bindMatrix"),Ee.setOptional(V,Z,"bindMatrixInverse");const Sn=Z.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Ee.setValue(V,"boneTexture",Sn.boneTexture,D))}Z.isBatchedMesh&&(Ee.setOptional(V,Z,"batchingTexture"),Ee.setValue(V,"batchingTexture",Z._matricesTexture,D),Ee.setOptional(V,Z,"batchingIdTexture"),Ee.setValue(V,"batchingIdTexture",Z._indirectTexture,D),Ee.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ee.setValue(V,"batchingColorTexture",Z._colorsTexture,D));const nn=K.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&Yt.update(Z,K,en),(Wt||xt.receiveShadow!==Z.receiveShadow)&&(xt.receiveShadow=Z.receiveShadow,Ee.setValue(V,"receiveShadow",Z.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(mn.envMap.value=Ft,mn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(mn.envMapIntensity.value=W.environmentIntensity),Wt&&(Ee.setValue(V,"toneMappingExposure",w.toneMappingExposure),xt.needsLights&&Vr(mn,Re),mt&&J.fog===!0&&bt.refreshFogUniforms(mn,mt),bt.refreshMaterialUniforms(mn,J,X,lt,v.state.transmissionRenderTarget[P.id]),ko.upload(V,us(xt),mn,D)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ko.upload(V,us(xt),mn,D),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ee.setValue(V,"center",Z.center),Ee.setValue(V,"modelViewMatrix",Z.modelViewMatrix),Ee.setValue(V,"normalMatrix",Z.normalMatrix),Ee.setValue(V,"modelMatrix",Z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Sn=J.uniformsGroups;for(let En=0,hn=Sn.length;En<hn;En++){const Be=Sn[En];G.update(Be,en),G.bind(Be,en)}}return en}function Vr(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function ca(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(P,W,K){Ht.get(P.texture).__webglTexture=W,Ht.get(P.depthTexture).__webglTexture=K;const J=Ht.get(P);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,W){const K=Ht.get(P);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,K=0){N=P,I=W,U=K;let J=!0,Z=null,mt=!1,At=!1;if(P){const Ft=Ht.get(P);if(Ft.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(V.FRAMEBUFFER,null),J=!1;else if(Ft.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(Ft.__hasExternalTextures)D.rebindTextures(P,Ht.get(P.texture).__webglTexture,Ht.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ut=P.depthTexture;if(Ft.__boundDepthTexture!==Ut){if(Ut!==null&&Ht.has(Ut)&&(P.width!==Ut.image.width||P.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}const Qt=P.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(At=!0);const re=Ht.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(re[W])?Z=re[W][K]:Z=re[W],mt=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?Z=Ht.get(P).__webglMultisampledFramebuffer:Array.isArray(re)?Z=re[K]:Z=re,O.copy(P.viewport),k.copy(P.scissor),q=P.scissorTest}else O.copy(vt).multiplyScalar(X).floor(),k.copy(Gt).multiplyScalar(X).floor(),q=Jt;if(kt.bindFramebuffer(V.FRAMEBUFFER,Z)&&J&&kt.drawBuffers(P,Z),kt.viewport(O),kt.scissor(k),kt.setScissorTest(q),mt){const Ft=Ht.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ft.__webglTexture,K)}else if(At){const Ft=Ht.get(P.texture),Qt=W||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ft.__webglTexture,K||0,Qt)}R=-1},this.readRenderTargetPixels=function(P,W,K,J,Z,mt,At){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Ht.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&At!==void 0&&(Ot=Ot[At]),Ot){kt.bindFramebuffer(V.FRAMEBUFFER,Ot);try{const Ft=P.texture,Qt=Ft.format,re=Ft.type;if(!le.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-J&&K>=0&&K<=P.height-Z&&V.readPixels(W,K,J,Z,$t.convert(Qt),$t.convert(re),mt)}finally{const Ft=N!==null?Ht.get(N).__webglFramebuffer:null;kt.bindFramebuffer(V.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(P,W,K,J,Z,mt,At){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Ht.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&At!==void 0&&(Ot=Ot[At]),Ot){const Ft=P.texture,Qt=Ft.format,re=Ft.type;if(!le.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=P.width-J&&K>=0&&K<=P.height-Z){kt.bindFramebuffer(V.FRAMEBUFFER,Ot);const Ut=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ut),V.bufferData(V.PIXEL_PACK_BUFFER,mt.byteLength,V.STREAM_READ),V.readPixels(W,K,J,Z,$t.convert(Qt),$t.convert(re),0);const fe=N!==null?Ht.get(N).__webglFramebuffer:null;kt.bindFramebuffer(V.FRAMEBUFFER,fe);const be=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Lm(V,be,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ut),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,mt),V.deleteBuffer(Ut),V.deleteSync(be),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,W=null,K=0){P.isTexture!==!0&&(yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,P=arguments[1]);const J=Math.pow(2,-K),Z=Math.floor(P.image.width*J),mt=Math.floor(P.image.height*J),At=W!==null?W.x:0,Ot=W!==null?W.y:0;D.setTexture2D(P,0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,At,Ot,Z,mt),kt.unbindTexture()},this.copyTextureToTexture=function(P,W,K=null,J=null,Z=0){P.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,P=arguments[1],W=arguments[2],Z=arguments[3]||0,K=null);let mt,At,Ot,Ft,Qt,re,Ut,fe,be;const Ce=P.isCompressedTexture?P.mipmaps[Z]:P.image;K!==null?(mt=K.max.x-K.min.x,At=K.max.y-K.min.y,Ot=K.isBox3?K.max.z-K.min.z:1,Ft=K.min.x,Qt=K.min.y,re=K.isBox3?K.min.z:0):(mt=Ce.width,At=Ce.height,Ot=Ce.depth||1,Ft=0,Qt=0,re=0),J!==null?(Ut=J.x,fe=J.y,be=J.z):(Ut=0,fe=0,be=0);const Ze=$t.convert(W.format),Dt=$t.convert(W.type);let xt;W.isData3DTexture?(D.setTexture3D(W,0),xt=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(D.setTexture2DArray(W,0),xt=V.TEXTURE_2D_ARRAY):(D.setTexture2D(W,0),xt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);const Mn=V.getParameter(V.UNPACK_ROW_LENGTH),pe=V.getParameter(V.UNPACK_IMAGE_HEIGHT),en=V.getParameter(V.UNPACK_SKIP_PIXELS),jn=V.getParameter(V.UNPACK_SKIP_ROWS),Wt=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ce.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ce.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ft),V.pixelStorei(V.UNPACK_SKIP_ROWS,Qt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,re);const Re=P.isDataArrayTexture||P.isData3DTexture,Ee=W.isDataArrayTexture||W.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const mn=Ht.get(P),nn=Ht.get(W),Sn=Ht.get(mn.__renderTarget),En=Ht.get(nn.__renderTarget);kt.bindFramebuffer(V.READ_FRAMEBUFFER,Sn.__webglFramebuffer),kt.bindFramebuffer(V.DRAW_FRAMEBUFFER,En.__webglFramebuffer);for(let hn=0;hn<Ot;hn++)Re&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ht.get(P).__webglTexture,Z,re+hn),P.isDepthTexture?(Ee&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ht.get(W).__webglTexture,Z,be+hn),V.blitFramebuffer(Ft,Qt,mt,At,Ut,fe,mt,At,V.DEPTH_BUFFER_BIT,V.NEAREST)):Ee?V.copyTexSubImage3D(xt,Z,Ut,fe,be+hn,Ft,Qt,mt,At):V.copyTexSubImage2D(xt,Z,Ut,fe,be+hn,Ft,Qt,mt,At);kt.bindFramebuffer(V.READ_FRAMEBUFFER,null),kt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ee?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(xt,Z,Ut,fe,be,mt,At,Ot,Ze,Dt,Ce.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(xt,Z,Ut,fe,be,mt,At,Ot,Ze,Ce.data):V.texSubImage3D(xt,Z,Ut,fe,be,mt,At,Ot,Ze,Dt,Ce):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Z,Ut,fe,mt,At,Ze,Dt,Ce.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Z,Ut,fe,Ce.width,Ce.height,Ze,Ce.data):V.texSubImage2D(V.TEXTURE_2D,Z,Ut,fe,mt,At,Ze,Dt,Ce);V.pixelStorei(V.UNPACK_ROW_LENGTH,Mn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,pe),V.pixelStorei(V.UNPACK_SKIP_PIXELS,en),V.pixelStorei(V.UNPACK_SKIP_ROWS,jn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Wt),Z===0&&W.generateMipmaps&&V.generateMipmap(xt),kt.unbindTexture()},this.copyTextureToTexture3D=function(P,W,K=null,J=null,Z=0){return P.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,P=arguments[2],W=arguments[3],Z=arguments[4]||0),yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,W,K,J,Z)},this.initRenderTarget=function(P){Ht.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),kt.unbindTexture()},this.resetState=function(){I=0,U=0,N=null,kt.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}class Sc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(t),this.density=e}clone(){return new Sc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hf extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wc extends cn{constructor(t=null,e=1,i=1,r,a,l,c,u,f=ln,m=ln,p,_){super(null,l,c,u,f,m,r,a,p,_),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tu extends bn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Is=new Ie,bu=new Ie,Ao=[],Eu=new cs,Hx=new Ie,gr=new z,vr=new js;class Gx extends z{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Hx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),Eu.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(Eu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new js),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),vr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,l=t*a+1;for(let c=0;c<i.length;c++)i[c]=r[l+c]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(i),t.ray.intersectsSphere(vr)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Is),bu.multiplyMatrices(i,Is),gr.matrixWorld=bu,gr.raycast(t,Ao);for(let l=0,c=Ao.length;l<c;l++){const u=Ao[l];u.instanceId=a,u.object=this,e.push(u)}Ao.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Tu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new wc(new Float32Array(r*this.count),r,this.count,pc,ni));const a=this.morphTexture.source.data.data;let l=0;for(let f=0;f<i.length;f++)l+=i[f];const c=this.geometry.morphTargetsRelative?1:1-l,u=r*t;a[u]=c,a.set(i,u+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ho extends ki{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Au=new Ie,tc=new Ef,Co=new js,Po=new H;class ol extends Ke{constructor(t=new We,e=new Ho){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,a=t.params.Points.threshold,l=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(r),Co.radius+=a,t.ray.intersectsSphere(Co)===!1)return;Au.copy(r).invert(),tc.copy(t.ray).applyMatrix4(Au);const c=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,f=i.index,p=i.attributes.position;if(f!==null){const _=Math.max(0,l.start),g=Math.min(f.count,l.start+l.count);for(let M=_,S=g;M<S;M++){const y=f.getX(M);Po.fromBufferAttribute(p,y),Cu(Po,y,u,r,t,e,this)}}else{const _=Math.max(0,l.start),g=Math.min(p.count,l.start+l.count);for(let M=_,S=g;M<S;M++)Po.fromBufferAttribute(p,M),Cu(Po,M,u,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){const c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Cu(s,t,e,i,r,a,l){const c=tc.distanceSqToPoint(s);if(c<e){const u=new H;tc.closestPointToPoint(s,u),u.applyMatrix4(i);const f=r.ray.origin.distanceTo(u);if(f<r.near||f>r.far)return;a.push({distance:f,distanceToRay:Math.sqrt(c),point:u,index:t,face:null,faceIndex:null,barycoord:null,object:l})}}class ta extends cn{constructor(t,e,i,r,a,l,c,u,f){super(t,e,i,r,a,l,c,u,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),a=0;e.push(0);for(let l=1;l<=t;l++)i=this.getPoint(l/t),a+=i.distanceTo(r),e.push(a),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let r=0;const a=i.length;let l;e?l=e:l=t*i[a-1];let c=0,u=a-1,f;for(;c<=u;)if(r=Math.floor(c+(u-c)/2),f=i[r]-l,f<0)c=r+1;else if(f>0)u=r-1;else{u=r;break}if(r=u,i[r]===l)return r/(a-1);const m=i[r],_=i[r+1]-m,g=(l-m)/_;return(r+g)/(a-1)}getTangent(t,e){let r=t-1e-4,a=t+1e-4;r<0&&(r=0),a>1&&(a=1);const l=this.getPoint(r),c=this.getPoint(a),u=e||(l.isVector2?new yt:new H);return u.copy(c).sub(l).normalize(),u}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new H,r=[],a=[],l=[],c=new H,u=new Ie;for(let g=0;g<=t;g++){const M=g/t;r[g]=this.getTangentAt(M,new H)}a[0]=new H,l[0]=new H;let f=Number.MAX_VALUE;const m=Math.abs(r[0].x),p=Math.abs(r[0].y),_=Math.abs(r[0].z);m<=f&&(f=m,i.set(1,0,0)),p<=f&&(f=p,i.set(0,1,0)),_<=f&&i.set(0,0,1),c.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],c),l[0].crossVectors(r[0],a[0]);for(let g=1;g<=t;g++){if(a[g]=a[g-1].clone(),l[g]=l[g-1].clone(),c.crossVectors(r[g-1],r[g]),c.length()>Number.EPSILON){c.normalize();const M=Math.acos(on(r[g-1].dot(r[g]),-1,1));a[g].applyMatrix4(u.makeRotationAxis(c,M))}l[g].crossVectors(r[g],a[g])}if(e===!0){let g=Math.acos(on(a[0].dot(a[t]),-1,1));g/=t,r[0].dot(c.crossVectors(a[0],a[t]))>0&&(g=-g);for(let M=1;M<=t;M++)a[M].applyMatrix4(u.makeRotationAxis(r[M],g*M)),l[M].crossVectors(r[M],a[M])}return{tangents:r,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Tc extends ii{constructor(t=0,e=0,i=1,r=1,a=0,l=Math.PI*2,c=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=c,this.aRotation=u}getPoint(t,e=new yt){const i=e,r=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const l=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(l?a=0:a=r),this.aClockwise===!0&&!l&&(a===r?a=-r:a=a-r);const c=this.aStartAngle+t*a;let u=this.aX+this.xRadius*Math.cos(c),f=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const m=Math.cos(this.aRotation),p=Math.sin(this.aRotation),_=u-this.aX,g=f-this.aY;u=_*m-g*p+this.aX,f=_*p+g*m+this.aY}return i.set(u,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Vx extends Tc{constructor(t,e,i,r,a,l){super(t,e,i,i,r,a,l),this.isArcCurve=!0,this.type="ArcCurve"}}function bc(){let s=0,t=0,e=0,i=0;function r(a,l,c,u){s=a,t=c,e=-3*a+3*l-2*c-u,i=2*a-2*l+c+u}return{initCatmullRom:function(a,l,c,u,f){r(l,c,f*(c-a),f*(u-l))},initNonuniformCatmullRom:function(a,l,c,u,f,m,p){let _=(l-a)/f-(c-a)/(f+m)+(c-l)/m,g=(c-l)/m-(u-l)/(m+p)+(u-c)/p;_*=m,g*=m,r(l,c,_,g)},calc:function(a){const l=a*a,c=l*a;return s+t*a+e*l+i*c}}}const Ro=new H,al=new bc,ll=new bc,cl=new bc;class Wx extends ii{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new H){const i=e,r=this.points,a=r.length,l=(a-(this.closed?0:1))*t;let c=Math.floor(l),u=l-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1);let f,m;this.closed||c>0?f=r[(c-1)%a]:(Ro.subVectors(r[0],r[1]).add(r[0]),f=Ro);const p=r[c%a],_=r[(c+1)%a];if(this.closed||c+2<a?m=r[(c+2)%a]:(Ro.subVectors(r[a-1],r[a-2]).add(r[a-1]),m=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let M=Math.pow(f.distanceToSquared(p),g),S=Math.pow(p.distanceToSquared(_),g),y=Math.pow(_.distanceToSquared(m),g);S<1e-4&&(S=1),M<1e-4&&(M=S),y<1e-4&&(y=S),al.initNonuniformCatmullRom(f.x,p.x,_.x,m.x,M,S,y),ll.initNonuniformCatmullRom(f.y,p.y,_.y,m.y,M,S,y),cl.initNonuniformCatmullRom(f.z,p.z,_.z,m.z,M,S,y)}else this.curveType==="catmullrom"&&(al.initCatmullRom(f.x,p.x,_.x,m.x,this.tension),ll.initCatmullRom(f.y,p.y,_.y,m.y,this.tension),cl.initCatmullRom(f.z,p.z,_.z,m.z,this.tension));return i.set(al.calc(u),ll.calc(u),cl.calc(u)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new H().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Pu(s,t,e,i,r){const a=(i-t)*.5,l=(r-e)*.5,c=s*s,u=s*c;return(2*e-2*i+a+l)*u+(-3*e+3*i-2*a-l)*c+a*s+e}function Zx(s,t){const e=1-s;return e*e*t}function Xx(s,t){return 2*(1-s)*s*t}function qx(s,t){return s*s*t}function Ar(s,t,e,i){return Zx(s,t)+Xx(s,e)+qx(s,i)}function Yx(s,t){const e=1-s;return e*e*e*t}function jx(s,t){const e=1-s;return 3*e*e*s*t}function Kx(s,t){return 3*(1-s)*s*s*t}function Jx(s,t){return s*s*s*t}function Cr(s,t,e,i,r){return Yx(s,t)+jx(s,e)+Kx(s,i)+Jx(s,r)}class Gf extends ii{constructor(t=new yt,e=new yt,i=new yt,r=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new yt){const i=e,r=this.v0,a=this.v1,l=this.v2,c=this.v3;return i.set(Cr(t,r.x,a.x,l.x,c.x),Cr(t,r.y,a.y,l.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $x extends ii{constructor(t=new H,e=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new H){const i=e,r=this.v0,a=this.v1,l=this.v2,c=this.v3;return i.set(Cr(t,r.x,a.x,l.x,c.x),Cr(t,r.y,a.y,l.y,c.y),Cr(t,r.z,a.z,l.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vf extends ii{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qx extends ii{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wf extends ii{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){const i=e,r=this.v0,a=this.v1,l=this.v2;return i.set(Ar(t,r.x,a.x,l.x),Ar(t,r.y,a.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ty extends ii{constructor(t=new H,e=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new H){const i=e,r=this.v0,a=this.v1,l=this.v2;return i.set(Ar(t,r.x,a.x,l.x),Ar(t,r.y,a.y,l.y),Ar(t,r.z,a.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zf extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const i=e,r=this.points,a=(r.length-1)*t,l=Math.floor(a),c=a-l,u=r[l===0?l:l-1],f=r[l],m=r[l>r.length-2?r.length-1:l+1],p=r[l>r.length-3?r.length-1:l+2];return i.set(Pu(c,u.x,f.x,m.x,p.x),Pu(c,u.y,f.y,m.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new yt().fromArray(r))}return this}}var Ru=Object.freeze({__proto__:null,ArcCurve:Vx,CatmullRomCurve3:Wx,CubicBezierCurve:Gf,CubicBezierCurve3:$x,EllipseCurve:Tc,LineCurve:Vf,LineCurve3:Qx,QuadraticBezierCurve:Wf,QuadraticBezierCurve3:ty,SplineCurve:Zf});class ey extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ru[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let a=0;for(;a<r.length;){if(r[a]>=i){const l=r[a]-i,c=this.curves[a],u=c.getLength(),f=u===0?0:1-l/u;return c.getPointAt(f,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,a=this.curves;r<a.length;r++){const l=a[r],c=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,u=l.getPoints(c);for(let f=0;f<u.length;f++){const m=u[f];i&&i.equals(m)||(e.push(m),i=m)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new Ru[r.type]().fromJSON(r))}return this}}class ec extends ey{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Vf(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const a=new Wf(this.currentPoint.clone(),new yt(t,e),new yt(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,a,l){const c=new Gf(this.currentPoint.clone(),new yt(t,e),new yt(i,r),new yt(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Zf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+c,e+u,i,r,a,l),this}absarc(t,e,i,r,a,l){return this.absellipse(t,e,i,i,r,a,l),this}ellipse(t,e,i,r,a,l,c,u){const f=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(t+f,e+m,i,r,a,l,c,u),this}absellipse(t,e,i,r,a,l,c,u){const f=new Tc(t,e,i,r,a,l,c,u);if(this.curves.length>0){const p=f.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(f);const m=f.getPoint(1);return this.currentPoint.copy(m),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ec extends We{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=on(r,0,Math.PI*2);const a=[],l=[],c=[],u=[],f=[],m=1/e,p=new H,_=new yt,g=new H,M=new H,S=new H;let y=0,v=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:y=t[E+1].x-t[E].x,v=t[E+1].y-t[E].y,g.x=v*1,g.y=-y,g.z=v*0,S.copy(g),g.normalize(),u.push(g.x,g.y,g.z);break;case t.length-1:u.push(S.x,S.y,S.z);break;default:y=t[E+1].x-t[E].x,v=t[E+1].y-t[E].y,g.x=v*1,g.y=-y,g.z=v*0,M.copy(g),g.x+=S.x,g.y+=S.y,g.z+=S.z,g.normalize(),u.push(g.x,g.y,g.z),S.copy(M)}for(let E=0;E<=e;E++){const T=i+E*m*r,w=Math.sin(T),B=Math.cos(T);for(let I=0;I<=t.length-1;I++){p.x=t[I].x*w,p.y=t[I].y,p.z=t[I].x*B,l.push(p.x,p.y,p.z),_.x=E/e,_.y=I/(t.length-1),c.push(_.x,_.y);const U=u[3*I+0]*w,N=u[3*I+1],R=u[3*I+0]*B;f.push(U,N,R)}}for(let E=0;E<e;E++)for(let T=0;T<t.length-1;T++){const w=T+E*t.length,B=w,I=w+t.length,U=w+t.length+1,N=w+1;a.push(B,I,N),a.push(U,N,I)}this.setIndex(a),this.setAttribute("position",new ge(l,3)),this.setAttribute("uv",new ge(c,2)),this.setAttribute("normal",new ge(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ec(t.points,t.segments,t.phiStart,t.phiLength)}}class vi extends Ec{constructor(t=1,e=1,i=4,r=8){const a=new ec;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:r}}static fromJSON(t){return new vi(t.radius,t.length,t.capSegments,t.radialSegments)}}class ea extends We{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const a=[],l=[],c=[],u=[],f=new H,m=new yt;l.push(0,0,0),c.push(0,0,1),u.push(.5,.5);for(let p=0,_=3;p<=e;p++,_+=3){const g=i+p/e*r;f.x=t*Math.cos(g),f.y=t*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(l[_]/t+1)/2,m.y=(l[_+1]/t+1)/2,u.push(m.x,m.y)}for(let p=1;p<=e;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Le extends We{constructor(t=1,e=1,i=1,r=32,a=1,l=!1,c=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:u};const f=this;r=Math.floor(r),a=Math.floor(a);const m=[],p=[],_=[],g=[];let M=0;const S=[],y=i/2;let v=0;E(),l===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(m),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(g,2));function E(){const w=new H,B=new H;let I=0;const U=(e-t)/i;for(let N=0;N<=a;N++){const R=[],A=N/a,O=A*(e-t)+t;for(let k=0;k<=r;k++){const q=k/r,et=q*u+c,rt=Math.sin(et),tt=Math.cos(et);B.x=O*rt,B.y=-A*i+y,B.z=O*tt,p.push(B.x,B.y,B.z),w.set(rt,U,tt).normalize(),_.push(w.x,w.y,w.z),g.push(q,1-A),R.push(M++)}S.push(R)}for(let N=0;N<r;N++)for(let R=0;R<a;R++){const A=S[R][N],O=S[R+1][N],k=S[R+1][N+1],q=S[R][N+1];(t>0||R!==0)&&(m.push(A,O,q),I+=3),(e>0||R!==a-1)&&(m.push(O,k,q),I+=3)}f.addGroup(v,I,0),v+=I}function T(w){const B=M,I=new yt,U=new H;let N=0;const R=w===!0?t:e,A=w===!0?1:-1;for(let k=1;k<=r;k++)p.push(0,y*A,0),_.push(0,A,0),g.push(.5,.5),M++;const O=M;for(let k=0;k<=r;k++){const et=k/r*u+c,rt=Math.cos(et),tt=Math.sin(et);U.x=R*tt,U.y=y*A,U.z=R*rt,p.push(U.x,U.y,U.z),_.push(0,A,0),I.x=rt*.5+.5,I.y=tt*.5*A+.5,g.push(I.x,I.y),M++}for(let k=0;k<r;k++){const q=B+k,et=O+k;w===!0?m.push(et,et+1,q):m.push(et+1,et,q),N+=3}f.addGroup(v,N,w===!0?1:2),v+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Nn extends Le{constructor(t=1,e=1,i=32,r=1,a=!1,l=0,c=Math.PI*2){super(0,t,e,i,r,a,l,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c}}static fromJSON(t){return new Nn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ac extends We{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const a=[],l=[];c(r),f(i),m(),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(a.slice(),3)),this.setAttribute("uv",new ge(l,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(E){const T=new H,w=new H,B=new H;for(let I=0;I<e.length;I+=3)g(e[I+0],T),g(e[I+1],w),g(e[I+2],B),u(T,w,B,E)}function u(E,T,w,B){const I=B+1,U=[];for(let N=0;N<=I;N++){U[N]=[];const R=E.clone().lerp(w,N/I),A=T.clone().lerp(w,N/I),O=I-N;for(let k=0;k<=O;k++)k===0&&N===I?U[N][k]=R:U[N][k]=R.clone().lerp(A,k/O)}for(let N=0;N<I;N++)for(let R=0;R<2*(I-N)-1;R++){const A=Math.floor(R/2);R%2===0?(_(U[N][A+1]),_(U[N+1][A]),_(U[N][A])):(_(U[N][A+1]),_(U[N+1][A+1]),_(U[N+1][A]))}}function f(E){const T=new H;for(let w=0;w<a.length;w+=3)T.x=a[w+0],T.y=a[w+1],T.z=a[w+2],T.normalize().multiplyScalar(E),a[w+0]=T.x,a[w+1]=T.y,a[w+2]=T.z}function m(){const E=new H;for(let T=0;T<a.length;T+=3){E.x=a[T+0],E.y=a[T+1],E.z=a[T+2];const w=y(E)/2/Math.PI+.5,B=v(E)/Math.PI+.5;l.push(w,1-B)}M(),p()}function p(){for(let E=0;E<l.length;E+=6){const T=l[E+0],w=l[E+2],B=l[E+4],I=Math.max(T,w,B),U=Math.min(T,w,B);I>.9&&U<.1&&(T<.2&&(l[E+0]+=1),w<.2&&(l[E+2]+=1),B<.2&&(l[E+4]+=1))}}function _(E){a.push(E.x,E.y,E.z)}function g(E,T){const w=E*3;T.x=t[w+0],T.y=t[w+1],T.z=t[w+2]}function M(){const E=new H,T=new H,w=new H,B=new H,I=new yt,U=new yt,N=new yt;for(let R=0,A=0;R<a.length;R+=9,A+=6){E.set(a[R+0],a[R+1],a[R+2]),T.set(a[R+3],a[R+4],a[R+5]),w.set(a[R+6],a[R+7],a[R+8]),I.set(l[A+0],l[A+1]),U.set(l[A+2],l[A+3]),N.set(l[A+4],l[A+5]),B.copy(E).add(T).add(w).divideScalar(3);const O=y(B);S(I,A+0,E,O),S(U,A+2,T,O),S(N,A+4,w,O)}}function S(E,T,w,B){B<0&&E.x===1&&(l[T]=E.x-1),w.x===0&&w.z===0&&(l[T]=B/2/Math.PI+.5)}function y(E){return Math.atan2(E.z,-E.x)}function v(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ac(t.vertices,t.indices,t.radius,t.details)}}class na extends Ac{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],l=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,l,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new na(t.radius,t.detail)}}class Xf extends ec{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new ec().fromJSON(r))}return this}}const ny={triangulate:function(s,t,e=2){const i=t&&t.length,r=i?t[0]*e:s.length;let a=qf(s,0,r,e,!0);const l=[];if(!a||a.next===a.prev)return l;let c,u,f,m,p,_,g;if(i&&(a=ay(s,t,a,e)),s.length>80*e){c=f=s[0],u=m=s[1];for(let M=e;M<r;M+=e)p=s[M],_=s[M+1],p<c&&(c=p),_<u&&(u=_),p>f&&(f=p),_>m&&(m=_);g=Math.max(f-c,m-u),g=g!==0?32767/g:0}return Ur(a,l,e,c,u,g,0),l}};function qf(s,t,e,i,r){let a,l;if(r===vy(s,t,e,i)>0)for(a=t;a<e;a+=i)l=Lu(a,s[a],s[a+1],l);else for(a=e-i;a>=t;a-=i)l=Lu(a,s[a],s[a+1],l);return l&&ia(l,l.next)&&(Or(l),l=l.next),l}function os(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(ia(e,e.next)||He(e.prev,e,e.next)===0)){if(Or(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ur(s,t,e,i,r,a,l){if(!s)return;!l&&a&&fy(s,i,r,a);let c=s,u,f;for(;s.prev!==s.next;){if(u=s.prev,f=s.next,a?sy(s,i,r,a):iy(s)){t.push(u.i/e|0),t.push(s.i/e|0),t.push(f.i/e|0),Or(s),s=f.next,c=f.next;continue}if(s=f,s===c){l?l===1?(s=ry(os(s),t,e),Ur(s,t,e,i,r,a,2)):l===2&&oy(s,t,e,i,r,a):Ur(os(s),t,e,i,r,a,1);break}}}function iy(s){const t=s.prev,e=s,i=s.next;if(He(t,e,i)>=0)return!1;const r=t.x,a=e.x,l=i.x,c=t.y,u=e.y,f=i.y,m=r<a?r<l?r:l:a<l?a:l,p=c<u?c<f?c:f:u<f?u:f,_=r>a?r>l?r:l:a>l?a:l,g=c>u?c>f?c:f:u>f?u:f;let M=i.next;for(;M!==t;){if(M.x>=m&&M.x<=_&&M.y>=p&&M.y<=g&&Ns(r,c,a,u,l,f,M.x,M.y)&&He(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function sy(s,t,e,i){const r=s.prev,a=s,l=s.next;if(He(r,a,l)>=0)return!1;const c=r.x,u=a.x,f=l.x,m=r.y,p=a.y,_=l.y,g=c<u?c<f?c:f:u<f?u:f,M=m<p?m<_?m:_:p<_?p:_,S=c>u?c>f?c:f:u>f?u:f,y=m>p?m>_?m:_:p>_?p:_,v=nc(g,M,t,e,i),E=nc(S,y,t,e,i);let T=s.prevZ,w=s.nextZ;for(;T&&T.z>=v&&w&&w.z<=E;){if(T.x>=g&&T.x<=S&&T.y>=M&&T.y<=y&&T!==r&&T!==l&&Ns(c,m,u,p,f,_,T.x,T.y)&&He(T.prev,T,T.next)>=0||(T=T.prevZ,w.x>=g&&w.x<=S&&w.y>=M&&w.y<=y&&w!==r&&w!==l&&Ns(c,m,u,p,f,_,w.x,w.y)&&He(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;T&&T.z>=v;){if(T.x>=g&&T.x<=S&&T.y>=M&&T.y<=y&&T!==r&&T!==l&&Ns(c,m,u,p,f,_,T.x,T.y)&&He(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;w&&w.z<=E;){if(w.x>=g&&w.x<=S&&w.y>=M&&w.y<=y&&w!==r&&w!==l&&Ns(c,m,u,p,f,_,w.x,w.y)&&He(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function ry(s,t,e){let i=s;do{const r=i.prev,a=i.next.next;!ia(r,a)&&Yf(r,i,i.next,a)&&Nr(r,a)&&Nr(a,r)&&(t.push(r.i/e|0),t.push(i.i/e|0),t.push(a.i/e|0),Or(i),Or(i.next),i=s=a),i=i.next}while(i!==s);return os(i)}function oy(s,t,e,i,r,a){let l=s;do{let c=l.next.next;for(;c!==l.prev;){if(l.i!==c.i&&my(l,c)){let u=jf(l,c);l=os(l,l.next),u=os(u,u.next),Ur(l,t,e,i,r,a,0),Ur(u,t,e,i,r,a,0);return}c=c.next}l=l.next}while(l!==s)}function ay(s,t,e,i){const r=[];let a,l,c,u,f;for(a=0,l=t.length;a<l;a++)c=t[a]*i,u=a<l-1?t[a+1]*i:s.length,f=qf(s,c,u,i,!1),f===f.next&&(f.steiner=!0),r.push(py(f));for(r.sort(ly),a=0;a<r.length;a++)e=cy(r[a],e);return e}function ly(s,t){return s.x-t.x}function cy(s,t){const e=hy(s,t);if(!e)return t;const i=jf(e,s);return os(i,i.next),os(e,e.next)}function hy(s,t){let e=t,i=-1/0,r;const a=s.x,l=s.y;do{if(l<=e.y&&l>=e.next.y&&e.next.y!==e.y){const _=e.x+(l-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(_<=a&&_>i&&(i=_,r=e.x<e.next.x?e:e.next,_===a))return r}e=e.next}while(e!==t);if(!r)return null;const c=r,u=r.x,f=r.y;let m=1/0,p;e=r;do a>=e.x&&e.x>=u&&a!==e.x&&Ns(l<f?a:i,l,u,f,l<f?i:a,l,e.x,e.y)&&(p=Math.abs(l-e.y)/(a-e.x),Nr(e,s)&&(p<m||p===m&&(e.x>r.x||e.x===r.x&&uy(r,e)))&&(r=e,m=p)),e=e.next;while(e!==c);return r}function uy(s,t){return He(s.prev,s,t.prev)<0&&He(t.next,s,s.next)<0}function fy(s,t,e,i){let r=s;do r.z===0&&(r.z=nc(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==s);r.prevZ.nextZ=null,r.prevZ=null,dy(r)}function dy(s){let t,e,i,r,a,l,c,u,f=1;do{for(e=s,s=null,a=null,l=0;e;){for(l++,i=e,c=0,t=0;t<f&&(c++,i=i.nextZ,!!i);t++);for(u=f;c>0||u>0&&i;)c!==0&&(u===0||!i||e.z<=i.z)?(r=e,e=e.nextZ,c--):(r=i,i=i.nextZ,u--),a?a.nextZ=r:s=r,r.prevZ=a,a=r;e=i}a.nextZ=null,f*=2}while(l>1);return s}function nc(s,t,e,i,r){return s=(s-e)*r|0,t=(t-i)*r|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function py(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ns(s,t,e,i,r,a,l,c){return(r-l)*(t-c)>=(s-l)*(a-c)&&(s-l)*(i-c)>=(e-l)*(t-c)&&(e-l)*(a-c)>=(r-l)*(i-c)}function my(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!_y(s,t)&&(Nr(s,t)&&Nr(t,s)&&gy(s,t)&&(He(s.prev,s,t.prev)||He(s,t.prev,t))||ia(s,t)&&He(s.prev,s,s.next)>0&&He(t.prev,t,t.next)>0)}function He(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ia(s,t){return s.x===t.x&&s.y===t.y}function Yf(s,t,e,i){const r=Io(He(s,t,e)),a=Io(He(s,t,i)),l=Io(He(e,i,s)),c=Io(He(e,i,t));return!!(r!==a&&l!==c||r===0&&Lo(s,e,t)||a===0&&Lo(s,i,t)||l===0&&Lo(e,s,i)||c===0&&Lo(e,t,i))}function Lo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Io(s){return s>0?1:s<0?-1:0}function _y(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Yf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Nr(s,t){return He(s.prev,s,s.next)<0?He(s,t,s.next)>=0&&He(s,s.prev,t)>=0:He(s,t,s.prev)<0||He(s,s.next,t)<0}function gy(s,t){let e=s,i=!1;const r=(s.x+t.x)/2,a=(s.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&r<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function jf(s,t){const e=new ic(s.i,s.x,s.y),i=new ic(t.i,t.x,t.y),r=s.next,a=t.prev;return s.next=t,t.prev=s,e.next=r,r.prev=e,i.next=e,e.prev=i,a.next=i,i.prev=a,i}function Lu(s,t,e,i){const r=new ic(s,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Or(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ic(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vy(s,t,e,i){let r=0;for(let a=t,l=e-i;a<e;a+=i)r+=(s[l]-s[a])*(s[a+1]+s[l+1]),l=a;return r}class Pr{static area(t){const e=t.length;let i=0;for(let r=e-1,a=0;a<e;r=a++)i+=t[r].x*t[a].y-t[a].x*t[r].y;return i*.5}static isClockWise(t){return Pr.area(t)<0}static triangulateShape(t,e){const i=[],r=[],a=[];Iu(t),Du(i,t);let l=t.length;e.forEach(Iu);for(let u=0;u<e.length;u++)r.push(l),l+=e[u].length,Du(i,e[u]);const c=ny.triangulate(i,r);for(let u=0;u<c.length;u+=3)a.push(c.slice(u,u+3));return a}}function Iu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Du(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Cc extends We{constructor(t=new Xf([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],r=[],a=[],l=[];let c=0,u=0;if(Array.isArray(t)===!1)f(t);else for(let m=0;m<t.length;m++)f(t[m]),this.addGroup(c,u,m),c+=u,u=0;this.setIndex(i),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(l,2));function f(m){const p=r.length/3,_=m.extractPoints(e);let g=_.shape;const M=_.holes;Pr.isClockWise(g)===!1&&(g=g.reverse());for(let y=0,v=M.length;y<v;y++){const E=M[y];Pr.isClockWise(E)===!0&&(M[y]=E.reverse())}const S=Pr.triangulateShape(g,M);for(let y=0,v=M.length;y<v;y++){const E=M[y];g=g.concat(E)}for(let y=0,v=g.length;y<v;y++){const E=g[y];r.push(E.x,E.y,0),a.push(0,0,1),l.push(E.x,E.y)}for(let y=0,v=S.length;y<v;y++){const E=S[y],T=E[0]+p,w=E[1]+p,B=E[2]+p;i.push(T,w,B),u+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return xy(e,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const l=e[t.shapes[r]];i.push(l)}return new Cc(i,t.curveSegments)}}function xy(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){const r=s[e];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t}class Vt extends We{constructor(t=1,e=32,i=16,r=0,a=Math.PI*2,l=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:a,thetaStart:l,thetaLength:c},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const u=Math.min(l+c,Math.PI);let f=0;const m=[],p=new H,_=new H,g=[],M=[],S=[],y=[];for(let v=0;v<=i;v++){const E=[],T=v/i;let w=0;v===0&&l===0?w=.5/e:v===i&&u===Math.PI&&(w=-.5/e);for(let B=0;B<=e;B++){const I=B/e;p.x=-t*Math.cos(r+I*a)*Math.sin(l+T*c),p.y=t*Math.cos(l+T*c),p.z=t*Math.sin(r+I*a)*Math.sin(l+T*c),M.push(p.x,p.y,p.z),_.copy(p).normalize(),S.push(_.x,_.y,_.z),y.push(I+w,1-T),E.push(f++)}m.push(E)}for(let v=0;v<i;v++)for(let E=0;E<e;E++){const T=m[v][E+1],w=m[v][E],B=m[v+1][E],I=m[v+1][E+1];(v!==0||l>0)&&g.push(T,w,I),(v!==i-1||u<Math.PI)&&g.push(w,B,I)}this.setIndex(g),this.setAttribute("position",new ge(M,3)),this.setAttribute("normal",new ge(S,3)),this.setAttribute("uv",new ge(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wn extends We{constructor(t=1,e=.4,i=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],f=[],m=new H,p=new H,_=new H;for(let g=0;g<=i;g++)for(let M=0;M<=r;M++){const S=M/r*a,y=g/i*Math.PI*2;p.x=(t+e*Math.cos(y))*Math.cos(S),p.y=(t+e*Math.cos(y))*Math.sin(S),p.z=e*Math.sin(y),c.push(p.x,p.y,p.z),m.x=t*Math.cos(S),m.y=t*Math.sin(S),_.subVectors(p,m).normalize(),u.push(_.x,_.y,_.z),f.push(M/r),f.push(g/i)}for(let g=1;g<=i;g++)for(let M=1;M<=r;M++){const S=(r+1)*g+M-1,y=(r+1)*(g-1)+M-1,v=(r+1)*(g-1)+M,E=(r+1)*g+M;l.push(S,y,E),l.push(y,v,E)}this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Rn extends ki{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sa extends ki{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class _i extends ki{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Uu={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class yy{constructor(t,e,i){const r=this;let a=!1,l=0,c=0,u;const f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(m){c++,a===!1&&r.onStart!==void 0&&r.onStart(m,l,c),a=!0},this.itemEnd=function(m){l++,r.onProgress!==void 0&&r.onProgress(m,l,c),l===c&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(m){r.onError!==void 0&&r.onError(m)},this.resolveURL=function(m){return u?u(m):m},this.setURLModifier=function(m){return u=m,this},this.addHandler=function(m,p){return f.push(m,p),this},this.removeHandler=function(m){const p=f.indexOf(m);return p!==-1&&f.splice(p,2),this},this.getHandler=function(m){for(let p=0,_=f.length;p<_;p+=2){const g=f[p],M=f[p+1];if(g.global&&(g.lastIndex=0),g.test(m))return M}return null}}}const My=new yy;class Pc{constructor(t){this.manager=t!==void 0?t:My,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(r,a){i.load(t,r,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Pc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Sy extends Pc{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,l=Uu.get(t);if(l!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(l),a.manager.itemEnd(t)},0),l;const c=Dr("img");function u(){m(),Uu.add(t,this),e&&e(this),a.manager.itemEnd(t)}function f(p){m(),r&&r(p),a.manager.itemError(t),a.manager.itemEnd(t)}function m(){c.removeEventListener("load",u,!1),c.removeEventListener("error",f,!1)}return c.addEventListener("load",u,!1),c.addEventListener("error",f,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),a.manager.itemStart(t),c.src=t,c}}class wy extends Pc{constructor(t){super(t)}load(t,e,i,r){const a=new cn,l=new Sy(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(t,function(c){a.image=c,a.needsUpdate=!0,e!==void 0&&e(a)},i,r),a}}class Kf extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Jf extends Kf{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const hl=new Ie,Nu=new H,Ou=new H;class Ty{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xc,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class by extends Ty{constructor(){super(new yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $f extends Kf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new by}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ey{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Fu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Fu(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cc);function Ay(s){return`/goashirts-paach-mintan-pavlo/textures/${s}`}function Os(s,t=1,e=1){return s.colorSpace=Ye,s.wrapS=qn,s.wrapT=qn,s.anisotropy=8,s.repeat.set(t,e),s.needsUpdate=!0,s}function Cy(s){const t=s.image,e=document.createElement("canvas");e.width=384,e.height=384;const i=e.getContext("2d");if(!i||!t)return Os(s,4,18);i.drawImage(t,t.width*.14,t.height*.14,t.width*.72,t.height*.72,0,0,384,384);const r=new ta(e);return Os(r,3,16)}function Py(){const s=new wy,t=e=>new Promise((i,r)=>{s.load(Ay(e),i,void 0,r)});return Promise.all([t("asphalt.jpg"),t("fontainhas.jpg"),t("ocean.jpg"),t("laterite.jpg"),t("foliage.jpg"),t("sky.jpg")]).then(([e,i,r,a,l,c])=>(c.colorSpace=Ye,c.wrapS=ti,c.wrapT=ti,c.anisotropy=4,{asphalt:Cy(e),fontainhas:Os(i,1,1),ocean:Os(r,1,1),laterite:Os(a,2,2),foliage:Os(l,2,2),sky:c}))}function si(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const i=e.getContext("2d");if(!i)throw new Error("canvas");return{el:e,ctx:i}}function ri(s,t=1,e=1){const i=new ta(s);return i.colorSpace=Ye,i.anisotropy=4,i.wrapS=qn,i.wrapT=qn,i.repeat.set(t,e),i}function Bi(s,t,e,i=1024,r=512){const{el:a,ctx:l}=si(i,r);return l.fillStyle=t,l.fillRect(0,0,i,r),l.strokeStyle=e,l.lineWidth=18,l.strokeRect(16,16,i-32,r-32),l.fillStyle=e,l.textAlign="center",l.textBaseline="middle",s.forEach((c,u)=>{l.font=u===0?"700 92px Poppins, sans-serif":"600 46px Jost, sans-serif",l.fillText(c,i/2,r/2+(u-(s.length-1)/2)*78,i-80)}),ri(a)}function Rc(s){const{el:t,ctx:e}=si(256,128);return e.fillStyle="#f7f3e4",e.fillRect(0,0,256,128),e.strokeStyle="#121212",e.lineWidth=10,e.strokeRect(6,6,244,116),e.fillStyle="#121212",e.font="700 58px Poppins, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(s,128,70),ri(t)}function Qf(s){const{el:t,ctx:e}=si(1024,1024);e.fillStyle="#121212",e.fillRect(0,0,1024,1024),e.fillStyle="#f6f1e6",e.textAlign="center",e.textBaseline="middle";const i=s.split(" "),r=i.length>2?92:i.join("").length>8?118:148;return e.font=`700 ${r}px Poppins, sans-serif`,i.forEach((a,l)=>{e.fillText(a,512,512+(l-(i.length-1)/2)*(r+18),920)}),ri(t)}function Ry(s){return Bi([s],"#1b7a38","#ffffff",1024,280)}function zu(){const{el:s,ctx:t}=si(256,256);t.fillStyle="#e0c48a",t.fillRect(0,0,256,256);for(let e=0;e<1400;e++)t.fillStyle=Math.random()>.5?"#f0d7a4":"#c9a066",t.fillRect(Math.random()*256,Math.random()*256,2,2);t.fillStyle="rgba(168, 92, 52, 0.18)";for(let e=0;e<12;e++)t.fillRect(Math.random()*256,Math.random()*256,28,10);return ri(s,18,18)}function Bu(){const{el:s,ctx:t}=si(256,256);t.fillStyle="#3d6d38",t.fillRect(0,0,256,256);for(let e=0;e<700;e++)t.fillStyle=Math.random()>.5?"#4d8444":"#2f5a2c",t.fillRect(Math.random()*256,Math.random()*256,2,3);return ri(s,16,16)}function Ly(s,t){const{el:e,ctx:i}=si(512,512);i.fillStyle=s,i.fillRect(0,0,512,512),i.fillStyle="#f7f2e8",i.fillRect(0,0,36,512),i.fillRect(476,0,36,512),i.fillRect(0,0,512,28),i.fillRect(0,248,512,16);const r=(a,l)=>{i.fillStyle="#f4efe4",i.beginPath(),i.moveTo(a,l+78),i.lineTo(a,l+28),i.quadraticCurveTo(a+36,l-8,a+72,l+28),i.lineTo(a+72,l+78),i.closePath(),i.fill(),i.fillStyle=t,i.fillRect(a-10,l+24,12,56),i.fillRect(a+70,l+24,12,56),i.fillStyle="#3d6f88",i.fillRect(a+16,l+34,40,36),i.fillStyle="rgba(255,255,255,0.35)",i.fillRect(a+18,l+36,12,14)};r(78,70),r(250,70),r(78,230),r(250,230),i.fillStyle="#5a3424",i.fillRect(206,390,100,122),i.fillStyle="#d8c7a4",i.fillRect(214,400,84,18),i.fillStyle="#c43b6a";for(let a=0;a<18;a++)i.beginPath(),i.arc(40+a%6*18,470-Math.floor(a/6)*10,7,0,Math.PI*2),i.fill();return ri(e)}function sc(){const{el:s,ctx:t}=si(256,256);t.fillStyle="#8d3d2c",t.fillRect(0,0,256,256),t.strokeStyle="#6e2c20",t.lineWidth=3;for(let e=0;e<256;e+=16){t.beginPath(),t.moveTo(0,e),t.lineTo(256,e),t.stroke();for(let i=e/16%2===0?0:12;i<256;i+=24)t.strokeRect(i,e,24,16)}return ri(s,2,2)}function Iy(){const{el:s,ctx:t}=si(128,256),e=t.createLinearGradient(0,0,128,0);e.addColorStop(0,"#1f6b32"),e.addColorStop(.5,"#3d9a45"),e.addColorStop(1,"#1f6b32"),t.fillStyle=e,t.fillRect(0,0,128,256),t.strokeStyle="#d7e7a4",t.lineWidth=3,t.beginPath(),t.moveTo(64,0),t.lineTo(64,256),t.stroke(),t.strokeStyle="rgba(20, 70, 28, 0.45)",t.lineWidth=1.5;for(let i=8;i<256;i+=10)t.beginPath(),t.moveTo(64,i),t.lineTo(8,i+16),t.moveTo(64,i),t.lineTo(120,i+16),t.stroke();return ri(s)}function Dy(){const{el:s,ctx:t}=si(128,256),e=t.createLinearGradient(0,0,128,0);e.addColorStop(0,"rgba(180, 220, 235, 0.15)"),e.addColorStop(.5,"rgba(245, 252, 255, 0.95)"),e.addColorStop(1,"rgba(180, 220, 235, 0.15)"),t.fillStyle=e,t.fillRect(0,0,128,256);for(let r=0;r<18;r++){t.strokeStyle=r%2?"rgba(255,255,255,0.85)":"rgba(150, 205, 225, 0.7)",t.lineWidth=2+r%3;const a=8+r*6.5;t.beginPath(),t.moveTo(a,0),t.bezierCurveTo(a+4,80,a-3,160,a+2,256),t.stroke()}const i=ri(s);return i.wrapT=qn,i}function ku(s,t){const{el:e,ctx:i}=si(128,128);i.fillStyle=s,i.fillRect(0,0,128,128),i.fillStyle=t;for(let r=0;r<80;r++)i.fillRect(Math.random()*128,Math.random()*128,3,2);return ri(e,10,10)}let Sr=null;function Uy(s){Sr=s}const ra=(()=>{const s=new Uint8Array([92,78,70,255,168,150,132,255,226,214,196,255,255,255,255,255]),t=new wc(s,4,1);return t.minFilter=ln,t.magFilter=ln,t.needsUpdate=!0,t.colorSpace=Ye,t})();function Pn(s){const t=new z(new ea(s,20),new ne({color:0,transparent:!0,opacity:.34,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.035,t}function ft(s,t={}){const{metalness:e,roughness:i,...r}=t;return new sa({color:s,gradientMap:ra,...r})}function Fr(s=.23,t=.07){const e=new ye,i=new z(new Wn(s,t,10,18),ft(1315860,{roughness:.92}));i.rotation.y=Math.PI/2;const r=new z(new Le(s*.38,s*.38,t*1.3,12),ft(14014684,{metalness:.65,roughness:.28}));r.rotation.z=Math.PI/2;const a=new z(new St(t*.4,s*1.15,.02),ft(11580600,{metalness:.5}));return e.add(i,r,a),e}function rc(s,t,e){const i=new ye,r=ft(13636122,{metalness:.42,roughness:.24}),a=ft(1513239,{roughness:.62}),l=ft(14212836,{metalness:.78,roughness:.22}),c=new z(new St(.46,.045,.62),ft(2894892,{roughness:.8}));c.position.set(0,.33,.06);const u=new z(new vi(.07,.42,4,8),r);u.rotation.x=Math.PI/2,u.position.set(0,.4,.04);const f=new z(new Vt(.3,18,14),r);f.scale.set(.92,.78,1.05),f.position.set(0,.52,-.34);const m=new z(new Vt(.26,16,12),r);m.scale.set(.78,.55,1.35),m.position.set(0,.46,-.02);const p=new z(new Vt(.18,12,10),r);p.scale.set(.42,.95,1.45),p.position.set(-.2,.48,-.08);const _=p.clone();_.position.x=.2;const g=new z(new Vt(.3,16,12,0,Math.PI*2,0,Math.PI*.58),r);g.rotation.x=Math.PI*.92,g.scale.set(.95,1.15,.72),g.position.set(0,.7,.4);const M=new z(new Le(.2,.24,.42,14,1,!1,0,Math.PI),r);M.rotation.y=Math.PI,M.position.set(0,.52,.46);const S=new z(new Vt(.2,14,10),a);S.scale.set(.95,.36,1.25),S.position.set(0,.76,-.2);const y=new z(new St(.28,.05,.16),a);y.position.set(0,.74,-.42);const v=new z(new Wn(.27,.038,8,16,Math.PI*1.15),r);v.rotation.y=Math.PI/2,v.rotation.z=.15,v.position.set(0,.3,-.52);const E=new z(new Wn(.26,.032,8,14,Math.PI),r);E.rotation.y=Math.PI/2,E.position.set(0,.28,.58);const T=Fr();T.position.set(0,.24,.58);const w=Fr();w.position.set(0,.24,-.52);const B=new ye,I=new z(new Le(.022,.028,.46,8),l);I.position.set(0,.9,.4),I.rotation.x=-.18;const U=new z(new Le(.018,.018,.78,8),l);U.rotation.z=Math.PI/2,U.position.set(0,1.1,.36);const N=new z(new Le(.03,.03,.13,8),ft(1710618,{roughness:.85}));N.rotation.z=Math.PI/2,N.position.set(-.36,1.1,.36);const R=N.clone();R.position.x=.36;const A=new z(new Le(.01,.01,.16,6),l);A.position.set(-.34,1.2,.36),A.rotation.z=.45;const O=A.clone();O.position.x=.34,O.rotation.z=-.45;const k=new z(new Vt(.05,10,8),l);k.scale.set(1,.72,.35),k.position.set(-.42,1.28,.36);const q=k.clone();q.position.x=.42,B.add(I,U,N,R,A,O,k,q);const et=new z(new Vt(.085,12,10),ft(16774866,{emissive:16769162,emissiveIntensity:1.35,roughness:.2}));et.scale.set(1,.85,.7),et.position.set(0,.74,.68);const rt=new z(new Wn(.09,.012,8,16),l);rt.position.set(0,.74,.66);const tt=new z(new Vt(.07,10,8),ft(16722474,{emissive:13898772,emissiveIntensity:1.4}));tt.scale.set(1.5,.55,.4),tt.position.set(0,.58,-.64);const lt=new z(new Fe(.38,.16),new ne({map:Rc(s)}));lt.position.set(0,.64,-.68),lt.rotation.y=Math.PI;const X=new z(new St(.08,.1,.04),a);X.position.set(0,.54,-.64);const Mt=new ye,at=ft(13010498,{roughness:.7}),vt=ft(1710618,{roughness:.78}),Gt=ft(2371652,{roughness:.82}),Jt=new z(new vi(.15,.32,5,10),vt);Jt.position.set(0,1.14,-.14),Jt.rotation.x=.32;const Q=new z(new Fe(.32,.36),new ne({map:Qf(t)}));Q.position.set(0,1.16,-.32),Q.rotation.y=Math.PI,Q.rotation.x=-.32;const st=new z(new Vt(.13,10,8),Gt);st.position.set(0,.88,-.16);const dt=new z(new vi(.055,.22,3,6),Gt);dt.position.set(-.1,.7,-.02),dt.rotation.x=1.05;const gt=dt.clone();gt.position.x=.1;const Nt=new z(new vi(.045,.2,3,6),Gt);Nt.position.set(-.11,.48,.16),Nt.rotation.x=.15;const Kt=Nt.clone();Kt.position.x=.11;const te=new z(new St(.09,.06,.16),a);te.position.set(-.11,.36,.2);const we=te.clone();we.position.x=.11;const ee=new z(new vi(.038,.3,3,6),vt);ee.position.set(-.2,1.08,.1),ee.rotation.x=1.05,ee.rotation.z=.42;const Te=ee.clone();Te.position.x=.2,Te.rotation.z=-.42;const V=new z(new Vt(.042,8,6),at);V.position.set(-.34,1.1,.36);const Qe=V.clone();Qe.position.x=.34;const he=new z(new Le(.045,.05,.08,8),at);he.position.set(0,1.36,-.08);const le=e==="white"?16053492:e==="invite"?13938487:1447446,kt=new z(new Vt(.165,16,12),ft(le,{roughness:.32}));kt.scale.set(1,.92,1.05),kt.position.set(0,1.5,-.06);const Me=new z(new Vt(.15,14,10,0,Math.PI*2,.15,Math.PI*.42),ft(1714224,{metalness:.45,roughness:.12,transparent:!0,opacity:.78}));Me.rotation.x=1.15,Me.position.set(0,1.48,.02);const Ht=new z(new Wn(.15,.012,6,16,Math.PI),ft(le,{roughness:.35}));Ht.rotation.x=Math.PI/2,Ht.position.set(0,1.42,.04);const D=new z(new Fe(.16,.55),new Rn({color:15778841,side:Ne,roughness:.7}));D.position.set(.08,1.22,-.34),Mt.add(Jt,Q,st,dt,gt,Nt,Kt,te,we,ee,Te,V,Qe,he,kt,Me,Ht,D),i.userData.scarf=D;const C=new z(new Le(.028,.034,.28,8),ft(9080982,{metalness:.7}));C.rotation.x=Math.PI/2,C.position.set(.16,.3,-.72);const j=new z(new Nn(.055,.48,7),new ne({color:16742936,transparent:!0,opacity:.95}));j.rotation.x=-Math.PI/2,j.position.set(.16,.3,-1.05);const ot=new z(new Nn(.028,.3,7),new ne({color:8057087,transparent:!0,opacity:.95}));ot.rotation.x=-Math.PI/2,ot.position.set(.16,.3,-.96);const ht=new z(new Vt(.045,6,5),new ne({color:16756736,transparent:!0,opacity:.7}));ht.scale.set(.7,.7,2.4),ht.position.set(.16,.3,-1.28),i.add(C),j.visible=!1,ot.visible=!1,ht.visible=!1,i.add(c,u,f,m,p,_,g,M,S,y,v,E,T,w,B,et,rt,tt,lt,X,Mt,j,ot,ht,Pn(.85)),i.userData.rider=Mt,i.userData.torso=Q,i.userData.spin=[T,w],i.userData.flame=[j,ot,ht];const it=new z(new Nn(.55,3.2,12,1,!0),new ne({color:16773570,transparent:!0,opacity:.12,depthWrite:!1,side:Ne}));return it.rotation.x=Math.PI/2,it.position.set(0,.55,2.1),i.add(it),i}function Ny(s,t){const i=s.userData.torso.material;i.map=Qf(t),i.needsUpdate=!0}function Oy(s,t){const e=new ye;if(s==="bus"){const i=new z(new St(1.98,1.22,5.15),ft(1920913,{roughness:.32}));i.position.y=1.08;const r=new z(new Vt(.96,12,8),ft(16054267,{roughness:.32}));r.scale.set(1.02,.7,.52),r.position.set(0,1.05,2.28);const a=new z(new St(2.02,.42,5.2),ft(16054267));a.position.y=1.18;const l=new z(new St(2,.28,5.18),ft(1457784));l.position.y=.52;const c=new z(new Vt(.98,12,8),ft(16251903));c.scale.set(1.02,.26,2.45),c.position.y=1.78,e.add(l);const u=ft(9352392,{metalness:.35,roughness:.12,transparent:!0,opacity:.88}),f=new z(new Fe(1.55,.72),u);f.position.set(0,1.46,2.56);const m=f.clone();m.position.z=-2.56,m.rotation.y=Math.PI;for(const v of[-1.4,-.4,.6,1.5]){const E=new z(new Fe(.72,.46),u);E.position.set(.94,1.32,v),E.rotation.y=Math.PI/2;const T=E.clone();T.position.x=-.94,T.rotation.y=-Math.PI/2,e.add(E,T)}const p=new z(new Vt(.11,8,6),ft(16773828,{emissive:16769162,emissiveIntensity:.9}));p.position.set(-.55,.72,2.52);const _=p.clone();_.position.x=.55;const g=new z(new St(.22,.12,.04),ft(16722474,{emissive:11145232,emissiveIntensity:.8}));g.position.set(-.6,.85,-2.56);const M=g.clone();M.position.x=.6;for(const[v,E]of[[-.78,1.5],[.78,1.5],[-.78,-1.5],[.78,-1.5]]){const T=Fr(.32,.1);T.position.set(v,.34,E),e.add(T)}const S=new z(new Fe(1.35,.32),new ne({map:Rc("KADAMBA")}));S.position.set(0,1.62,-2.55),S.rotation.y=Math.PI;const y=new z(new Fe(1.25,.26),new ne({map:Bi(["PANAJI"],"#f4f1e6","#121212",512,128)}));y.position.set(0,1.82,2.55),e.add(i,r,a,c,f,m,p,_,g,M,S,y,Pn(1.6))}else if(s==="cow"){const i=ft(16052194,{roughness:.85}),r=ft(8011298,{roughness:.86}),a=new z(new Vt(.46,12,10),i);a.scale.set(.62,.58,1.95),a.position.y=1.16;const l=new z(new Vt(.28,10,8),ft(15258292));l.scale.set(.9,.45,1.5),l.position.set(0,.82,.02);const c=new z(new Vt(.2,8,6),i);c.position.set(0,1.18,.22);const u=new z(new Vt(.24,10,8),i);u.scale.set(.9,.82,1.2),u.position.set(0,.98,.82);const f=new z(new Le(.12,.16,.28,8),i);f.position.set(0,.92,.62),f.rotation.x=.7,e.add(f);const m=new z(new Vt(.09,6,6),i);m.scale.set(.45,1.15,.35),m.position.set(-.2,1.05,.74);const p=m.clone();p.position.x=.2;const _=new z(new Vt(.12,8,6),ft(15186084));_.position.set(0,.86,1.05);const g=new z(new Nn(.035,.28,6),ft(15259568));g.position.set(-.12,1.22,.74),g.rotation.z=.7;const M=g.clone();M.position.x=.12,M.rotation.z=-.7;const S=new z(new Vt(.22,8,6),r);S.scale.set(1.05,.62,1.45),S.position.set(.24,.98,.04);const y=S.clone();y.position.set(-.2,.94,-.28),y.scale.set(.9,.55,1.15);const v=S.clone();v.position.set(.08,1.02,-.42),v.scale.set(.7,.45,.8);const E=new z(new Le(.028,.02,.62,6),i);E.position.set(0,.78,-.92),E.rotation.x=.35;const T=new z(new Vt(.07,6,6),r);T.position.set(0,.46,-1.02),e.add(v,T);for(const[w,B]of[[-.3,.42],[.3,.42],[-.3,-.5],[.3,-.5]]){const I=new z(new Le(.05,.058,.86,6),ft(12888194));I.position.set(w,.44,B);const U=new z(new Le(.062,.062,.07,6),ft(2763306));U.position.set(w,.04,B),e.add(I,U)}e.add(a,l,c,u,m,p,_,g,M,S,y,E,Pn(.95)),e.scale.setScalar(1.28)}else if(s==="rival"){const i=Xy(t);e.add(i,Pn(.7)),e.userData.spin=i.userData.spin}else if(s==="boost"){for(let i=0;i<3;i++){const r=new z(new Nn(.28,.42,3),new ne({color:i===1?8057087:16761162}));r.rotation.x=-Math.PI/2,r.position.set(0,.08,-.42+i*.38),e.add(r)}e.add(Pn(.55))}else if(s==="ramp"){const i=new z(new St(1.9,.16,2.8),ft(15778841,{roughness:.45}));i.position.set(0,.42,.1),i.rotation.x=-.34;const r=new z(new St(1.95,.7,.18),ft(1513239));r.position.set(0,.38,1.35);for(let u=0;u<5;u++){const f=new z(new St(1.92,.04,.18),ft(u%2?1513239:16769162));f.position.set(0,.52,-.9+u*.48),f.rotation.x=-.34,e.add(f)}for(const u of[-.95,.95]){const f=new z(new St(.08,.08,2.6),ft(15778841));f.position.set(u,.72,.05),f.rotation.x=-.34,e.add(f)}const a=new z(new Fe(2.15,.62),new ne({map:Bi(["ZUARI RAMP","WORK IN PROGRESS"],"#111111","#ffe08a",768,220),side:Ne}));a.position.set(0,1.45,-1.25),a.rotation.y=Math.PI;const l=new z(new St(.08,1.35,.08),ft(3355443));l.position.set(.85,.68,-1.25);const c=l.clone();c.position.x=-.85,e.add(i,r,a,l,c,Pn(1.2))}else if(s==="taxi"||s==="hatch"||s==="jeep"||s==="delivery"){const i=Vy(s);e.add(i,Pn(s==="delivery"?.7:1.15)),e.userData.spin=i.userData.spin}else if(s==="barrier"){const i=ft(15909656,{roughness:.42}),r=ft(1315860,{roughness:.5}),a=ft(2894892,{metalness:.35,roughness:.55});for(const l of[-.7,.7]){const c=new z(new St(.08,.98,.08),i);c.position.set(l,.5,.2),c.rotation.x=.32;const u=c.clone();u.position.z=-.2,u.rotation.x=-.32;const f=new z(new St(.34,.1,.58),a);f.position.set(l,.05,0);const m=new z(new St(.3,.12,.22),ft(12891274,{roughness:.95}));m.position.set(l,.14,.28),e.add(c,u,f,m)}for(const l of[.52,.86]){for(let u=0;u<7;u++){const f=new z(new St(.2,.15,.07),u%2?r:i);f.position.set(-.6+u*.2,l,0),e.add(f)}const c=new z(new St(1.48,.035,.08),ft(16774866,{emissive:16770976,emissiveIntensity:.7,roughness:.25}));c.position.set(0,l+.09,.01),e.add(c)}for(const l of[-1.02,1.02]){const c=new z(new Nn(.13,.42,10),ft(15690258,{roughness:.55}));c.position.set(l,.24,.22);const u=new z(new Le(.075,.095,.06,10),ft(16052712));u.position.set(l,.28,.22);const f=new z(new St(.28,.045,.28),a);f.position.set(l,.025,.22),e.add(c,u,f)}e.add(Pn(1.05))}else if(s==="pothole"){const i=new z(new Le(.48,.64,.08,16),ft(591879,{roughness:1}));i.position.y=.05;const r=Do(.5,789258,.07),a=Do(.78,9077366,.112),l=Do(.98,6047282,.094),c=Do(.64,2762532,.088);for(let p=0;p<14;p++){const _=new z(new na(.045+p%4*.016,0),ft(p%2?10129796:3814446,{roughness:1})),g=p*.45;_.position.set(Math.cos(g)*(.72+p%3*.06),.118,Math.sin(g)*(.66+p%2*.07)),_.rotation.set(p*.4,p*.7,p*.2),e.add(_)}for(const[p,_,g,M]of[[.32,.38,.7,.86],[-.36,.22,-.9,.7],[.1,-.42,.2,.78]]){const S=new z(new St(M,.014,.034),ft(1710102,{roughness:1}));S.position.set(p,.114,_),S.rotation.y=g,e.add(S)}const u=new z(new Nn(.14,.46,10),ft(15690258,{roughness:.55}));u.position.set(1.02,.3,-.22);const f=new z(new Le(.08,.1,.06,10),ft(16249834));f.position.set(1.02,.34,-.22);const m=new z(new St(.3,.045,.3),ft(2236962));m.position.set(1.02,.09,-.22),e.add(l,a,c,i,r,u,f,m,Pn(1.05))}else{const i=new z(new St(1.7,.1,.46),ft(14726179));i.position.y=.14;for(let r=-3;r<=3;r++){const a=new z(new St(.16,.11,.47),ft(r%2===0?1710618:14726179));a.position.set(r*.22,.15,0),e.add(a)}e.add(i,Pn(.9))}return e}function Fy(){const t=[],e=[],i=[],r=(l,c,u,f,m)=>(t.push(l,c,u),e.push(f,m),t.length/3-1);for(let l=0;l<=8;l++){const c=l/8,u=c*2.15,f=Math.sin(c*Math.PI)*.28-c*c*.95,m=.07+Math.sin(c*Math.PI)*.16;if(r(-m,f,u,0,c),r(m,f,u,1,c),l<8){const p=l*2;i.push(p,p+1,p+2,p+1,p+3,p+2)}}for(let l=1;l<8;l++){const c=l/8,u=c*2.15,f=Math.sin(c*Math.PI)*.28-c*c*.95,m=.28*Math.sin(c*Math.PI);for(const p of[-1,1]){const _=r(p*.04,f,u,.5,c),g=r(p*m,f-.04,u+.16,p<0?0:1,c),M=r(p*.05,f-.02,u+.28,.5,c+.08);i.push(_,g,M)}}const a=new We;return a.setAttribute("position",new ge(t,3)),a.setAttribute("uv",new ge(e,2)),a.setIndex(i),a.computeVertexNormals(),a}const zy=Fy();function By(){const s=new ye,t=ft(9067058,{roughness:.92}),e=ft(7226662,{roughness:.95});let i=0,r=0;for(let c=0;c<9;c++){const u=.13-c*.005,f=new z(new Le(u-.008,u,.42,8),t);r+=.035,i+=.38,f.position.set(r,i,0),f.rotation.z=-.07;const m=new z(new Wn(u+.01,.018,5,10),e);m.rotation.x=Math.PI/2,m.position.set(r,i+.16,0),s.add(f,m)}const a=new ye;a.position.set(r,i+.12,0);const l=new sa({map:Iy(),color:16777215,gradientMap:ra,side:Ne});for(let c=0;c<8;c++){const u=new z(zy,l);u.rotation.y=c/8*Math.PI*2,u.rotation.x=.72+c%2*.12,u.rotation.z=(c%2===0?1:-1)*.08,a.add(u)}for(let c=0;c<4;c++){const u=new z(new Vt(.085,8,6),ft(7029286,{roughness:.8}));u.position.set(Math.cos(c*1.7)*.14,-.1,Math.sin(c*1.7)*.14),a.add(u)}return s.add(a,Pn(.7)),s.userData.crown=a,s}function ky(){const s=new ye,t=new z(new Le(.16,.24,2.4,7),ft(5913122,{roughness:.9}));t.position.y=1.2;const e=ft(1926192,{roughness:.88}),i=ft(3114048,{roughness:.82}),r=[[0,2.35,0,1.25,!1],[.85,2.15,.25,.9,!0],[-.8,2.2,-.2,.95,!0],[.2,2.95,-.25,.78,!1],[-.25,1.9,.7,.72,!0],[.45,2.55,.55,.6,!1],[-.5,2.7,-.45,.58,!0]];s.add(t);for(const[a,l,c,u,f]of r){const m=new z(new Vt(u,8,6),f?i:e);m.scale.set(1.15,.78,1.05),m.position.set(a,l,c),s.add(m)}return s.add(Pn(1.1)),s}const Hu=new Map;function Hy(s,t){const e=`${s}|${t}`,i=Hu.get(e);if(i)return i;const r=Ly(s,t);return Hu.set(e,r),r}function Gy(s,t=!1,e="#2f6b45"){const i=new ye,r=t?5.8:4.5,a=`#${s.toString(16).padStart(6,"0")}`,l=Sr?Sr.clone():Hy(a,e);Sr&&(l.wrapS=qn,l.wrapT=qn,l.repeat.set(1,t?1.35:1),l.needsUpdate=!0);const c=new z(new St(4.4,r,3.8),new Rn({map:l,color:Sr?s:16777215,roughness:.78,metalness:.02}));c.position.y=r/2+.12;const u=new z(new St(4.55,.28,3.95),ft(15985368));u.position.y=.14;const f=new z(new St(5.5,.18,4.9),new Rn({map:sc(),roughness:.82}));f.position.y=r+.2;const m=new z(new Nn(3.55,1.55,4),new sa({map:sc(),color:16765636,gradientMap:ra}));m.position.y=r+.9,m.rotation.y=Math.PI/4;for(const y of[-2.15,2.15]){const v=new z(new St(.16,r,.16),ft(16249834));v.position.set(y,r/2+.12,1.92),i.add(v)}const p=new z(new St(4.55,.14,3.95),ft(16249834));p.position.y=r+.02;const _=new z(new St(2.6,.08,.72),ft(16249318));_.position.set(0,2.5,2.1),i.add(p);const g=new ye,M=new z(new St(2.6,.04,.04),ft(2763306,{metalness:.55}));M.position.set(0,2.92,2.42),g.add(M);for(let y=-4;y<=4;y++){const v=new z(new St(.03,.4,.03),ft(2763306,{metalness:.5}));v.position.set(y*.3,2.72,2.42),g.add(v)}const S=new z(new Vt(.28,8,6),ft(12860266,{roughness:.8}));return S.scale.set(1.4,.7,.8),S.position.set(-1.6,1.1,1.95),i.add(c,u,f,m,_,g,S),i}function Gu(s){const t=new ye,e=new z(new Fe(5.4,2.5),new ne({map:Bi(s,"#121212","#ffffff"),side:Ne}));e.position.y=2.7;const i=new z(new St(5.6,2.7,.1),ft(3815994,{metalness:.45}));i.position.set(0,2.7,-.06);const r=new z(new Le(.07,.08,2.6,8),ft(5921370,{metalness:.55}));r.position.set(-1.9,1.3,-.08);const a=r.clone();a.position.x=1.9;const l=new z(new St(3.9,.06,.06),ft(4868682,{metalness:.5}));return l.position.set(0,1.5,-.08),t.add(i,e,r,a,l,Pn(1.4)),t}function Do(s,t,e){const i=new Xf,r=16;for(let l=0;l<=r;l++){const c=l/r*Math.PI*2,u=s*(.82+l*13%5*.05),f=Math.cos(c)*u,m=Math.sin(c)*u;l===0?i.moveTo(f,m):i.lineTo(f,m)}const a=new z(new Cc(i),ft(t,{roughness:1}));return a.rotation.x=-Math.PI/2,a.position.y=e,a}function Vy(s){const t=new ye,e=[],i=(r,a,l=.28)=>{const c=new z(new Le(l,l,.16,10),ft(1513239,{roughness:.9}));c.rotation.z=Math.PI/2,c.position.set(r,l,a),t.add(c),e.push(c)};if(s==="delivery"){const r=new z(new St(.42,.28,1.15),ft(15778841,{roughness:.4}));r.position.y=.48;const a=new z(new St(.5,.42,.42),ft(2059066));a.position.set(0,.78,-.42);const l=new z(new vi(.12,.28,3,6),ft(2902652));l.position.set(0,.95,.02);const c=new z(new Vt(.13,8,6),ft(16053492));c.position.set(0,1.28,.02),i(0,.42,.2),i(0,-.42,.2),t.add(r,a,l,c)}else{const r=s==="taxi"?15778841:s==="jeep"?3093296:s==="hatch"?13777723:12963542,a=s==="taxi"?1513239:s==="jeep"?3817528:2764854,l=new z(new St(1.52,.4,s==="jeep"?2.55:2.85),ft(r,{roughness:.3,metalness:.22}));l.position.y=.5;const c=new z(new Vt(.72,10,8),ft(r,{roughness:.28,metalness:.25}));c.scale.set(1.02,.28,.78),c.position.set(0,.6,.92);const u=new z(new Vt(.62,10,8),ft(r));u.scale.set(1.15,.28,.55),u.position.set(0,.58,-1.05);const f=new z(new St(1.32,s==="jeep"?.08:.46,s==="jeep"?1.05:1.28),ft(a,{roughness:.3}));f.position.set(0,s==="jeep"?1.16:.96,s==="jeep"?-.2:-.08);const m=new z(new Fe(1.16,.36),ft(7315124,{metalness:.45,roughness:.08,transparent:!0,opacity:.78}));m.position.set(0,.94,s==="jeep"?.38:.56),m.rotation.x=-.48;const p=m.clone();p.position.z=-.68,p.rotation.x=.42;const _=new z(new St(1.5,.12,.12),ft(2763306));_.position.set(0,.32,1.42),t.add(c,u,p,_);const g=new z(new Vt(.09,8,6),ft(16773828,{emissive:16769162,emissiveIntensity:.9}));g.position.set(-.5,.52,1.4);const M=g.clone();M.position.x=.5;const S=new z(new St(.22,.1,.05),ft(16722474,{emissive:11145232,emissiveIntensity:.8}));S.position.set(-.48,.52,-1.42);const y=S.clone();if(y.position.x=.48,t.add(S,y),s==="taxi"){const E=new z(new St(.58,.18,.18),new ne({map:Bi(["TAXI"],"#111111","#f0c419",256,96)}));E.position.set(0,1.38,.08);const T=new z(new St(1.05,.04,.7),ft(2763306,{metalness:.4}));T.position.set(0,1.24,-.15),t.add(E,T)}if(s==="jeep"){const E=new z(new Wn(.62,.035,6,12,Math.PI),ft(1710618,{metalness:.4}));E.rotation.y=Math.PI/2,E.position.set(0,.78,-.15),t.add(E)}for(const[E,T]of[[-.68,.85],[.68,.85],[-.68,-.85],[.68,-.85]]){const w=Fr(.28,.08);w.position.set(E,.28,T),t.add(w),e.push(w)}const v=new z(new Fe(.36,.12),new ne({map:Rc(s==="taxi"?"GA 01":"GA 03")}));v.position.set(0,.4,-1.46),v.rotation.y=Math.PI,t.add(l,f,m,g,M,v)}return t.userData.spin=e,t}function Wy(s){const t=new ye,e=ft(3814444,{metalness:.4,roughness:.42}),i=new z(new St(.22,5.7,.22),e);i.position.set(-4.35,2.85,0);const r=i.clone();r.position.x=4.35;const a=new z(new St(9,.18,.22),e);a.position.y=5.62;const l=new z(new Fe(3.8,.62),new ne({map:Bi([s],"#111111","#ffd27a",1024,256),side:Ne}));return l.position.set(0,5.18,-.08),l.rotation.y=Math.PI,t.add(i,r,a,l),t}function Zy(){const s=new ye,t=new z(new St(3.2,.05,4.4),ft(2761752,{emissive:3811856,emissiveIntensity:.2}));t.position.y=.03;const e=new z(new St(.12,2.4,.12),ft(3814444));e.position.set(-1.3,1.2,-1.6);const i=e.clone();i.position.x=1.3;const r=new z(new St(3,.1,2.2),ft(5913112,{emissive:16756736,emissiveIntensity:.25}));r.position.set(0,2.4,-1.4);const a=new z(new Fe(2.2,.46),new ne({map:Bi(["PITSTOP"],"#111111","#ffd27a",1024,256),side:Ne}));return a.position.set(0,2.05,-.4),a.rotation.y=Math.PI,s.add(t,e,i,r,a),s}const Vu=[2060267,3120708,15778841,16052714,14904108,8080895,1746598];function Xy(s){const t=new ye;let e=0;for(let _=0;_<s.length;_++)e=(e+s.charCodeAt(_)*(_+3))%Vu.length;const i=Vu[e],r=new z(new Vt(.3,12,10),ft(i,{metalness:.35,roughness:.28}));r.scale.set(.9,.72,1.4),r.position.set(0,.5,-.08);const a=new z(new Vt(.24,10,8),ft(i,{metalness:.3,roughness:.3}));a.scale.set(.95,1.1,.72),a.position.set(0,.66,.4);const l=new z(new Vt(.16,8,6),ft(1513239));l.scale.set(1,.4,1.3),l.position.set(0,.74,-.18);const c=new z(new vi(.13,.3,3,6),ft(e%2?1911364:1710618));c.position.set(0,1.08,-.1),c.rotation.x=.25;const u=new z(new Vt(.15,10,8),ft(e%3===0?16053492:2105376));u.position.set(0,1.42,-.04);const f=new z(new Vt(.05,8,6),ft(16722474,{emissive:13898772,emissiveIntensity:1.1}));f.position.set(0,.52,-.52),t.add(l,f);const m=[];for(const _ of[.5,-.46]){const g=Fr(.22,.06);g.position.set(0,.22,_),t.add(g),m.push(g)}const p=new z(new Le(.016,.016,.62,6),ft(14212836,{metalness:.6}));return p.rotation.z=Math.PI/2,p.position.set(0,1.02,.34),t.add(r,a,c,u,p),t.scale.setScalar(1.18),t.userData.spin=m,t}function qy(){const s=new ye,t=[14826299,15778841,3120708,3108827,16052714],e=new z(new Le(.015,.015,8.4,5),ft(3811868));e.rotation.z=Math.PI/2,e.position.y=5.58,s.add(e);for(const i of[-4.15,4.15]){const r=new z(new Le(.05,.06,5.5,6),ft(5916212));r.position.set(i,2.75,0),s.add(r)}for(let i=0;i<9;i++){const r=new z(new Nn(.11,.28,3),ft(t[i%t.length],{roughness:.7}));r.rotation.x=Math.PI,r.position.set(-3.4+i*.85,5.28,0),s.add(r)}return s}function Yy(){const s=new ye,t=ft(3111480,{roughness:.8}),e=ft(14826394,{roughness:.55}),i=new z(new Le(.05,.07,.7,6),ft(6963752));i.position.y=.35,s.add(i);for(let r=0;r<7;r++){const a=new z(new Vt(.32+r%2*.1,8,6),r%2?e:t);a.position.set((r-3)*.2,.7+r%3*.14,r%2*.14),s.add(a)}return s}function jy(){const s=new ye,t=new z(new St(3.4,2.1,2.5),ft(12886122));t.position.y=1.05;const e=new z(new St(3.5,.08,2.6),ft(9069112));e.position.y=2.12;const i=new z(new Nn(2.5,.85,4),new sa({map:sc(),gradientMap:ra}));i.position.y=2.55,i.rotation.y=Math.PI/4;const r=new z(new St(3.2,.06,1.1),ft(13777711));r.position.set(0,1.85,1.5),r.rotation.x=.25;const a=new z(new Fe(1.6,.4),new ne({map:Bi(["SHACK"],"#1b4d3e","#f6e7b2",512,160)}));return a.position.set(0,1.55,1.28),s.add(t,e,i,r,a),s}class Ky{constructor(t,e,i){ae(this,"renderer");ae(this,"scene",new Hf);ae(this,"camera",new Ln(40,1,.1,40));ae(this,"scooter");ae(this,"host");this.host=t,this.renderer=new kf({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),t.appendChild(this.renderer.domElement),this.scene.background=new ie(16777215),this.scene.add(new Jf(16777215,12303291,1.1));const r=new $f(16777215,1.2);r.position.set(3,6,4),this.scene.add(r),this.scooter=rc("GA 01",e,i),this.scene.add(this.scooter),this.camera.position.set(1.55,1.28,-3.15),this.camera.lookAt(0,.82,0),this.resize()}setLook(t,e){this.scene.remove(this.scooter),this.scooter=rc("GA 01",t,e),this.scene.add(this.scooter),Ny(this.scooter,t)}resize(){const t=this.host.clientWidth||320,e=this.host.clientHeight||240;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}render(t){this.scooter.rotation.y=Math.sin(t*7e-4)*.4,this.renderer.render(this.scene,this.camera)}dispose(){this.renderer.dispose(),this.renderer.domElement.remove()}}function Jy(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var wr={exports:{}};/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */var $y=wr.exports,Wu;function Qy(){return Wu||(Wu=1,function(s,t){(function(e,i){i(t)})($y,function(e){var i="1.9.4";function r(n){var o,h,d,x;for(h=1,d=arguments.length;h<d;h++){x=arguments[h];for(o in x)n[o]=x[o]}return n}var a=Object.create||function(){function n(){}return function(o){return n.prototype=o,new n}}();function l(n,o){var h=Array.prototype.slice;if(n.bind)return n.bind.apply(n,h.call(arguments,1));var d=h.call(arguments,2);return function(){return n.apply(o,d.length?d.concat(h.call(arguments)):arguments)}}var c=0;function u(n){return"_leaflet_id"in n||(n._leaflet_id=++c),n._leaflet_id}function f(n,o,h){var d,x,b,F;return F=function(){d=!1,x&&(b.apply(h,x),x=!1)},b=function(){d?x=arguments:(n.apply(h,arguments),setTimeout(F,o),d=!0)},b}function m(n,o,h){var d=o[1],x=o[0],b=d-x;return n===d&&h?n:((n-x)%b+b)%b+x}function p(){return!1}function _(n,o){if(o===!1)return n;var h=Math.pow(10,o===void 0?6:o);return Math.round(n*h)/h}function g(n){return n.trim?n.trim():n.replace(/^\s+|\s+$/g,"")}function M(n){return g(n).split(/\s+/)}function S(n,o){Object.prototype.hasOwnProperty.call(n,"options")||(n.options=n.options?a(n.options):{});for(var h in o)n.options[h]=o[h];return n.options}function y(n,o,h){var d=[];for(var x in n)d.push(encodeURIComponent(h?x.toUpperCase():x)+"="+encodeURIComponent(n[x]));return(!o||o.indexOf("?")===-1?"?":"&")+d.join("&")}var v=/\{ *([\w_ -]+) *\}/g;function E(n,o){return n.replace(v,function(h,d){var x=o[d];if(x===void 0)throw new Error("No value provided for variable "+h);return typeof x=="function"&&(x=x(o)),x})}var T=Array.isArray||function(n){return Object.prototype.toString.call(n)==="[object Array]"};function w(n,o){for(var h=0;h<n.length;h++)if(n[h]===o)return h;return-1}var B="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function I(n){return window["webkit"+n]||window["moz"+n]||window["ms"+n]}var U=0;function N(n){var o=+new Date,h=Math.max(0,16-(o-U));return U=o+h,window.setTimeout(n,h)}var R=window.requestAnimationFrame||I("RequestAnimationFrame")||N,A=window.cancelAnimationFrame||I("CancelAnimationFrame")||I("CancelRequestAnimationFrame")||function(n){window.clearTimeout(n)};function O(n,o,h){if(h&&R===N)n.call(o);else return R.call(window,l(n,o))}function k(n){n&&A.call(window,n)}var q={__proto__:null,extend:r,create:a,bind:l,get lastId(){return c},stamp:u,throttle:f,wrapNum:m,falseFn:p,formatNum:_,trim:g,splitWords:M,setOptions:S,getParamString:y,template:E,isArray:T,indexOf:w,emptyImageUrl:B,requestFn:R,cancelFn:A,requestAnimFrame:O,cancelAnimFrame:k};function et(){}et.extend=function(n){var o=function(){S(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},h=o.__super__=this.prototype,d=a(h);d.constructor=o,o.prototype=d;for(var x in this)Object.prototype.hasOwnProperty.call(this,x)&&x!=="prototype"&&x!=="__super__"&&(o[x]=this[x]);return n.statics&&r(o,n.statics),n.includes&&(rt(n.includes),r.apply(null,[d].concat(n.includes))),r(d,n),delete d.statics,delete d.includes,d.options&&(d.options=h.options?a(h.options):{},r(d.options,n.options)),d._initHooks=[],d.callInitHooks=function(){if(!this._initHooksCalled){h.callInitHooks&&h.callInitHooks.call(this),this._initHooksCalled=!0;for(var b=0,F=d._initHooks.length;b<F;b++)d._initHooks[b].call(this)}},o},et.include=function(n){var o=this.prototype.options;return r(this.prototype,n),n.options&&(this.prototype.options=o,this.mergeOptions(n.options)),this},et.mergeOptions=function(n){return r(this.prototype.options,n),this},et.addInitHook=function(n){var o=Array.prototype.slice.call(arguments,1),h=typeof n=="function"?n:function(){this[n].apply(this,o)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(h),this};function rt(n){if(!(typeof L>"u"||!L||!L.Mixin)){n=T(n)?n:[n];for(var o=0;o<n.length;o++)n[o]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var tt={on:function(n,o,h){if(typeof n=="object")for(var d in n)this._on(d,n[d],o);else{n=M(n);for(var x=0,b=n.length;x<b;x++)this._on(n[x],o,h)}return this},off:function(n,o,h){if(!arguments.length)delete this._events;else if(typeof n=="object")for(var d in n)this._off(d,n[d],o);else{n=M(n);for(var x=arguments.length===1,b=0,F=n.length;b<F;b++)x?this._off(n[b]):this._off(n[b],o,h)}return this},_on:function(n,o,h,d){if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}if(this._listens(n,o,h)===!1){h===this&&(h=void 0);var x={fn:o,ctx:h};d&&(x.once=!0),this._events=this._events||{},this._events[n]=this._events[n]||[],this._events[n].push(x)}},_off:function(n,o,h){var d,x,b;if(this._events&&(d=this._events[n],!!d)){if(arguments.length===1){if(this._firingCount)for(x=0,b=d.length;x<b;x++)d[x].fn=p;delete this._events[n];return}if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}var F=this._listens(n,o,h);if(F!==!1){var Y=d[F];this._firingCount&&(Y.fn=p,this._events[n]=d=d.slice()),d.splice(F,1)}}},fire:function(n,o,h){if(!this.listens(n,h))return this;var d=r({},o,{type:n,target:this,sourceTarget:o&&o.sourceTarget||this});if(this._events){var x=this._events[n];if(x){this._firingCount=this._firingCount+1||1;for(var b=0,F=x.length;b<F;b++){var Y=x[b],$=Y.fn;Y.once&&this.off(n,$,Y.ctx),$.call(Y.ctx||this,d)}this._firingCount--}}return h&&this._propagateEvent(d),this},listens:function(n,o,h,d){typeof n!="string"&&console.warn('"string" type argument expected');var x=o;typeof o!="function"&&(d=!!o,x=void 0,h=void 0);var b=this._events&&this._events[n];if(b&&b.length&&this._listens(n,x,h)!==!1)return!0;if(d){for(var F in this._eventParents)if(this._eventParents[F].listens(n,o,h,d))return!0}return!1},_listens:function(n,o,h){if(!this._events)return!1;var d=this._events[n]||[];if(!o)return!!d.length;h===this&&(h=void 0);for(var x=0,b=d.length;x<b;x++)if(d[x].fn===o&&d[x].ctx===h)return x;return!1},once:function(n,o,h){if(typeof n=="object")for(var d in n)this._on(d,n[d],o,!0);else{n=M(n);for(var x=0,b=n.length;x<b;x++)this._on(n[x],o,h,!0)}return this},addEventParent:function(n){return this._eventParents=this._eventParents||{},this._eventParents[u(n)]=n,this},removeEventParent:function(n){return this._eventParents&&delete this._eventParents[u(n)],this},_propagateEvent:function(n){for(var o in this._eventParents)this._eventParents[o].fire(n.type,r({layer:n.target,propagatedFrom:n.target},n),!0)}};tt.addEventListener=tt.on,tt.removeEventListener=tt.clearAllEventListeners=tt.off,tt.addOneTimeEventListener=tt.once,tt.fireEvent=tt.fire,tt.hasEventListeners=tt.listens;var lt=et.extend(tt);function X(n,o,h){this.x=h?Math.round(n):n,this.y=h?Math.round(o):o}var Mt=Math.trunc||function(n){return n>0?Math.floor(n):Math.ceil(n)};X.prototype={clone:function(){return new X(this.x,this.y)},add:function(n){return this.clone()._add(at(n))},_add:function(n){return this.x+=n.x,this.y+=n.y,this},subtract:function(n){return this.clone()._subtract(at(n))},_subtract:function(n){return this.x-=n.x,this.y-=n.y,this},divideBy:function(n){return this.clone()._divideBy(n)},_divideBy:function(n){return this.x/=n,this.y/=n,this},multiplyBy:function(n){return this.clone()._multiplyBy(n)},_multiplyBy:function(n){return this.x*=n,this.y*=n,this},scaleBy:function(n){return new X(this.x*n.x,this.y*n.y)},unscaleBy:function(n){return new X(this.x/n.x,this.y/n.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=Mt(this.x),this.y=Mt(this.y),this},distanceTo:function(n){n=at(n);var o=n.x-this.x,h=n.y-this.y;return Math.sqrt(o*o+h*h)},equals:function(n){return n=at(n),n.x===this.x&&n.y===this.y},contains:function(n){return n=at(n),Math.abs(n.x)<=Math.abs(this.x)&&Math.abs(n.y)<=Math.abs(this.y)},toString:function(){return"Point("+_(this.x)+", "+_(this.y)+")"}};function at(n,o,h){return n instanceof X?n:T(n)?new X(n[0],n[1]):n==null?n:typeof n=="object"&&"x"in n&&"y"in n?new X(n.x,n.y):new X(n,o,h)}function vt(n,o){if(n)for(var h=o?[n,o]:n,d=0,x=h.length;d<x;d++)this.extend(h[d])}vt.prototype={extend:function(n){var o,h;if(!n)return this;if(n instanceof X||typeof n[0]=="number"||"x"in n)o=h=at(n);else if(n=Gt(n),o=n.min,h=n.max,!o||!h)return this;return!this.min&&!this.max?(this.min=o.clone(),this.max=h.clone()):(this.min.x=Math.min(o.x,this.min.x),this.max.x=Math.max(h.x,this.max.x),this.min.y=Math.min(o.y,this.min.y),this.max.y=Math.max(h.y,this.max.y)),this},getCenter:function(n){return at((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,n)},getBottomLeft:function(){return at(this.min.x,this.max.y)},getTopRight:function(){return at(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(n){var o,h;return typeof n[0]=="number"||n instanceof X?n=at(n):n=Gt(n),n instanceof vt?(o=n.min,h=n.max):o=h=n,o.x>=this.min.x&&h.x<=this.max.x&&o.y>=this.min.y&&h.y<=this.max.y},intersects:function(n){n=Gt(n);var o=this.min,h=this.max,d=n.min,x=n.max,b=x.x>=o.x&&d.x<=h.x,F=x.y>=o.y&&d.y<=h.y;return b&&F},overlaps:function(n){n=Gt(n);var o=this.min,h=this.max,d=n.min,x=n.max,b=x.x>o.x&&d.x<h.x,F=x.y>o.y&&d.y<h.y;return b&&F},isValid:function(){return!!(this.min&&this.max)},pad:function(n){var o=this.min,h=this.max,d=Math.abs(o.x-h.x)*n,x=Math.abs(o.y-h.y)*n;return Gt(at(o.x-d,o.y-x),at(h.x+d,h.y+x))},equals:function(n){return n?(n=Gt(n),this.min.equals(n.getTopLeft())&&this.max.equals(n.getBottomRight())):!1}};function Gt(n,o){return!n||n instanceof vt?n:new vt(n,o)}function Jt(n,o){if(n)for(var h=o?[n,o]:n,d=0,x=h.length;d<x;d++)this.extend(h[d])}Jt.prototype={extend:function(n){var o=this._southWest,h=this._northEast,d,x;if(n instanceof st)d=n,x=n;else if(n instanceof Jt){if(d=n._southWest,x=n._northEast,!d||!x)return this}else return n?this.extend(dt(n)||Q(n)):this;return!o&&!h?(this._southWest=new st(d.lat,d.lng),this._northEast=new st(x.lat,x.lng)):(o.lat=Math.min(d.lat,o.lat),o.lng=Math.min(d.lng,o.lng),h.lat=Math.max(x.lat,h.lat),h.lng=Math.max(x.lng,h.lng)),this},pad:function(n){var o=this._southWest,h=this._northEast,d=Math.abs(o.lat-h.lat)*n,x=Math.abs(o.lng-h.lng)*n;return new Jt(new st(o.lat-d,o.lng-x),new st(h.lat+d,h.lng+x))},getCenter:function(){return new st((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new st(this.getNorth(),this.getWest())},getSouthEast:function(){return new st(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(n){typeof n[0]=="number"||n instanceof st||"lat"in n?n=dt(n):n=Q(n);var o=this._southWest,h=this._northEast,d,x;return n instanceof Jt?(d=n.getSouthWest(),x=n.getNorthEast()):d=x=n,d.lat>=o.lat&&x.lat<=h.lat&&d.lng>=o.lng&&x.lng<=h.lng},intersects:function(n){n=Q(n);var o=this._southWest,h=this._northEast,d=n.getSouthWest(),x=n.getNorthEast(),b=x.lat>=o.lat&&d.lat<=h.lat,F=x.lng>=o.lng&&d.lng<=h.lng;return b&&F},overlaps:function(n){n=Q(n);var o=this._southWest,h=this._northEast,d=n.getSouthWest(),x=n.getNorthEast(),b=x.lat>o.lat&&d.lat<h.lat,F=x.lng>o.lng&&d.lng<h.lng;return b&&F},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(n,o){return n?(n=Q(n),this._southWest.equals(n.getSouthWest(),o)&&this._northEast.equals(n.getNorthEast(),o)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function Q(n,o){return n instanceof Jt?n:new Jt(n,o)}function st(n,o,h){if(isNaN(n)||isNaN(o))throw new Error("Invalid LatLng object: ("+n+", "+o+")");this.lat=+n,this.lng=+o,h!==void 0&&(this.alt=+h)}st.prototype={equals:function(n,o){if(!n)return!1;n=dt(n);var h=Math.max(Math.abs(this.lat-n.lat),Math.abs(this.lng-n.lng));return h<=(o===void 0?1e-9:o)},toString:function(n){return"LatLng("+_(this.lat,n)+", "+_(this.lng,n)+")"},distanceTo:function(n){return Nt.distance(this,dt(n))},wrap:function(){return Nt.wrapLatLng(this)},toBounds:function(n){var o=180*n/40075017,h=o/Math.cos(Math.PI/180*this.lat);return Q([this.lat-o,this.lng-h],[this.lat+o,this.lng+h])},clone:function(){return new st(this.lat,this.lng,this.alt)}};function dt(n,o,h){return n instanceof st?n:T(n)&&typeof n[0]!="object"?n.length===3?new st(n[0],n[1],n[2]):n.length===2?new st(n[0],n[1]):null:n==null?n:typeof n=="object"&&"lat"in n?new st(n.lat,"lng"in n?n.lng:n.lon,n.alt):o===void 0?null:new st(n,o,h)}var gt={latLngToPoint:function(n,o){var h=this.projection.project(n),d=this.scale(o);return this.transformation._transform(h,d)},pointToLatLng:function(n,o){var h=this.scale(o),d=this.transformation.untransform(n,h);return this.projection.unproject(d)},project:function(n){return this.projection.project(n)},unproject:function(n){return this.projection.unproject(n)},scale:function(n){return 256*Math.pow(2,n)},zoom:function(n){return Math.log(n/256)/Math.LN2},getProjectedBounds:function(n){if(this.infinite)return null;var o=this.projection.bounds,h=this.scale(n),d=this.transformation.transform(o.min,h),x=this.transformation.transform(o.max,h);return new vt(d,x)},infinite:!1,wrapLatLng:function(n){var o=this.wrapLng?m(n.lng,this.wrapLng,!0):n.lng,h=this.wrapLat?m(n.lat,this.wrapLat,!0):n.lat,d=n.alt;return new st(h,o,d)},wrapLatLngBounds:function(n){var o=n.getCenter(),h=this.wrapLatLng(o),d=o.lat-h.lat,x=o.lng-h.lng;if(d===0&&x===0)return n;var b=n.getSouthWest(),F=n.getNorthEast(),Y=new st(b.lat-d,b.lng-x),$=new st(F.lat-d,F.lng-x);return new Jt(Y,$)}},Nt=r({},gt,{wrapLng:[-180,180],R:6371e3,distance:function(n,o){var h=Math.PI/180,d=n.lat*h,x=o.lat*h,b=Math.sin((o.lat-n.lat)*h/2),F=Math.sin((o.lng-n.lng)*h/2),Y=b*b+Math.cos(d)*Math.cos(x)*F*F,$=2*Math.atan2(Math.sqrt(Y),Math.sqrt(1-Y));return this.R*$}}),Kt=6378137,te={R:Kt,MAX_LATITUDE:85.0511287798,project:function(n){var o=Math.PI/180,h=this.MAX_LATITUDE,d=Math.max(Math.min(h,n.lat),-h),x=Math.sin(d*o);return new X(this.R*n.lng*o,this.R*Math.log((1+x)/(1-x))/2)},unproject:function(n){var o=180/Math.PI;return new st((2*Math.atan(Math.exp(n.y/this.R))-Math.PI/2)*o,n.x*o/this.R)},bounds:function(){var n=Kt*Math.PI;return new vt([-n,-n],[n,n])}()};function we(n,o,h,d){if(T(n)){this._a=n[0],this._b=n[1],this._c=n[2],this._d=n[3];return}this._a=n,this._b=o,this._c=h,this._d=d}we.prototype={transform:function(n,o){return this._transform(n.clone(),o)},_transform:function(n,o){return o=o||1,n.x=o*(this._a*n.x+this._b),n.y=o*(this._c*n.y+this._d),n},untransform:function(n,o){return o=o||1,new X((n.x/o-this._b)/this._a,(n.y/o-this._d)/this._c)}};function ee(n,o,h,d){return new we(n,o,h,d)}var Te=r({},Nt,{code:"EPSG:3857",projection:te,transformation:function(){var n=.5/(Math.PI*te.R);return ee(n,.5,-n,.5)}()}),V=r({},Te,{code:"EPSG:900913"});function Qe(n){return document.createElementNS("http://www.w3.org/2000/svg",n)}function he(n,o){var h="",d,x,b,F,Y,$;for(d=0,b=n.length;d<b;d++){for(Y=n[d],x=0,F=Y.length;x<F;x++)$=Y[x],h+=(x?"L":"M")+$.x+" "+$.y;h+=o?Bt.svg?"z":"x":""}return h||"M0 0"}var le=document.documentElement.style,kt="ActiveXObject"in window,Me=kt&&!document.addEventListener,Ht="msLaunchUri"in navigator&&!("documentMode"in document),D=yn("webkit"),C=yn("android"),j=yn("android 2")||yn("android 3"),ot=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),ht=C&&yn("Google")&&ot<537&&!("AudioNode"in window),it=!!window.opera,zt=!Ht&&yn("chrome"),bt=yn("gecko")&&!D&&!it&&!kt,Rt=!zt&&yn("safari"),me=yn("phantom"),_t="OTransition"in le,It=navigator.platform.indexOf("Win")===0,Zt=kt&&"transition"in le,Yt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!j,Lt="MozPerspective"in le,_e=!window.L_DISABLE_3D&&(Zt||Yt||Lt)&&!_t&&!me,$t=typeof orientation<"u"||yn("mobile"),Ae=$t&&D,G=$t&&Yt,wt=!window.PointerEvent&&window.MSPointerEvent,nt=!!(window.PointerEvent||wt),ct="ontouchstart"in window||!!window.TouchEvent,Ct=!window.L_NO_TOUCH&&(ct||nt),Et=$t&&it,se=$t&&bt,ze=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,tn=function(){var n=!1;try{var o=Object.defineProperty({},"passive",{get:function(){n=!0}});window.addEventListener("testPassiveEventSupport",p,o),window.removeEventListener("testPassiveEventSupport",p,o)}catch{}return n}(),Se=function(){return!!document.createElement("canvas").getContext}(),pn=!!(document.createElementNS&&Qe("svg").createSVGRect),On=!!pn&&function(){var n=document.createElement("div");return n.innerHTML="<svg/>",(n.firstChild&&n.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"}(),Hr=!pn&&function(){try{var n=document.createElement("div");n.innerHTML='<v:shape adj="1"/>';var o=n.firstChild;return o.style.behavior="url(#default#VML)",o&&typeof o.adj=="object"}catch{return!1}}(),Gr=navigator.platform.indexOf("Mac")===0,oi=navigator.platform.indexOf("Linux")===0;function yn(n){return navigator.userAgent.toLowerCase().indexOf(n)>=0}var Bt={ie:kt,ielt9:Me,edge:Ht,webkit:D,android:C,android23:j,androidStock:ht,opera:it,chrome:zt,gecko:bt,safari:Rt,phantom:me,opera12:_t,win:It,ie3d:Zt,webkit3d:Yt,gecko3d:Lt,any3d:_e,mobile:$t,mobileWebkit:Ae,mobileWebkit3d:G,msPointer:wt,pointer:nt,touch:Ct,touchNative:ct,mobileOpera:Et,mobileGecko:se,retina:ze,passiveEvents:tn,canvas:Se,svg:pn,vml:Hr,inlineSvg:On,mac:Gr,linux:oi},Qs=Bt.msPointer?"MSPointerDown":"pointerdown",Hi=Bt.msPointer?"MSPointerMove":"pointermove",tr=Bt.msPointer?"MSPointerUp":"pointerup",Gi=Bt.msPointer?"MSPointerCancel":"pointercancel",us={touchstart:Qs,touchmove:Hi,touchend:tr,touchcancel:Gi},er={touchstart:At,touchmove:mt,touchend:mt,touchcancel:mt},Ti={},Vr=!1;function ca(n,o,h){return o==="touchstart"&&Z(),er[o]?(h=er[o].bind(this,h),n.addEventListener(us[o],h,!1),h):(console.warn("wrong event specified:",o),p)}function P(n,o,h){if(!us[o]){console.warn("wrong event specified:",o);return}n.removeEventListener(us[o],h,!1)}function W(n){Ti[n.pointerId]=n}function K(n){Ti[n.pointerId]&&(Ti[n.pointerId]=n)}function J(n){delete Ti[n.pointerId]}function Z(){Vr||(document.addEventListener(Qs,W,!0),document.addEventListener(Hi,K,!0),document.addEventListener(tr,J,!0),document.addEventListener(Gi,J,!0),Vr=!0)}function mt(n,o){if(o.pointerType!==(o.MSPOINTER_TYPE_MOUSE||"mouse")){o.touches=[];for(var h in Ti)o.touches.push(Ti[h]);o.changedTouches=[o],n(o)}}function At(n,o){o.MSPOINTER_TYPE_TOUCH&&o.pointerType===o.MSPOINTER_TYPE_TOUCH&&an(o),mt(n,o)}function Ot(n){var o={},h,d;for(d in n)h=n[d],o[d]=h&&h.bind?h.bind(n):h;return n=o,o.type="dblclick",o.detail=2,o.isTrusted=!1,o._simulated=!0,o}var Ft=200;function Qt(n,o){n.addEventListener("dblclick",o);var h=0,d;function x(b){if(b.detail!==1){d=b.detail;return}if(!(b.pointerType==="mouse"||b.sourceCapabilities&&!b.sourceCapabilities.firesTouchEvents)){var F=Bc(b);if(!(F.some(function($){return $ instanceof HTMLLabelElement&&$.attributes.for})&&!F.some(function($){return $ instanceof HTMLInputElement||$ instanceof HTMLSelectElement}))){var Y=Date.now();Y-h<=Ft?(d++,d===2&&o(Ot(b))):d=1,h=Y}}}return n.addEventListener("click",x),{dblclick:o,simDblclick:x}}function re(n,o){n.removeEventListener("dblclick",o.dblclick),n.removeEventListener("click",o.simDblclick)}var Ut=En(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),fe=En(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),be=fe==="webkitTransition"||fe==="OTransition"?fe+"End":"transitionend";function Ce(n){return typeof n=="string"?document.getElementById(n):n}function Ze(n,o){var h=n.style[o]||n.currentStyle&&n.currentStyle[o];if((!h||h==="auto")&&document.defaultView){var d=document.defaultView.getComputedStyle(n,null);h=d?d[o]:null}return h==="auto"?null:h}function Dt(n,o,h){var d=document.createElement(n);return d.className=o||"",h&&h.appendChild(d),d}function xt(n){var o=n.parentNode;o&&o.removeChild(n)}function Mn(n){for(;n.firstChild;)n.removeChild(n.firstChild)}function pe(n){var o=n.parentNode;o&&o.lastChild!==n&&o.appendChild(n)}function en(n){var o=n.parentNode;o&&o.firstChild!==n&&o.insertBefore(n,o.firstChild)}function jn(n,o){if(n.classList!==void 0)return n.classList.contains(o);var h=mn(n);return h.length>0&&new RegExp("(^|\\s)"+o+"(\\s|$)").test(h)}function Wt(n,o){if(n.classList!==void 0)for(var h=M(o),d=0,x=h.length;d<x;d++)n.classList.add(h[d]);else if(!jn(n,o)){var b=mn(n);Ee(n,(b?b+" ":"")+o)}}function Re(n,o){n.classList!==void 0?n.classList.remove(o):Ee(n,g((" "+mn(n)+" ").replace(" "+o+" "," ")))}function Ee(n,o){n.className.baseVal===void 0?n.className=o:n.className.baseVal=o}function mn(n){return n.correspondingElement&&(n=n.correspondingElement),n.className.baseVal===void 0?n.className:n.className.baseVal}function nn(n,o){"opacity"in n.style?n.style.opacity=o:"filter"in n.style&&Sn(n,o)}function Sn(n,o){var h=!1,d="DXImageTransform.Microsoft.Alpha";try{h=n.filters.item(d)}catch{if(o===1)return}o=Math.round(o*100),h?(h.Enabled=o!==100,h.Opacity=o):n.style.filter+=" progid:"+d+"(opacity="+o+")"}function En(n){for(var o=document.documentElement.style,h=0;h<n.length;h++)if(n[h]in o)return n[h];return!1}function hn(n,o,h){var d=o||new X(0,0);n.style[Ut]=(Bt.ie3d?"translate("+d.x+"px,"+d.y+"px)":"translate3d("+d.x+"px,"+d.y+"px,0)")+(h?" scale("+h+")":"")}function Be(n,o){n._leaflet_pos=o,Bt.any3d?hn(n,o):(n.style.left=o.x+"px",n.style.top=o.y+"px")}function Vi(n){return n._leaflet_pos||new X(0,0)}var nr,ir,ha;if("onselectstart"in document)nr=function(){oe(window,"selectstart",an)},ir=function(){De(window,"selectstart",an)};else{var sr=En(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);nr=function(){if(sr){var n=document.documentElement.style;ha=n[sr],n[sr]="none"}},ir=function(){sr&&(document.documentElement.style[sr]=ha,ha=void 0)}}function ua(){oe(window,"dragstart",an)}function fa(){De(window,"dragstart",an)}var Wr,da;function pa(n){for(;n.tabIndex===-1;)n=n.parentNode;n.style&&(Zr(),Wr=n,da=n.style.outlineStyle,n.style.outlineStyle="none",oe(window,"keydown",Zr))}function Zr(){Wr&&(Wr.style.outlineStyle=da,Wr=void 0,da=void 0,De(window,"keydown",Zr))}function Fc(n){do n=n.parentNode;while((!n.offsetWidth||!n.offsetHeight)&&n!==document.body);return n}function ma(n){var o=n.getBoundingClientRect();return{x:o.width/n.offsetWidth||1,y:o.height/n.offsetHeight||1,boundingClientRect:o}}var ud={__proto__:null,TRANSFORM:Ut,TRANSITION:fe,TRANSITION_END:be,get:Ce,getStyle:Ze,create:Dt,remove:xt,empty:Mn,toFront:pe,toBack:en,hasClass:jn,addClass:Wt,removeClass:Re,setClass:Ee,getClass:mn,setOpacity:nn,testProp:En,setTransform:hn,setPosition:Be,getPosition:Vi,get disableTextSelection(){return nr},get enableTextSelection(){return ir},disableImageDrag:ua,enableImageDrag:fa,preventOutline:pa,restoreOutline:Zr,getSizedParentNode:Fc,getScale:ma};function oe(n,o,h,d){if(o&&typeof o=="object")for(var x in o)ga(n,x,o[x],h);else{o=M(o);for(var b=0,F=o.length;b<F;b++)ga(n,o[b],h,d)}return this}var Kn="_leaflet_events";function De(n,o,h,d){if(arguments.length===1)zc(n),delete n[Kn];else if(o&&typeof o=="object")for(var x in o)va(n,x,o[x],h);else if(o=M(o),arguments.length===2)zc(n,function(Y){return w(o,Y)!==-1});else for(var b=0,F=o.length;b<F;b++)va(n,o[b],h,d);return this}function zc(n,o){for(var h in n[Kn]){var d=h.split(/\d/)[0];(!o||o(d))&&va(n,d,null,null,h)}}var _a={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function ga(n,o,h,d){var x=o+u(h)+(d?"_"+u(d):"");if(n[Kn]&&n[Kn][x])return this;var b=function(Y){return h.call(d||n,Y||window.event)},F=b;!Bt.touchNative&&Bt.pointer&&o.indexOf("touch")===0?b=ca(n,o,b):Bt.touch&&o==="dblclick"?b=Qt(n,b):"addEventListener"in n?o==="touchstart"||o==="touchmove"||o==="wheel"||o==="mousewheel"?n.addEventListener(_a[o]||o,b,Bt.passiveEvents?{passive:!1}:!1):o==="mouseenter"||o==="mouseleave"?(b=function(Y){Y=Y||window.event,ya(n,Y)&&F(Y)},n.addEventListener(_a[o],b,!1)):n.addEventListener(o,F,!1):n.attachEvent("on"+o,b),n[Kn]=n[Kn]||{},n[Kn][x]=b}function va(n,o,h,d,x){x=x||o+u(h)+(d?"_"+u(d):"");var b=n[Kn]&&n[Kn][x];if(!b)return this;!Bt.touchNative&&Bt.pointer&&o.indexOf("touch")===0?P(n,o,b):Bt.touch&&o==="dblclick"?re(n,b):"removeEventListener"in n?n.removeEventListener(_a[o]||o,b,!1):n.detachEvent("on"+o,b),n[Kn][x]=null}function Wi(n){return n.stopPropagation?n.stopPropagation():n.originalEvent?n.originalEvent._stopped=!0:n.cancelBubble=!0,this}function xa(n){return ga(n,"wheel",Wi),this}function rr(n){return oe(n,"mousedown touchstart dblclick contextmenu",Wi),n._leaflet_disable_click=!0,this}function an(n){return n.preventDefault?n.preventDefault():n.returnValue=!1,this}function Zi(n){return an(n),Wi(n),this}function Bc(n){if(n.composedPath)return n.composedPath();for(var o=[],h=n.target;h;)o.push(h),h=h.parentNode;return o}function kc(n,o){if(!o)return new X(n.clientX,n.clientY);var h=ma(o),d=h.boundingClientRect;return new X((n.clientX-d.left)/h.x-o.clientLeft,(n.clientY-d.top)/h.y-o.clientTop)}var fd=Bt.linux&&Bt.chrome?window.devicePixelRatio:Bt.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function Hc(n){return Bt.edge?n.wheelDeltaY/2:n.deltaY&&n.deltaMode===0?-n.deltaY/fd:n.deltaY&&n.deltaMode===1?-n.deltaY*20:n.deltaY&&n.deltaMode===2?-n.deltaY*60:n.deltaX||n.deltaZ?0:n.wheelDelta?(n.wheelDeltaY||n.wheelDelta)/2:n.detail&&Math.abs(n.detail)<32765?-n.detail*20:n.detail?n.detail/-32765*60:0}function ya(n,o){var h=o.relatedTarget;if(!h)return!0;try{for(;h&&h!==n;)h=h.parentNode}catch{return!1}return h!==n}var dd={__proto__:null,on:oe,off:De,stopPropagation:Wi,disableScrollPropagation:xa,disableClickPropagation:rr,preventDefault:an,stop:Zi,getPropagationPath:Bc,getMousePosition:kc,getWheelDelta:Hc,isExternalTarget:ya,addListener:oe,removeListener:De},Gc=lt.extend({run:function(n,o,h,d){this.stop(),this._el=n,this._inProgress=!0,this._duration=h||.25,this._easeOutPower=1/Math.max(d||.5,.2),this._startPos=Vi(n),this._offset=o.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=O(this._animate,this),this._step()},_step:function(n){var o=+new Date-this._startTime,h=this._duration*1e3;o<h?this._runFrame(this._easeOut(o/h),n):(this._runFrame(1),this._complete())},_runFrame:function(n,o){var h=this._startPos.add(this._offset.multiplyBy(n));o&&h._round(),Be(this._el,h),this.fire("step")},_complete:function(){k(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(n){return 1-Math.pow(1-n,this._easeOutPower)}}),ve=lt.extend({options:{crs:Te,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(n,o){o=S(this,o),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(n),this._initLayout(),this._onResize=l(this._onResize,this),this._initEvents(),o.maxBounds&&this.setMaxBounds(o.maxBounds),o.zoom!==void 0&&(this._zoom=this._limitZoom(o.zoom)),o.center&&o.zoom!==void 0&&this.setView(dt(o.center),o.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=fe&&Bt.any3d&&!Bt.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),oe(this._proxy,be,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(n,o,h){if(o=o===void 0?this._zoom:this._limitZoom(o),n=this._limitCenter(dt(n),o,this.options.maxBounds),h=h||{},this._stop(),this._loaded&&!h.reset&&h!==!0){h.animate!==void 0&&(h.zoom=r({animate:h.animate},h.zoom),h.pan=r({animate:h.animate,duration:h.duration},h.pan));var d=this._zoom!==o?this._tryAnimatedZoom&&this._tryAnimatedZoom(n,o,h.zoom):this._tryAnimatedPan(n,h.pan);if(d)return clearTimeout(this._sizeTimer),this}return this._resetView(n,o,h.pan&&h.pan.noMoveStart),this},setZoom:function(n,o){return this._loaded?this.setView(this.getCenter(),n,{zoom:o}):(this._zoom=n,this)},zoomIn:function(n,o){return n=n||(Bt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+n,o)},zoomOut:function(n,o){return n=n||(Bt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-n,o)},setZoomAround:function(n,o,h){var d=this.getZoomScale(o),x=this.getSize().divideBy(2),b=n instanceof X?n:this.latLngToContainerPoint(n),F=b.subtract(x).multiplyBy(1-1/d),Y=this.containerPointToLatLng(x.add(F));return this.setView(Y,o,{zoom:h})},_getBoundsCenterZoom:function(n,o){o=o||{},n=n.getBounds?n.getBounds():Q(n);var h=at(o.paddingTopLeft||o.padding||[0,0]),d=at(o.paddingBottomRight||o.padding||[0,0]),x=this.getBoundsZoom(n,!1,h.add(d));if(x=typeof o.maxZoom=="number"?Math.min(o.maxZoom,x):x,x===1/0)return{center:n.getCenter(),zoom:x};var b=d.subtract(h).divideBy(2),F=this.project(n.getSouthWest(),x),Y=this.project(n.getNorthEast(),x),$=this.unproject(F.add(Y).divideBy(2).add(b),x);return{center:$,zoom:x}},fitBounds:function(n,o){if(n=Q(n),!n.isValid())throw new Error("Bounds are not valid.");var h=this._getBoundsCenterZoom(n,o);return this.setView(h.center,h.zoom,o)},fitWorld:function(n){return this.fitBounds([[-90,-180],[90,180]],n)},panTo:function(n,o){return this.setView(n,this._zoom,{pan:o})},panBy:function(n,o){if(n=at(n).round(),o=o||{},!n.x&&!n.y)return this.fire("moveend");if(o.animate!==!0&&!this.getSize().contains(n))return this._resetView(this.unproject(this.project(this.getCenter()).add(n)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new Gc,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),o.noMoveStart||this.fire("movestart"),o.animate!==!1){Wt(this._mapPane,"leaflet-pan-anim");var h=this._getMapPanePos().subtract(n).round();this._panAnim.run(this._mapPane,h,o.duration||.25,o.easeLinearity)}else this._rawPanBy(n),this.fire("move").fire("moveend");return this},flyTo:function(n,o,h){if(h=h||{},h.animate===!1||!Bt.any3d)return this.setView(n,o,h);this._stop();var d=this.project(this.getCenter()),x=this.project(n),b=this.getSize(),F=this._zoom;n=dt(n),o=o===void 0?F:o;var Y=Math.max(b.x,b.y),$=Y*this.getZoomScale(F,o),ut=x.distanceTo(d)||1,Pt=1.42,jt=Pt*Pt;function de(Xe){var io=Xe?-1:1,ep=Xe?$:Y,np=$*$-Y*Y+io*jt*jt*ut*ut,ip=2*ep*jt*ut,La=np/ip,Sh=Math.sqrt(La*La+1)-La,sp=Sh<1e-9?-18:Math.log(Sh);return sp}function _n(Xe){return(Math.exp(Xe)-Math.exp(-Xe))/2}function sn(Xe){return(Math.exp(Xe)+Math.exp(-Xe))/2}function Dn(Xe){return _n(Xe)/sn(Xe)}var wn=de(0);function gs(Xe){return Y*(sn(wn)/sn(wn+Pt*Xe))}function Jd(Xe){return Y*(sn(wn)*Dn(wn+Pt*Xe)-_n(wn))/jt}function $d(Xe){return 1-Math.pow(1-Xe,1.5)}var Qd=Date.now(),yh=(de(1)-wn)/Pt,tp=h.duration?1e3*h.duration:1e3*yh*.8;function Mh(){var Xe=(Date.now()-Qd)/tp,io=$d(Xe)*yh;Xe<=1?(this._flyToFrame=O(Mh,this),this._move(this.unproject(d.add(x.subtract(d).multiplyBy(Jd(io)/ut)),F),this.getScaleZoom(Y/gs(io),F),{flyTo:!0})):this._move(n,o)._moveEnd(!0)}return this._moveStart(!0,h.noMoveStart),Mh.call(this),this},flyToBounds:function(n,o){var h=this._getBoundsCenterZoom(n,o);return this.flyTo(h.center,h.zoom,o)},setMaxBounds:function(n){return n=Q(n),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),n.isValid()?(this.options.maxBounds=n,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(n){var o=this.options.minZoom;return this.options.minZoom=n,this._loaded&&o!==n&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(n):this},setMaxZoom:function(n){var o=this.options.maxZoom;return this.options.maxZoom=n,this._loaded&&o!==n&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(n):this},panInsideBounds:function(n,o){this._enforcingBounds=!0;var h=this.getCenter(),d=this._limitCenter(h,this._zoom,Q(n));return h.equals(d)||this.panTo(d,o),this._enforcingBounds=!1,this},panInside:function(n,o){o=o||{};var h=at(o.paddingTopLeft||o.padding||[0,0]),d=at(o.paddingBottomRight||o.padding||[0,0]),x=this.project(this.getCenter()),b=this.project(n),F=this.getPixelBounds(),Y=Gt([F.min.add(h),F.max.subtract(d)]),$=Y.getSize();if(!Y.contains(b)){this._enforcingBounds=!0;var ut=b.subtract(Y.getCenter()),Pt=Y.extend(b).getSize().subtract($);x.x+=ut.x<0?-Pt.x:Pt.x,x.y+=ut.y<0?-Pt.y:Pt.y,this.panTo(this.unproject(x),o),this._enforcingBounds=!1}return this},invalidateSize:function(n){if(!this._loaded)return this;n=r({animate:!1,pan:!0},n===!0?{animate:!0}:n);var o=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var h=this.getSize(),d=o.divideBy(2).round(),x=h.divideBy(2).round(),b=d.subtract(x);return!b.x&&!b.y?this:(n.animate&&n.pan?this.panBy(b):(n.pan&&this._rawPanBy(b),this.fire("move"),n.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(l(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:o,newSize:h}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(n){if(n=this._locateOptions=r({timeout:1e4,watch:!1},n),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var o=l(this._handleGeolocationResponse,this),h=l(this._handleGeolocationError,this);return n.watch?this._locationWatchId=navigator.geolocation.watchPosition(o,h,n):navigator.geolocation.getCurrentPosition(o,h,n),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(n){if(this._container._leaflet_id){var o=n.code,h=n.message||(o===1?"permission denied":o===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:o,message:"Geolocation error: "+h+"."})}},_handleGeolocationResponse:function(n){if(this._container._leaflet_id){var o=n.coords.latitude,h=n.coords.longitude,d=new st(o,h),x=d.toBounds(n.coords.accuracy*2),b=this._locateOptions;if(b.setView){var F=this.getBoundsZoom(x);this.setView(d,b.maxZoom?Math.min(F,b.maxZoom):F)}var Y={latlng:d,bounds:x,timestamp:n.timestamp};for(var $ in n.coords)typeof n.coords[$]=="number"&&(Y[$]=n.coords[$]);this.fire("locationfound",Y)}},addHandler:function(n,o){if(!o)return this;var h=this[n]=new o(this);return this._handlers.push(h),this.options[n]&&h.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),xt(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(k(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var n;for(n in this._layers)this._layers[n].remove();for(n in this._panes)xt(this._panes[n]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(n,o){var h="leaflet-pane"+(n?" leaflet-"+n.replace("Pane","")+"-pane":""),d=Dt("div",h,o||this._mapPane);return n&&(this._panes[n]=d),d},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var n=this.getPixelBounds(),o=this.unproject(n.getBottomLeft()),h=this.unproject(n.getTopRight());return new Jt(o,h)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(n,o,h){n=Q(n),h=at(h||[0,0]);var d=this.getZoom()||0,x=this.getMinZoom(),b=this.getMaxZoom(),F=n.getNorthWest(),Y=n.getSouthEast(),$=this.getSize().subtract(h),ut=Gt(this.project(Y,d),this.project(F,d)).getSize(),Pt=Bt.any3d?this.options.zoomSnap:1,jt=$.x/ut.x,de=$.y/ut.y,_n=o?Math.max(jt,de):Math.min(jt,de);return d=this.getScaleZoom(_n,d),Pt&&(d=Math.round(d/(Pt/100))*(Pt/100),d=o?Math.ceil(d/Pt)*Pt:Math.floor(d/Pt)*Pt),Math.max(x,Math.min(b,d))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new X(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(n,o){var h=this._getTopLeftPoint(n,o);return new vt(h,h.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(n){return this.options.crs.getProjectedBounds(n===void 0?this.getZoom():n)},getPane:function(n){return typeof n=="string"?this._panes[n]:n},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(n,o){var h=this.options.crs;return o=o===void 0?this._zoom:o,h.scale(n)/h.scale(o)},getScaleZoom:function(n,o){var h=this.options.crs;o=o===void 0?this._zoom:o;var d=h.zoom(n*h.scale(o));return isNaN(d)?1/0:d},project:function(n,o){return o=o===void 0?this._zoom:o,this.options.crs.latLngToPoint(dt(n),o)},unproject:function(n,o){return o=o===void 0?this._zoom:o,this.options.crs.pointToLatLng(at(n),o)},layerPointToLatLng:function(n){var o=at(n).add(this.getPixelOrigin());return this.unproject(o)},latLngToLayerPoint:function(n){var o=this.project(dt(n))._round();return o._subtract(this.getPixelOrigin())},wrapLatLng:function(n){return this.options.crs.wrapLatLng(dt(n))},wrapLatLngBounds:function(n){return this.options.crs.wrapLatLngBounds(Q(n))},distance:function(n,o){return this.options.crs.distance(dt(n),dt(o))},containerPointToLayerPoint:function(n){return at(n).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(n){return at(n).add(this._getMapPanePos())},containerPointToLatLng:function(n){var o=this.containerPointToLayerPoint(at(n));return this.layerPointToLatLng(o)},latLngToContainerPoint:function(n){return this.layerPointToContainerPoint(this.latLngToLayerPoint(dt(n)))},mouseEventToContainerPoint:function(n){return kc(n,this._container)},mouseEventToLayerPoint:function(n){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(n))},mouseEventToLatLng:function(n){return this.layerPointToLatLng(this.mouseEventToLayerPoint(n))},_initContainer:function(n){var o=this._container=Ce(n);if(o){if(o._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");oe(o,"scroll",this._onScroll,this),this._containerId=u(o)},_initLayout:function(){var n=this._container;this._fadeAnimated=this.options.fadeAnimation&&Bt.any3d,Wt(n,"leaflet-container"+(Bt.touch?" leaflet-touch":"")+(Bt.retina?" leaflet-retina":"")+(Bt.ielt9?" leaflet-oldie":"")+(Bt.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var o=Ze(n,"position");o!=="absolute"&&o!=="relative"&&o!=="fixed"&&o!=="sticky"&&(n.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var n=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),Be(this._mapPane,new X(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(Wt(n.markerPane,"leaflet-zoom-hide"),Wt(n.shadowPane,"leaflet-zoom-hide"))},_resetView:function(n,o,h){Be(this._mapPane,new X(0,0));var d=!this._loaded;this._loaded=!0,o=this._limitZoom(o),this.fire("viewprereset");var x=this._zoom!==o;this._moveStart(x,h)._move(n,o)._moveEnd(x),this.fire("viewreset"),d&&this.fire("load")},_moveStart:function(n,o){return n&&this.fire("zoomstart"),o||this.fire("movestart"),this},_move:function(n,o,h,d){o===void 0&&(o=this._zoom);var x=this._zoom!==o;return this._zoom=o,this._lastCenter=n,this._pixelOrigin=this._getNewPixelOrigin(n),d?h&&h.pinch&&this.fire("zoom",h):((x||h&&h.pinch)&&this.fire("zoom",h),this.fire("move",h)),this},_moveEnd:function(n){return n&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return k(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(n){Be(this._mapPane,this._getMapPanePos().subtract(n))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(n){this._targets={},this._targets[u(this._container)]=this;var o=n?De:oe;o(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&o(window,"resize",this._onResize,this),Bt.any3d&&this.options.transform3DLimit&&(n?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){k(this._resizeRequest),this._resizeRequest=O(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var n=this._getMapPanePos();Math.max(Math.abs(n.x),Math.abs(n.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(n,o){for(var h=[],d,x=o==="mouseout"||o==="mouseover",b=n.target||n.srcElement,F=!1;b;){if(d=this._targets[u(b)],d&&(o==="click"||o==="preclick")&&this._draggableMoved(d)){F=!0;break}if(d&&d.listens(o,!0)&&(x&&!ya(b,n)||(h.push(d),x))||b===this._container)break;b=b.parentNode}return!h.length&&!F&&!x&&this.listens(o,!0)&&(h=[this]),h},_isClickDisabled:function(n){for(;n&&n!==this._container;){if(n._leaflet_disable_click)return!0;n=n.parentNode}},_handleDOMEvent:function(n){var o=n.target||n.srcElement;if(!(!this._loaded||o._leaflet_disable_events||n.type==="click"&&this._isClickDisabled(o))){var h=n.type;h==="mousedown"&&pa(o),this._fireDOMEvent(n,h)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(n,o,h){if(n.type==="click"){var d=r({},n);d.type="preclick",this._fireDOMEvent(d,d.type,h)}var x=this._findEventTargets(n,o);if(h){for(var b=[],F=0;F<h.length;F++)h[F].listens(o,!0)&&b.push(h[F]);x=b.concat(x)}if(x.length){o==="contextmenu"&&an(n);var Y=x[0],$={originalEvent:n};if(n.type!=="keypress"&&n.type!=="keydown"&&n.type!=="keyup"){var ut=Y.getLatLng&&(!Y._radius||Y._radius<=10);$.containerPoint=ut?this.latLngToContainerPoint(Y.getLatLng()):this.mouseEventToContainerPoint(n),$.layerPoint=this.containerPointToLayerPoint($.containerPoint),$.latlng=ut?Y.getLatLng():this.layerPointToLatLng($.layerPoint)}for(F=0;F<x.length;F++)if(x[F].fire(o,$,!0),$.originalEvent._stopped||x[F].options.bubblingMouseEvents===!1&&w(this._mouseEvents,o)!==-1)return}},_draggableMoved:function(n){return n=n.dragging&&n.dragging.enabled()?n:this,n.dragging&&n.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var n=0,o=this._handlers.length;n<o;n++)this._handlers[n].disable()},whenReady:function(n,o){return this._loaded?n.call(o||this,{target:this}):this.on("load",n,o),this},_getMapPanePos:function(){return Vi(this._mapPane)||new X(0,0)},_moved:function(){var n=this._getMapPanePos();return n&&!n.equals([0,0])},_getTopLeftPoint:function(n,o){var h=n&&o!==void 0?this._getNewPixelOrigin(n,o):this.getPixelOrigin();return h.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(n,o){var h=this.getSize()._divideBy(2);return this.project(n,o)._subtract(h)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(n,o,h){var d=this._getNewPixelOrigin(h,o);return this.project(n,o)._subtract(d)},_latLngBoundsToNewLayerBounds:function(n,o,h){var d=this._getNewPixelOrigin(h,o);return Gt([this.project(n.getSouthWest(),o)._subtract(d),this.project(n.getNorthWest(),o)._subtract(d),this.project(n.getSouthEast(),o)._subtract(d),this.project(n.getNorthEast(),o)._subtract(d)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(n){return this.latLngToLayerPoint(n).subtract(this._getCenterLayerPoint())},_limitCenter:function(n,o,h){if(!h)return n;var d=this.project(n,o),x=this.getSize().divideBy(2),b=new vt(d.subtract(x),d.add(x)),F=this._getBoundsOffset(b,h,o);return Math.abs(F.x)<=1&&Math.abs(F.y)<=1?n:this.unproject(d.add(F),o)},_limitOffset:function(n,o){if(!o)return n;var h=this.getPixelBounds(),d=new vt(h.min.add(n),h.max.add(n));return n.add(this._getBoundsOffset(d,o))},_getBoundsOffset:function(n,o,h){var d=Gt(this.project(o.getNorthEast(),h),this.project(o.getSouthWest(),h)),x=d.min.subtract(n.min),b=d.max.subtract(n.max),F=this._rebound(x.x,-b.x),Y=this._rebound(x.y,-b.y);return new X(F,Y)},_rebound:function(n,o){return n+o>0?Math.round(n-o)/2:Math.max(0,Math.ceil(n))-Math.max(0,Math.floor(o))},_limitZoom:function(n){var o=this.getMinZoom(),h=this.getMaxZoom(),d=Bt.any3d?this.options.zoomSnap:1;return d&&(n=Math.round(n/d)*d),Math.max(o,Math.min(h,n))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){Re(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(n,o){var h=this._getCenterOffset(n)._trunc();return(o&&o.animate)!==!0&&!this.getSize().contains(h)?!1:(this.panBy(h,o),!0)},_createAnimProxy:function(){var n=this._proxy=Dt("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(n),this.on("zoomanim",function(o){var h=Ut,d=this._proxy.style[h];hn(this._proxy,this.project(o.center,o.zoom),this.getZoomScale(o.zoom,1)),d===this._proxy.style[h]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){xt(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var n=this.getCenter(),o=this.getZoom();hn(this._proxy,this.project(n,o),this.getZoomScale(o,1))},_catchTransitionEnd:function(n){this._animatingZoom&&n.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(n,o,h){if(this._animatingZoom)return!0;if(h=h||{},!this._zoomAnimated||h.animate===!1||this._nothingToAnimate()||Math.abs(o-this._zoom)>this.options.zoomAnimationThreshold)return!1;var d=this.getZoomScale(o),x=this._getCenterOffset(n)._divideBy(1-1/d);return h.animate!==!0&&!this.getSize().contains(x)?!1:(O(function(){this._moveStart(!0,h.noMoveStart||!1)._animateZoom(n,o,!0)},this),!0)},_animateZoom:function(n,o,h,d){this._mapPane&&(h&&(this._animatingZoom=!0,this._animateToCenter=n,this._animateToZoom=o,Wt(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:n,zoom:o,noUpdate:d}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(l(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&Re(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function pd(n,o){return new ve(n,o)}var Fn=et.extend({options:{position:"topright"},initialize:function(n){S(this,n)},getPosition:function(){return this.options.position},setPosition:function(n){var o=this._map;return o&&o.removeControl(this),this.options.position=n,o&&o.addControl(this),this},getContainer:function(){return this._container},addTo:function(n){this.remove(),this._map=n;var o=this._container=this.onAdd(n),h=this.getPosition(),d=n._controlCorners[h];return Wt(o,"leaflet-control"),h.indexOf("bottom")!==-1?d.insertBefore(o,d.firstChild):d.appendChild(o),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(xt(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(n){this._map&&n&&n.screenX>0&&n.screenY>0&&this._map.getContainer().focus()}}),or=function(n){return new Fn(n)};ve.include({addControl:function(n){return n.addTo(this),this},removeControl:function(n){return n.remove(),this},_initControlPos:function(){var n=this._controlCorners={},o="leaflet-",h=this._controlContainer=Dt("div",o+"control-container",this._container);function d(x,b){var F=o+x+" "+o+b;n[x+b]=Dt("div",F,h)}d("top","left"),d("top","right"),d("bottom","left"),d("bottom","right")},_clearControlPos:function(){for(var n in this._controlCorners)xt(this._controlCorners[n]);xt(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var Vc=Fn.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(n,o,h,d){return h<d?-1:d<h?1:0}},initialize:function(n,o,h){S(this,h),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var d in n)this._addLayer(n[d],d);for(d in o)this._addLayer(o[d],d,!0)},onAdd:function(n){this._initLayout(),this._update(),this._map=n,n.on("zoomend",this._checkDisabledLayers,this);for(var o=0;o<this._layers.length;o++)this._layers[o].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(n){return Fn.prototype.addTo.call(this,n),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var n=0;n<this._layers.length;n++)this._layers[n].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(n,o){return this._addLayer(n,o),this._map?this._update():this},addOverlay:function(n,o){return this._addLayer(n,o,!0),this._map?this._update():this},removeLayer:function(n){n.off("add remove",this._onLayerChange,this);var o=this._getLayer(u(n));return o&&this._layers.splice(this._layers.indexOf(o),1),this._map?this._update():this},expand:function(){Wt(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var n=this._map.getSize().y-(this._container.offsetTop+50);return n<this._section.clientHeight?(Wt(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=n+"px"):Re(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return Re(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var n="leaflet-control-layers",o=this._container=Dt("div",n),h=this.options.collapsed;o.setAttribute("aria-haspopup",!0),rr(o),xa(o);var d=this._section=Dt("section",n+"-list");h&&(this._map.on("click",this.collapse,this),oe(o,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var x=this._layersLink=Dt("a",n+"-toggle",o);x.href="#",x.title="Layers",x.setAttribute("role","button"),oe(x,{keydown:function(b){b.keyCode===13&&this._expandSafely()},click:function(b){an(b),this._expandSafely()}},this),h||this.expand(),this._baseLayersList=Dt("div",n+"-base",d),this._separator=Dt("div",n+"-separator",d),this._overlaysList=Dt("div",n+"-overlays",d),o.appendChild(d)},_getLayer:function(n){for(var o=0;o<this._layers.length;o++)if(this._layers[o]&&u(this._layers[o].layer)===n)return this._layers[o]},_addLayer:function(n,o,h){this._map&&n.on("add remove",this._onLayerChange,this),this._layers.push({layer:n,name:o,overlay:h}),this.options.sortLayers&&this._layers.sort(l(function(d,x){return this.options.sortFunction(d.layer,x.layer,d.name,x.name)},this)),this.options.autoZIndex&&n.setZIndex&&(this._lastZIndex++,n.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Mn(this._baseLayersList),Mn(this._overlaysList),this._layerControlInputs=[];var n,o,h,d,x=0;for(h=0;h<this._layers.length;h++)d=this._layers[h],this._addItem(d),o=o||d.overlay,n=n||!d.overlay,x+=d.overlay?0:1;return this.options.hideSingleBase&&(n=n&&x>1,this._baseLayersList.style.display=n?"":"none"),this._separator.style.display=o&&n?"":"none",this},_onLayerChange:function(n){this._handlingClick||this._update();var o=this._getLayer(u(n.target)),h=o.overlay?n.type==="add"?"overlayadd":"overlayremove":n.type==="add"?"baselayerchange":null;h&&this._map.fire(h,o)},_createRadioElement:function(n,o){var h='<input type="radio" class="leaflet-control-layers-selector" name="'+n+'"'+(o?' checked="checked"':"")+"/>",d=document.createElement("div");return d.innerHTML=h,d.firstChild},_addItem:function(n){var o=document.createElement("label"),h=this._map.hasLayer(n.layer),d;n.overlay?(d=document.createElement("input"),d.type="checkbox",d.className="leaflet-control-layers-selector",d.defaultChecked=h):d=this._createRadioElement("leaflet-base-layers_"+u(this),h),this._layerControlInputs.push(d),d.layerId=u(n.layer),oe(d,"click",this._onInputClick,this);var x=document.createElement("span");x.innerHTML=" "+n.name;var b=document.createElement("span");o.appendChild(b),b.appendChild(d),b.appendChild(x);var F=n.overlay?this._overlaysList:this._baseLayersList;return F.appendChild(o),this._checkDisabledLayers(),o},_onInputClick:function(){if(!this._preventClick){var n=this._layerControlInputs,o,h,d=[],x=[];this._handlingClick=!0;for(var b=n.length-1;b>=0;b--)o=n[b],h=this._getLayer(o.layerId).layer,o.checked?d.push(h):o.checked||x.push(h);for(b=0;b<x.length;b++)this._map.hasLayer(x[b])&&this._map.removeLayer(x[b]);for(b=0;b<d.length;b++)this._map.hasLayer(d[b])||this._map.addLayer(d[b]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var n=this._layerControlInputs,o,h,d=this._map.getZoom(),x=n.length-1;x>=0;x--)o=n[x],h=this._getLayer(o.layerId).layer,o.disabled=h.options.minZoom!==void 0&&d<h.options.minZoom||h.options.maxZoom!==void 0&&d>h.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var n=this._section;this._preventClick=!0,oe(n,"click",an),this.expand();var o=this;setTimeout(function(){De(n,"click",an),o._preventClick=!1})}}),md=function(n,o,h){return new Vc(n,o,h)},Ma=Fn.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(n){var o="leaflet-control-zoom",h=Dt("div",o+" leaflet-bar"),d=this.options;return this._zoomInButton=this._createButton(d.zoomInText,d.zoomInTitle,o+"-in",h,this._zoomIn),this._zoomOutButton=this._createButton(d.zoomOutText,d.zoomOutTitle,o+"-out",h,this._zoomOut),this._updateDisabled(),n.on("zoomend zoomlevelschange",this._updateDisabled,this),h},onRemove:function(n){n.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(n){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(n.shiftKey?3:1))},_zoomOut:function(n){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(n.shiftKey?3:1))},_createButton:function(n,o,h,d,x){var b=Dt("a",h,d);return b.innerHTML=n,b.href="#",b.title=o,b.setAttribute("role","button"),b.setAttribute("aria-label",o),rr(b),oe(b,"click",Zi),oe(b,"click",x,this),oe(b,"click",this._refocusOnMap,this),b},_updateDisabled:function(){var n=this._map,o="leaflet-disabled";Re(this._zoomInButton,o),Re(this._zoomOutButton,o),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||n._zoom===n.getMinZoom())&&(Wt(this._zoomOutButton,o),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||n._zoom===n.getMaxZoom())&&(Wt(this._zoomInButton,o),this._zoomInButton.setAttribute("aria-disabled","true"))}});ve.mergeOptions({zoomControl:!0}),ve.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new Ma,this.addControl(this.zoomControl))});var _d=function(n){return new Ma(n)},Wc=Fn.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(n){var o="leaflet-control-scale",h=Dt("div",o),d=this.options;return this._addScales(d,o+"-line",h),n.on(d.updateWhenIdle?"moveend":"move",this._update,this),n.whenReady(this._update,this),h},onRemove:function(n){n.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(n,o,h){n.metric&&(this._mScale=Dt("div",o,h)),n.imperial&&(this._iScale=Dt("div",o,h))},_update:function(){var n=this._map,o=n.getSize().y/2,h=n.distance(n.containerPointToLatLng([0,o]),n.containerPointToLatLng([this.options.maxWidth,o]));this._updateScales(h)},_updateScales:function(n){this.options.metric&&n&&this._updateMetric(n),this.options.imperial&&n&&this._updateImperial(n)},_updateMetric:function(n){var o=this._getRoundNum(n),h=o<1e3?o+" m":o/1e3+" km";this._updateScale(this._mScale,h,o/n)},_updateImperial:function(n){var o=n*3.2808399,h,d,x;o>5280?(h=o/5280,d=this._getRoundNum(h),this._updateScale(this._iScale,d+" mi",d/h)):(x=this._getRoundNum(o),this._updateScale(this._iScale,x+" ft",x/o))},_updateScale:function(n,o,h){n.style.width=Math.round(this.options.maxWidth*h)+"px",n.innerHTML=o},_getRoundNum:function(n){var o=Math.pow(10,(Math.floor(n)+"").length-1),h=n/o;return h=h>=10?10:h>=5?5:h>=3?3:h>=2?2:1,o*h}}),gd=function(n){return new Wc(n)},vd='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Sa=Fn.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(Bt.inlineSvg?vd+" ":"")+"Leaflet</a>"},initialize:function(n){S(this,n),this._attributions={}},onAdd:function(n){n.attributionControl=this,this._container=Dt("div","leaflet-control-attribution"),rr(this._container);for(var o in n._layers)n._layers[o].getAttribution&&this.addAttribution(n._layers[o].getAttribution());return this._update(),n.on("layeradd",this._addAttribution,this),this._container},onRemove:function(n){n.off("layeradd",this._addAttribution,this)},_addAttribution:function(n){n.layer.getAttribution&&(this.addAttribution(n.layer.getAttribution()),n.layer.once("remove",function(){this.removeAttribution(n.layer.getAttribution())},this))},setPrefix:function(n){return this.options.prefix=n,this._update(),this},addAttribution:function(n){return n?(this._attributions[n]||(this._attributions[n]=0),this._attributions[n]++,this._update(),this):this},removeAttribution:function(n){return n?(this._attributions[n]&&(this._attributions[n]--,this._update()),this):this},_update:function(){if(this._map){var n=[];for(var o in this._attributions)this._attributions[o]&&n.push(o);var h=[];this.options.prefix&&h.push(this.options.prefix),n.length&&h.push(n.join(", ")),this._container.innerHTML=h.join(' <span aria-hidden="true">|</span> ')}}});ve.mergeOptions({attributionControl:!0}),ve.addInitHook(function(){this.options.attributionControl&&new Sa().addTo(this)});var xd=function(n){return new Sa(n)};Fn.Layers=Vc,Fn.Zoom=Ma,Fn.Scale=Wc,Fn.Attribution=Sa,or.layers=md,or.zoom=_d,or.scale=gd,or.attribution=xd;var Jn=et.extend({initialize:function(n){this._map=n},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});Jn.addTo=function(n,o){return n.addHandler(o,this),this};var yd={Events:tt},Zc=Bt.touch?"touchstart mousedown":"mousedown",bi=lt.extend({options:{clickTolerance:3},initialize:function(n,o,h,d){S(this,d),this._element=n,this._dragStartTarget=o||n,this._preventOutline=h},enable:function(){this._enabled||(oe(this._dragStartTarget,Zc,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(bi._dragging===this&&this.finishDrag(!0),De(this._dragStartTarget,Zc,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(n){if(this._enabled&&(this._moved=!1,!jn(this._element,"leaflet-zoom-anim"))){if(n.touches&&n.touches.length!==1){bi._dragging===this&&this.finishDrag();return}if(!(bi._dragging||n.shiftKey||n.which!==1&&n.button!==1&&!n.touches)&&(bi._dragging=this,this._preventOutline&&pa(this._element),ua(),nr(),!this._moving)){this.fire("down");var o=n.touches?n.touches[0]:n,h=Fc(this._element);this._startPoint=new X(o.clientX,o.clientY),this._startPos=Vi(this._element),this._parentScale=ma(h);var d=n.type==="mousedown";oe(document,d?"mousemove":"touchmove",this._onMove,this),oe(document,d?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(n){if(this._enabled){if(n.touches&&n.touches.length>1){this._moved=!0;return}var o=n.touches&&n.touches.length===1?n.touches[0]:n,h=new X(o.clientX,o.clientY)._subtract(this._startPoint);!h.x&&!h.y||Math.abs(h.x)+Math.abs(h.y)<this.options.clickTolerance||(h.x/=this._parentScale.x,h.y/=this._parentScale.y,an(n),this._moved||(this.fire("dragstart"),this._moved=!0,Wt(document.body,"leaflet-dragging"),this._lastTarget=n.target||n.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),Wt(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(h),this._moving=!0,this._lastEvent=n,this._updatePosition())}},_updatePosition:function(){var n={originalEvent:this._lastEvent};this.fire("predrag",n),Be(this._element,this._newPos),this.fire("drag",n)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(n){Re(document.body,"leaflet-dragging"),this._lastTarget&&(Re(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),De(document,"mousemove touchmove",this._onMove,this),De(document,"mouseup touchend touchcancel",this._onUp,this),fa(),ir();var o=this._moved&&this._moving;this._moving=!1,bi._dragging=!1,o&&this.fire("dragend",{noInertia:n,distance:this._newPos.distanceTo(this._startPos)})}});function Xc(n,o,h){var d,x=[1,4,2,8],b,F,Y,$,ut,Pt,jt,de;for(b=0,Pt=n.length;b<Pt;b++)n[b]._code=Xi(n[b],o);for(Y=0;Y<4;Y++){for(jt=x[Y],d=[],b=0,Pt=n.length,F=Pt-1;b<Pt;F=b++)$=n[b],ut=n[F],$._code&jt?ut._code&jt||(de=Xr(ut,$,jt,o,h),de._code=Xi(de,o),d.push(de)):(ut._code&jt&&(de=Xr(ut,$,jt,o,h),de._code=Xi(de,o),d.push(de)),d.push($));n=d}return n}function qc(n,o){var h,d,x,b,F,Y,$,ut,Pt;if(!n||n.length===0)throw new Error("latlngs not passed");In(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var jt=dt([0,0]),de=Q(n),_n=de.getNorthWest().distanceTo(de.getSouthWest())*de.getNorthEast().distanceTo(de.getNorthWest());_n<1700&&(jt=wa(n));var sn=n.length,Dn=[];for(h=0;h<sn;h++){var wn=dt(n[h]);Dn.push(o.project(dt([wn.lat-jt.lat,wn.lng-jt.lng])))}for(Y=$=ut=0,h=0,d=sn-1;h<sn;d=h++)x=Dn[h],b=Dn[d],F=x.y*b.x-b.y*x.x,$+=(x.x+b.x)*F,ut+=(x.y+b.y)*F,Y+=F*3;Y===0?Pt=Dn[0]:Pt=[$/Y,ut/Y];var gs=o.unproject(at(Pt));return dt([gs.lat+jt.lat,gs.lng+jt.lng])}function wa(n){for(var o=0,h=0,d=0,x=0;x<n.length;x++){var b=dt(n[x]);o+=b.lat,h+=b.lng,d++}return dt([o/d,h/d])}var Md={__proto__:null,clipPolygon:Xc,polygonCenter:qc,centroid:wa};function Yc(n,o){if(!o||!n.length)return n.slice();var h=o*o;return n=Td(n,h),n=wd(n,h),n}function jc(n,o,h){return Math.sqrt(ar(n,o,h,!0))}function Sd(n,o,h){return ar(n,o,h)}function wd(n,o){var h=n.length,d=typeof Uint8Array<"u"?Uint8Array:Array,x=new d(h);x[0]=x[h-1]=1,Ta(n,x,o,0,h-1);var b,F=[];for(b=0;b<h;b++)x[b]&&F.push(n[b]);return F}function Ta(n,o,h,d,x){var b=0,F,Y,$;for(Y=d+1;Y<=x-1;Y++)$=ar(n[Y],n[d],n[x],!0),$>b&&(F=Y,b=$);b>h&&(o[F]=1,Ta(n,o,h,d,F),Ta(n,o,h,F,x))}function Td(n,o){for(var h=[n[0]],d=1,x=0,b=n.length;d<b;d++)bd(n[d],n[x])>o&&(h.push(n[d]),x=d);return x<b-1&&h.push(n[b-1]),h}var Kc;function Jc(n,o,h,d,x){var b=d?Kc:Xi(n,h),F=Xi(o,h),Y,$,ut;for(Kc=F;;){if(!(b|F))return[n,o];if(b&F)return!1;Y=b||F,$=Xr(n,o,Y,h,x),ut=Xi($,h),Y===b?(n=$,b=ut):(o=$,F=ut)}}function Xr(n,o,h,d,x){var b=o.x-n.x,F=o.y-n.y,Y=d.min,$=d.max,ut,Pt;return h&8?(ut=n.x+b*($.y-n.y)/F,Pt=$.y):h&4?(ut=n.x+b*(Y.y-n.y)/F,Pt=Y.y):h&2?(ut=$.x,Pt=n.y+F*($.x-n.x)/b):h&1&&(ut=Y.x,Pt=n.y+F*(Y.x-n.x)/b),new X(ut,Pt,x)}function Xi(n,o){var h=0;return n.x<o.min.x?h|=1:n.x>o.max.x&&(h|=2),n.y<o.min.y?h|=4:n.y>o.max.y&&(h|=8),h}function bd(n,o){var h=o.x-n.x,d=o.y-n.y;return h*h+d*d}function ar(n,o,h,d){var x=o.x,b=o.y,F=h.x-x,Y=h.y-b,$=F*F+Y*Y,ut;return $>0&&(ut=((n.x-x)*F+(n.y-b)*Y)/$,ut>1?(x=h.x,b=h.y):ut>0&&(x+=F*ut,b+=Y*ut)),F=n.x-x,Y=n.y-b,d?F*F+Y*Y:new X(x,b)}function In(n){return!T(n[0])||typeof n[0][0]!="object"&&typeof n[0][0]<"u"}function $c(n){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),In(n)}function Qc(n,o){var h,d,x,b,F,Y,$,ut;if(!n||n.length===0)throw new Error("latlngs not passed");In(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var Pt=dt([0,0]),jt=Q(n),de=jt.getNorthWest().distanceTo(jt.getSouthWest())*jt.getNorthEast().distanceTo(jt.getNorthWest());de<1700&&(Pt=wa(n));var _n=n.length,sn=[];for(h=0;h<_n;h++){var Dn=dt(n[h]);sn.push(o.project(dt([Dn.lat-Pt.lat,Dn.lng-Pt.lng])))}for(h=0,d=0;h<_n-1;h++)d+=sn[h].distanceTo(sn[h+1])/2;if(d===0)ut=sn[0];else for(h=0,b=0;h<_n-1;h++)if(F=sn[h],Y=sn[h+1],x=F.distanceTo(Y),b+=x,b>d){$=(b-d)/x,ut=[Y.x-$*(Y.x-F.x),Y.y-$*(Y.y-F.y)];break}var wn=o.unproject(at(ut));return dt([wn.lat+Pt.lat,wn.lng+Pt.lng])}var Ed={__proto__:null,simplify:Yc,pointToSegmentDistance:jc,closestPointOnSegment:Sd,clipSegment:Jc,_getEdgeIntersection:Xr,_getBitCode:Xi,_sqClosestPointOnSegment:ar,isFlat:In,_flat:$c,polylineCenter:Qc},ba={project:function(n){return new X(n.lng,n.lat)},unproject:function(n){return new st(n.y,n.x)},bounds:new vt([-180,-90],[180,90])},Ea={R:6378137,R_MINOR:6356752314245179e-9,bounds:new vt([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(n){var o=Math.PI/180,h=this.R,d=n.lat*o,x=this.R_MINOR/h,b=Math.sqrt(1-x*x),F=b*Math.sin(d),Y=Math.tan(Math.PI/4-d/2)/Math.pow((1-F)/(1+F),b/2);return d=-h*Math.log(Math.max(Y,1e-10)),new X(n.lng*o*h,d)},unproject:function(n){for(var o=180/Math.PI,h=this.R,d=this.R_MINOR/h,x=Math.sqrt(1-d*d),b=Math.exp(-n.y/h),F=Math.PI/2-2*Math.atan(b),Y=0,$=.1,ut;Y<15&&Math.abs($)>1e-7;Y++)ut=x*Math.sin(F),ut=Math.pow((1-ut)/(1+ut),x/2),$=Math.PI/2-2*Math.atan(b*ut)-F,F+=$;return new st(F*o,n.x*o/h)}},Ad={__proto__:null,LonLat:ba,Mercator:Ea,SphericalMercator:te},Cd=r({},Nt,{code:"EPSG:3395",projection:Ea,transformation:function(){var n=.5/(Math.PI*Ea.R);return ee(n,.5,-n,.5)}()}),th=r({},Nt,{code:"EPSG:4326",projection:ba,transformation:ee(1/180,1,-1/180,.5)}),Pd=r({},gt,{projection:ba,transformation:ee(1,0,-1,0),scale:function(n){return Math.pow(2,n)},zoom:function(n){return Math.log(n)/Math.LN2},distance:function(n,o){var h=o.lng-n.lng,d=o.lat-n.lat;return Math.sqrt(h*h+d*d)},infinite:!0});gt.Earth=Nt,gt.EPSG3395=Cd,gt.EPSG3857=Te,gt.EPSG900913=V,gt.EPSG4326=th,gt.Simple=Pd;var zn=lt.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(n){return n.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(n){return n&&n.removeLayer(this),this},getPane:function(n){return this._map.getPane(n?this.options[n]||n:this.options.pane)},addInteractiveTarget:function(n){return this._map._targets[u(n)]=this,this},removeInteractiveTarget:function(n){return delete this._map._targets[u(n)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(n){var o=n.target;if(o.hasLayer(this)){if(this._map=o,this._zoomAnimated=o._zoomAnimated,this.getEvents){var h=this.getEvents();o.on(h,this),this.once("remove",function(){o.off(h,this)},this)}this.onAdd(o),this.fire("add"),o.fire("layeradd",{layer:this})}}});ve.include({addLayer:function(n){if(!n._layerAdd)throw new Error("The provided object is not a Layer.");var o=u(n);return this._layers[o]?this:(this._layers[o]=n,n._mapToAdd=this,n.beforeAdd&&n.beforeAdd(this),this.whenReady(n._layerAdd,n),this)},removeLayer:function(n){var o=u(n);return this._layers[o]?(this._loaded&&n.onRemove(this),delete this._layers[o],this._loaded&&(this.fire("layerremove",{layer:n}),n.fire("remove")),n._map=n._mapToAdd=null,this):this},hasLayer:function(n){return u(n)in this._layers},eachLayer:function(n,o){for(var h in this._layers)n.call(o,this._layers[h]);return this},_addLayers:function(n){n=n?T(n)?n:[n]:[];for(var o=0,h=n.length;o<h;o++)this.addLayer(n[o])},_addZoomLimit:function(n){(!isNaN(n.options.maxZoom)||!isNaN(n.options.minZoom))&&(this._zoomBoundLayers[u(n)]=n,this._updateZoomLevels())},_removeZoomLimit:function(n){var o=u(n);this._zoomBoundLayers[o]&&(delete this._zoomBoundLayers[o],this._updateZoomLevels())},_updateZoomLevels:function(){var n=1/0,o=-1/0,h=this._getZoomSpan();for(var d in this._zoomBoundLayers){var x=this._zoomBoundLayers[d].options;n=x.minZoom===void 0?n:Math.min(n,x.minZoom),o=x.maxZoom===void 0?o:Math.max(o,x.maxZoom)}this._layersMaxZoom=o===-1/0?void 0:o,this._layersMinZoom=n===1/0?void 0:n,h!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var fs=zn.extend({initialize:function(n,o){S(this,o),this._layers={};var h,d;if(n)for(h=0,d=n.length;h<d;h++)this.addLayer(n[h])},addLayer:function(n){var o=this.getLayerId(n);return this._layers[o]=n,this._map&&this._map.addLayer(n),this},removeLayer:function(n){var o=n in this._layers?n:this.getLayerId(n);return this._map&&this._layers[o]&&this._map.removeLayer(this._layers[o]),delete this._layers[o],this},hasLayer:function(n){var o=typeof n=="number"?n:this.getLayerId(n);return o in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(n){var o=Array.prototype.slice.call(arguments,1),h,d;for(h in this._layers)d=this._layers[h],d[n]&&d[n].apply(d,o);return this},onAdd:function(n){this.eachLayer(n.addLayer,n)},onRemove:function(n){this.eachLayer(n.removeLayer,n)},eachLayer:function(n,o){for(var h in this._layers)n.call(o,this._layers[h]);return this},getLayer:function(n){return this._layers[n]},getLayers:function(){var n=[];return this.eachLayer(n.push,n),n},setZIndex:function(n){return this.invoke("setZIndex",n)},getLayerId:function(n){return u(n)}}),Rd=function(n,o){return new fs(n,o)},ai=fs.extend({addLayer:function(n){return this.hasLayer(n)?this:(n.addEventParent(this),fs.prototype.addLayer.call(this,n),this.fire("layeradd",{layer:n}))},removeLayer:function(n){return this.hasLayer(n)?(n in this._layers&&(n=this._layers[n]),n.removeEventParent(this),fs.prototype.removeLayer.call(this,n),this.fire("layerremove",{layer:n})):this},setStyle:function(n){return this.invoke("setStyle",n)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var n=new Jt;for(var o in this._layers){var h=this._layers[o];n.extend(h.getBounds?h.getBounds():h.getLatLng())}return n}}),Ld=function(n,o){return new ai(n,o)},ds=et.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(n){S(this,n)},createIcon:function(n){return this._createIcon("icon",n)},createShadow:function(n){return this._createIcon("shadow",n)},_createIcon:function(n,o){var h=this._getIconUrl(n);if(!h){if(n==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var d=this._createImg(h,o&&o.tagName==="IMG"?o:null);return this._setIconStyles(d,n),(this.options.crossOrigin||this.options.crossOrigin==="")&&(d.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),d},_setIconStyles:function(n,o){var h=this.options,d=h[o+"Size"];typeof d=="number"&&(d=[d,d]);var x=at(d),b=at(o==="shadow"&&h.shadowAnchor||h.iconAnchor||x&&x.divideBy(2,!0));n.className="leaflet-marker-"+o+" "+(h.className||""),b&&(n.style.marginLeft=-b.x+"px",n.style.marginTop=-b.y+"px"),x&&(n.style.width=x.x+"px",n.style.height=x.y+"px")},_createImg:function(n,o){return o=o||document.createElement("img"),o.src=n,o},_getIconUrl:function(n){return Bt.retina&&this.options[n+"RetinaUrl"]||this.options[n+"Url"]}});function Id(n){return new ds(n)}var lr=ds.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(n){return typeof lr.imagePath!="string"&&(lr.imagePath=this._detectIconPath()),(this.options.imagePath||lr.imagePath)+ds.prototype._getIconUrl.call(this,n)},_stripUrl:function(n){var o=function(h,d,x){var b=d.exec(h);return b&&b[x]};return n=o(n,/^url\((['"])?(.+)\1\)$/,2),n&&o(n,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var n=Dt("div","leaflet-default-icon-path",document.body),o=Ze(n,"background-image")||Ze(n,"backgroundImage");if(document.body.removeChild(n),o=this._stripUrl(o),o)return o;var h=document.querySelector('link[href$="leaflet.css"]');return h?h.href.substring(0,h.href.length-11-1):""}}),eh=Jn.extend({initialize:function(n){this._marker=n},addHooks:function(){var n=this._marker._icon;this._draggable||(this._draggable=new bi(n,n,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),Wt(n,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&Re(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(n){var o=this._marker,h=o._map,d=this._marker.options.autoPanSpeed,x=this._marker.options.autoPanPadding,b=Vi(o._icon),F=h.getPixelBounds(),Y=h.getPixelOrigin(),$=Gt(F.min._subtract(Y).add(x),F.max._subtract(Y).subtract(x));if(!$.contains(b)){var ut=at((Math.max($.max.x,b.x)-$.max.x)/(F.max.x-$.max.x)-(Math.min($.min.x,b.x)-$.min.x)/(F.min.x-$.min.x),(Math.max($.max.y,b.y)-$.max.y)/(F.max.y-$.max.y)-(Math.min($.min.y,b.y)-$.min.y)/(F.min.y-$.min.y)).multiplyBy(d);h.panBy(ut,{animate:!1}),this._draggable._newPos._add(ut),this._draggable._startPos._add(ut),Be(o._icon,this._draggable._newPos),this._onDrag(n),this._panRequest=O(this._adjustPan.bind(this,n))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(n){this._marker.options.autoPan&&(k(this._panRequest),this._panRequest=O(this._adjustPan.bind(this,n)))},_onDrag:function(n){var o=this._marker,h=o._shadow,d=Vi(o._icon),x=o._map.layerPointToLatLng(d);h&&Be(h,d),o._latlng=x,n.latlng=x,n.oldLatLng=this._oldLatLng,o.fire("move",n).fire("drag",n)},_onDragEnd:function(n){k(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",n)}}),qr=zn.extend({options:{icon:new lr,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(n,o){S(this,o),this._latlng=dt(n)},onAdd:function(n){this._zoomAnimated=this._zoomAnimated&&n.options.markerZoomAnimation,this._zoomAnimated&&n.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(n){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&n.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(n){var o=this._latlng;return this._latlng=dt(n),this.update(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},setZIndexOffset:function(n){return this.options.zIndexOffset=n,this.update()},getIcon:function(){return this.options.icon},setIcon:function(n){return this.options.icon=n,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var n=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(n)}return this},_initIcon:function(){var n=this.options,o="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),h=n.icon.createIcon(this._icon),d=!1;h!==this._icon&&(this._icon&&this._removeIcon(),d=!0,n.title&&(h.title=n.title),h.tagName==="IMG"&&(h.alt=n.alt||"")),Wt(h,o),n.keyboard&&(h.tabIndex="0",h.setAttribute("role","button")),this._icon=h,n.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&oe(h,"focus",this._panOnFocus,this);var x=n.icon.createShadow(this._shadow),b=!1;x!==this._shadow&&(this._removeShadow(),b=!0),x&&(Wt(x,o),x.alt=""),this._shadow=x,n.opacity<1&&this._updateOpacity(),d&&this.getPane().appendChild(this._icon),this._initInteraction(),x&&b&&this.getPane(n.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&De(this._icon,"focus",this._panOnFocus,this),xt(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&xt(this._shadow),this._shadow=null},_setPos:function(n){this._icon&&Be(this._icon,n),this._shadow&&Be(this._shadow,n),this._zIndex=n.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(n){this._icon&&(this._icon.style.zIndex=this._zIndex+n)},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center).round();this._setPos(o)},_initInteraction:function(){if(this.options.interactive&&(Wt(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),eh)){var n=this.options.draggable;this.dragging&&(n=this.dragging.enabled(),this.dragging.disable()),this.dragging=new eh(this),n&&this.dragging.enable()}},setOpacity:function(n){return this.options.opacity=n,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var n=this.options.opacity;this._icon&&nn(this._icon,n),this._shadow&&nn(this._shadow,n)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var n=this._map;if(n){var o=this.options.icon.options,h=o.iconSize?at(o.iconSize):at(0,0),d=o.iconAnchor?at(o.iconAnchor):at(0,0);n.panInside(this._latlng,{paddingTopLeft:d,paddingBottomRight:h.subtract(d)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function Dd(n,o){return new qr(n,o)}var Ei=zn.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(n){this._renderer=n.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(n){return S(this,n),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&n&&Object.prototype.hasOwnProperty.call(n,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),Yr=Ei.extend({options:{fill:!0,radius:10},initialize:function(n,o){S(this,o),this._latlng=dt(n),this._radius=this.options.radius},setLatLng:function(n){var o=this._latlng;return this._latlng=dt(n),this.redraw(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(n){return this.options.radius=this._radius=n,this.redraw()},getRadius:function(){return this._radius},setStyle:function(n){var o=n&&n.radius||this._radius;return Ei.prototype.setStyle.call(this,n),this.setRadius(o),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var n=this._radius,o=this._radiusY||n,h=this._clickTolerance(),d=[n+h,o+h];this._pxBounds=new vt(this._point.subtract(d),this._point.add(d))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(n){return n.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Ud(n,o){return new Yr(n,o)}var Aa=Yr.extend({initialize:function(n,o,h){if(typeof o=="number"&&(o=r({},h,{radius:o})),S(this,o),this._latlng=dt(n),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(n){return this._mRadius=n,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var n=[this._radius,this._radiusY||this._radius];return new Jt(this._map.layerPointToLatLng(this._point.subtract(n)),this._map.layerPointToLatLng(this._point.add(n)))},setStyle:Ei.prototype.setStyle,_project:function(){var n=this._latlng.lng,o=this._latlng.lat,h=this._map,d=h.options.crs;if(d.distance===Nt.distance){var x=Math.PI/180,b=this._mRadius/Nt.R/x,F=h.project([o+b,n]),Y=h.project([o-b,n]),$=F.add(Y).divideBy(2),ut=h.unproject($).lat,Pt=Math.acos((Math.cos(b*x)-Math.sin(o*x)*Math.sin(ut*x))/(Math.cos(o*x)*Math.cos(ut*x)))/x;(isNaN(Pt)||Pt===0)&&(Pt=b/Math.cos(Math.PI/180*o)),this._point=$.subtract(h.getPixelOrigin()),this._radius=isNaN(Pt)?0:$.x-h.project([ut,n-Pt]).x,this._radiusY=$.y-F.y}else{var jt=d.unproject(d.project(this._latlng).subtract([this._mRadius,0]));this._point=h.latLngToLayerPoint(this._latlng),this._radius=this._point.x-h.latLngToLayerPoint(jt).x}this._updateBounds()}});function Nd(n,o,h){return new Aa(n,o,h)}var li=Ei.extend({options:{smoothFactor:1,noClip:!1},initialize:function(n,o){S(this,o),this._setLatLngs(n)},getLatLngs:function(){return this._latlngs},setLatLngs:function(n){return this._setLatLngs(n),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(n){for(var o=1/0,h=null,d=ar,x,b,F=0,Y=this._parts.length;F<Y;F++)for(var $=this._parts[F],ut=1,Pt=$.length;ut<Pt;ut++){x=$[ut-1],b=$[ut];var jt=d(n,x,b,!0);jt<o&&(o=jt,h=d(n,x,b))}return h&&(h.distance=Math.sqrt(o)),h},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Qc(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(n,o){return o=o||this._defaultShape(),n=dt(n),o.push(n),this._bounds.extend(n),this.redraw()},_setLatLngs:function(n){this._bounds=new Jt,this._latlngs=this._convertLatLngs(n)},_defaultShape:function(){return In(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(n){for(var o=[],h=In(n),d=0,x=n.length;d<x;d++)h?(o[d]=dt(n[d]),this._bounds.extend(o[d])):o[d]=this._convertLatLngs(n[d]);return o},_project:function(){var n=new vt;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,n),this._bounds.isValid()&&n.isValid()&&(this._rawPxBounds=n,this._updateBounds())},_updateBounds:function(){var n=this._clickTolerance(),o=new X(n,n);this._rawPxBounds&&(this._pxBounds=new vt([this._rawPxBounds.min.subtract(o),this._rawPxBounds.max.add(o)]))},_projectLatlngs:function(n,o,h){var d=n[0]instanceof st,x=n.length,b,F;if(d){for(F=[],b=0;b<x;b++)F[b]=this._map.latLngToLayerPoint(n[b]),h.extend(F[b]);o.push(F)}else for(b=0;b<x;b++)this._projectLatlngs(n[b],o,h)},_clipPoints:function(){var n=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}var o=this._parts,h,d,x,b,F,Y,$;for(h=0,x=0,b=this._rings.length;h<b;h++)for($=this._rings[h],d=0,F=$.length;d<F-1;d++)Y=Jc($[d],$[d+1],n,d,!0),Y&&(o[x]=o[x]||[],o[x].push(Y[0]),(Y[1]!==$[d+1]||d===F-2)&&(o[x].push(Y[1]),x++))}},_simplifyPoints:function(){for(var n=this._parts,o=this.options.smoothFactor,h=0,d=n.length;h<d;h++)n[h]=Yc(n[h],o)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(n,o){var h,d,x,b,F,Y,$=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(h=0,b=this._parts.length;h<b;h++)for(Y=this._parts[h],d=0,F=Y.length,x=F-1;d<F;x=d++)if(!(!o&&d===0)&&jc(n,Y[x],Y[d])<=$)return!0;return!1}});function Od(n,o){return new li(n,o)}li._flat=$c;var ps=li.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return qc(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(n){var o=li.prototype._convertLatLngs.call(this,n),h=o.length;return h>=2&&o[0]instanceof st&&o[0].equals(o[h-1])&&o.pop(),o},_setLatLngs:function(n){li.prototype._setLatLngs.call(this,n),In(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return In(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var n=this._renderer._bounds,o=this.options.weight,h=new X(o,o);if(n=new vt(n.min.subtract(h),n.max.add(h)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}for(var d=0,x=this._rings.length,b;d<x;d++)b=Xc(this._rings[d],n,!0),b.length&&this._parts.push(b)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(n){var o=!1,h,d,x,b,F,Y,$,ut;if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(b=0,$=this._parts.length;b<$;b++)for(h=this._parts[b],F=0,ut=h.length,Y=ut-1;F<ut;Y=F++)d=h[F],x=h[Y],d.y>n.y!=x.y>n.y&&n.x<(x.x-d.x)*(n.y-d.y)/(x.y-d.y)+d.x&&(o=!o);return o||li.prototype._containsPoint.call(this,n,!0)}});function Fd(n,o){return new ps(n,o)}var ci=ai.extend({initialize:function(n,o){S(this,o),this._layers={},n&&this.addData(n)},addData:function(n){var o=T(n)?n:n.features,h,d,x;if(o){for(h=0,d=o.length;h<d;h++)x=o[h],(x.geometries||x.geometry||x.features||x.coordinates)&&this.addData(x);return this}var b=this.options;if(b.filter&&!b.filter(n))return this;var F=jr(n,b);return F?(F.feature=$r(n),F.defaultOptions=F.options,this.resetStyle(F),b.onEachFeature&&b.onEachFeature(n,F),this.addLayer(F)):this},resetStyle:function(n){return n===void 0?this.eachLayer(this.resetStyle,this):(n.options=r({},n.defaultOptions),this._setLayerStyle(n,this.options.style),this)},setStyle:function(n){return this.eachLayer(function(o){this._setLayerStyle(o,n)},this)},_setLayerStyle:function(n,o){n.setStyle&&(typeof o=="function"&&(o=o(n.feature)),n.setStyle(o))}});function jr(n,o){var h=n.type==="Feature"?n.geometry:n,d=h?h.coordinates:null,x=[],b=o&&o.pointToLayer,F=o&&o.coordsToLatLng||Ca,Y,$,ut,Pt;if(!d&&!h)return null;switch(h.type){case"Point":return Y=F(d),nh(b,n,Y,o);case"MultiPoint":for(ut=0,Pt=d.length;ut<Pt;ut++)Y=F(d[ut]),x.push(nh(b,n,Y,o));return new ai(x);case"LineString":case"MultiLineString":return $=Kr(d,h.type==="LineString"?0:1,F),new li($,o);case"Polygon":case"MultiPolygon":return $=Kr(d,h.type==="Polygon"?1:2,F),new ps($,o);case"GeometryCollection":for(ut=0,Pt=h.geometries.length;ut<Pt;ut++){var jt=jr({geometry:h.geometries[ut],type:"Feature",properties:n.properties},o);jt&&x.push(jt)}return new ai(x);case"FeatureCollection":for(ut=0,Pt=h.features.length;ut<Pt;ut++){var de=jr(h.features[ut],o);de&&x.push(de)}return new ai(x);default:throw new Error("Invalid GeoJSON object.")}}function nh(n,o,h,d){return n?n(o,h):new qr(h,d&&d.markersInheritOptions&&d)}function Ca(n){return new st(n[1],n[0],n[2])}function Kr(n,o,h){for(var d=[],x=0,b=n.length,F;x<b;x++)F=o?Kr(n[x],o-1,h):(h||Ca)(n[x]),d.push(F);return d}function Pa(n,o){return n=dt(n),n.alt!==void 0?[_(n.lng,o),_(n.lat,o),_(n.alt,o)]:[_(n.lng,o),_(n.lat,o)]}function Jr(n,o,h,d){for(var x=[],b=0,F=n.length;b<F;b++)x.push(o?Jr(n[b],In(n[b])?0:o-1,h,d):Pa(n[b],d));return!o&&h&&x.length>0&&x.push(x[0].slice()),x}function ms(n,o){return n.feature?r({},n.feature,{geometry:o}):$r(o)}function $r(n){return n.type==="Feature"||n.type==="FeatureCollection"?n:{type:"Feature",properties:{},geometry:n}}var Ra={toGeoJSON:function(n){return ms(this,{type:"Point",coordinates:Pa(this.getLatLng(),n)})}};qr.include(Ra),Aa.include(Ra),Yr.include(Ra),li.include({toGeoJSON:function(n){var o=!In(this._latlngs),h=Jr(this._latlngs,o?1:0,!1,n);return ms(this,{type:(o?"Multi":"")+"LineString",coordinates:h})}}),ps.include({toGeoJSON:function(n){var o=!In(this._latlngs),h=o&&!In(this._latlngs[0]),d=Jr(this._latlngs,h?2:o?1:0,!0,n);return o||(d=[d]),ms(this,{type:(h?"Multi":"")+"Polygon",coordinates:d})}}),fs.include({toMultiPoint:function(n){var o=[];return this.eachLayer(function(h){o.push(h.toGeoJSON(n).geometry.coordinates)}),ms(this,{type:"MultiPoint",coordinates:o})},toGeoJSON:function(n){var o=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(o==="MultiPoint")return this.toMultiPoint(n);var h=o==="GeometryCollection",d=[];return this.eachLayer(function(x){if(x.toGeoJSON){var b=x.toGeoJSON(n);if(h)d.push(b.geometry);else{var F=$r(b);F.type==="FeatureCollection"?d.push.apply(d,F.features):d.push(F)}}}),h?ms(this,{geometries:d,type:"GeometryCollection"}):{type:"FeatureCollection",features:d}}});function ih(n,o){return new ci(n,o)}var zd=ih,Qr=zn.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(n,o,h){this._url=n,this._bounds=Q(o),S(this,h)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(Wt(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){xt(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(n){return this.options.opacity=n,this._image&&this._updateOpacity(),this},setStyle:function(n){return n.opacity&&this.setOpacity(n.opacity),this},bringToFront:function(){return this._map&&pe(this._image),this},bringToBack:function(){return this._map&&en(this._image),this},setUrl:function(n){return this._url=n,this._image&&(this._image.src=n),this},setBounds:function(n){return this._bounds=Q(n),this._map&&this._reset(),this},getEvents:function(){var n={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var n=this._url.tagName==="IMG",o=this._image=n?this._url:Dt("img");if(Wt(o,"leaflet-image-layer"),this._zoomAnimated&&Wt(o,"leaflet-zoom-animated"),this.options.className&&Wt(o,this.options.className),o.onselectstart=p,o.onmousemove=p,o.onload=l(this.fire,this,"load"),o.onerror=l(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(o.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),n){this._url=o.src;return}o.src=this._url,o.alt=this.options.alt},_animateZoom:function(n){var o=this._map.getZoomScale(n.zoom),h=this._map._latLngBoundsToNewLayerBounds(this._bounds,n.zoom,n.center).min;hn(this._image,h,o)},_reset:function(){var n=this._image,o=new vt(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),h=o.getSize();Be(n,o.min),n.style.width=h.x+"px",n.style.height=h.y+"px"},_updateOpacity:function(){nn(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var n=this.options.errorOverlayUrl;n&&this._url!==n&&(this._url=n,this._image.src=n)},getCenter:function(){return this._bounds.getCenter()}}),Bd=function(n,o,h){return new Qr(n,o,h)},sh=Qr.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var n=this._url.tagName==="VIDEO",o=this._image=n?this._url:Dt("video");if(Wt(o,"leaflet-image-layer"),this._zoomAnimated&&Wt(o,"leaflet-zoom-animated"),this.options.className&&Wt(o,this.options.className),o.onselectstart=p,o.onmousemove=p,o.onloadeddata=l(this.fire,this,"load"),n){for(var h=o.getElementsByTagName("source"),d=[],x=0;x<h.length;x++)d.push(h[x].src);this._url=h.length>0?d:[o.src];return}T(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(o.style,"objectFit")&&(o.style.objectFit="fill"),o.autoplay=!!this.options.autoplay,o.loop=!!this.options.loop,o.muted=!!this.options.muted,o.playsInline=!!this.options.playsInline;for(var b=0;b<this._url.length;b++){var F=Dt("source");F.src=this._url[b],o.appendChild(F)}}});function kd(n,o,h){return new sh(n,o,h)}var rh=Qr.extend({_initImage:function(){var n=this._image=this._url;Wt(n,"leaflet-image-layer"),this._zoomAnimated&&Wt(n,"leaflet-zoom-animated"),this.options.className&&Wt(n,this.options.className),n.onselectstart=p,n.onmousemove=p}});function Hd(n,o,h){return new rh(n,o,h)}var $n=zn.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(n,o){n&&(n instanceof st||T(n))?(this._latlng=dt(n),S(this,o)):(S(this,n),this._source=o),this.options.content&&(this._content=this.options.content)},openOn:function(n){return n=arguments.length?n:this._source._map,n.hasLayer(this)||n.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(n){return this._map?this.close():(arguments.length?this._source=n:n=this._source,this._prepareOpen(),this.openOn(n._map)),this},onAdd:function(n){this._zoomAnimated=n._zoomAnimated,this._container||this._initLayout(),n._fadeAnimated&&nn(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),n._fadeAnimated&&nn(this._container,1),this.bringToFront(),this.options.interactive&&(Wt(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(n){n._fadeAnimated?(nn(this._container,0),this._removeTimeout=setTimeout(l(xt,void 0,this._container),200)):xt(this._container),this.options.interactive&&(Re(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(n){return this._latlng=dt(n),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(n){return this._content=n,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var n={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&pe(this._container),this},bringToBack:function(){return this._map&&en(this._container),this},_prepareOpen:function(n){var o=this._source;if(!o._map)return!1;if(o instanceof ai){o=null;var h=this._source._layers;for(var d in h)if(h[d]._map){o=h[d];break}if(!o)return!1;this._source=o}if(!n)if(o.getCenter)n=o.getCenter();else if(o.getLatLng)n=o.getLatLng();else if(o.getBounds)n=o.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(n),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var n=this._contentNode,o=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof o=="string")n.innerHTML=o;else{for(;n.hasChildNodes();)n.removeChild(n.firstChild);n.appendChild(o)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var n=this._map.latLngToLayerPoint(this._latlng),o=at(this.options.offset),h=this._getAnchor();this._zoomAnimated?Be(this._container,n.add(h)):o=o.add(n).add(h);var d=this._containerBottom=-o.y,x=this._containerLeft=-Math.round(this._containerWidth/2)+o.x;this._container.style.bottom=d+"px",this._container.style.left=x+"px"}},_getAnchor:function(){return[0,0]}});ve.include({_initOverlay:function(n,o,h,d){var x=o;return x instanceof n||(x=new n(d).setContent(o)),h&&x.setLatLng(h),x}}),zn.include({_initOverlay:function(n,o,h,d){var x=h;return x instanceof n?(S(x,d),x._source=this):(x=o&&!d?o:new n(d,this),x.setContent(h)),x}});var to=$n.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(n){return n=arguments.length?n:this._source._map,!n.hasLayer(this)&&n._popup&&n._popup.options.autoClose&&n.removeLayer(n._popup),n._popup=this,$n.prototype.openOn.call(this,n)},onAdd:function(n){$n.prototype.onAdd.call(this,n),n.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Ei||this._source.on("preclick",Wi))},onRemove:function(n){$n.prototype.onRemove.call(this,n),n.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Ei||this._source.off("preclick",Wi))},getEvents:function(){var n=$n.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(n.preclick=this.close),this.options.keepInView&&(n.moveend=this._adjustPan),n},_initLayout:function(){var n="leaflet-popup",o=this._container=Dt("div",n+" "+(this.options.className||"")+" leaflet-zoom-animated"),h=this._wrapper=Dt("div",n+"-content-wrapper",o);if(this._contentNode=Dt("div",n+"-content",h),rr(o),xa(this._contentNode),oe(o,"contextmenu",Wi),this._tipContainer=Dt("div",n+"-tip-container",o),this._tip=Dt("div",n+"-tip",this._tipContainer),this.options.closeButton){var d=this._closeButton=Dt("a",n+"-close-button",o);d.setAttribute("role","button"),d.setAttribute("aria-label","Close popup"),d.href="#close",d.innerHTML='<span aria-hidden="true">&#215;</span>',oe(d,"click",function(x){an(x),this.close()},this)}},_updateLayout:function(){var n=this._contentNode,o=n.style;o.width="",o.whiteSpace="nowrap";var h=n.offsetWidth;h=Math.min(h,this.options.maxWidth),h=Math.max(h,this.options.minWidth),o.width=h+1+"px",o.whiteSpace="",o.height="";var d=n.offsetHeight,x=this.options.maxHeight,b="leaflet-popup-scrolled";x&&d>x?(o.height=x+"px",Wt(n,b)):Re(n,b),this._containerWidth=this._container.offsetWidth},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center),h=this._getAnchor();Be(this._container,o.add(h))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var n=this._map,o=parseInt(Ze(this._container,"marginBottom"),10)||0,h=this._container.offsetHeight+o,d=this._containerWidth,x=new X(this._containerLeft,-h-this._containerBottom);x._add(Vi(this._container));var b=n.layerPointToContainerPoint(x),F=at(this.options.autoPanPadding),Y=at(this.options.autoPanPaddingTopLeft||F),$=at(this.options.autoPanPaddingBottomRight||F),ut=n.getSize(),Pt=0,jt=0;b.x+d+$.x>ut.x&&(Pt=b.x+d-ut.x+$.x),b.x-Pt-Y.x<0&&(Pt=b.x-Y.x),b.y+h+$.y>ut.y&&(jt=b.y+h-ut.y+$.y),b.y-jt-Y.y<0&&(jt=b.y-Y.y),(Pt||jt)&&(this.options.keepInView&&(this._autopanning=!0),n.fire("autopanstart").panBy([Pt,jt]))}},_getAnchor:function(){return at(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),Gd=function(n,o){return new to(n,o)};ve.mergeOptions({closePopupOnClick:!0}),ve.include({openPopup:function(n,o,h){return this._initOverlay(to,n,o,h).openOn(this),this},closePopup:function(n){return n=arguments.length?n:this._popup,n&&n.close(),this}}),zn.include({bindPopup:function(n,o){return this._popup=this._initOverlay(to,this._popup,n,o),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(n){return this._popup&&(this instanceof ai||(this._popup._source=this),this._popup._prepareOpen(n||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(n){return this._popup&&this._popup.setContent(n),this},getPopup:function(){return this._popup},_openPopup:function(n){if(!(!this._popup||!this._map)){Zi(n);var o=n.layer||n.target;if(this._popup._source===o&&!(o instanceof Ei)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(n.latlng);return}this._popup._source=o,this.openPopup(n.latlng)}},_movePopup:function(n){this._popup.setLatLng(n.latlng)},_onKeyPress:function(n){n.originalEvent.keyCode===13&&this._openPopup(n)}});var eo=$n.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(n){$n.prototype.onAdd.call(this,n),this.setOpacity(this.options.opacity),n.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(n){$n.prototype.onRemove.call(this,n),n.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var n=$n.prototype.getEvents.call(this);return this.options.permanent||(n.preclick=this.close),n},_initLayout:function(){var n="leaflet-tooltip",o=n+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=Dt("div",o),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+u(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(n){var o,h,d=this._map,x=this._container,b=d.latLngToContainerPoint(d.getCenter()),F=d.layerPointToContainerPoint(n),Y=this.options.direction,$=x.offsetWidth,ut=x.offsetHeight,Pt=at(this.options.offset),jt=this._getAnchor();Y==="top"?(o=$/2,h=ut):Y==="bottom"?(o=$/2,h=0):Y==="center"?(o=$/2,h=ut/2):Y==="right"?(o=0,h=ut/2):Y==="left"?(o=$,h=ut/2):F.x<b.x?(Y="right",o=0,h=ut/2):(Y="left",o=$+(Pt.x+jt.x)*2,h=ut/2),n=n.subtract(at(o,h,!0)).add(Pt).add(jt),Re(x,"leaflet-tooltip-right"),Re(x,"leaflet-tooltip-left"),Re(x,"leaflet-tooltip-top"),Re(x,"leaflet-tooltip-bottom"),Wt(x,"leaflet-tooltip-"+Y),Be(x,n)},_updatePosition:function(){var n=this._map.latLngToLayerPoint(this._latlng);this._setPosition(n)},setOpacity:function(n){this.options.opacity=n,this._container&&nn(this._container,n)},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center);this._setPosition(o)},_getAnchor:function(){return at(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),Vd=function(n,o){return new eo(n,o)};ve.include({openTooltip:function(n,o,h){return this._initOverlay(eo,n,o,h).openOn(this),this},closeTooltip:function(n){return n.close(),this}}),zn.include({bindTooltip:function(n,o){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(eo,this._tooltip,n,o),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(n){if(!(!n&&this._tooltipHandlersAdded)){var o=n?"off":"on",h={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?h.add=this._openTooltip:(h.mouseover=this._openTooltip,h.mouseout=this.closeTooltip,h.click=this._openTooltip,this._map?this._addFocusListeners():h.add=this._addFocusListeners),this._tooltip.options.sticky&&(h.mousemove=this._moveTooltip),this[o](h),this._tooltipHandlersAdded=!n}},openTooltip:function(n){return this._tooltip&&(this instanceof ai||(this._tooltip._source=this),this._tooltip._prepareOpen(n)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(n){return this._tooltip&&this._tooltip.setContent(n),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(n){var o=typeof n.getElement=="function"&&n.getElement();o&&(oe(o,"focus",function(){this._tooltip._source=n,this.openTooltip()},this),oe(o,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(n){var o=typeof n.getElement=="function"&&n.getElement();o&&o.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(n){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var o=this;this._map.once("moveend",function(){o._openOnceFlag=!1,o._openTooltip(n)});return}this._tooltip._source=n.layer||n.target,this.openTooltip(this._tooltip.options.sticky?n.latlng:void 0)}},_moveTooltip:function(n){var o=n.latlng,h,d;this._tooltip.options.sticky&&n.originalEvent&&(h=this._map.mouseEventToContainerPoint(n.originalEvent),d=this._map.containerPointToLayerPoint(h),o=this._map.layerPointToLatLng(d)),this._tooltip.setLatLng(o)}});var oh=ds.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(n){var o=n&&n.tagName==="DIV"?n:document.createElement("div"),h=this.options;if(h.html instanceof Element?(Mn(o),o.appendChild(h.html)):o.innerHTML=h.html!==!1?h.html:"",h.bgPos){var d=at(h.bgPos);o.style.backgroundPosition=-d.x+"px "+-d.y+"px"}return this._setIconStyles(o,"icon"),o},createShadow:function(){return null}});function Wd(n){return new oh(n)}ds.Default=lr;var cr=zn.extend({options:{tileSize:256,opacity:1,updateWhenIdle:Bt.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(n){S(this,n)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(n){n._addZoomLimit(this)},onRemove:function(n){this._removeAllTiles(),xt(this._container),n._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(pe(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(en(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(n){return this.options.opacity=n,this._updateOpacity(),this},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var n=this._clampZoom(this._map.getZoom());n!==this._tileZoom&&(this._tileZoom=n,this._updateLevels()),this._update()}return this},getEvents:function(){var n={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=f(this._onMoveEnd,this.options.updateInterval,this)),n.move=this._onMove),this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},createTile:function(){return document.createElement("div")},getTileSize:function(){var n=this.options.tileSize;return n instanceof X?n:new X(n,n)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(n){for(var o=this.getPane().children,h=-n(-1/0,1/0),d=0,x=o.length,b;d<x;d++)b=o[d].style.zIndex,o[d]!==this._container&&b&&(h=n(h,+b));isFinite(h)&&(this.options.zIndex=h+n(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!Bt.ielt9){nn(this._container,this.options.opacity);var n=+new Date,o=!1,h=!1;for(var d in this._tiles){var x=this._tiles[d];if(!(!x.current||!x.loaded)){var b=Math.min(1,(n-x.loaded)/200);nn(x.el,b),b<1?o=!0:(x.active?h=!0:this._onOpaqueTile(x),x.active=!0)}}h&&!this._noPrune&&this._pruneTiles(),o&&(k(this._fadeFrame),this._fadeFrame=O(this._updateOpacity,this))}},_onOpaqueTile:p,_initContainer:function(){this._container||(this._container=Dt("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var n=this._tileZoom,o=this.options.maxZoom;if(n!==void 0){for(var h in this._levels)h=Number(h),this._levels[h].el.children.length||h===n?(this._levels[h].el.style.zIndex=o-Math.abs(n-h),this._onUpdateLevel(h)):(xt(this._levels[h].el),this._removeTilesAtZoom(h),this._onRemoveLevel(h),delete this._levels[h]);var d=this._levels[n],x=this._map;return d||(d=this._levels[n]={},d.el=Dt("div","leaflet-tile-container leaflet-zoom-animated",this._container),d.el.style.zIndex=o,d.origin=x.project(x.unproject(x.getPixelOrigin()),n).round(),d.zoom=n,this._setZoomTransform(d,x.getCenter(),x.getZoom()),p(d.el.offsetWidth),this._onCreateLevel(d)),this._level=d,d}},_onUpdateLevel:p,_onRemoveLevel:p,_onCreateLevel:p,_pruneTiles:function(){if(this._map){var n,o,h=this._map.getZoom();if(h>this.options.maxZoom||h<this.options.minZoom){this._removeAllTiles();return}for(n in this._tiles)o=this._tiles[n],o.retain=o.current;for(n in this._tiles)if(o=this._tiles[n],o.current&&!o.active){var d=o.coords;this._retainParent(d.x,d.y,d.z,d.z-5)||this._retainChildren(d.x,d.y,d.z,d.z+2)}for(n in this._tiles)this._tiles[n].retain||this._removeTile(n)}},_removeTilesAtZoom:function(n){for(var o in this._tiles)this._tiles[o].coords.z===n&&this._removeTile(o)},_removeAllTiles:function(){for(var n in this._tiles)this._removeTile(n)},_invalidateAll:function(){for(var n in this._levels)xt(this._levels[n].el),this._onRemoveLevel(Number(n)),delete this._levels[n];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(n,o,h,d){var x=Math.floor(n/2),b=Math.floor(o/2),F=h-1,Y=new X(+x,+b);Y.z=+F;var $=this._tileCoordsToKey(Y),ut=this._tiles[$];return ut&&ut.active?(ut.retain=!0,!0):(ut&&ut.loaded&&(ut.retain=!0),F>d?this._retainParent(x,b,F,d):!1)},_retainChildren:function(n,o,h,d){for(var x=2*n;x<2*n+2;x++)for(var b=2*o;b<2*o+2;b++){var F=new X(x,b);F.z=h+1;var Y=this._tileCoordsToKey(F),$=this._tiles[Y];if($&&$.active){$.retain=!0;continue}else $&&$.loaded&&($.retain=!0);h+1<d&&this._retainChildren(x,b,h+1,d)}},_resetView:function(n){var o=n&&(n.pinch||n.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),o,o)},_animateZoom:function(n){this._setView(n.center,n.zoom,!0,n.noUpdate)},_clampZoom:function(n){var o=this.options;return o.minNativeZoom!==void 0&&n<o.minNativeZoom?o.minNativeZoom:o.maxNativeZoom!==void 0&&o.maxNativeZoom<n?o.maxNativeZoom:n},_setView:function(n,o,h,d){var x=Math.round(o);this.options.maxZoom!==void 0&&x>this.options.maxZoom||this.options.minZoom!==void 0&&x<this.options.minZoom?x=void 0:x=this._clampZoom(x);var b=this.options.updateWhenZooming&&x!==this._tileZoom;(!d||b)&&(this._tileZoom=x,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),x!==void 0&&this._update(n),h||this._pruneTiles(),this._noPrune=!!h),this._setZoomTransforms(n,o)},_setZoomTransforms:function(n,o){for(var h in this._levels)this._setZoomTransform(this._levels[h],n,o)},_setZoomTransform:function(n,o,h){var d=this._map.getZoomScale(h,n.zoom),x=n.origin.multiplyBy(d).subtract(this._map._getNewPixelOrigin(o,h)).round();Bt.any3d?hn(n.el,x,d):Be(n.el,x)},_resetGrid:function(){var n=this._map,o=n.options.crs,h=this._tileSize=this.getTileSize(),d=this._tileZoom,x=this._map.getPixelWorldBounds(this._tileZoom);x&&(this._globalTileRange=this._pxBoundsToTileRange(x)),this._wrapX=o.wrapLng&&!this.options.noWrap&&[Math.floor(n.project([0,o.wrapLng[0]],d).x/h.x),Math.ceil(n.project([0,o.wrapLng[1]],d).x/h.y)],this._wrapY=o.wrapLat&&!this.options.noWrap&&[Math.floor(n.project([o.wrapLat[0],0],d).y/h.x),Math.ceil(n.project([o.wrapLat[1],0],d).y/h.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(n){var o=this._map,h=o._animatingZoom?Math.max(o._animateToZoom,o.getZoom()):o.getZoom(),d=o.getZoomScale(h,this._tileZoom),x=o.project(n,this._tileZoom).floor(),b=o.getSize().divideBy(d*2);return new vt(x.subtract(b),x.add(b))},_update:function(n){var o=this._map;if(o){var h=this._clampZoom(o.getZoom());if(n===void 0&&(n=o.getCenter()),this._tileZoom!==void 0){var d=this._getTiledPixelBounds(n),x=this._pxBoundsToTileRange(d),b=x.getCenter(),F=[],Y=this.options.keepBuffer,$=new vt(x.getBottomLeft().subtract([Y,-Y]),x.getTopRight().add([Y,-Y]));if(!(isFinite(x.min.x)&&isFinite(x.min.y)&&isFinite(x.max.x)&&isFinite(x.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var ut in this._tiles){var Pt=this._tiles[ut].coords;(Pt.z!==this._tileZoom||!$.contains(new X(Pt.x,Pt.y)))&&(this._tiles[ut].current=!1)}if(Math.abs(h-this._tileZoom)>1){this._setView(n,h);return}for(var jt=x.min.y;jt<=x.max.y;jt++)for(var de=x.min.x;de<=x.max.x;de++){var _n=new X(de,jt);if(_n.z=this._tileZoom,!!this._isValidTile(_n)){var sn=this._tiles[this._tileCoordsToKey(_n)];sn?sn.current=!0:F.push(_n)}}if(F.sort(function(wn,gs){return wn.distanceTo(b)-gs.distanceTo(b)}),F.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var Dn=document.createDocumentFragment();for(de=0;de<F.length;de++)this._addTile(F[de],Dn);this._level.el.appendChild(Dn)}}}},_isValidTile:function(n){var o=this._map.options.crs;if(!o.infinite){var h=this._globalTileRange;if(!o.wrapLng&&(n.x<h.min.x||n.x>h.max.x)||!o.wrapLat&&(n.y<h.min.y||n.y>h.max.y))return!1}if(!this.options.bounds)return!0;var d=this._tileCoordsToBounds(n);return Q(this.options.bounds).overlaps(d)},_keyToBounds:function(n){return this._tileCoordsToBounds(this._keyToTileCoords(n))},_tileCoordsToNwSe:function(n){var o=this._map,h=this.getTileSize(),d=n.scaleBy(h),x=d.add(h),b=o.unproject(d,n.z),F=o.unproject(x,n.z);return[b,F]},_tileCoordsToBounds:function(n){var o=this._tileCoordsToNwSe(n),h=new Jt(o[0],o[1]);return this.options.noWrap||(h=this._map.wrapLatLngBounds(h)),h},_tileCoordsToKey:function(n){return n.x+":"+n.y+":"+n.z},_keyToTileCoords:function(n){var o=n.split(":"),h=new X(+o[0],+o[1]);return h.z=+o[2],h},_removeTile:function(n){var o=this._tiles[n];o&&(xt(o.el),delete this._tiles[n],this.fire("tileunload",{tile:o.el,coords:this._keyToTileCoords(n)}))},_initTile:function(n){Wt(n,"leaflet-tile");var o=this.getTileSize();n.style.width=o.x+"px",n.style.height=o.y+"px",n.onselectstart=p,n.onmousemove=p,Bt.ielt9&&this.options.opacity<1&&nn(n,this.options.opacity)},_addTile:function(n,o){var h=this._getTilePos(n),d=this._tileCoordsToKey(n),x=this.createTile(this._wrapCoords(n),l(this._tileReady,this,n));this._initTile(x),this.createTile.length<2&&O(l(this._tileReady,this,n,null,x)),Be(x,h),this._tiles[d]={el:x,coords:n,current:!0},o.appendChild(x),this.fire("tileloadstart",{tile:x,coords:n})},_tileReady:function(n,o,h){o&&this.fire("tileerror",{error:o,tile:h,coords:n});var d=this._tileCoordsToKey(n);h=this._tiles[d],h&&(h.loaded=+new Date,this._map._fadeAnimated?(nn(h.el,0),k(this._fadeFrame),this._fadeFrame=O(this._updateOpacity,this)):(h.active=!0,this._pruneTiles()),o||(Wt(h.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:h.el,coords:n})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),Bt.ielt9||!this._map._fadeAnimated?O(this._pruneTiles,this):setTimeout(l(this._pruneTiles,this),250)))},_getTilePos:function(n){return n.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(n){var o=new X(this._wrapX?m(n.x,this._wrapX):n.x,this._wrapY?m(n.y,this._wrapY):n.y);return o.z=n.z,o},_pxBoundsToTileRange:function(n){var o=this.getTileSize();return new vt(n.min.unscaleBy(o).floor(),n.max.unscaleBy(o).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var n in this._tiles)if(!this._tiles[n].loaded)return!1;return!0}});function Zd(n){return new cr(n)}var _s=cr.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(n,o){this._url=n,o=S(this,o),o.detectRetina&&Bt.retina&&o.maxZoom>0?(o.tileSize=Math.floor(o.tileSize/2),o.zoomReverse?(o.zoomOffset--,o.minZoom=Math.min(o.maxZoom,o.minZoom+1)):(o.zoomOffset++,o.maxZoom=Math.max(o.minZoom,o.maxZoom-1)),o.minZoom=Math.max(0,o.minZoom)):o.zoomReverse?o.minZoom=Math.min(o.maxZoom,o.minZoom):o.maxZoom=Math.max(o.minZoom,o.maxZoom),typeof o.subdomains=="string"&&(o.subdomains=o.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(n,o){return this._url===n&&o===void 0&&(o=!0),this._url=n,o||this.redraw(),this},createTile:function(n,o){var h=document.createElement("img");return oe(h,"load",l(this._tileOnLoad,this,o,h)),oe(h,"error",l(this._tileOnError,this,o,h)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(h.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(h.referrerPolicy=this.options.referrerPolicy),h.alt="",h.src=this.getTileUrl(n),h},getTileUrl:function(n){var o={r:Bt.retina?"@2x":"",s:this._getSubdomain(n),x:n.x,y:n.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var h=this._globalTileRange.max.y-n.y;this.options.tms&&(o.y=h),o["-y"]=h}return E(this._url,r(o,this.options))},_tileOnLoad:function(n,o){Bt.ielt9?setTimeout(l(n,this,null,o),0):n(null,o)},_tileOnError:function(n,o,h){var d=this.options.errorTileUrl;d&&o.getAttribute("src")!==d&&(o.src=d),n(h,o)},_onTileRemove:function(n){n.tile.onload=null},_getZoomForUrl:function(){var n=this._tileZoom,o=this.options.maxZoom,h=this.options.zoomReverse,d=this.options.zoomOffset;return h&&(n=o-n),n+d},_getSubdomain:function(n){var o=Math.abs(n.x+n.y)%this.options.subdomains.length;return this.options.subdomains[o]},_abortLoading:function(){var n,o;for(n in this._tiles)if(this._tiles[n].coords.z!==this._tileZoom&&(o=this._tiles[n].el,o.onload=p,o.onerror=p,!o.complete)){o.src=B;var h=this._tiles[n].coords;xt(o),delete this._tiles[n],this.fire("tileabort",{tile:o,coords:h})}},_removeTile:function(n){var o=this._tiles[n];if(o)return o.el.setAttribute("src",B),cr.prototype._removeTile.call(this,n)},_tileReady:function(n,o,h){if(!(!this._map||h&&h.getAttribute("src")===B))return cr.prototype._tileReady.call(this,n,o,h)}});function ah(n,o){return new _s(n,o)}var lh=_s.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(n,o){this._url=n;var h=r({},this.defaultWmsParams);for(var d in o)d in this.options||(h[d]=o[d]);o=S(this,o);var x=o.detectRetina&&Bt.retina?2:1,b=this.getTileSize();h.width=b.x*x,h.height=b.y*x,this.wmsParams=h},onAdd:function(n){this._crs=this.options.crs||n.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var o=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[o]=this._crs.code,_s.prototype.onAdd.call(this,n)},getTileUrl:function(n){var o=this._tileCoordsToNwSe(n),h=this._crs,d=Gt(h.project(o[0]),h.project(o[1])),x=d.min,b=d.max,F=(this._wmsVersion>=1.3&&this._crs===th?[x.y,x.x,b.y,b.x]:[x.x,x.y,b.x,b.y]).join(","),Y=_s.prototype.getTileUrl.call(this,n);return Y+y(this.wmsParams,Y,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+F},setParams:function(n,o){return r(this.wmsParams,n),o||this.redraw(),this}});function Xd(n,o){return new lh(n,o)}_s.WMS=lh,ah.wms=Xd;var hi=zn.extend({options:{padding:.1},initialize:function(n){S(this,n),u(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),Wt(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var n={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(n.zoomanim=this._onAnimZoom),n},_onAnimZoom:function(n){this._updateTransform(n.center,n.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(n,o){var h=this._map.getZoomScale(o,this._zoom),d=this._map.getSize().multiplyBy(.5+this.options.padding),x=this._map.project(this._center,o),b=d.multiplyBy(-h).add(x).subtract(this._map._getNewPixelOrigin(n,o));Bt.any3d?hn(this._container,b,h):Be(this._container,b)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var n in this._layers)this._layers[n]._reset()},_onZoomEnd:function(){for(var n in this._layers)this._layers[n]._project()},_updatePaths:function(){for(var n in this._layers)this._layers[n]._update()},_update:function(){var n=this.options.padding,o=this._map.getSize(),h=this._map.containerPointToLayerPoint(o.multiplyBy(-n)).round();this._bounds=new vt(h,h.add(o.multiplyBy(1+n*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),ch=hi.extend({options:{tolerance:0},getEvents:function(){var n=hi.prototype.getEvents.call(this);return n.viewprereset=this._onViewPreReset,n},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){hi.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var n=this._container=document.createElement("canvas");oe(n,"mousemove",this._onMouseMove,this),oe(n,"click dblclick mousedown mouseup contextmenu",this._onClick,this),oe(n,"mouseout",this._handleMouseOut,this),n._leaflet_disable_events=!0,this._ctx=n.getContext("2d")},_destroyContainer:function(){k(this._redrawRequest),delete this._ctx,xt(this._container),De(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var n;this._redrawBounds=null;for(var o in this._layers)n=this._layers[o],n._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){hi.prototype._update.call(this);var n=this._bounds,o=this._container,h=n.getSize(),d=Bt.retina?2:1;Be(o,n.min),o.width=d*h.x,o.height=d*h.y,o.style.width=h.x+"px",o.style.height=h.y+"px",Bt.retina&&this._ctx.scale(2,2),this._ctx.translate(-n.min.x,-n.min.y),this.fire("update")}},_reset:function(){hi.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(n){this._updateDashArray(n),this._layers[u(n)]=n;var o=n._order={layer:n,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=o),this._drawLast=o,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(n){this._requestRedraw(n)},_removePath:function(n){var o=n._order,h=o.next,d=o.prev;h?h.prev=d:this._drawLast=d,d?d.next=h:this._drawFirst=h,delete n._order,delete this._layers[u(n)],this._requestRedraw(n)},_updatePath:function(n){this._extendRedrawBounds(n),n._project(),n._update(),this._requestRedraw(n)},_updateStyle:function(n){this._updateDashArray(n),this._requestRedraw(n)},_updateDashArray:function(n){if(typeof n.options.dashArray=="string"){var o=n.options.dashArray.split(/[, ]+/),h=[],d,x;for(x=0;x<o.length;x++){if(d=Number(o[x]),isNaN(d))return;h.push(d)}n.options._dashArray=h}else n.options._dashArray=n.options.dashArray},_requestRedraw:function(n){this._map&&(this._extendRedrawBounds(n),this._redrawRequest=this._redrawRequest||O(this._redraw,this))},_extendRedrawBounds:function(n){if(n._pxBounds){var o=(n.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new vt,this._redrawBounds.extend(n._pxBounds.min.subtract([o,o])),this._redrawBounds.extend(n._pxBounds.max.add([o,o]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var n=this._redrawBounds;if(n){var o=n.getSize();this._ctx.clearRect(n.min.x,n.min.y,o.x,o.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var n,o=this._redrawBounds;if(this._ctx.save(),o){var h=o.getSize();this._ctx.beginPath(),this._ctx.rect(o.min.x,o.min.y,h.x,h.y),this._ctx.clip()}this._drawing=!0;for(var d=this._drawFirst;d;d=d.next)n=d.layer,(!o||n._pxBounds&&n._pxBounds.intersects(o))&&n._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(n,o){if(this._drawing){var h,d,x,b,F=n._parts,Y=F.length,$=this._ctx;if(Y){for($.beginPath(),h=0;h<Y;h++){for(d=0,x=F[h].length;d<x;d++)b=F[h][d],$[d?"lineTo":"moveTo"](b.x,b.y);o&&$.closePath()}this._fillStroke($,n)}}},_updateCircle:function(n){if(!(!this._drawing||n._empty())){var o=n._point,h=this._ctx,d=Math.max(Math.round(n._radius),1),x=(Math.max(Math.round(n._radiusY),1)||d)/d;x!==1&&(h.save(),h.scale(1,x)),h.beginPath(),h.arc(o.x,o.y/x,d,0,Math.PI*2,!1),x!==1&&h.restore(),this._fillStroke(h,n)}},_fillStroke:function(n,o){var h=o.options;h.fill&&(n.globalAlpha=h.fillOpacity,n.fillStyle=h.fillColor||h.color,n.fill(h.fillRule||"evenodd")),h.stroke&&h.weight!==0&&(n.setLineDash&&n.setLineDash(o.options&&o.options._dashArray||[]),n.globalAlpha=h.opacity,n.lineWidth=h.weight,n.strokeStyle=h.color,n.lineCap=h.lineCap,n.lineJoin=h.lineJoin,n.stroke())},_onClick:function(n){for(var o=this._map.mouseEventToLayerPoint(n),h,d,x=this._drawFirst;x;x=x.next)h=x.layer,h.options.interactive&&h._containsPoint(o)&&(!(n.type==="click"||n.type==="preclick")||!this._map._draggableMoved(h))&&(d=h);this._fireEvent(d?[d]:!1,n)},_onMouseMove:function(n){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var o=this._map.mouseEventToLayerPoint(n);this._handleMouseHover(n,o)}},_handleMouseOut:function(n){var o=this._hoveredLayer;o&&(Re(this._container,"leaflet-interactive"),this._fireEvent([o],n,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(n,o){if(!this._mouseHoverThrottled){for(var h,d,x=this._drawFirst;x;x=x.next)h=x.layer,h.options.interactive&&h._containsPoint(o)&&(d=h);d!==this._hoveredLayer&&(this._handleMouseOut(n),d&&(Wt(this._container,"leaflet-interactive"),this._fireEvent([d],n,"mouseover"),this._hoveredLayer=d)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,n),this._mouseHoverThrottled=!0,setTimeout(l(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(n,o,h){this._map._fireDOMEvent(o,h||o.type,n)},_bringToFront:function(n){var o=n._order;if(o){var h=o.next,d=o.prev;if(h)h.prev=d;else return;d?d.next=h:h&&(this._drawFirst=h),o.prev=this._drawLast,this._drawLast.next=o,o.next=null,this._drawLast=o,this._requestRedraw(n)}},_bringToBack:function(n){var o=n._order;if(o){var h=o.next,d=o.prev;if(d)d.next=h;else return;h?h.prev=d:d&&(this._drawLast=d),o.prev=null,o.next=this._drawFirst,this._drawFirst.prev=o,this._drawFirst=o,this._requestRedraw(n)}}});function hh(n){return Bt.canvas?new ch(n):null}var hr=function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(n){return document.createElement("<lvml:"+n+' class="lvml">')}}catch{}return function(n){return document.createElement("<"+n+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}}(),qd={_initContainer:function(){this._container=Dt("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(hi.prototype._update.call(this),this.fire("update"))},_initPath:function(n){var o=n._container=hr("shape");Wt(o,"leaflet-vml-shape "+(this.options.className||"")),o.coordsize="1 1",n._path=hr("path"),o.appendChild(n._path),this._updateStyle(n),this._layers[u(n)]=n},_addPath:function(n){var o=n._container;this._container.appendChild(o),n.options.interactive&&n.addInteractiveTarget(o)},_removePath:function(n){var o=n._container;xt(o),n.removeInteractiveTarget(o),delete this._layers[u(n)]},_updateStyle:function(n){var o=n._stroke,h=n._fill,d=n.options,x=n._container;x.stroked=!!d.stroke,x.filled=!!d.fill,d.stroke?(o||(o=n._stroke=hr("stroke")),x.appendChild(o),o.weight=d.weight+"px",o.color=d.color,o.opacity=d.opacity,d.dashArray?o.dashStyle=T(d.dashArray)?d.dashArray.join(" "):d.dashArray.replace(/( *, *)/g," "):o.dashStyle="",o.endcap=d.lineCap.replace("butt","flat"),o.joinstyle=d.lineJoin):o&&(x.removeChild(o),n._stroke=null),d.fill?(h||(h=n._fill=hr("fill")),x.appendChild(h),h.color=d.fillColor||d.color,h.opacity=d.fillOpacity):h&&(x.removeChild(h),n._fill=null)},_updateCircle:function(n){var o=n._point.round(),h=Math.round(n._radius),d=Math.round(n._radiusY||h);this._setPath(n,n._empty()?"M0 0":"AL "+o.x+","+o.y+" "+h+","+d+" 0,"+65535*360)},_setPath:function(n,o){n._path.v=o},_bringToFront:function(n){pe(n._container)},_bringToBack:function(n){en(n._container)}},no=Bt.vml?hr:Qe,ur=hi.extend({_initContainer:function(){this._container=no("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=no("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){xt(this._container),De(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){hi.prototype._update.call(this);var n=this._bounds,o=n.getSize(),h=this._container;(!this._svgSize||!this._svgSize.equals(o))&&(this._svgSize=o,h.setAttribute("width",o.x),h.setAttribute("height",o.y)),Be(h,n.min),h.setAttribute("viewBox",[n.min.x,n.min.y,o.x,o.y].join(" ")),this.fire("update")}},_initPath:function(n){var o=n._path=no("path");n.options.className&&Wt(o,n.options.className),n.options.interactive&&Wt(o,"leaflet-interactive"),this._updateStyle(n),this._layers[u(n)]=n},_addPath:function(n){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(n._path),n.addInteractiveTarget(n._path)},_removePath:function(n){xt(n._path),n.removeInteractiveTarget(n._path),delete this._layers[u(n)]},_updatePath:function(n){n._project(),n._update()},_updateStyle:function(n){var o=n._path,h=n.options;o&&(h.stroke?(o.setAttribute("stroke",h.color),o.setAttribute("stroke-opacity",h.opacity),o.setAttribute("stroke-width",h.weight),o.setAttribute("stroke-linecap",h.lineCap),o.setAttribute("stroke-linejoin",h.lineJoin),h.dashArray?o.setAttribute("stroke-dasharray",h.dashArray):o.removeAttribute("stroke-dasharray"),h.dashOffset?o.setAttribute("stroke-dashoffset",h.dashOffset):o.removeAttribute("stroke-dashoffset")):o.setAttribute("stroke","none"),h.fill?(o.setAttribute("fill",h.fillColor||h.color),o.setAttribute("fill-opacity",h.fillOpacity),o.setAttribute("fill-rule",h.fillRule||"evenodd")):o.setAttribute("fill","none"))},_updatePoly:function(n,o){this._setPath(n,he(n._parts,o))},_updateCircle:function(n){var o=n._point,h=Math.max(Math.round(n._radius),1),d=Math.max(Math.round(n._radiusY),1)||h,x="a"+h+","+d+" 0 1,0 ",b=n._empty()?"M0 0":"M"+(o.x-h)+","+o.y+x+h*2+",0 "+x+-h*2+",0 ";this._setPath(n,b)},_setPath:function(n,o){n._path.setAttribute("d",o)},_bringToFront:function(n){pe(n._path)},_bringToBack:function(n){en(n._path)}});Bt.vml&&ur.include(qd);function uh(n){return Bt.svg||Bt.vml?new ur(n):null}ve.include({getRenderer:function(n){var o=n.options.renderer||this._getPaneRenderer(n.options.pane)||this.options.renderer||this._renderer;return o||(o=this._renderer=this._createRenderer()),this.hasLayer(o)||this.addLayer(o),o},_getPaneRenderer:function(n){if(n==="overlayPane"||n===void 0)return!1;var o=this._paneRenderers[n];return o===void 0&&(o=this._createRenderer({pane:n}),this._paneRenderers[n]=o),o},_createRenderer:function(n){return this.options.preferCanvas&&hh(n)||uh(n)}});var fh=ps.extend({initialize:function(n,o){ps.prototype.initialize.call(this,this._boundsToLatLngs(n),o)},setBounds:function(n){return this.setLatLngs(this._boundsToLatLngs(n))},_boundsToLatLngs:function(n){return n=Q(n),[n.getSouthWest(),n.getNorthWest(),n.getNorthEast(),n.getSouthEast()]}});function Yd(n,o){return new fh(n,o)}ur.create=no,ur.pointsToPath=he,ci.geometryToLayer=jr,ci.coordsToLatLng=Ca,ci.coordsToLatLngs=Kr,ci.latLngToCoords=Pa,ci.latLngsToCoords=Jr,ci.getFeature=ms,ci.asFeature=$r,ve.mergeOptions({boxZoom:!0});var dh=Jn.extend({initialize:function(n){this._map=n,this._container=n._container,this._pane=n._panes.overlayPane,this._resetStateTimeout=0,n.on("unload",this._destroy,this)},addHooks:function(){oe(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){De(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){xt(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(n){if(!n.shiftKey||n.which!==1&&n.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),nr(),ua(),this._startPoint=this._map.mouseEventToContainerPoint(n),oe(document,{contextmenu:Zi,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(n){this._moved||(this._moved=!0,this._box=Dt("div","leaflet-zoom-box",this._container),Wt(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(n);var o=new vt(this._point,this._startPoint),h=o.getSize();Be(this._box,o.min),this._box.style.width=h.x+"px",this._box.style.height=h.y+"px"},_finish:function(){this._moved&&(xt(this._box),Re(this._container,"leaflet-crosshair")),ir(),fa(),De(document,{contextmenu:Zi,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(n){if(!(n.which!==1&&n.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(l(this._resetState,this),0);var o=new Jt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(o).fire("boxzoomend",{boxZoomBounds:o})}},_onKeyDown:function(n){n.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});ve.addInitHook("addHandler","boxZoom",dh),ve.mergeOptions({doubleClickZoom:!0});var ph=Jn.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(n){var o=this._map,h=o.getZoom(),d=o.options.zoomDelta,x=n.originalEvent.shiftKey?h-d:h+d;o.options.doubleClickZoom==="center"?o.setZoom(x):o.setZoomAround(n.containerPoint,x)}});ve.addInitHook("addHandler","doubleClickZoom",ph),ve.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var mh=Jn.extend({addHooks:function(){if(!this._draggable){var n=this._map;this._draggable=new bi(n._mapPane,n._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),n.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),n.on("zoomend",this._onZoomEnd,this),n.whenReady(this._onZoomEnd,this))}Wt(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){Re(this._map._container,"leaflet-grab"),Re(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var n=this._map;if(n._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var o=Q(this._map.options.maxBounds);this._offsetLimit=Gt(this._map.latLngToContainerPoint(o.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(o.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;n.fire("movestart").fire("dragstart"),n.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(n){if(this._map.options.inertia){var o=this._lastTime=+new Date,h=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(h),this._times.push(o),this._prunePositions(o)}this._map.fire("move",n).fire("drag",n)},_prunePositions:function(n){for(;this._positions.length>1&&n-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var n=this._map.getSize().divideBy(2),o=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=o.subtract(n).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(n,o){return n-(n-o)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var n=this._draggable._newPos.subtract(this._draggable._startPos),o=this._offsetLimit;n.x<o.min.x&&(n.x=this._viscousLimit(n.x,o.min.x)),n.y<o.min.y&&(n.y=this._viscousLimit(n.y,o.min.y)),n.x>o.max.x&&(n.x=this._viscousLimit(n.x,o.max.x)),n.y>o.max.y&&(n.y=this._viscousLimit(n.y,o.max.y)),this._draggable._newPos=this._draggable._startPos.add(n)}},_onPreDragWrap:function(){var n=this._worldWidth,o=Math.round(n/2),h=this._initialWorldOffset,d=this._draggable._newPos.x,x=(d-o+h)%n+o-h,b=(d+o+h)%n-o-h,F=Math.abs(x+h)<Math.abs(b+h)?x:b;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=F},_onDragEnd:function(n){var o=this._map,h=o.options,d=!h.inertia||n.noInertia||this._times.length<2;if(o.fire("dragend",n),d)o.fire("moveend");else{this._prunePositions(+new Date);var x=this._lastPos.subtract(this._positions[0]),b=(this._lastTime-this._times[0])/1e3,F=h.easeLinearity,Y=x.multiplyBy(F/b),$=Y.distanceTo([0,0]),ut=Math.min(h.inertiaMaxSpeed,$),Pt=Y.multiplyBy(ut/$),jt=ut/(h.inertiaDeceleration*F),de=Pt.multiplyBy(-jt/2).round();!de.x&&!de.y?o.fire("moveend"):(de=o._limitOffset(de,o.options.maxBounds),O(function(){o.panBy(de,{duration:jt,easeLinearity:F,noMoveStart:!0,animate:!0})}))}}});ve.addInitHook("addHandler","dragging",mh),ve.mergeOptions({keyboard:!0,keyboardPanDelta:80});var _h=Jn.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(n){this._map=n,this._setPanDelta(n.options.keyboardPanDelta),this._setZoomDelta(n.options.zoomDelta)},addHooks:function(){var n=this._map._container;n.tabIndex<=0&&(n.tabIndex="0"),oe(n,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),De(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var n=document.body,o=document.documentElement,h=n.scrollTop||o.scrollTop,d=n.scrollLeft||o.scrollLeft;this._map._container.focus(),window.scrollTo(d,h)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(n){var o=this._panKeys={},h=this.keyCodes,d,x;for(d=0,x=h.left.length;d<x;d++)o[h.left[d]]=[-1*n,0];for(d=0,x=h.right.length;d<x;d++)o[h.right[d]]=[n,0];for(d=0,x=h.down.length;d<x;d++)o[h.down[d]]=[0,n];for(d=0,x=h.up.length;d<x;d++)o[h.up[d]]=[0,-1*n]},_setZoomDelta:function(n){var o=this._zoomKeys={},h=this.keyCodes,d,x;for(d=0,x=h.zoomIn.length;d<x;d++)o[h.zoomIn[d]]=n;for(d=0,x=h.zoomOut.length;d<x;d++)o[h.zoomOut[d]]=-n},_addHooks:function(){oe(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){De(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(n){if(!(n.altKey||n.ctrlKey||n.metaKey)){var o=n.keyCode,h=this._map,d;if(o in this._panKeys){if(!h._panAnim||!h._panAnim._inProgress)if(d=this._panKeys[o],n.shiftKey&&(d=at(d).multiplyBy(3)),h.options.maxBounds&&(d=h._limitOffset(at(d),h.options.maxBounds)),h.options.worldCopyJump){var x=h.wrapLatLng(h.unproject(h.project(h.getCenter()).add(d)));h.panTo(x)}else h.panBy(d)}else if(o in this._zoomKeys)h.setZoom(h.getZoom()+(n.shiftKey?3:1)*this._zoomKeys[o]);else if(o===27&&h._popup&&h._popup.options.closeOnEscapeKey)h.closePopup();else return;Zi(n)}}});ve.addInitHook("addHandler","keyboard",_h),ve.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var gh=Jn.extend({addHooks:function(){oe(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){De(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(n){var o=Hc(n),h=this._map.options.wheelDebounceTime;this._delta+=o,this._lastMousePos=this._map.mouseEventToContainerPoint(n),this._startTime||(this._startTime=+new Date);var d=Math.max(h-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(l(this._performZoom,this),d),Zi(n)},_performZoom:function(){var n=this._map,o=n.getZoom(),h=this._map.options.zoomSnap||0;n._stop();var d=this._delta/(this._map.options.wheelPxPerZoomLevel*4),x=4*Math.log(2/(1+Math.exp(-Math.abs(d))))/Math.LN2,b=h?Math.ceil(x/h)*h:x,F=n._limitZoom(o+(this._delta>0?b:-b))-o;this._delta=0,this._startTime=null,F&&(n.options.scrollWheelZoom==="center"?n.setZoom(o+F):n.setZoomAround(this._lastMousePos,o+F))}});ve.addInitHook("addHandler","scrollWheelZoom",gh);var jd=600;ve.mergeOptions({tapHold:Bt.touchNative&&Bt.safari&&Bt.mobile,tapTolerance:15});var vh=Jn.extend({addHooks:function(){oe(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){De(this._map._container,"touchstart",this._onDown,this)},_onDown:function(n){if(clearTimeout(this._holdTimeout),n.touches.length===1){var o=n.touches[0];this._startPos=this._newPos=new X(o.clientX,o.clientY),this._holdTimeout=setTimeout(l(function(){this._cancel(),this._isTapValid()&&(oe(document,"touchend",an),oe(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",o))},this),jd),oe(document,"touchend touchcancel contextmenu",this._cancel,this),oe(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function n(){De(document,"touchend",an),De(document,"touchend touchcancel",n)},_cancel:function(){clearTimeout(this._holdTimeout),De(document,"touchend touchcancel contextmenu",this._cancel,this),De(document,"touchmove",this._onMove,this)},_onMove:function(n){var o=n.touches[0];this._newPos=new X(o.clientX,o.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(n,o){var h=new MouseEvent(n,{bubbles:!0,cancelable:!0,view:window,screenX:o.screenX,screenY:o.screenY,clientX:o.clientX,clientY:o.clientY});h._simulated=!0,o.target.dispatchEvent(h)}});ve.addInitHook("addHandler","tapHold",vh),ve.mergeOptions({touchZoom:Bt.touch,bounceAtZoomLimits:!0});var xh=Jn.extend({addHooks:function(){Wt(this._map._container,"leaflet-touch-zoom"),oe(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){Re(this._map._container,"leaflet-touch-zoom"),De(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(n){var o=this._map;if(!(!n.touches||n.touches.length!==2||o._animatingZoom||this._zooming)){var h=o.mouseEventToContainerPoint(n.touches[0]),d=o.mouseEventToContainerPoint(n.touches[1]);this._centerPoint=o.getSize()._divideBy(2),this._startLatLng=o.containerPointToLatLng(this._centerPoint),o.options.touchZoom!=="center"&&(this._pinchStartLatLng=o.containerPointToLatLng(h.add(d)._divideBy(2))),this._startDist=h.distanceTo(d),this._startZoom=o.getZoom(),this._moved=!1,this._zooming=!0,o._stop(),oe(document,"touchmove",this._onTouchMove,this),oe(document,"touchend touchcancel",this._onTouchEnd,this),an(n)}},_onTouchMove:function(n){if(!(!n.touches||n.touches.length!==2||!this._zooming)){var o=this._map,h=o.mouseEventToContainerPoint(n.touches[0]),d=o.mouseEventToContainerPoint(n.touches[1]),x=h.distanceTo(d)/this._startDist;if(this._zoom=o.getScaleZoom(x,this._startZoom),!o.options.bounceAtZoomLimits&&(this._zoom<o.getMinZoom()&&x<1||this._zoom>o.getMaxZoom()&&x>1)&&(this._zoom=o._limitZoom(this._zoom)),o.options.touchZoom==="center"){if(this._center=this._startLatLng,x===1)return}else{var b=h._add(d)._divideBy(2)._subtract(this._centerPoint);if(x===1&&b.x===0&&b.y===0)return;this._center=o.unproject(o.project(this._pinchStartLatLng,this._zoom).subtract(b),this._zoom)}this._moved||(o._moveStart(!0,!1),this._moved=!0),k(this._animRequest);var F=l(o._move,o,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=O(F,this,!0),an(n)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,k(this._animRequest),De(document,"touchmove",this._onTouchMove,this),De(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});ve.addInitHook("addHandler","touchZoom",xh),ve.BoxZoom=dh,ve.DoubleClickZoom=ph,ve.Drag=mh,ve.Keyboard=_h,ve.ScrollWheelZoom=gh,ve.TapHold=vh,ve.TouchZoom=xh,e.Bounds=vt,e.Browser=Bt,e.CRS=gt,e.Canvas=ch,e.Circle=Aa,e.CircleMarker=Yr,e.Class=et,e.Control=Fn,e.DivIcon=oh,e.DivOverlay=$n,e.DomEvent=dd,e.DomUtil=ud,e.Draggable=bi,e.Evented=lt,e.FeatureGroup=ai,e.GeoJSON=ci,e.GridLayer=cr,e.Handler=Jn,e.Icon=ds,e.ImageOverlay=Qr,e.LatLng=st,e.LatLngBounds=Jt,e.Layer=zn,e.LayerGroup=fs,e.LineUtil=Ed,e.Map=ve,e.Marker=qr,e.Mixin=yd,e.Path=Ei,e.Point=X,e.PolyUtil=Md,e.Polygon=ps,e.Polyline=li,e.Popup=to,e.PosAnimation=Gc,e.Projection=Ad,e.Rectangle=fh,e.Renderer=hi,e.SVG=ur,e.SVGOverlay=rh,e.TileLayer=_s,e.Tooltip=eo,e.Transformation=we,e.Util=q,e.VideoOverlay=sh,e.bind=l,e.bounds=Gt,e.canvas=hh,e.circle=Nd,e.circleMarker=Ud,e.control=or,e.divIcon=Wd,e.extend=r,e.featureGroup=Ld,e.geoJSON=ih,e.geoJson=zd,e.gridLayer=Zd,e.icon=Id,e.imageOverlay=Bd,e.latLng=dt,e.latLngBounds=Q,e.layerGroup=Rd,e.map=pd,e.marker=Dd,e.point=at,e.polygon=Fd,e.polyline=Od,e.popup=Gd,e.rectangle=Yd,e.setOptions=S,e.stamp=u,e.svg=uh,e.svgOverlay=Hd,e.tileLayer=ah,e.tooltip=Vd,e.transformation=ee,e.version=i,e.videoOverlay=kd;var Kd=window.L;e.noConflict=function(){return window.L=Kd,this},window.L=e})}(wr,wr.exports)),wr.exports}var tM=Qy();const Qi=Jy(tM),eM=[[73.67,15.79],[73.78,15.81],[73.92,15.79],[74.08,15.77],[74.22,15.74],[74.32,15.68],[74.35,15.56],[74.35,15.42],[74.34,15.3],[74.3,15.16],[74.24,15.04],[74.12,14.95],[74,14.96],[73.92,15.04],[73.88,15.14],[73.84,15.24],[73.8,15.34],[73.77,15.42],[73.75,15.48],[73.73,15.54],[73.71,15.6],[73.69,15.66],[73.67,15.72],[73.67,15.79]],nM=[[73.8,15.5],[73.84,15.51],[73.9,15.5],[73.96,15.49],[74.04,15.48],[74.12,15.46]],iM=[[73.8,15.4],[73.86,15.39],[73.94,15.38],[74.02,15.36],[74.1,15.34],[74.16,15.32]];function ul(s,t,e,i,r=18){const f=r+(s-73.64)/.7399999999999949*(e-r*2),m=r+(15.84-t)/(15.84-14.92)*(i-r*2);return{x:f,y:m}}function Zu(s,t){const e=s.getContext("2d");if(!e)return;const i=s.width,r=s.height;e.fillStyle="#d7e4ea",e.fillRect(0,0,i,r),e.beginPath(),eM.forEach(([a,l],c)=>{const u=ul(a,l,i,r,22);c===0?e.moveTo(u.x,u.y):e.lineTo(u.x,u.y)}),e.closePath(),e.fillStyle="#f4f1e8",e.fill(),e.strokeStyle="#121212",e.stroke();for(const a of[nM,iM])e.beginPath(),a.forEach(([l,c],u)=>{const f=ul(l,c,i,r,22);u===0?e.moveTo(f.x,f.y):e.lineTo(f.x,f.y)}),e.strokeStyle="#7aa0b5",e.stroke();for(const a of Oi){const l=ul(a.lon,a.lat,i,r,22);e.beginPath(),e.arc(l.x,l.y,a.id===t?6:4,0,Math.PI*2),e.fillStyle=a.playable?"#121212":"#9a9a9a",e.fill()}}let Ge=null;function sM(s,t){return`<span class="pin pin-${t}">${String(s.n).padStart(2,"0")}</span>`}function rM(s,t,e,i,r){Ge==null||Ge.remove(),Ge=null,s.innerHTML="",t.classList.add("hidden"),s.classList.remove("hidden");try{Ge=Qi.map(s,{zoomControl:!0,attributionControl:!0}).setView([15.38,74.02],10);const a=Qi.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:"&copy; OpenStreetMap"});let l=0;a.on("tileerror",()=>{l+=1,l>6&&(Ge==null||Ge.remove(),Ge=null,s.classList.add("hidden"),t.classList.remove("hidden"),Zu(t,e))}),a.addTo(Ge);const c=Oi.map(f=>[f.lat,f.lon]);Qi.polyline(c,{color:"#ff5a1f",weight:4,opacity:.9}).addTo(Ge),Qi.polyline(c,{color:"#ffd27a",weight:1.5,opacity:.9}).addTo(Ge);for(const f of Oi){const m=i(f),p=f.id===e?"active":m==="Play"?"open":m==="Preview"?"locked":"soon",_=Qi.marker([f.lat,f.lon],{icon:Qi.divIcon({className:"pin-wrap",html:sM(f,p),iconSize:[28,28],iconAnchor:[14,14]})}).addTo(Ge),g=f.playable?`<button type="button" class="map-go" data-circuit="${f.id}">${m==="Play"?"Ride":"Preview"}</button>`:"<em>Coming soon</em>";_.bindPopup(`<strong>${String(f.n).padStart(2,"0")} ${f.name}</strong><br>${f.lat.toFixed(4)}°N, ${f.lon.toFixed(4)}°E<br>${f.difficulty} · ${m}<br>${g}`),_.on("popupopen",()=>{const M=s.querySelector(`.map-go[data-circuit="${f.id}"]`);M==null||M.addEventListener("click",()=>r(f.id))})}const u=Qi.latLngBounds(Oi.map(f=>[f.lat,f.lon]));window.setTimeout(()=>{Ge==null||Ge.invalidateSize(),Ge==null||Ge.fitBounds(u,{padding:[18,18]})},80)}catch{s.classList.add("hidden"),t.classList.remove("hidden"),Zu(t,e)}}function oM(){window.setTimeout(()=>Ge==null?void 0:Ge.invalidateSize(),40)}const td={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class kr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const aM=new yc(-1,1,1,-1,0,1);class lM extends We{constructor(){super(),this.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ge([0,2,0,0,2,0],2))}}const cM=new lM;class ed{constructor(t){this._mesh=new z(cM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,aM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class hM extends kr{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Tn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Wo.clone(t.uniforms),this.material=new Tn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ed(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Xu extends kr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const r=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let l,c;this.inverse?(l=0,c=1):(l=1,c=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,l,4294967295),a.buffers.stencil.setClear(c),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}}class uM extends kr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class fM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new yt);this._width=i.width,this._height=i.height,e=new Zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hM(td),this.copyPass.material.blending=yi,this.clock=new Ey}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let r=0,a=this.passes.length;r<a;r++){const l=this.passes[r];if(l.enabled!==!1){if(l.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),l.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),l.needsSwap){if(i){const c=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),u.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}Xu!==void 0&&(l instanceof Xu?i=!0:l instanceof uM&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class dM extends kr{constructor(t,e,i=null,r=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ie}render(t,e,i){const r=t.autoClear;t.autoClear=!1;let a,l;this.overrideMaterial!==null&&(l=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=l),t.autoClear=r}}const pM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ie(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Xs extends kr{constructor(t,e,i,r){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=r,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new ie(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);this.renderTargetBright=new Zn(a,l,{type:Mi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){const _=new Zn(a,l,{type:Mi});_.texture.name="UnrealBloomPass.h"+p,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);const g=new Zn(a,l,{type:Mi});g.texture.name="UnrealBloomPass.v"+p,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),a=Math.round(a/2),l=Math.round(l/2)}const c=pM;this.highPassUniforms=Wo.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tn({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];const u=[3,5,7,9,11];a=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(u[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new yt(1/a,1/l),a=Math.round(a/2),l=Math.round(l/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const m=td;this.copyUniforms=Wo.clone(m.uniforms),this.blendMaterial=new Tn({uniforms:this.copyUniforms,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,blending:pl,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ie,this.oldClearAlpha=1,this.basic=new ne,this.fsQuad=new ed(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(i,r);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,r),this.renderTargetsVertical[a].setSize(i,r),this.separableBlurMaterials[a].uniforms.invSize.value=new yt(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(t,e,i,r,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const l=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let c=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[u].uniforms.direction.value=Xs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[u]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=Xs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[u]),t.clear(),this.fsQuad.render(t),c=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=l}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Tn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Tn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Xs.BlurDirectionX=new yt(1,0);Xs.BlurDirectionY=new yt(0,1);const oc=2.42,ac=2.92,qu=4.6,Yu=1.15,Lc=22,mM=3200;(()=>{const s=new Uint8Array([92,78,70,255,168,150,132,255,226,214,196,255,255,255,255,255]),t=new wc(s,4,1);return t.minFilter=ln,t.magFilter=ln,t.needsUpdate=!0,t.colorSpace=Ye,t})();function ju(s,t){return ap(s,Math.max(0,Math.min(1,t)))}function Ue(s,t){const e=s.length/1e3,i=t/e,r=Math.max(0,Math.min(1,i)),a=ju(s,r),l=ju(s,Math.min(1,r+.004)),c=l.x-a.x,u=l.z-a.z||.001,f=Math.hypot(c,u)||1,m=c/f,p=u/f;let _=a.x,g=a.z;return i<0?(_+=m*t,g+=p*t):i>1&&(_+=m*(t-e),g+=p*(t-e)),{x:_,y:a.y,z:g,tx:m,tz:p,rx:-p,rz:m}}function Xt(s,t,e=0){return new H(s.x+s.rx*t,s.y+e,s.z+s.rz*t)}function Ui(s,t,e,i,r,a=0){const l=s.length/1e3,c=-42,u=l+Lc,f=Math.ceil((u-c)/1),m=[],p=[],_=[];for(let S=0;S<=f;S++){const y=c+(u-c)*S/f,v=Ue(s,y),E=Xt(v,t,i),T=Xt(v,e,i);if(m.push(E.x,E.y,E.z,T.x,T.y,T.z),a>0?p.push(t/a,y/a,e/a,y/a):p.push(0,y/8,1,y/8),S<f){const w=S*2;_.push(w,w+1,w+2,w+1,w+3,w+2)}}const g=new We;g.setAttribute("position",new ge(m,3)),g.setAttribute("uv",new ge(p,2)),g.setIndex(_),g.computeVertexNormals();const M=new z(g,r);return M.receiveShadow=!0,M}function xr(s,t,e={}){return new Rn({color:s,map:t,roughness:.86,metalness:.04,side:Ne,...e})}function Ku(s,t){const e=s.length/1e3,i=-42,r=e+Lc,a=Math.ceil((r-i)/.9),l=[],c=[],u=[],f=t*(oc-.08),m=t*ac,p=s.kerb==="laterite";for(let g=0;g<=a;g++){const M=i+(r-i)*g/a,S=Ue(s,M),y=Xt(S,f,.05),v=Xt(S,m,.05),E=Xt(S,f,.22),T=Xt(S,m,.22);l.push(y.x,y.y,y.z,v.x,v.y,v.z,E.x,E.y,E.z,T.x,T.y,T.z);const B=Math.floor(M/1.15)%2===0?[.82,.22,.18]:p?[.78,.42,.28]:[.96,.94,.9];for(let I=0;I<4;I++)c.push(B[0],B[1],B[2]);if(g<a){const I=g*4,U=I+4;u.push(I+2,U+2,I+3,I+3,U+2,U+3),u.push(I,I+2,U,U,I+2,U+2),u.push(I+1,U+1,I+3,I+3,U+1,U+3)}}const _=new We;return _.setAttribute("position",new ge(l,3)),_.setAttribute("color",new ge(c,3)),_.setIndex(u),_.computeVertexNormals(),new z(_,new Rn({vertexColors:!0,roughness:.62,side:Ne}))}function Ju(s,t){const e=s.length/1e3,i=[];for(let l=-42;l<e+Lc;l+=6)for(let c=0;c<4;c++)i.push({meters:l+c*.55});const r=new Gx(new St(.12,.02,.5),new ne({color:16250090}),i.length),a=new Ke;return i.forEach((l,c)=>{const u=Ue(s,l.meters);a.position.copy(Xt(u,t,.12)),a.rotation.set(0,Math.atan2(u.tx,u.tz),0),a.updateMatrix(),r.setMatrixAt(c,a.matrix)}),r.instanceMatrix.needsUpdate=!0,r}function _M(s){const t=document.createElement("canvas");t.width=1024,t.height=512;const e=t.getContext("2d");if(e){const r=e.createLinearGradient(0,0,0,512);if(r.addColorStop(0,s.id==="baga"?s.sky[0]:"#ef6a32"),r.addColorStop(.38,s.id==="baga"?s.sky[1]:"#f4a24e"),r.addColorStop(.62,s.id==="baga"?s.sky[2]:"#f8d48a"),r.addColorStop(1,s.id==="baga"?"#2a1838":"#7eb8cc"),e.fillStyle=r,e.fillRect(0,0,1024,512),s.id!=="baga"){const a=e.createRadialGradient(740,250,8,740,250,120);a.addColorStop(0,"rgba(255, 248, 214, 1)"),a.addColorStop(.22,"rgba(255, 196, 90, 0.95)"),a.addColorStop(1,"rgba(255, 150, 60, 0)"),e.fillStyle=a,e.fillRect(600,120,280,260),e.fillStyle="rgba(255,255,255,0.78)";const l=(c,u,f)=>{e.beginPath(),e.ellipse(c,u,70*f,22*f,0,0,Math.PI*2),e.ellipse(c+36*f,u+6,42*f,16*f,0,0,Math.PI*2),e.ellipse(c-34*f,u+8,38*f,14*f,0,0,Math.PI*2),e.fill()};l(160,150,1.1),l(430,120,.9),l(860,170,1),l(620,190,.7),e.fillStyle="rgba(78, 92, 108, 0.72)",e.beginPath(),e.moveTo(0,318),e.lineTo(90,268),e.lineTo(180,300),e.lineTo(280,248),e.lineTo(390,292),e.lineTo(520,236),e.lineTo(640,286),e.lineTo(760,250),e.lineTo(900,300),e.lineTo(1024,270),e.lineTo(1024,512),e.lineTo(0,512),e.fill(),e.fillStyle="rgba(46, 78, 92, 0.55)",e.fillRect(0,340,1024,40)}s.id==="baga"&&(e.fillStyle="rgba(255, 120, 180, 0.18)",e.fillRect(0,280,1024,80))}const i=new ta(t);return i.colorSpace=Ye,new z(new Vt(420,20,12),new ne({map:i,side:dn,fog:!1}))}const $u={beach:[15783842,15189130,16183268],market:[15188602,14256490,15983300,8298680],strip:[2892856,3811912,1909808],fontainhas:[15774761,2777814,14042418,16249834,15239482],ghat:[7175522,9075298]};class gM{constructor(t,e,i,r,a=null){ae(this,"renderer");ae(this,"scene",new Hf);ae(this,"camera",new Ln(56,1,.1,720));ae(this,"scooter");ae(this,"circuit");ae(this,"obstacles",new Map);ae(this,"palms",[]);ae(this,"water",null);ae(this,"falls",null);ae(this,"canvas");ae(this,"lastLane",0);ae(this,"scenery",[]);ae(this,"shake",0);ae(this,"horizon",new ye);ae(this,"sparks",[]);ae(this,"painted");ae(this,"sun",new $f(16769200,2.1));ae(this,"composer",null);ae(this,"bloom",null);ae(this,"motes",null);ae(this,"petals",null);ae(this,"spray",null);ae(this,"bursts",[]);ae(this,"wasAir",!1);ae(this,"landBounce",0);ae(this,"lastPlace",8);ae(this,"skyDome",null);this.canvas=t,this.circuit=e,this.painted=a,this.renderer=new kf({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=hf,this.renderer.outputColorSpace=Ye,this.renderer.toneMapping=uf,this.renderer.toneMappingExposure=1.05,this.scooter=rc(e.rto.replace("-"," "),i,r),this.build(),this.setupBloom(),this.resize()}build(){var c,u,f,m,p;const t=this.circuit;this.scene.fog=new Sc(t.id==="baga"?3810376:15251592,.0042),this.scene.background=new ie(t.id==="baga"?2758712:15769696),this.scene.add(this.painted?this.paintedSky():_M(t)),this.scene.add(new Jf(16769732,6965816,.85)),this.sun.color.set(t.id==="baga"?16763040:16765600),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.camera.near=2,this.sun.shadow.camera.far=80,this.sun.shadow.camera.left=-28,this.sun.shadow.camera.right=28,this.sun.shadow.camera.top=28,this.sun.shadow.camera.bottom=-28,this.sun.shadow.bias=-8e-4,this.scene.add(this.sun),this.scene.add(this.sun.target);const e=((c=this.painted)==null?void 0:c.laterite)||(t.id==="valpoi"?Bu():t.id==="morjim"?zu():ku(t.ground,"#00000022")),i=new z(new Fe(900,900),xr(16777215,e));if(i.rotation.x=-Math.PI/2,i.position.y=t.id==="valpoi"?-10:-.08,i.receiveShadow=!0,this.scene.add(i),this.scene.add(Ui(t,-42,42,-.22,xr(16777215,((u=this.painted)==null?void 0:u.foliage)||e))),t.sea||t.id==="panjim"||t.id==="morjim"){this.water=((f=this.painted)==null?void 0:f.ocean)||null;const _=new ne({map:this.water||void 0,color:16777215,side:Ne}),g=t.id==="panjim"?-48:-78,M=t.id==="panjim"?-13.2:-5.6;this.scene.add(Ui(t,g,M,.02,_,7)),this.scene.add(Ui(t,M-.45,M-.05,.05,new ne({color:16250090,side:Ne})))}const r=(m=this.painted)==null?void 0:m.asphalt,a=Ui(t,-oc,oc,.08,xr(16777215,r,{roughness:.72,metalness:.08}));this.scene.add(a),this.scene.add(Ju(t,-1.15)),this.scene.add(Ju(t,1.15)),this.scene.add(Ku(t,-1)),this.scene.add(Ku(t,1));const l=((p=this.painted)==null?void 0:p.laterite)||(t.id==="morjim"?zu():t.id==="valpoi"?Bu():ku("#d9d0c2","#c8bba8"));if(this.scene.add(Ui(t,-qu,-ac,.16,xr(16777215,l))),this.scene.add(Ui(t,ac,qu,.16,xr(16777215,l))),!this.painted&&(t.id==="morjim"||t.id==="panjim")){const _=Ue(t,86),g=Xt(_,6,30),M=new z(new Vt(9,16,12),new ne({color:16765562,transparent:!0,opacity:.28,fog:!1,depthWrite:!1})),S=new z(new Vt(5.4,18,14),new ne({color:16774084,fog:!1}));M.position.copy(g),S.position.copy(g),this.scene.add(M,S)}this.painted||this.hills(),this.painted||this.buildHorizon(),this.buildSparks(),this.buildMotes(),this.buildPetals(),this.buildSpray(),this.buildBursts(),this.dress(),this.setPieces(),this.scooter.traverse(_=>{_ instanceof z&&(_.castShadow=!0)}),this.scene.add(this.scooter)}hills(){const t=this.circuit,e=t.id==="valpoi"?2776116:t.id==="baga"?2760760:8362660;for(let i=0;i<10;i++){const r=new z(new Vt(22+i%3*8,12,8),new _i({color:e})),a=Ue(t,30+i*48),l=i%2===0?-1:1;if(r.position.copy(Xt(a,l*(t.id==="valpoi"?42:78),t.id==="valpoi"?10:1.5)),r.scale.set(1.3,t.id==="valpoi"?.85:.32,1.1),this.scene.add(r),t.id==="valpoi"){const c=new z(new Vt(14,8,6),new _i({color:4027200}));c.position.copy(Xt(a,l*28,6)),c.scale.set(1.6,.55,1),this.scene.add(c)}}}dress(){const t=this.circuit,e=$u[t.houses]||$u.beach,i=t.length/1e3;let r=0;for(let l=16;l<i-6;l+=t.id==="valpoi"?16:14){const c=Ue(t,l),u=r%2===0?-1:1;if(t.id==="valpoi"){const f=ky();f.scale.setScalar(1.15+r%3*.12),f.position.copy(Xt(c,u*16.5)),this.scene.add(f)}else if(t.palms||t.id==="morjim"){const f=By();f.scale.setScalar(1.45);const m=t.sea?r%3===0?1:-1:u;if(f.position.copy(Xt(c,m*(t.sea?6.6:6.1))),f.traverse(p=>{p instanceof z&&(p.castShadow=!0)}),this.scene.add(f),this.palms.push(f),this.scenery.push({node:f,z:l}),r%2===0){const p=Yy();p.position.copy(Xt(c,m*5.4)),this.scene.add(p),this.scenery.push({node:p,z:l})}}if(t.houses!=="ghat"){const f=[16773596,16769234,15200511,16775406,16771272][r%5],m=Gy(this.painted?f:e[r%e.length],t.houses==="fontainhas",t.houses==="fontainhas"?"#3d4f9a":t.houses==="strip"?"#1a1a1a":"#2f6b45");r+=1;const p=t.sea?1:u,_=t.id==="panjim"&&p<0?-9.6:p*(t.id==="panjim"?9.2:10.2),g=Xt(c,t.id==="panjim"?_:p*10.2);m.position.copy(g),m.lookAt(c.x,g.y,c.z),m.traverse(M=>{M instanceof z&&(M.castShadow=!0,M.receiveShadow=!0)}),this.scene.add(m),this.scenery.push({node:m,z:l})}else r+=1}const a=[["goashirts.com","GOA, LIKE NOWHERE ELSE"],["PATRAO","goashirts"],["SUSEGAD","goashirts"],["PAACH MINTAN PAVLO","goashirts"],["Cafe Tato","PITSTOP"],["Healthkey Lab","PITSTOP"]];for(let l=22;l<i-10;l+=22){const c=Ue(t,l),u=qy();u.position.copy(Xt(c,0,0)),u.rotation.y=Math.atan2(c.tx,c.tz)+Math.PI,this.scene.add(u),this.scenery.push({node:u,z:l})}a.forEach((l,c)=>{const u=Ue(t,28+c*Math.max(42,i/8)),f=Gu(l),m=c%2===0?1:-1,p=t.sea?1:m,_=Xt(u,p*7.6);f.position.copy(_),f.lookAt(u.x,_.y+1.2,u.z),f.rotateY(p*(Math.PI/9)),this.scene.add(f),this.scenery.push({node:f,z:28+c*Math.max(42,i/8)})}),t.signs.forEach((l,c)=>{const u=Ue(t,50+c*70),f=new z(new Fe(2.5,.62),new ne({map:Ry(l),side:Ne})),m=Xt(u,-5.4,1.7);f.position.copy(m),f.lookAt(u.x,m.y,u.z),this.scene.add(f)}),t.id==="morjim"&&this.beachShacks(),t.id==="mapusa"&&this.mapusaMarket(),t.id==="panjim"&&this.panjimLandmarks(),t.id==="valpoi"&&this.valpoiFalls(),t.id==="baga"&&this.bagaNeon();for(const l of[36,t.length/2e3,t.length/1e3-8]){const c=Ue(t,l),u=Wy(l<40?"CHECKPOINT":l>t.length/1e3-20?"FINISH":"PITSTOP");u.position.copy(Xt(c,0,0)),u.rotation.y=Math.atan2(c.tx,c.tz),this.scene.add(u);const f=Zy();f.position.copy(Xt(c,7.6,0)),f.rotation.y=Math.atan2(c.tx,c.tz),this.scene.add(f)}}beachShacks(){const t=this.circuit.length/1e3;for(let e=24;e<t;e+=36){const i=Ue(this.circuit,e),r=jy();r.position.copy(Xt(i,12.2)),r.lookAt(i.x,r.position.y,i.z),this.scene.add(r)}}mapusaMarket(){const t=[13777711,14726179,3111482,3104666];for(let u=0;u<10;u++){const f=Ue(this.circuit,30+u*28),m=new ye,p=new z(new St(2.6,.08,2.2),new _i({color:t[u%t.length]}));p.position.y=2.1;const _=new z(new St(2.6,.5,.08),new _i({color:t[(u+1)%t.length]}));_.position.set(0,1.85,1.05),m.add(p,_),m.position.copy(Xt(f,u%2===0?7.4:-7.4)),this.scene.add(m)}const e=Ue(this.circuit,this.circuit.length/1e3*.72),i=new ye,r=new _i({color:16250094}),a=new z(new St(.45,3.6,.45),r);a.position.set(-1.6,1.8,0);const l=a.clone();l.position.x=1.6;const c=new z(new Wn(1.6,.22,8,16,Math.PI),r);c.position.y=3.5,i.add(a,l,c),i.position.copy(Xt(e,10)),this.scene.add(i)}panjimLandmarks(){var y,v;const t=Ue(this.circuit,96);this.water=this.water||((y=this.painted)==null?void 0:y.ocean)||null;const e=Ui(this.circuit,-48,-13.2,.02,new ne({map:((v=this.painted)==null?void 0:v.ocean)||this.water||void 0,color:16777215,side:Ne}),7);this.scene.add(Ui(this.circuit,-13.5,-12.9,.07,new ne({color:16250090,side:Ne}))),this.scene.add(e);const i=new _i({color:16052714});for(let E=18;E<this.circuit.length/1e3-8;E+=3.2){const T=Ue(this.circuit,E),w=new z(new St(.12,.95,.12),i);if(w.position.copy(Xt(T,-12.7,.62)),this.scene.add(w),Math.round(E)%10<4){const B=new z(new St(.08,.08,3.1),i);B.position.copy(Xt(T,-12.7,1.05)),B.rotation.y=Math.atan2(T.tx,T.tz),this.scene.add(B)}}const r=Xt(Ue(this.circuit,90),16,0),a=new ye,l=new _i({color:16250094}),c=new z(new St(6.2,5.2,8),l);c.position.y=2.6;const u=new z(new St(2,9.4,2),l);u.position.set(0,4.7,3.1);const f=new z(new Vt(1.15,10,8),l);f.position.set(0,9.6,3.1);const m=new z(new St(.12,1.1,.12),l);m.position.set(0,10.7,3.1);const p=new z(new St(.7,.12,.12),l);p.position.set(0,10.85,3.1),a.add(c,u,f,m,p),a.position.copy(r),this.scene.add(a);const _=new ye,g=new ne({color:16251903,fog:!1}),M=new z(new St(42,.7,3.2),g);M.position.y=7.2;const S=new z(new St(1.1,18,1.2),g);S.position.y=12,_.add(M,S);for(const E of[-1,1])for(let T=1;T<=4;T++){const w=new z(new St(.06,.06,8+T*1.4),g);w.position.set(E*(3+T*3.2),12.4-T*1.1,0),w.rotation.z=E*(.72-T*.08),_.add(w)}_.scale.setScalar(.72),_.position.copy(Xt(t,-11,3.4)),_.rotation.y=Math.atan2(t.tx,t.tz)+Math.PI/2,this.scene.add(_)}buildHorizon(){const t=this.circuit,e=t.id==="baga"?3811400:t.id==="valpoi"?3107388:7177364;for(let i=0;i<7;i++){const r=new z(new Vt(16+i%3*5,10,8),new ne({color:e,fog:!1}));r.scale.set(1.6,.42,.7),r.position.set(-48+i*16,4.5,118),this.horizon.add(r)}if(t.id!=="baga"){const i=new z(new Vt(7.5,16,12),new ne({color:16773570,fog:!1}));i.position.set(28,22,130);const r=new z(new Vt(13,12,10),new ne({color:16761962,transparent:!0,opacity:.28,fog:!1,depthWrite:!1}));r.position.copy(i.position),this.horizon.add(r,i);for(const[a,l,c,u]of[[-30,18,120,1.2],[8,24,126,1],[46,16,118,.9]]){const f=new ye;for(const[m,p,_]of[[0,0,1],[4,.4,.7],[-3.6,.2,.65]]){const g=new z(new Vt(4.2*_,8,6),new ne({color:16774890,fog:!1}));g.scale.set(1.5,.55,.8),g.position.set(m,p,0),f.add(g)}f.position.set(a,l,c),f.scale.setScalar(u),this.horizon.add(f)}}if(t.id==="panjim"||t.id==="morjim"){const i=new z(new Fe(90,16),new ne({color:t.id==="panjim"?3065024:4114644,fog:!1}));i.rotation.x=-Math.PI/2,i.position.set(0,.4,108),this.horizon.add(i)}if(t.id==="panjim"){const i=new ye,r=new ne({color:12891290,fog:!1}),a=new z(new St(16,4.2,3),r);a.position.y=2.1;const l=new z(new Le(1.6,1.8,7,8),r);l.position.set(-5,3.5,0),i.add(a,l),i.position.set(-22,1.2,112),this.horizon.add(i)}this.scene.add(this.horizon)}paintedSky(){const t=this.painted.sky.image,e=document.createElement("canvas");e.width=Math.max(2,t.width*2),e.height=Math.max(2,t.height);const i=e.getContext("2d");i&&(i.drawImage(t,0,0),i.save(),i.translate(e.width,0),i.scale(-1,1),i.drawImage(t,0,0),i.restore());const r=new ta(e);r.colorSpace=Ye,r.wrapS=qn,r.wrapT=ti,r.anisotropy=4;const a=new Vt(380,48,24),l=a.getAttribute("position"),c=a.getAttribute("uv");for(let f=0;f<l.count;f++){const m=l.getY(f)/380,p=m>=0?.27+Math.min(1,m/.62)*.73:.27+m*.22;c.setY(f,p)}c.needsUpdate=!0;const u=new z(a,new ne({map:r,side:dn,fog:!1,depthWrite:!1,toneMapped:!1}));return u.rotation.y=Math.PI,this.skyDome=u,u}setupBloom(){try{const t=new fM(this.renderer);t.addPass(new dM(this.scene,this.camera));const e=new Xs(new yt(window.innerWidth,window.innerHeight),.26,.38,.9);t.addPass(e),this.composer=t,this.bloom=e}catch{this.composer=null,this.bloom=null}}buildMotes(){const e=new Float32Array(240);for(let r=0;r<80;r++)e[r*3]=(Math.random()-.5)*16,e[r*3+1]=.4+Math.random()*4,e[r*3+2]=Math.random()*28;const i=new We;i.setAttribute("position",new bn(e,3)),this.motes=new ol(i,new Ho({color:16765562,size:.08,transparent:!0,opacity:.7,depthWrite:!1})),this.scene.add(this.motes)}buildPetals(){const e=new Float32Array(144);for(let r=0;r<48;r++)e[r*3]=(Math.random()-.5)*14,e[r*3+1]=.6+Math.random()*4.2,e[r*3+2]=Math.random()*26;const i=new We;i.setAttribute("position",new bn(e,3)),this.petals=new ol(i,new Ho({color:16732058,size:.14,transparent:!0,opacity:.85,depthWrite:!1})),this.scene.add(this.petals)}buildSpray(){const e=new Float32Array(108);for(let r=0;r<36;r++)e[r*3]=-6.2-Math.random()*3.4,e[r*3+1]=.15+Math.random()*1.1,e[r*3+2]=Math.random()*24;const i=new We;i.setAttribute("position",new bn(e,3)),this.spray=new ol(i,new Ho({color:16055295,size:.12,transparent:!0,opacity:.7,depthWrite:!1})),this.spray.visible=this.circuit.sea===!0||this.circuit.id==="panjim"||this.circuit.id==="morjim",this.scene.add(this.spray)}buildBursts(){for(let t=0;t<10;t++){const e=new z(new Vt(.16,8,6),new ne({color:16769162,transparent:!0,opacity:.9}));e.visible=!1,this.bursts.push({mesh:e,life:0}),this.scene.add(e)}}burst(t){const e=t==="boost"?8057087:16769162;let i=this.bursts.find(r=>r.life<=0)||this.bursts[0];i.life=1,i.mesh.visible=!0,i.mesh.position.copy(this.scooter.position),i.mesh.position.y+=.8,i.mesh.material.color.set(e),i.mesh.scale.setScalar(.4)}setPieces(){var B,I;const t=this.circuit,e=(B=this.painted)==null?void 0:B.laterite,i=(I=this.painted)==null?void 0:I.foliage,r=new Rn({map:e,color:16777215,roughness:.9}),a=new Rn({map:i,color:16777215,roughness:.84,side:Ne}),l=t.length/1e3,c=Math.min(240,l*.18),u=Ue(t,c),f=new ye,m=new z(new St(2.4,7.2,8.4),r);m.position.set(-5.1,3.6,0);const p=m.clone();p.position.x=5.1;const _=new z(new St(12.6,1.6,8.6),r);_.position.y=6.6;const g=new z(new Wn(3.3,.55,8,18,Math.PI),r);g.position.y=5.5,g.position.z=3.6;const M=new z(new Fe(8.4,1.4),a);M.position.set(0,5.7,4.1);const S=g.clone();S.position.z=-3.6,f.add(m,p,_,g,S,M);for(const U of[-3.4,3.4]){const N=new z(new Vt(.16,8,6),new Rn({color:16769440,emissive:16756736,emissiveIntensity:1.6}));N.position.set(U,4.6,1.4),f.add(N)}f.traverse(U=>{U instanceof z&&(U.castShadow=!0,U.receiveShadow=!0)}),f.position.copy(Xt(u,0,0)),f.rotation.y=Math.atan2(u.tx,u.tz),this.scene.add(f);const y=l*.38;for(let U=y;U<y+160;U+=18){const N=Ue(t,U);for(const R of[-1,1]){const A=new z(new St(1.1,1.3,4.2),a);A.position.copy(Xt(N,R*5.5,.7)),A.rotation.y=Math.atan2(N.tx,N.tz),A.castShadow=!0,this.scene.add(A);const O=new z(new Vt(.12,8,6),new Rn({color:16773570,emissive:16761962,emissiveIntensity:1.4}));O.position.copy(Xt(N,R*5.2,3.3)),this.scene.add(O)}}const v=l*.62,E=Ue(t,v),T=new ye,w=new z(new St(8.2,.28,28),new Rn({color:14278114,roughness:.55}));w.position.y=-.05,T.add(w);for(const U of[-8,8])for(const N of[-1,1]){const R=new z(new St(.42,12,.42),new Rn({color:16054267,emissive:8964351,emissiveIntensity:.55}));R.position.set(N*3.7,6,U),T.add(R);const A=new z(new St(.05,.05,9),new ne({color:16251903}));A.position.set(N*2.4,7.4,U),A.rotation.z=N*.62,T.add(A)}for(const U of[-1,1]){const N=new z(new St(.12,.7,28),new Rn({color:16250090,roughness:.4}));N.position.set(U*3.9,.4,0),T.add(N)}T.position.copy(Xt(E,0,0)),T.rotation.y=Math.atan2(E.tx,E.tz),this.scene.add(T);for(let U=40;U<l;U+=36){const N=Ue(t,U),R=new z(new St(6,5+U%3,10),r),A=t.sea||t.id==="panjim"||U%72<36?1:-1;R.position.copy(Xt(N,A*16,1.6)),R.rotation.y=Math.atan2(N.tx,N.tz),R.castShadow=!0,R.receiveShadow=!0,this.scene.add(R);const O=new z(new Fe(7,3.2),a);O.position.copy(Xt(N,A*13.2,4.4)),O.lookAt(N.x,O.position.y,N.z),this.scene.add(O)}}buildSparks(){const t=new ne({color:16765562,transparent:!0,opacity:.9}),e=new ne({color:15258288,transparent:!0,opacity:.45});for(let i=0;i<16;i++){const r=new z(new Vt(i%3===0?.028:.016,5,4),i%3===0?e:t);r.visible=!1,this.sparks.push(r),this.scene.add(r)}}valpoiFalls(){const t=new _i({color:6122066}),e=new _i({color:3107384});this.falls=Dy();for(let i=0;i<7;i++){const r=Ue(this.circuit,18+i*48),a=i%2===0?-1:1,l=new ye;for(let p=0;p<5;p++){const _=new z(new na(1.7+p%3*.3,0),p%2?t:e);_.position.set((p-2)*1.05,1.2+p%3*2.1,0),_.scale.set(1.1,1.35,.8),_.rotation.set(p*.4,p*.7,p*.2),l.add(_)}const c=new z(new Vt(2.6,8,6),e);c.scale.set(1.4,.38,.75),c.position.y=9.2,l.add(c),l.position.copy(Xt(r,a*12.4,0)),l.lookAt(r.x,l.position.y,r.z);const u=new z(new Fe(3.6,11.2),new ne({map:this.falls,color:16777215,transparent:!0,opacity:.96,side:Ne}));u.position.copy(Xt(r,a*9.1,5.6)),u.lookAt(r.x,u.position.y,r.z);const f=new z(new Fe(1.3,10.8),new ne({color:12183540,transparent:!0,opacity:.85,side:Ne}));f.position.copy(Xt(r,a*8.95,5.4)),f.lookAt(r.x,f.position.y,r.z);const m=new z(new ea(2.2,14),new ne({color:8308958}));m.rotation.x=-Math.PI/2,m.position.copy(Xt(r,a*8.6,.14)),this.scene.add(l,u,f,m)}}bagaNeon(){const t=["PITSTOP","BAGA","TITOS"];for(let i=0;i<8;i++){const r=Ue(this.circuit,22+i*36),a=new z(new St(2.6,.45,.16),new Rn({color:i%2?16732120:5231359,emissive:i%2?16732120:5231359,emissiveIntensity:1.6}));if(a.position.copy(Xt(r,i%2===0?8.2:-8.2,3.1)),a.lookAt(r.x,a.position.y,r.z),this.scene.add(a),i<t.length){const l=Gu([t[i],"OPEN LATE"]);l.position.copy(Xt(r,-7.4)),l.lookAt(r.x,1.2,r.z),this.scene.add(l)}}const e=this.circuit.length/1e3;for(let i=12;i<e;i+=4.5){const r=Ue(this.circuit,i),a=Math.sin(i/4.5*.7)*.18;for(const l of[-1,1]){const c=new z(new Vt(.11,8,6),new ne({color:16769440}));c.position.copy(Xt(r,l*5.5,3.35+a)),this.scene.add(c)}}}sync(t,e,i,r,a=0,l=0){const c=Ue(this.circuit,t/1e3),u=e/1e3*Yu,f=i/mM;this.horizon.position.copy(Xt(c,0,0)),this.horizon.rotation.y=Math.atan2(c.tx,c.tz),this.skyDome&&this.skyDome.position.copy(Xt(c,0,0));const m=f>.02;this.wasAir&&!m&&(this.landBounce=.16),this.wasAir=m,this.landBounce*=.82,this.scooter.position.copy(Xt(c,u,.04+f+this.landBounce)),this.sun.position.copy(Xt(c,-14,26)),this.sun.target.position.copy(Xt(c,0,0)),this.sun.target.updateMatrixWorld(),this.motes&&(this.motes.position.copy(Xt(c,0,0)),this.motes.rotation.y=Math.atan2(c.tx,c.tz)),this.petals&&(this.petals.position.copy(Xt(c,0,0)),this.petals.rotation.y=Math.atan2(c.tx,c.tz)),this.spray&&(this.spray.position.copy(Xt(c,0,0)),this.spray.rotation.y=Math.atan2(c.tx,c.tz));for(const k of this.bursts)k.life<=0||(k.life-=.045,k.mesh.scale.setScalar(.4+(1-Math.max(0,k.life))*2.4),k.mesh.material.opacity=Math.max(0,k.life),k.life<=0&&(k.mesh.visible=!1));const p=this.scooter.userData.scarf;p&&(p.rotation.x=Math.sin(performance.now()*.012)*.35-Math.min(.5,a*6e-4)),this.scooter.rotation.y=Math.atan2(c.tx,c.tz);const _=this.scooter.userData.rider,M=ro.clamp((e-this.lastLane)*.012,-.32,.32)+e/1e3*.1;this.scooter.rotation.z=ro.lerp(this.scooter.rotation.z,M,.22),_.rotation.z=ro.lerp(_.rotation.z,M*.55,.22),this.lastLane=e;const S=this.camera.aspect<.8,y=Xt(c,u*.18,(S?2.35:2.5)+f*.04);y.x-=c.tx*(S?5.9:5.5),y.z-=c.tz*(S?5.9:5.5),this.camera.position.lengthSq()<.01?this.camera.position.copy(y):this.camera.position.lerp(y,.32);const v=Xt(c,u*.1,1.12+f*.02);v.x+=c.tx*11,v.z+=c.tz*11,this.camera.lookAt(v);const E=Ue(this.circuit,t/1e3+16),T=Math.atan2(E.tx,E.tz)-Math.atan2(c.tx,c.tz),w=Math.atan2(Math.sin(T),Math.cos(T));this.camera.rotateZ(ro.clamp(-w*.45,-.08,.08));const B=S?60:54,I=Math.min(1,Math.max(0,(a-430)/200))+(l>0?.35:0);this.camera.fov=B+I*8,this.camera.updateProjectionMatrix(),l>70&&(this.shake=.08),this.shake>.002&&(this.camera.position.x+=(Math.random()-.5)*this.shake,this.camera.position.y+=(Math.random()-.5)*this.shake*.6,this.shake*=.82);const U=this.scooter.userData.flame;if(U){const k=l>0||a>540;for(const q of U)q.visible=k,q.scale.setScalar(l>0?1.35:1)}const N=l>0||a>575;this.sparks.forEach((k,q)=>{if(k.visible=N,!N)return;const et=.85+q%6*.22,rt=(q%5-2)*.07;k.position.copy(Xt(c,u+rt,.06+q%3*.03)),k.position.x-=c.tx*et,k.position.z-=c.tz*et});const R=this.scooter.userData.spin;if(R)for(const k of R)k.rotation.x+=.25+a*4e-4;const A=t/1e3;for(const k of this.scenery)k.node.visible=k.z>A-28&&k.z<A+92;const O=new Set;for(const k of r){if(k.z<t-8e3||k.z>t+7e4)continue;O.add(k.id);let q=this.obstacles.get(k.id);q||(q=Oy(k.kind,`${this.circuit.rto} ${k.id}`),q.traverse(lt=>{lt instanceof z&&(lt.castShadow=!0)}),this.obstacles.set(k.id,q),this.scene.add(q));const et=Ue(this.circuit,k.z/1e3);q.position.copy(Xt(et,k.lane*Yu,k.kind==="pothole"?.02:.04)),q.rotation.y=Math.atan2(et.tx,et.tz);const rt=k.z+((k.depth??2200)>>1);q.visible=rt>t-400&&k.z>t-2200;const tt=q.userData.spin;if(tt)for(const lt of tt)lt.rotation.x+=.18}for(const[k,q]of this.obstacles)O.has(k)||(this.scene.remove(q),this.obstacles.delete(k))}resize(){var i,r;const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/Math.max(1,e),this.camera.fov=this.camera.aspect<.8?60:54,this.camera.updateProjectionMatrix(),(i=this.composer)==null||i.setSize(t,e),(r=this.bloom)==null||r.setSize(t,e)}screenState(){const t=this.renderer.domElement.clientWidth||window.innerWidth,e=this.renderer.domElement.clientHeight||window.innerHeight,i=this.scooter.position.clone().project(this.camera),r=this.scooter.position.clone();r.y+=1.7,r.project(this.camera);const a=this.scooter.position.clone();a.y-=.05,a.project(this.camera);const l=c=>({x:(c.x*.5+.5)*t,y:(-c.y*.5+.5)*e});return{body:l(i),helmet:l(r),feet:l(a),width:t,height:e}}render(t=0){var i,r;if(this.water&&(this.water.offset.x=t*8e-5%1,this.water.offset.y=t*5e-5%1),(i=this.painted)!=null&&i.ocean&&this.painted.ocean!==this.water&&(this.painted.ocean.offset.x=t*8e-5%1,this.painted.ocean.offset.y=t*5e-5%1),this.falls&&(this.falls.offset.y=t*35e-5%1),this.petals){const a=this.petals.geometry.getAttribute("position");for(let l=0;l<a.count;l++){let c=a.getY(l)-.012,u=a.getX(l)+Math.sin(t*.002+l)*.01;c<.2&&(c=4.4),a.setY(l,c),a.setX(l,u)}a.needsUpdate=!0}if((r=this.spray)!=null&&r.visible){const a=this.spray.geometry.getAttribute("position");for(let l=0;l<a.count;l++){let c=a.getY(l)+.01;c>1.4&&(c=.12),a.setY(l,c)}a.needsUpdate=!0}const e=Math.sin(t*.0014)*.05;for(const a of this.palms){const l=a.userData.crown;l&&(l.rotation.z=e)}this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}dispose(){var t;(t=this.composer)==null||t.dispose(),this.renderer.dispose(),this.obstacles.clear(),this.palms=[]}}class vM{constructor(){ae(this,"ctx",null);ae(this,"master",null);ae(this,"engine",null);ae(this,"engineGain",null);ae(this,"engineFilter",null);ae(this,"grooveTimer",0);ae(this,"step",0);ae(this,"muted",localStorage.getItem("ggp-mute")==="1");ae(this,"unlocked",!1)}unlock(){var e;if(this.unlocked){(e=this.ctx)==null||e.resume();return}const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.22,this.master.connect(this.ctx.destination),this.engine=this.ctx.createOscillator(),this.engine.type="sawtooth",this.engine.frequency.value=72,this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=420,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=1e-4,this.engine.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.master),this.engine.start(),this.unlocked=!0,this.ctx.resume())}setMuted(t){this.muted=t,localStorage.setItem("ggp-mute",t?"1":"0"),this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.22,this.ctx.currentTime,.03)}tick(t,e,i){if(!this.ctx||!this.engine||!this.engineGain||!this.engineFilter)return;const r=this.ctx.currentTime,a=68+t*.72;if(this.engine.frequency.setTargetAtTime(a,r,.08),this.engineFilter.frequency.setTargetAtTime(280+t*4.2,r,.1),this.engineGain.gain.setTargetAtTime(e&&!this.muted?.045:1e-4,r,.08),!e||this.muted)return;this.grooveTimer+=i;const l=60/104;this.grooveTimer>=l&&(this.grooveTimer-=l,this.drum(this.step%4===0?92:180,this.step%2===0?.05:.028),this.step%4===2&&this.tone(392,.08,.025,"triangle"),this.step%8===6&&this.tone(523,.1,.02,"sine"),this.step+=1)}cue(t){!this.ctx||this.muted||(t==="lane"?this.noise(.08,900,.05):t==="jump"||t==="ramp"?this.noise(.16,500,.07):t==="boost"?(this.noise(.22,1400,.08),this.tone(660,.16,.05,"sawtooth")):t==="pickup"||t==="near"?(this.tone(784,.09,.05,"sine"),this.tone(1174,.12,.035,"triangle")):t==="bump"&&this.tone(140,.12,.06,"square"))}tone(t,e,i,r){if(!this.ctx||!this.master)return;const a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type=r,a.frequency.value=t,l.gain.value=i,l.gain.exponentialRampToValueAtTime(1e-4,this.ctx.currentTime+e),a.connect(l),l.connect(this.master),a.start(),a.stop(this.ctx.currentTime+e)}drum(t,e){if(!this.ctx||!this.master)return;const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.value=t,i.frequency.exponentialRampToValueAtTime(48,this.ctx.currentTime+.12),r.gain.value=e,r.gain.exponentialRampToValueAtTime(1e-4,this.ctx.currentTime+.14),i.connect(r),r.connect(this.master),i.start(),i.stop(this.ctx.currentTime+.15)}noise(t,e,i){if(!this.ctx||!this.master)return;const r=Math.floor(this.ctx.sampleRate*t),a=this.ctx.createBuffer(1,r,this.ctx.sampleRate),l=a.getChannelData(0);for(let m=0;m<r;m++)l[m]=(Math.random()*2-1)*(1-m/r);const c=this.ctx.createBufferSource();c.buffer=a;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=e;const f=this.ctx.createGain();f.gain.value=i,c.connect(u),u.connect(f),f.connect(this.master),c.start()}}const xM=/(^|\.)github\.io$/.test(location.hostname)?"https://goashirts-paach-mintan-pavlo.onrender.com":"";function Js(s,t={},e=8e3){const i=new AbortController,r=setTimeout(()=>i.abort(),e);return fetch(xM+s,{...t,signal:i.signal}).finally(()=>clearTimeout(r))}const nd=document.querySelector("#view"),$s=document.querySelector("#attract"),yM=document.querySelector("#hud"),Ic=document.querySelector("#pitstop"),oa=document.querySelector("#result"),Dc=document.querySelector("#garage"),Uc=document.querySelector("#map"),id=document.querySelector("#board"),hs=localStorage.getItem("ggp-player")||crypto.randomUUID();localStorage.setItem("ggp-player",hs);const pt={circuitId:new URLSearchParams(location.search).get("circuit")||"morjim",mode:"attract",tee:localStorage.getItem("ggp-tee")||"patrao",helmet:localStorage.getItem("ggp-helmet")||"black",invite:localStorage.getItem("ggp-invite")==="1",cleared:JSON.parse(localStorage.getItem("ggp-cleared")||"[]"),token:"",seed:1,events:[],lastBits:0,pitChoice:null,pending:null};let ke=null,Go=null;const xn=new vM;let Qu=0,tf=8,je=null,qt=Yo(pt.circuitId,1),aa=jo(),fl=0,ef=performance.now(),sd=0;const Xn={left:!1,right:!1,jump:!1};let Tr=null;function Zo(s){var t;return((t=of.find(e=>e.id===s))==null?void 0:t.name)||"PATRAO"}function nf(s){if(!s.playable)return!1;if(s.n===1)return!0;const t=rf().find(e=>e.n===s.n-1);return!!t&&pt.cleared.includes(t.id)}function MM(s){return`${s.lat.toFixed(4)}°N, ${s.lon.toFixed(4)}°E`}function SM(s){const t=Number(localStorage.getItem(`ggp-best-${s}`)||0);return t>0?String(t):"—"}function rd(){const s=as(pt.circuitId);document.querySelector("#attract-name").textContent=s.name,document.querySelector("#attract-gps").textContent=MM(s),document.querySelector("#attract-best").textContent=`Personal best ${SM(s.id)}`,document.querySelector("#hud-circuit").textContent=s.name,$s.classList.remove("hidden"),oa.classList.add("hidden"),Ic.classList.add("hidden")}function Xo(s){pt.circuitId=s,ke==null||ke.dispose(),ke=new gM(nd,as(s),Zo(pt.tee),pt.helmet,Go),qt=Yo(s,pt.seed||1),aa=jo(),pt.mode="attract",pt.events=[],pt.lastBits=0,pt.pitChoice=null,rd(),ke.sync(qt.z,qt.laneMilli,qt.jumpY,qt.obstacles,qt.speed,qt.boost)}function od(){document.querySelector("#hud-hearts").textContent="♥ ".repeat(qt.hearts).trim()||"—",document.querySelector("#hud-score").textContent=String(qt.score);const s=Math.min(100,Math.round(qt.z/qt.length*100));document.querySelector("#hud-progress").textContent=`${s}%`,document.querySelector("#hud-kmh").textContent=String(xp(qt.speed)),document.querySelector("#hud-place").textContent=`${qt.place}/8`;const t=document.querySelector("#speedlines"),e=qt.boost>0||qt.speed>540;t.classList.toggle("on",e&&pt.mode==="run")}async function la(){const s=as(pt.circuitId);if(s.playable){try{const t=await Js("/api/ggp/runs/start",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:hs,circuitId:s.id})});if(t.ok){const e=await t.json();pt.token=e.token,pt.seed=e.seed}else pt.token="",pt.seed=Date.now()/1e3|0}catch{pt.token="",pt.seed=1}qt=Yo(s.id,pt.seed),aa=jo(),pt.mode="run",pt.events=[],pt.lastBits=0,pt.pitChoice=null,$s.classList.add("hidden"),oa.classList.add("hidden"),od()}}function wM(){const s=lc(pt.circuitId);pt.mode="pitstop",sd=performance.now(),document.querySelector("#pit-q").textContent=s.q,document.querySelector("#pit-timer").textContent="6";const t=document.querySelector("#pit-options");t.innerHTML="",s.options.forEach((e,i)=>{const r=document.createElement("button");r.type="button",r.textContent=e,r.addEventListener("click",()=>Nc(i)),t.appendChild(r)}),Ic.classList.remove("hidden")}function Nc(s){pt.mode==="pitstop"&&(s!==null&&(pt.pitChoice=s,Ep(qt,s)),Ic.classList.add("hidden"),pt.mode="run")}function TM(){qt.state==="pavlo"&&!pt.cleared.includes(pt.circuitId)&&(pt.cleared.push(pt.circuitId),localStorage.setItem("ggp-cleared",JSON.stringify(pt.cleared)));const s=Number(localStorage.getItem(`ggp-best-${pt.circuitId}`)||0);qt.score>s&&localStorage.setItem(`ggp-best-${pt.circuitId}`,String(qt.score))}async function bM(){const s=Ap(qt);pt.pending=s,TM(),pt.mode="result",document.querySelector("#result-kicker").textContent=s.finishState==="PAVLO"?"Circuit clear":"Falya",document.querySelector("#result-title").textContent=s.finishState==="PAVLO"?"Pavlo":"Ride again",document.querySelector("#result-score").textContent=`${s.score} · ${(s.finishMs/1e3).toFixed(1)}s · ${qt.hearts} hearts`;const t=document.querySelector("#result-sponsor");s.pitstopCorrect?(t.textContent=`Pitstop bonus · ${lc(pt.circuitId).sponsor}`,t.classList.remove("hidden")):t.classList.add("hidden"),oa.classList.remove("hidden"),$s.classList.add("hidden"),pt.token&&await ad()}async function ad(){if(!pt.pending||!pt.token)return;const s=localStorage.getItem("ggp-username")||"";try{await Js("/api/ggp/runs/submit",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({token:pt.token,playerId:hs,username:s,events:pt.events,pitstopChoice:pt.pitChoice,...pt.pending,circuitId:pt.circuitId})})}catch{}}function Oc(s){const t=rf(),e=t.findIndex(r=>r.id===pt.circuitId),i=t[(e+s+t.length)%t.length];Xo(i.id)}function EM(){return pt.mode==="attract"?aa(qt):{left:Xn.left,right:Xn.right,jump:Xn.jump}}function ld(s){var e;const t=Math.min(.05,(s-ef)/1e3);if(ef=s,je&&!Dc.classList.contains("hidden"))je.render(s);else if(ke&&(pt.mode==="attract"||pt.mode==="run")){for(fl+=t;fl>=1/60;){const i=EM();if(pt.mode==="run"){const r=Cp(i);r!==pt.lastBits&&(pt.events.push({f:qt.frame,v:r}),pt.lastBits=r)}if(bp(qt,i),pt.mode==="run"){qt.targetLane!==Qu&&xn.cue("lane"),Qu=qt.targetLane,qt.place<tf&&(xn.cue("pickup"),ke==null||ke.burst("pickup")),tf=qt.place;for(const r of qt.fx)r.k==="jump"?xn.cue("jump"):r.k==="boost"?(xn.cue("boost"),ke==null||ke.burst("boost")):r.k==="ramp"?xn.cue("ramp"):r.k==="near"?xn.cue("near"):(r.k==="bump"||r.k==="crash")&&xn.cue("bump")}if(qt.fx.some(r=>r.k==="pitstop")&&pt.mode==="run"&&wM(),qt.fx=[],fl-=1/60,qt.state!=="run")break}ke.sync(qt.z,qt.laneMilli,qt.jumpY,qt.obstacles,qt.speed,qt.boost),ke.render(s),xn.tick(Number(((e=document.querySelector("#hud-kmh"))==null?void 0:e.textContent)||0),pt.mode==="run"&&qt.state==="run",t),pt.mode==="run"&&od(),qt.state!=="run"&&pt.mode==="run"&&bM(),qt.state!=="run"&&pt.mode==="attract"&&(qt=Yo(pt.circuitId,pt.seed||1),aa=jo())}else ke&&(pt.mode==="pitstop"&&ke.sync(qt.z,qt.laneMilli,qt.jumpY,qt.obstacles,qt.speed,qt.boost),ke.render(s));if(pt.mode==="pitstop"){const i=Math.max(0,6-(s-sd)/1e3);document.querySelector("#pit-timer").textContent=String(Math.ceil(i)),i<=0&&Nc(null)}requestAnimationFrame(ld)}function AM(s,t){if(!Tr)return;const e=s-Tr.x,i=t-Tr.y;if(Tr=null,!(Math.hypot(e,i)<28)){if(pt.mode==="attract"){Math.abs(i)>Math.abs(e)?Oc(i<0?1:-1):la();return}pt.mode==="run"&&(Math.abs(e)>Math.abs(i)?e<0?dl("left"):dl("right"):i<0&&dl("jump"))}}function dl(s){Xn[s]=!0,window.setTimeout(()=>{Xn[s]=!1},220)}function qo(){const s=document.querySelector("#tee-row"),t=document.querySelector("#helmet-row"),e=document.querySelector("#vehicle-row");s.innerHTML="",of.forEach(i=>{const r=document.createElement("button");r.type="button",r.textContent=i.name,r.className=pt.tee===i.id?"on":"",r.addEventListener("click",()=>{pt.tee=i.id,localStorage.setItem("ggp-tee",i.id),je==null||je.setLook(Zo(pt.tee),pt.helmet),qo()}),s.appendChild(r)}),t.innerHTML="",lp.forEach(i=>{const r=document.createElement("button");r.type="button";const a=i.locked&&!pt.invite;r.textContent=a?`${i.name} · invite`:i.name,r.disabled=a,r.className=pt.helmet===i.id?"on":"",r.addEventListener("click",()=>{pt.helmet=i.id,localStorage.setItem("ggp-helmet",i.id),je==null||je.setLook(Zo(pt.tee),pt.helmet),qo()}),t.appendChild(r)}),e.innerHTML="",cp.forEach(i=>{const r=document.createElement("button");r.type="button",r.textContent=i.locked?`${i.name} · upcoming`:i.name,r.disabled=i.locked,r.className=i.locked?"":"on",e.appendChild(r)}),document.querySelector("#invite-code").textContent=localStorage.getItem("ggp-code")||"GOA-····"}function CM(){pt.mode="panel",Dc.classList.remove("hidden"),$s.classList.add("hidden");const s=document.querySelector("#garage-stage");je==null||je.dispose(),je=new Ky(s,Zo(pt.tee),pt.helmet),qo()}function zr(){Dc.classList.add("hidden"),Uc.classList.add("hidden"),id.classList.add("hidden"),je==null||je.dispose(),je=null,pt.pending&&oa.classList.contains("hidden")===!1?pt.mode="result":qt.state==="run"&&$s.classList.contains("hidden")?pt.mode="run":(pt.mode="attract",rd())}function cd(){const s=document.querySelector("#leaflet-map"),t=document.querySelector("#map-canvas");rM(s,t,pt.circuitId,i=>i.playable?nf(i)?"Play":"Preview":"Coming soon",i=>{zr(),Xo(i)}),oM();const e=document.querySelector("#map-list");e.innerHTML="",Oi.forEach(i=>{const r=document.createElement("li");if(i.playable){const a=document.createElement("button");a.type="button";const l=nf(i)?"Play":"Preview";a.textContent=`${String(i.n).padStart(2,"0")} ${i.name} · ${i.difficulty} · ${l}`,a.addEventListener("click",()=>{zr(),Xo(i.id)}),r.appendChild(a)}else r.textContent=`${String(i.n).padStart(2,"0")} ${i.name} · ${i.lat.toFixed(3)}°N ${i.lon.toFixed(3)}°E · ${i.difficulty} · Coming soon`;e.appendChild(r)})}async function hd(s){var i;const t=document.querySelector("#board-list"),e=document.querySelector("#board-you");t.innerHTML="",e.textContent="Loading";try{const r=new URLSearchParams({scope:s,circuitId:pt.circuitId,playerId:hs}),l=await(await Js(`/api/ggp/leaderboard?${r}`)).json();(i=l.entries)!=null&&i.length?e.textContent=l.you?`You are #${l.you.rank}`:"":e.textContent="The board is open. Finish a circuit and claim a name.";for(const c of l.entries||[]){const u=document.createElement("li");u.textContent=`${c.rank}. ${c.nickname} · ${c.score}`,t.appendChild(u)}}catch{e.textContent="Board unavailable offline."}}document.querySelector("#play-btn").addEventListener("click",()=>la());document.querySelector("#prev-circuit").addEventListener("click",()=>Oc(-1));document.querySelector("#next-circuit").addEventListener("click",()=>Oc(1));document.querySelector("#open-map").addEventListener("click",()=>{Uc.classList.remove("hidden"),$s.classList.add("hidden"),pt.mode="panel",cd()});document.querySelector("#pit-skip").addEventListener("click",()=>Nc(null));document.querySelector("#again-btn").addEventListener("click",()=>la());document.querySelector("#result-garage").addEventListener("click",CM);document.querySelector("#result-map").addEventListener("click",()=>{Uc.classList.remove("hidden"),cd()});document.querySelector("#result-board").addEventListener("click",()=>{id.classList.remove("hidden"),hd("season")});document.querySelector("#garage-close").addEventListener("click",zr);document.querySelector("#map-close").addEventListener("click",zr);document.querySelector("#board-close").addEventListener("click",zr);document.querySelectorAll(".board-tabs button").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll(".board-tabs button").forEach(t=>t.classList.remove("on")),s.classList.add("on"),hd(s.dataset.scope==="circuit"?"circuit":"season")})});document.querySelector("#claim-form").addEventListener("submit",async s=>{s.preventDefault();const t=document.querySelector("#claim-user").value.trim(),e=document.querySelector("#claim-email").value.trim(),i=document.querySelector("#claim-opt").checked,r=document.querySelector("#claim-msg");try{const a=await Js("/api/ggp/players/claim",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:hs,username:t,email:e,optIn:i})}),l=await a.json();if(!a.ok){r.textContent=l.error==="taken"?"That name is taken.":"Use 3–16 letters, numbers, or _.";return}localStorage.setItem("ggp-username",l.username),r.textContent=`Riding as ${l.username}`,await ad()}catch{r.textContent="Saved on this phone. Board syncs when the server is back."}});document.querySelector("#invite-form").addEventListener("submit",async s=>{s.preventDefault();const t=document.querySelector("#invite-input").value.trim().toUpperCase(),e=document.querySelector("#invite-msg");try{const i=await Js("/api/ggp/invite/redeem",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:hs,code:t})}),r=await i.json();if(!i.ok){e.textContent="That invite code did not unlock a skin.";return}pt.invite=!0,localStorage.setItem("ggp-invite","1"),e.textContent=r.message||"Invite helmet unlocked. Cosmetic only.",qo()}catch{e.textContent="Invite check needs the server."}});window.addEventListener("keydown",s=>{(s.key==="ArrowLeft"||s.key==="a"||s.key==="A")&&(Xn.left=!0),(s.key==="ArrowRight"||s.key==="d"||s.key==="D")&&(Xn.right=!0),(s.key==="ArrowUp"||s.key===" "||s.key==="w"||s.key==="W")&&(Xn.jump=!0,s.preventDefault()),pt.mode==="attract"&&(s.key==="Enter"||s.key==="ArrowLeft"||s.key==="ArrowRight")&&la()});window.addEventListener("keyup",s=>{(s.key==="ArrowLeft"||s.key==="a"||s.key==="A")&&(Xn.left=!1),(s.key==="ArrowRight"||s.key==="d"||s.key==="D")&&(Xn.right=!1),(s.key==="ArrowUp"||s.key===" "||s.key==="w"||s.key==="W")&&(Xn.jump=!1)});nd.addEventListener("pointerdown",s=>{xn.unlock(),Tr={x:s.clientX,y:s.clientY}});var sf;(sf=document.querySelector("#play-btn"))==null||sf.addEventListener("pointerdown",()=>xn.unlock());const Uo=document.querySelector("#mute-btn");Uo&&(Uo.textContent=xn.muted?"×":"♪",Uo.addEventListener("click",s=>{s.stopPropagation(),xn.unlock(),xn.setMuted(!xn.muted),Uo.textContent=xn.muted?"×":"♪"}));window.addEventListener("pointerup",s=>AM(s.clientX,s.clientY));window.addEventListener("resize",()=>{ke==null||ke.resize(),je==null||je.resize()});async function PM(){try{const t=await Js("/api/ggp/session",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:hs})});if(t.ok){const e=await t.json();e.inviteCode&&localStorage.setItem("ggp-code",e.inviteCode),e.inviteUnlocked&&(pt.invite=!0,localStorage.setItem("ggp-invite","1")),Array.isArray(e.cleared)&&(pt.cleared=e.cleared,localStorage.setItem("ggp-cleared",JSON.stringify(pt.cleared)))}}catch{}try{Go=await Py(),Uy(Go.fontainhas)}catch{Go=null}const s=as(pt.circuitId);Xo(s.playable?s.id:"morjim"),requestAnimationFrame(ld)}new URLSearchParams(location.search).get("qa")==="1"&&(window.__ggp=()=>qt,window.__ggpView=()=>(ke==null?void 0:ke.screenState())??null);PM();yM.classList.remove("hidden");new URLSearchParams(location.search).get("embed")==="1"&&document.body.classList.add("embed");
