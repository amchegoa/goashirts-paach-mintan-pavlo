var jf=Object.defineProperty;var Jf=(s,t,e)=>t in s?jf(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var ee=(s,t,e)=>Jf(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function e(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=e(r);fetch(r.href,a)}})();const Di=[pr("morjim",1,"Morjim Circuit","North Goa",15.6305,73.733,"GA-03","Ashwem–Morjim Beach Rd","Easy","Golden beach road, palms, light traffic.",{sky:["#f08a3c","#f7c98a","#7ec4d4"],fog:"#f0c898",ground:"#d8c39a",sea:!0,palms:!0,houses:"beach",kerb:"laterite",length:206e4,speed:430,signs:["MORJIM PWD","TURTLE BEACH RD","SIOLIM BRIDGE","CHAPORA 3 KM","ASHWEM"]}),pr("mapusa",2,"Mapusa Circuit","Bardez",15.5915,73.809,"GA-03","Mapusa Market → Bodgeshwar Temple Rd","Easy","Friday market stalls and the Bodgeshwar temple arch.",{sky:["#8eb7d8","#f0d2a0","#f6e2c0"],fog:"#efc49a",ground:"#c9845a",palms:!1,houses:"market",kerb:"laterite",length:208e4,speed:445,signs:["MAPUSA MARKET","BODGESHWAR","PANAJI 13 KM"]}),pr("baga",3,"Baga Circuit","Calangute–Baga",15.5553,73.7517,"GA-03","Tito's Lane & Baga Strip","Medium","Neon dusk, pitstop bars, roadwork barriers.",{sky:["#1a1430","#6a2a58","#f0a060"],fog:"#3a2448",ground:"#2a2430",palms:!0,houses:"strip",kerb:"barrier",length:218e4,speed:460,signs:["BAGA LANE","CALANGUTE CIRCLE","ANJUNA FLEA MKT","VAGATOR HILL"]}),pr("panjim",4,"Panjim Circuit","Capital",15.4989,73.8278,"GA-01","DB Marg → Fontainhas → Panjim Church","Medium","Fontainhas houses, Mandovi riverfront, Panjim Church.",{sky:["#f08a3c","#f6c27a","#8ec4d4"],fog:"#f0c49a",ground:"#c9845a",palms:!0,houses:"fontainhas",kerb:"stone",length:228e4,speed:475,signs:["PANJIM TRAFFIC","FONTAINHAS","MANDOVI PROMENADE","MIRAMAR 2 KM","CHURCH SQUARE"]}),pr("valpoi",5,"Valpoi Circuit","Sattari",15.5326,74.1363,"GA-04","Valpoi Ghat Road","Hard","Western Ghats canopy, climbs, misty falls.",{sky:["#9eb8c8","#d5e0d4","#6f8f78"],fog:"#c5d2c4",ground:"#3f6a3a",palms:!1,houses:"ghat",kerb:"stone",length:242e4,speed:490,signs:["VALPOI GHAT","SANQUELIM 14 KM","CHORLA 22 KM"]}),Be(6,"arambol","Arambol Circuit","North Goa",15.6869,73.7045,"GA-03","Easy"),Be(7,"ashwem","Ashwem Circuit","North Goa",15.647,73.718,"GA-03","Easy"),Be(8,"mandrem","Mandrem Circuit","North Goa",15.658,73.713,"GA-03","Easy"),Be(9,"anjuna","Anjuna Circuit","North Goa",15.5736,73.741,"GA-03","Medium"),Be(10,"vagator","Vagator Circuit","North Goa",15.5977,73.7445,"GA-03","Medium"),Be(11,"chapora","Chapora Circuit","North Goa",15.605,73.736,"GA-03","Medium"),Be(12,"calangute","Calangute Circuit","North Goa",15.5439,73.7553,"GA-03","Medium"),Be(13,"candolim","Candolim Circuit","North Goa",15.518,73.7626,"GA-03","Medium"),Be(14,"sinquerim","Sinquerim Circuit","North Goa",15.498,73.768,"GA-03","Medium"),Be(15,"assagao","Assagao Circuit","North Goa",15.593,73.772,"GA-03","Medium"),Be(16,"siolim","Siolim Circuit","North Goa",15.624,73.763,"GA-03","Medium"),Be(17,"oldgoa","Old Goa Circuit","Ilhas",15.5009,73.9116,"GA-01","Medium"),Be(18,"donapaula","Dona Paula Circuit","Tiswadi",15.456,73.805,"GA-01","Medium"),Be(19,"vasco","Vasco Circuit","Mormugao",15.3982,73.8113,"GA-06","Hard"),Be(20,"margao","Margao Circuit","Salcete",15.2832,73.9862,"GA-02","Hard"),Be(21,"colva","Colva Circuit","Salcete",15.279,73.922,"GA-02","Medium"),Be(22,"benaulim","Benaulim Circuit","Salcete",15.264,73.928,"GA-02","Medium"),Be(23,"palolem","Palolem Circuit","Canacona",15.01,74.0232,"GA-10","Hard"),Be(24,"agonda","Agonda Circuit","Canacona",15.045,73.988,"GA-10","Hard"),Be(25,"chorla","Chorla Ghat MTB","Sattari",15.654,74.176,"GA-04","Hard"),Be(26,"dudhsagar","Dudhsagar Circuit","Dharbandora",15.3144,74.3143,"GA-09","Hard"),Be(27,"tambdisurla","Tambdi Surla Circuit","Sanguem",15.439,74.253,"GA-09","Hard"),Be(28,"netravali","Netravali Circuit","Sanguem",15.088,74.24,"GA-09","Hard"),Be(29,"mollem","Mollem Circuit","Dharbandora",15.38,74.23,"GA-09","Hard"),Be(30,"bondla","Bondla Circuit","Ponda",15.44,74.1,"GA-05","Hard")];function pr(s,t,e,i,r,a,c,h,u,d,p){return{id:s,n:t,name:e,region:i,lat:r,lon:a,rto:c,route:h,difficulty:u,blurb:d,playable:!0,...p}}function Be(s,t,e,i,r,a,c,h){return{id:t,n:s,name:e,region:i,lat:r,lon:a,rto:c,difficulty:h,playable:!1,comingSoon:!0}}function os(s){return Di.find(t=>t.id===s)||Di[0]}function Yu(){return Di.filter(s=>s.playable)}const ju=[{id:"patrao",name:"PATRAO",price:"₹599"},{id:"susegad",name:"SUSEGAD",price:"₹599"},{id:"pavlo",name:"PAACH MINTAN PAVLO",price:"₹599"},{id:"goemkar",name:"GOEMKAR",price:"₹599"}],Kf=[{id:"black",name:"Black lid",locked:!1},{id:"white",name:"White lid",locked:!1},{id:"invite",name:"Invite gold",locked:!0}],$f=[{id:"scooter",name:"GA 01 Red Scooter",locked:!1},{id:"cruiser",name:"Cruiser Bike",locked:!0},{id:"mtb",name:"Downhill MTB",locked:!0}],Qf={morjim:{q:"Morjim beach is a nesting shore for which animal, called kasav in Konkani?",options:["Olive ridley turtle","King cobra","Indian bison"],answer:0,sponsor:"Cafe Tato"},mapusa:{q:"Mapusa's Friday market sits in which taluka?",options:["Bardez","Canacona","Sanguem"],answer:0,sponsor:"Healthkey Lab"},baga:{q:"Baga beach lies just north of which neighbouring beach town?",options:["Calangute","Palolem","Agonda"],answer:0,sponsor:"Crown Medical"},panjim:{q:"Which river meets the Arabian Sea beside Panjim?",options:["Mandovi","Zuari","Chapora"],answer:0,sponsor:"Cafe Tato"},valpoi:{q:"Valpoi is the main town of which Goa taluka in the Western Ghats?",options:["Sattari","Mormugao","Tiswadi"],answer:0,sponsor:"Healthkey Lab"}},tp=[{q:"What does susegad describe?",options:["A relaxed Goan pace","A fishing net","A temple drum"],answer:0},{q:"GA 01 is the RTO code for which city?",options:["Panaji","Margao","Vasco"],answer:0},{q:"The Zuari is one of Goa's two main...",options:["Rivers","Forts","Islands"],answer:0},{q:"Fontainhas is the Latin Quarter of which city?",options:["Panjim","Margao","Mapusa"],answer:0},{q:"Dudhsagar Falls stands on which river?",options:["Mandovi","Sal","Talpona"],answer:0},{q:"Bodgeshwar temple is a landmark of which town?",options:["Mapusa","Colva","Ponda"],answer:0}];function il(s){return Qf[s]||tp[0]}const Ju=60,Dr=148,ep=3,np=90,gh=520,ip=30,sp=150,rp=10,op=160*Ju,ap={cow:{half:280,depth:2e3,fatal:!0},bus:{half:380,depth:6200,fatal:!0,pace:42},taxi:{half:240,depth:2200,fatal:!0,pace:68},hatch:{half:230,depth:2e3,fatal:!0,pace:74},jeep:{half:250,depth:2300,fatal:!0,pace:62},delivery:{half:200,depth:1600,fatal:!0,pace:58},barrier:{half:260,depth:1400,fatal:!0,jumpable:!0},pothole:{half:240,depth:1200,fatal:!1,jumpable:!0},breaker:{half:280,depth:1e3,fatal:!1,jumpable:!0},boost:{half:260,depth:1600,fatal:!1},ramp:{half:300,depth:2200,fatal:!1,jumpable:!0},rival:{half:190,depth:1700,fatal:!0,pace:250},coin:{half:220,depth:900,fatal:!1},puddle:{half:260,depth:1400,fatal:!1,jumpable:!0}};function Ar(s){return Math.round(s*.216)}function cp(s){let t=s+1831565813>>>0,e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,[t,(e^e>>>14)>>>0]}function hn(s,t,e,i){const r=ap[t];return{id:s,kind:t,z:e,lane:i,half:r.half,depth:r.depth,fatal:!!r.fatal,jumpable:!!r.jumpable,pace:r.pace||0,passed:!1,taken:!1}}function lp(s,t){return Math.abs(s.lane*1e3-t*1e3)<s.half+Dr}function hp(s,t){const e=s.depth>>1;return t>=s.z-e-200&&t<=s.z+e+200}function Ku(s,t,e){for(const i of s)if(!(!i.fatal||i.jumpable)&&hp(i,t)&&lp(i,e))return!0;return!1}function vh(s,t){let e=[!1,!0,!1];for(let i=0;i<=t;i+=700){const r=[-1,0,1].map(c=>!Ku(s,i,c)),a=[!1,!1,!1];for(let c=0;c<3;c++)e[c]&&(r[c]&&(a[c]=!0),c>0&&r[c-1]&&(a[c-1]=!0),c<2&&r[c+1]&&(a[c+1]=!0));if(e=a,!e[0]&&!e[1]&&!e[2])return!1}return!0}function up(s,t){const e=os(s);let i=t>>>0||1;const r=m=>{const _=cp(i);return i=_[0],_[1]%m},a=[];let c=1,h=18e3;const u=e.id==="morjim"?["cow","taxi","pothole","delivery","breaker"]:e.id==="baga"?["delivery","barrier","bus","taxi","pothole","hatch"]:e.id==="valpoi"?["cow","bus","pothole","jeep","cow"]:["bus","cow","taxi","pothole","breaker","barrier","hatch"],d=e.id==="morjim"?52e3:e.id==="valpoi"?46e3:5e4;for(;h<e.length-22e3;){const m=h>e.length*.75;h+=(m?Math.floor(d*.62):d)+r(m?4e3:7e3);const _=u[r(u.length)],v=[-1,0,1];r(2)&&v.reverse();let M=!1;for(const w of v){const x=hn(c,_,h,w);if(a.push(x),![-1,0,1].some(T=>!Ku(a,h,T))||!vh(a,e.length)){a.pop();continue}c+=1,M=!0;break}M&&_==="bus"&&(h+=2400)}a.some(m=>m.kind==="cow")||a.push(hn(c++,"cow",42e3,-1)),a.some(m=>m.kind==="bus")||a.push(hn(c++,"bus",78e3,1)),u.includes("pothole")&&!a.some(m=>m.kind==="pothole")&&a.push(hn(c++,"pothole",56e3,-1)),u.includes("barrier")&&!a.some(m=>m.kind==="barrier")&&a.push(hn(c++,"barrier",98e3,1));const p=[1,-1,0,1,-1,1,-1];for(let m=0;m<p.length;m++){const _=hn(c++,"rival",36e3+m*28e3,p[m]);_.pace=220+m%3*18,a.push(_)}for(let m=7e4;m<e.length-4e4;m+=16e4)a.push(hn(c++,"boost",m,m%32e4===7e4?0:1));for(let m=12e4;m<e.length-8e4;m+=28e4)a.push(hn(c++,"ramp",m,0));for(let m=48e3;m<e.length-3e4;m+=9e4)a.push(hn(c++,"coin",m,m%18e4===48e3?-1:1));return e.id==="morjim"&&(a.push(hn(c++,"cow",64e3,1)),a.push(hn(c++,"barrier",7e4,-1)),a.push(hn(c++,"pothole",76e3,0)),a.push(hn(c++,"puddle",88e3,0)),a.push(hn(c++,"puddle",156e3,-1)),a.push(hn(c++,"boost",Math.floor(e.length*.22),0))),e.id==="panjim"&&(a.push(hn(c++,"taxi",102e3,-1)),a.push(hn(c++,"delivery",148e3,1))),a.sort((m,_)=>m.z-_.z||m.lane-_.lane),vh(a,e.length)?a:a.filter(m=>m.jumpable||m.lane!==0)}function qo(s,t,e){const i=os(s),r=t>>>0||1;return{circuitId:i.id,seed:r,frame:0,z:0,speed:i.speed,laneMilli:0,targetLane:0,score:0,hearts:ep,invuln:0,jumpY:0,jumpVel:0,jumpBuffer:0,jumpCount:0,boost:0,heat:1,patrao:0,draft:0,drafting:!1,honkCd:0,tuckHold:0,tucking:!1,tuckCharge:0,turbo:0,splash:0,finishFrame:0,sprintCalled:!1,place:8,state:"run",heldHonk:!1,heldTuck:!1,reason:"",length:i.length,obstacles:up(i.id,r),pitstop:!1,pitstopAsked:!1,pitstopCorrect:!1,fx:[],heldLeft:!1,heldRight:!1,heldJump:!1}}function mr(s){s.patrao>0||(s.heat=Math.min(5,(s.heat||1)+1),s.heat>=5&&(s.patrao=300,s.fx.push({k:"patrao",text:"PATRAO MODE"})))}function dp(s,t){return s.invuln>0?(t.passed=!0,!1):(s.hearts-=1,s.invuln=np,t.passed=!0,s.fx.push({k:"bump",text:s.hearts===2?"ARRE!":"EASY GHE!"}),s.hearts<=0?(s.hearts=0,s.state="falya",s.reason="crash",s.fx.push({k:"crash",text:"FALYA YETAM"}),!0):!1)}function fp(s,t){if(s.state!=="run")return s;const e=!!(t!=null&&t.left),i=!!(t!=null&&t.right),r=!!(t!=null&&t.jump),a=!!(t!=null&&t.honk),c=!!(t!=null&&t.tuck),h=e&&!s.heldLeft,u=i&&!s.heldRight,d=r&&!s.heldJump,p=a&&!s.heldHonk;s.heldLeft=e,s.heldRight=i,s.heldJump=r,s.heldHonk=a,s.heldTuck=c;const m=s.drafting&&(h&&!u||u&&!h);h&&!u?s.targetLane=Math.max(-1,s.targetLane-1):u&&!h&&(s.targetLane=Math.min(1,s.targetLane+1)),m&&(s.speed+=162,s.boost=Math.max(s.boost,48),s.draft=0,s.drafting=!1,s.score+=120,s.fx.push({k:"cutmar",text:"CUT-MAR! +35 KM/H"}),mr(s));const _=s.targetLane*1e3,v=_-s.laneMilli;Math.abs(v)<=36?s.laneMilli=_:s.laneMilli+=Math.sign(v)*Math.min(Math.abs(v),Math.max(64,Math.round(Math.abs(v)*.28))),d?s.jumpBuffer=rp:s.jumpBuffer>0&&(s.jumpBuffer-=1);const M=s.jumpY<=0&&s.jumpVel<=0;s.jumpBuffer>0&&M&&(s.jumpVel=gh,s.jumpY=1,s.jumpBuffer=0,s.jumpCount+=1,s.fx.push({k:"jump",text:""})),(s.jumpY>0||s.jumpVel>0)&&(s.jumpY+=s.jumpVel,s.jumpVel-=ip,s.jumpY<=0&&(s.jumpY=0,s.jumpVel=0));const w=s.jumpY>=sp,x=os(s.circuitId),g=s.z/x.length;let T=g<.3?90+g/.3*14:g<.75?115+(g-.3)/.45*17:145+(g-.75)/.25*10;s.patrao>0&&(T=Math.max(T,152));let P=Math.round(T/.216);if(s.boost>0&&(P+=36),s.turbo>0&&(P+=93),s.splash>0&&(P-=70),s.speed<P?s.speed+=8:s.speed>P&&(s.speed-=6),s.patrao<=0&&s.turbo<=0&&s.speed>725&&(s.speed=725),s.speed>760&&(s.speed=760),s.boost>0&&(s.boost-=1),s.turbo>0&&(s.turbo-=1),s.splash>0&&(s.splash-=1),s.honkCd>0&&(s.honkCd-=1),s.patrao>0&&(s.patrao-=1,s.patrao===0&&(s.heat=1)),g>=.75&&!s.sprintCalled&&(s.sprintCalled=!0,s.fx.push({k:"sprint",text:"FINAL SPRINT!"})),c?(s.tuckHold+=1,s.tuckHold>=11&&(s.tucking=!0,s.tuckCharge+=1)):(s.tucking&&s.tuckCharge>=42&&(s.turbo=108,s.score+=60,s.fx.push({k:"turbo",text:"TURBO EXIT!"}),mr(s)),s.tuckHold=0,s.tucking=!1,s.tuckCharge=0),p&&s.honkCd<=0){s.honkCd=240,s.fx.push({k:"honk",text:"PIP-PIP!"});for(const I of s.obstacles){if(I.kind!=="cow"&&I.kind!=="delivery"||I.passed||I.cleared)continue;const H=I.z-s.z;H<400||H>28e3||Math.abs(s.laneMilli-I.lane*1e3)>700||(I.lane=I.lane>=0?-1:1,I.cleared=!0,I.pace=0,s.score+=75,s.fx.push({k:"clear",text:"CLEAR! +75"}),mr(s))}}let E=!1;for(const I of s.obstacles){if(I.kind!=="taxi"&&I.kind!=="bus"&&I.kind!=="jeep"&&I.kind!=="hatch")continue;const H=I.z-s.z;H>1600&&H<9800&&Math.abs(s.laneMilli-I.lane*1e3)<460&&(E=!0)}E?s.draft=Math.min(80,s.draft+1):m||(s.draft=0),s.drafting=s.draft>=33,s.z+=s.speed,s.score+=Math.floor(s.speed/40),s.invuln>0&&(s.invuln-=1);const k=Math.floor(x.length*.5),N=k+48e3;!s.pitstopAsked&&s.z>=k&&s.z<=N&&s.targetLane===1&&(s.pitstopAsked=!0,s.pitstop=!0,s.fx.push({k:"pitstop",text:"PITSTOP"}));for(const I of s.obstacles)I.pace&&!I.passed&&(I.z+=I.pace);const U=s.z+1400,z=s.z+80;let C=!1;for(const I of s.obstacles){const H=I.depth>>1;if(z>I.z+H){I.passed=!0;continue}if(U<I.z-H||I.passed)continue;const Y=Math.abs(s.laneMilli-I.lane*1e3),et=s.patrao>0&&I.kind==="coin"?900:0;if(Y>=I.half+Dr+et){!I.taken&&Y<I.half+Dr+260&&I.kind!=="boost"&&I.kind!=="ramp"&&I.kind!=="coin"&&(I.taken=!0,s.boost=Math.max(s.boost,36),s.score+=50,s.fx.push({k:"near",text:"NEAR MISS! +50"}),mr(s));continue}if(I.kind==="ramp"&&M){s.jumpVel=gh,s.jumpY=1,s.jumpCount+=1,I.passed=!0,s.score+=140,s.fx.push({k:"ramp",text:"RAMP"});continue}if(I.kind==="boost"&&!I.taken){I.taken=!0,I.passed=!0,s.boost=90,s.score+=80,s.fx.push({k:"boost",text:"BOOST"});continue}if(I.kind==="coin"&&!I.taken){I.taken=!0,I.passed=!0,s.score+=40,s.fx.push({k:"coin",text:"PICKUP"});continue}if(w&&I.jumpable){I.passed=!0,s.score+=80,(I.kind==="pothole"||I.kind==="puddle")&&mr(s);continue}if(s.patrao>0&&I.kind==="barrier"){I.passed=!0,s.score+=150,s.fx.push({k:"smash",text:"SMASH! +150"});continue}if(I.fatal){if(C=dp(s,I),C)break}else I.taken||(I.taken=!0,I.kind==="puddle"||I.kind==="pothole"?(s.splash=48,s.fx.push({k:"splash",text:"SPLASH"})):(s.score=Math.max(0,s.score-20),s.fx.push({k:"rattle",text:""})))}let S=0;for(const I of s.obstacles)I.kind==="rival"&&I.z>s.z+600&&(S+=1);return s.place=1+S,s.state==="run"&&s.z>=x.length&&(s.state="pavlo",s.reason="clear",s.score+=2500,s.finishFrame=s.frame+1,s.fx.push({k:"pavlo",text:"PAVLO!"})),s.score<0&&(s.score=0),s.frame+=1,s.state==="run"&&s.frame>=op&&(s.state="falya",s.reason="late"),s}function pp(s,t){if(!s.pitstopAsked||s.pitstopCorrect)return!1;const e=il(s.circuitId);return t===e.answer?(s.pitstopCorrect=!0,s.score+=1500,!0):!1}function $u(s){return{score:s.score|0,finishMs:Math.round((s.finishFrame||s.frame)*1e3/Ju),distance:s.z|0,finishState:s.state==="pavlo"?"PAVLO":"FALYA",reason:s.reason||"",hearts:s.hearts|0,jumpCount:s.jumpCount|0,pitstopCorrect:!!s.pitstopCorrect,circuitId:s.circuitId}}function mp(s){return(s.left?1:0)|(s.right?2:0)|(s.jump?4:0)|(s.honk?8:0)|(s.tuck?16:0)}function xh(s,t){for(const e of s.obstacles){if(!e.fatal||e.passed||Math.abs(t*1e3-e.lane*1e3)>=e.half+Dr)continue;const i=e.z-(e.depth>>1);if(!(e.z+(e.depth>>1)<s.z)&&i-s.z<16e3)return!0}return!1}function Yo(){let s=!1,t=!1;return e=>{let i=e.targetLane;if(xh(e,i)){for(const h of[-1,0,1])if(!xh(e,h)){i=h;break}}let r=!1,a=!1;s||(i<e.targetLane?r=!0:i>e.targetLane&&(a=!0)),s=r||a;let c=!1;if(!t)for(const h of e.obstacles){if(!h.jumpable||h.passed||h.taken||Math.abs(e.laneMilli-h.lane*1e3)>=h.half+Dr)continue;const u=h.z-(h.depth>>1)-(e.z+1400);u>-200&&u<Math.max(2600,e.speed*9)&&(c=!0)}return t=c,{left:r,right:a,jump:c}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sl="170",_p=0,yh=1,gp=2,Qu=1,td=2,gi=3,Ui=0,wn=1,ke=2,Ni=0,Os=1,Mh=2,Sh=3,wh=4,vp=5,Qi=100,xp=101,yp=102,Mp=103,Sp=104,wp=200,Ep=201,bp=202,Tp=203,lc=204,hc=205,Ap=206,Pp=207,Cp=208,Rp=209,Lp=210,Ip=211,Dp=212,Np=213,Up=214,uc=0,dc=1,fc=2,ks=3,pc=4,mc=5,_c=6,gc=7,rl=0,Op=1,Fp=2,xi=0,zp=1,Bp=2,kp=3,Hp=4,Gp=5,Vp=6,Wp=7,ed=300,Hs=301,Gs=302,vc=303,xc=304,jo=306,Nr=1e3,es=1001,yc=1002,En=1003,Xp=1004,ro=1005,ni=1006,Pa=1007,ns=1008,Mi=1009,nd=1010,id=1011,Ur=1012,ol=1013,ss=1014,ii=1015,kr=1016,al=1017,cl=1018,Vs=1020,sd=35902,rd=1021,od=1022,Yn=1023,ad=1024,cd=1025,Fs=1026,Ws=1027,ll=1028,hl=1029,ld=1030,ul=1031,dl=1033,Io=33776,Do=33777,No=33778,Uo=33779,Mc=35840,Sc=35841,wc=35842,Ec=35843,bc=36196,Tc=37492,Ac=37496,Pc=37808,Cc=37809,Rc=37810,Lc=37811,Ic=37812,Dc=37813,Nc=37814,Uc=37815,Oc=37816,Fc=37817,zc=37818,Bc=37819,kc=37820,Hc=37821,Oo=36492,Gc=36494,Vc=36495,hd=36283,Wc=36284,Xc=36285,Zc=36286,Zp=3200,qp=3201,Jo=0,Yp=1,Ii="",je="srgb",Zs="srgb-linear",Ko="linear",Re="srgb",ms=7680,Eh=519,jp=512,Jp=513,Kp=514,ud=515,$p=516,Qp=517,tm=518,em=519,bh=35044,Th="300 es",vi=2e3,Bo=2001;class qs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let a=0,c=r.length;a<c;a++)r[a].call(this,t);t.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ah=1234567;const Pr=Math.PI/180,Or=180/Math.PI;function Ys(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[s&255]+fn[s>>8&255]+fn[s>>16&255]+fn[s>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function $e(s,t,e){return Math.max(t,Math.min(e,s))}function fl(s,t){return(s%t+t)%t}function nm(s,t,e,i,r){return i+(s-t)*(r-i)/(e-t)}function im(s,t,e){return s!==t?(e-s)/(t-s):0}function Cr(s,t,e){return(1-e)*s+e*t}function sm(s,t,e,i){return Cr(s,t,1-Math.exp(-e*i))}function rm(s,t=1){return t-Math.abs(fl(s,t*2)-t)}function om(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function am(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function cm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function lm(s,t){return s+Math.random()*(t-s)}function hm(s){return s*(.5-Math.random())}function um(s){s!==void 0&&(Ah=s);let t=Ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dm(s){return s*Pr}function fm(s){return s*Or}function pm(s){return(s&s-1)===0&&s!==0}function mm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _m(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function gm(s,t,e,i,r){const a=Math.cos,c=Math.sin,h=a(e/2),u=c(e/2),d=a((t+i)/2),p=c((t+i)/2),m=a((t-i)/2),_=c((t-i)/2),v=a((i-t)/2),M=c((i-t)/2);switch(r){case"XYX":s.set(h*p,u*m,u*_,h*d);break;case"YZY":s.set(u*_,h*p,u*m,h*d);break;case"ZXZ":s.set(u*m,u*_,h*p,h*d);break;case"XZX":s.set(h*p,u*M,u*v,h*d);break;case"YXY":s.set(u*v,h*p,u*M,h*d);break;case"ZYZ":s.set(u*M,u*v,h*p,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Is(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function yn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ti={DEG2RAD:Pr,RAD2DEG:Or,generateUUID:Ys,clamp:$e,euclideanModulo:fl,mapLinear:nm,inverseLerp:im,lerp:Cr,damp:sm,pingpong:rm,smoothstep:om,smootherstep:am,randInt:cm,randFloat:lm,randFloatSpread:hm,seededRandom:um,degToRad:dm,radToDeg:fm,isPowerOfTwo:pm,ceilPowerOfTwo:mm,floorPowerOfTwo:_m,setQuaternionFromProperEuler:gm,normalize:yn,denormalize:Is};class Et{constructor(t=0,e=0){Et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),a=this.x-t.x,c=this.y-t.y;return this.x=a*i-c*r+t.x,this.y=a*r+c*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(t,e,i,r,a,c,h,u,d){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,a,c,h,u,d)}set(t,e,i,r,a,c,h,u,d){const p=this.elements;return p[0]=t,p[1]=r,p[2]=h,p[3]=e,p[4]=a,p[5]=u,p[6]=i,p[7]=c,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,a=this.elements,c=i[0],h=i[3],u=i[6],d=i[1],p=i[4],m=i[7],_=i[2],v=i[5],M=i[8],w=r[0],x=r[3],g=r[6],T=r[1],P=r[4],E=r[7],k=r[2],N=r[5],U=r[8];return a[0]=c*w+h*T+u*k,a[3]=c*x+h*P+u*N,a[6]=c*g+h*E+u*U,a[1]=d*w+p*T+m*k,a[4]=d*x+p*P+m*N,a[7]=d*g+p*E+m*U,a[2]=_*w+v*T+M*k,a[5]=_*x+v*P+M*N,a[8]=_*g+v*E+M*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],c=t[4],h=t[5],u=t[6],d=t[7],p=t[8];return e*c*p-e*h*d-i*a*p+i*h*u+r*a*d-r*c*u}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],c=t[4],h=t[5],u=t[6],d=t[7],p=t[8],m=p*c-h*d,_=h*u-p*a,v=d*a-c*u,M=e*m+i*_+r*v;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return t[0]=m*w,t[1]=(r*d-p*i)*w,t[2]=(h*i-r*c)*w,t[3]=_*w,t[4]=(p*e-r*u)*w,t[5]=(r*a-h*e)*w,t[6]=v*w,t[7]=(i*u-d*e)*w,t[8]=(c*e-i*a)*w,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,a,c,h){const u=Math.cos(a),d=Math.sin(a);return this.set(i*u,i*d,-i*(u*c+d*h)+c+t,-r*d,r*u,-r*(-d*c+u*h)+h+e,0,0,1),this}scale(t,e){return this.premultiply(Ca.makeScale(t,e)),this}rotate(t){return this.premultiply(Ca.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ca.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ca=new he;function dd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ko(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vm(){const s=ko("canvas");return s.style.display="block",s}const Ph={};function Er(s){s in Ph||(Ph[s]=!0,console.warn(s))}function xm(s,t,e){return new Promise(function(i,r){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function ym(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mm(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Se={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Re&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Re&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Ko:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Ch=[.64,.33,.3,.6,.15,.06],Rh=[.2126,.7152,.0722],Lh=[.3127,.329],Ih=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se.define({[Zs]:{primaries:Ch,whitePoint:Lh,transfer:Ko,toXYZ:Ih,fromXYZ:Dh,luminanceCoefficients:Rh,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:Ch,whitePoint:Lh,transfer:Re,toXYZ:Ih,fromXYZ:Dh,luminanceCoefficients:Rh,outputColorSpaceConfig:{drawingBufferColorSpace:je}}});let _s;class Sm{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_s===void 0&&(_s=ko("canvas")),_s.width=t.width,_s.height=t.height;const i=_s.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=_s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ko("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),a=r.data;for(let c=0;c<a.length;c++)a[c]=yi(a[c]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yi(e[i]/255)*255):e[i]=yi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wm=0;class fd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Ys(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let c=0,h=r.length;c<h;c++)r[c].isDataTexture?a.push(Ra(r[c].image)):a.push(Ra(r[c]))}else a=Ra(r);i.url=a}return e||(t.images[this.uuid]=i),i}}function Ra(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sm.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Em=0;class _n extends qs{constructor(t=_n.DEFAULT_IMAGE,e=_n.DEFAULT_MAPPING,i=es,r=es,a=ni,c=ns,h=Yn,u=Mi,d=_n.DEFAULT_ANISOTROPY,p=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Ys(),this.name="",this.source=new fd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=c,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=u,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ed)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=ed;_n.DEFAULT_ANISOTROPY=1;class Ie{constructor(t=0,e=0,i=0,r=1){Ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,a=this.w,c=t.elements;return this.x=c[0]*e+c[4]*i+c[8]*r+c[12]*a,this.y=c[1]*e+c[5]*i+c[9]*r+c[13]*a,this.z=c[2]*e+c[6]*i+c[10]*r+c[14]*a,this.w=c[3]*e+c[7]*i+c[11]*r+c[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,a;const u=t.elements,d=u[0],p=u[4],m=u[8],_=u[1],v=u[5],M=u[9],w=u[2],x=u[6],g=u[10];if(Math.abs(p-_)<.01&&Math.abs(m-w)<.01&&Math.abs(M-x)<.01){if(Math.abs(p+_)<.1&&Math.abs(m+w)<.1&&Math.abs(M+x)<.1&&Math.abs(d+v+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const P=(d+1)/2,E=(v+1)/2,k=(g+1)/2,N=(p+_)/4,U=(m+w)/4,z=(M+x)/4;return P>E&&P>k?P<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(P),r=N/i,a=U/i):E>k?E<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(E),i=N/r,a=z/r):k<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(k),i=U/a,r=z/a),this.set(i,r,a,e),this}let T=Math.sqrt((x-M)*(x-M)+(m-w)*(m-w)+(_-p)*(_-p));return Math.abs(T)<.001&&(T=1),this.x=(x-M)/T,this.y=(m-w)/T,this.z=(_-p)/T,this.w=Math.acos((d+v+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bm extends qs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);const r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new _n(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const c=i.count;for(let h=0;h<c;h++)this.textures[h]=a.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new fd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends bm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class pd extends _n{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tm extends _n{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hr{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,a,c,h){let u=i[r+0],d=i[r+1],p=i[r+2],m=i[r+3];const _=a[c+0],v=a[c+1],M=a[c+2],w=a[c+3];if(h===0){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(h===1){t[e+0]=_,t[e+1]=v,t[e+2]=M,t[e+3]=w;return}if(m!==w||u!==_||d!==v||p!==M){let x=1-h;const g=u*_+d*v+p*M+m*w,T=g>=0?1:-1,P=1-g*g;if(P>Number.EPSILON){const k=Math.sqrt(P),N=Math.atan2(k,g*T);x=Math.sin(x*N)/k,h=Math.sin(h*N)/k}const E=h*T;if(u=u*x+_*E,d=d*x+v*E,p=p*x+M*E,m=m*x+w*E,x===1-h){const k=1/Math.sqrt(u*u+d*d+p*p+m*m);u*=k,d*=k,p*=k,m*=k}}t[e]=u,t[e+1]=d,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,r,a,c){const h=i[r],u=i[r+1],d=i[r+2],p=i[r+3],m=a[c],_=a[c+1],v=a[c+2],M=a[c+3];return t[e]=h*M+p*m+u*v-d*_,t[e+1]=u*M+p*_+d*m-h*v,t[e+2]=d*M+p*v+h*_-u*m,t[e+3]=p*M-h*m-u*_-d*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,a=t._z,c=t._order,h=Math.cos,u=Math.sin,d=h(i/2),p=h(r/2),m=h(a/2),_=u(i/2),v=u(r/2),M=u(a/2);switch(c){case"XYZ":this._x=_*p*m+d*v*M,this._y=d*v*m-_*p*M,this._z=d*p*M+_*v*m,this._w=d*p*m-_*v*M;break;case"YXZ":this._x=_*p*m+d*v*M,this._y=d*v*m-_*p*M,this._z=d*p*M-_*v*m,this._w=d*p*m+_*v*M;break;case"ZXY":this._x=_*p*m-d*v*M,this._y=d*v*m+_*p*M,this._z=d*p*M+_*v*m,this._w=d*p*m-_*v*M;break;case"ZYX":this._x=_*p*m-d*v*M,this._y=d*v*m+_*p*M,this._z=d*p*M-_*v*m,this._w=d*p*m+_*v*M;break;case"YZX":this._x=_*p*m+d*v*M,this._y=d*v*m+_*p*M,this._z=d*p*M-_*v*m,this._w=d*p*m-_*v*M;break;case"XZY":this._x=_*p*m-d*v*M,this._y=d*v*m-_*p*M,this._z=d*p*M+_*v*m,this._w=d*p*m+_*v*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],a=e[8],c=e[1],h=e[5],u=e[9],d=e[2],p=e[6],m=e[10],_=i+h+m;if(_>0){const v=.5/Math.sqrt(_+1);this._w=.25/v,this._x=(p-u)*v,this._y=(a-d)*v,this._z=(c-r)*v}else if(i>h&&i>m){const v=2*Math.sqrt(1+i-h-m);this._w=(p-u)/v,this._x=.25*v,this._y=(r+c)/v,this._z=(a+d)/v}else if(h>m){const v=2*Math.sqrt(1+h-i-m);this._w=(a-d)/v,this._x=(r+c)/v,this._y=.25*v,this._z=(u+p)/v}else{const v=2*Math.sqrt(1+m-i-h);this._w=(c-r)/v,this._x=(a+d)/v,this._y=(u+p)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,a=t._z,c=t._w,h=e._x,u=e._y,d=e._z,p=e._w;return this._x=i*p+c*h+r*d-a*u,this._y=r*p+c*u+a*h-i*d,this._z=a*p+c*d+i*u-r*h,this._w=c*p-i*h-r*u-a*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,a=this._z,c=this._w;let h=c*t._w+i*t._x+r*t._y+a*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=c,this._x=i,this._y=r,this._z=a,this;const u=1-h*h;if(u<=Number.EPSILON){const v=1-e;return this._w=v*c+e*this._w,this._x=v*i+e*this._x,this._y=v*r+e*this._y,this._z=v*a+e*this._z,this.normalize(),this}const d=Math.sqrt(u),p=Math.atan2(d,h),m=Math.sin((1-e)*p)/d,_=Math.sin(e*p)/d;return this._w=c*m+this._w*_,this._x=i*m+this._x*_,this._y=r*m+this._y*_,this._z=a*m+this._z*_,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*r,this.y=a[1]*e+a[4]*i+a[7]*r,this.z=a[2]*e+a[5]*i+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,a=t.elements,c=1/(a[3]*e+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*r+a[12])*c,this.y=(a[1]*e+a[5]*i+a[9]*r+a[13])*c,this.z=(a[2]*e+a[6]*i+a[10]*r+a[14])*c,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,a=t.x,c=t.y,h=t.z,u=t.w,d=2*(c*r-h*i),p=2*(h*e-a*r),m=2*(a*i-c*e);return this.x=e+u*d+c*m-h*p,this.y=i+u*p+h*d-a*m,this.z=r+u*m+a*p-c*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r,this.y=a[1]*e+a[5]*i+a[9]*r,this.z=a[2]*e+a[6]*i+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,a=t.z,c=e.x,h=e.y,u=e.z;return this.x=r*u-a*h,this.y=a*c-i*u,this.z=i*h-r*c,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return La.copy(this).projectOnVector(t),this.sub(La)}reflect(t){return this.sub(La.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const La=new B,Nh=new Hr;class si{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let c=0,h=a.count;c<h;c++)t.isMesh===!0?t.getVertexPosition(c,Gn):Gn.fromBufferAttribute(a,c),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}const r=t.children;for(let a=0,c=r.length;a<c;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),ao.subVectors(this.max,_r),gs.subVectors(t.a,_r),vs.subVectors(t.b,_r),xs.subVectors(t.c,_r),bi.subVectors(vs,gs),Ti.subVectors(xs,vs),Wi.subVectors(gs,xs);let e=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-Wi.z,Wi.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,Wi.z,0,-Wi.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-Wi.y,Wi.x,0];return!Ia(e,gs,vs,xs,ao)||(e=[1,0,0,0,1,0,0,0,1],!Ia(e,gs,vs,xs,ao))?!1:(co.crossVectors(bi,Ti),e=[co.x,co.y,co.z],Ia(e,gs,vs,xs,ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ui=[new B,new B,new B,new B,new B,new B,new B,new B],Gn=new B,oo=new si,gs=new B,vs=new B,xs=new B,bi=new B,Ti=new B,Wi=new B,_r=new B,ao=new B,co=new B,Xi=new B;function Ia(s,t,e,i,r){for(let a=0,c=s.length-3;a<=c;a+=3){Xi.fromArray(s,a);const h=r.x*Math.abs(Xi.x)+r.y*Math.abs(Xi.y)+r.z*Math.abs(Xi.z),u=t.dot(Xi),d=e.dot(Xi),p=i.dot(Xi);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>h)return!1}return!0}const Am=new si,gr=new B,Da=new B;class js{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Am.setFromPoints(t).getCenter(i);let r=0;for(let a=0,c=t.length;a<c;a++)r=Math.max(r,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);const e=gr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(gr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(Da)),this.expandByPoint(gr.copy(t.center).sub(Da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new B,Na=new B,lo=new B,Ai=new B,Ua=new B,ho=new B,Oa=new B;class md{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Na.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(Na);const a=t.distanceTo(e)*.5,c=-this.direction.dot(lo),h=Ai.dot(this.direction),u=-Ai.dot(lo),d=Ai.lengthSq(),p=Math.abs(1-c*c);let m,_,v,M;if(p>0)if(m=c*u-h,_=c*h-u,M=a*p,m>=0)if(_>=-M)if(_<=M){const w=1/p;m*=w,_*=w,v=m*(m+c*_+2*h)+_*(c*m+_+2*u)+d}else _=a,m=Math.max(0,-(c*_+h)),v=-m*m+_*(_+2*u)+d;else _=-a,m=Math.max(0,-(c*_+h)),v=-m*m+_*(_+2*u)+d;else _<=-M?(m=Math.max(0,-(-c*a+h)),_=m>0?-a:Math.min(Math.max(-a,-u),a),v=-m*m+_*(_+2*u)+d):_<=M?(m=0,_=Math.min(Math.max(-a,-u),a),v=_*(_+2*u)+d):(m=Math.max(0,-(c*a+h)),_=m>0?a:Math.min(Math.max(-a,-u),a),v=-m*m+_*(_+2*u)+d);else _=c>0?-a:a,m=Math.max(0,-(c*_+h)),v=-m*m+_*(_+2*u)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Na).addScaledVector(lo,_),v}intersectSphere(t,e){di.subVectors(t.center,this.origin);const i=di.dot(this.direction),r=di.dot(di)-i*i,a=t.radius*t.radius;if(r>a)return null;const c=Math.sqrt(a-r),h=i-c,u=i+c;return u<0?null:h<0?this.at(u,e):this.at(h,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,a,c,h,u;const d=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,_=this.origin;return d>=0?(i=(t.min.x-_.x)*d,r=(t.max.x-_.x)*d):(i=(t.max.x-_.x)*d,r=(t.min.x-_.x)*d),p>=0?(a=(t.min.y-_.y)*p,c=(t.max.y-_.y)*p):(a=(t.max.y-_.y)*p,c=(t.min.y-_.y)*p),i>c||a>r||((a>i||isNaN(i))&&(i=a),(c<r||isNaN(r))&&(r=c),m>=0?(h=(t.min.z-_.z)*m,u=(t.max.z-_.z)*m):(h=(t.max.z-_.z)*m,u=(t.min.z-_.z)*m),i>u||h>r)||((h>i||i!==i)&&(i=h),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,i,r,a){Ua.subVectors(e,t),ho.subVectors(i,t),Oa.crossVectors(Ua,ho);let c=this.direction.dot(Oa),h;if(c>0){if(r)return null;h=1}else if(c<0)h=-1,c=-c;else return null;Ai.subVectors(this.origin,t);const u=h*this.direction.dot(ho.crossVectors(Ai,ho));if(u<0)return null;const d=h*this.direction.dot(Ua.cross(Ai));if(d<0||u+d>c)return null;const p=-h*Ai.dot(Oa);return p<0?null:this.at(p/c,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class De{constructor(t,e,i,r,a,c,h,u,d,p,m,_,v,M,w,x){De.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,a,c,h,u,d,p,m,_,v,M,w,x)}set(t,e,i,r,a,c,h,u,d,p,m,_,v,M,w,x){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=a,g[5]=c,g[9]=h,g[13]=u,g[2]=d,g[6]=p,g[10]=m,g[14]=_,g[3]=v,g[7]=M,g[11]=w,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/ys.setFromMatrixColumn(t,0).length(),a=1/ys.setFromMatrixColumn(t,1).length(),c=1/ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*c,e[9]=i[9]*c,e[10]=i[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,a=t.z,c=Math.cos(i),h=Math.sin(i),u=Math.cos(r),d=Math.sin(r),p=Math.cos(a),m=Math.sin(a);if(t.order==="XYZ"){const _=c*p,v=c*m,M=h*p,w=h*m;e[0]=u*p,e[4]=-u*m,e[8]=d,e[1]=v+M*d,e[5]=_-w*d,e[9]=-h*u,e[2]=w-_*d,e[6]=M+v*d,e[10]=c*u}else if(t.order==="YXZ"){const _=u*p,v=u*m,M=d*p,w=d*m;e[0]=_+w*h,e[4]=M*h-v,e[8]=c*d,e[1]=c*m,e[5]=c*p,e[9]=-h,e[2]=v*h-M,e[6]=w+_*h,e[10]=c*u}else if(t.order==="ZXY"){const _=u*p,v=u*m,M=d*p,w=d*m;e[0]=_-w*h,e[4]=-c*m,e[8]=M+v*h,e[1]=v+M*h,e[5]=c*p,e[9]=w-_*h,e[2]=-c*d,e[6]=h,e[10]=c*u}else if(t.order==="ZYX"){const _=c*p,v=c*m,M=h*p,w=h*m;e[0]=u*p,e[4]=M*d-v,e[8]=_*d+w,e[1]=u*m,e[5]=w*d+_,e[9]=v*d-M,e[2]=-d,e[6]=h*u,e[10]=c*u}else if(t.order==="YZX"){const _=c*u,v=c*d,M=h*u,w=h*d;e[0]=u*p,e[4]=w-_*m,e[8]=M*m+v,e[1]=m,e[5]=c*p,e[9]=-h*p,e[2]=-d*p,e[6]=v*m+M,e[10]=_-w*m}else if(t.order==="XZY"){const _=c*u,v=c*d,M=h*u,w=h*d;e[0]=u*p,e[4]=-m,e[8]=d*p,e[1]=_*m+w,e[5]=c*p,e[9]=v*m-M,e[2]=M*m-v,e[6]=h*p,e[10]=w*m+_}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pm,t,Cm)}lookAt(t,e,i){const r=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Pi.crossVectors(i,Ln),Pi.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Pi.crossVectors(i,Ln)),Pi.normalize(),uo.crossVectors(Ln,Pi),r[0]=Pi.x,r[4]=uo.x,r[8]=Ln.x,r[1]=Pi.y,r[5]=uo.y,r[9]=Ln.y,r[2]=Pi.z,r[6]=uo.z,r[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,a=this.elements,c=i[0],h=i[4],u=i[8],d=i[12],p=i[1],m=i[5],_=i[9],v=i[13],M=i[2],w=i[6],x=i[10],g=i[14],T=i[3],P=i[7],E=i[11],k=i[15],N=r[0],U=r[4],z=r[8],C=r[12],S=r[1],I=r[5],H=r[9],Y=r[13],et=r[2],it=r[6],tt=r[10],st=r[14],W=r[3],xt=r[7],at=r[11],vt=r[15];return a[0]=c*N+h*S+u*et+d*W,a[4]=c*U+h*I+u*it+d*xt,a[8]=c*z+h*H+u*tt+d*at,a[12]=c*C+h*Y+u*st+d*vt,a[1]=p*N+m*S+_*et+v*W,a[5]=p*U+m*I+_*it+v*xt,a[9]=p*z+m*H+_*tt+v*at,a[13]=p*C+m*Y+_*st+v*vt,a[2]=M*N+w*S+x*et+g*W,a[6]=M*U+w*I+x*it+g*xt,a[10]=M*z+w*H+x*tt+g*at,a[14]=M*C+w*Y+x*st+g*vt,a[3]=T*N+P*S+E*et+k*W,a[7]=T*U+P*I+E*it+k*xt,a[11]=T*z+P*H+E*tt+k*at,a[15]=T*C+P*Y+E*st+k*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],a=t[12],c=t[1],h=t[5],u=t[9],d=t[13],p=t[2],m=t[6],_=t[10],v=t[14],M=t[3],w=t[7],x=t[11],g=t[15];return M*(+a*u*m-r*d*m-a*h*_+i*d*_+r*h*v-i*u*v)+w*(+e*u*v-e*d*_+a*c*_-r*c*v+r*d*p-a*u*p)+x*(+e*d*m-e*h*v-a*c*m+i*c*v+a*h*p-i*d*p)+g*(-r*h*p-e*u*m+e*h*_+r*c*m-i*c*_+i*u*p)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],c=t[4],h=t[5],u=t[6],d=t[7],p=t[8],m=t[9],_=t[10],v=t[11],M=t[12],w=t[13],x=t[14],g=t[15],T=m*x*d-w*_*d+w*u*v-h*x*v-m*u*g+h*_*g,P=M*_*d-p*x*d-M*u*v+c*x*v+p*u*g-c*_*g,E=p*w*d-M*m*d+M*h*v-c*w*v-p*h*g+c*m*g,k=M*m*u-p*w*u-M*h*_+c*w*_+p*h*x-c*m*x,N=e*T+i*P+r*E+a*k;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/N;return t[0]=T*U,t[1]=(w*_*a-m*x*a-w*r*v+i*x*v+m*r*g-i*_*g)*U,t[2]=(h*x*a-w*u*a+w*r*d-i*x*d-h*r*g+i*u*g)*U,t[3]=(m*u*a-h*_*a-m*r*d+i*_*d+h*r*v-i*u*v)*U,t[4]=P*U,t[5]=(p*x*a-M*_*a+M*r*v-e*x*v-p*r*g+e*_*g)*U,t[6]=(M*u*a-c*x*a-M*r*d+e*x*d+c*r*g-e*u*g)*U,t[7]=(c*_*a-p*u*a+p*r*d-e*_*d-c*r*v+e*u*v)*U,t[8]=E*U,t[9]=(M*m*a-p*w*a-M*i*v+e*w*v+p*i*g-e*m*g)*U,t[10]=(c*w*a-M*h*a+M*i*d-e*w*d-c*i*g+e*h*g)*U,t[11]=(p*h*a-c*m*a-p*i*d+e*m*d+c*i*v-e*h*v)*U,t[12]=k*U,t[13]=(p*w*r-M*m*r+M*i*_-e*w*_-p*i*x+e*m*x)*U,t[14]=(M*h*r-c*w*r-M*i*u+e*w*u+c*i*x-e*h*x)*U,t[15]=(c*m*r-p*h*r+p*i*u-e*m*u-c*i*_+e*h*_)*U,this}scale(t){const e=this.elements,i=t.x,r=t.y,a=t.z;return e[0]*=i,e[4]*=r,e[8]*=a,e[1]*=i,e[5]*=r,e[9]*=a,e[2]*=i,e[6]*=r,e[10]*=a,e[3]*=i,e[7]*=r,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),a=1-i,c=t.x,h=t.y,u=t.z,d=a*c,p=a*h;return this.set(d*c+i,d*h-r*u,d*u+r*h,0,d*h+r*u,p*h+i,p*u-r*c,0,d*u-r*h,p*u+r*c,a*u*u+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,a,c){return this.set(1,i,a,0,t,1,c,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,a=e._x,c=e._y,h=e._z,u=e._w,d=a+a,p=c+c,m=h+h,_=a*d,v=a*p,M=a*m,w=c*p,x=c*m,g=h*m,T=u*d,P=u*p,E=u*m,k=i.x,N=i.y,U=i.z;return r[0]=(1-(w+g))*k,r[1]=(v+E)*k,r[2]=(M-P)*k,r[3]=0,r[4]=(v-E)*N,r[5]=(1-(_+g))*N,r[6]=(x+T)*N,r[7]=0,r[8]=(M+P)*U,r[9]=(x-T)*U,r[10]=(1-(_+w))*U,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let a=ys.set(r[0],r[1],r[2]).length();const c=ys.set(r[4],r[5],r[6]).length(),h=ys.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),t.x=r[12],t.y=r[13],t.z=r[14],Vn.copy(this);const d=1/a,p=1/c,m=1/h;return Vn.elements[0]*=d,Vn.elements[1]*=d,Vn.elements[2]*=d,Vn.elements[4]*=p,Vn.elements[5]*=p,Vn.elements[6]*=p,Vn.elements[8]*=m,Vn.elements[9]*=m,Vn.elements[10]*=m,e.setFromRotationMatrix(Vn),i.x=a,i.y=c,i.z=h,this}makePerspective(t,e,i,r,a,c,h=vi){const u=this.elements,d=2*a/(e-t),p=2*a/(i-r),m=(e+t)/(e-t),_=(i+r)/(i-r);let v,M;if(h===vi)v=-(c+a)/(c-a),M=-2*c*a/(c-a);else if(h===Bo)v=-c/(c-a),M=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return u[0]=d,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=p,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,r,a,c,h=vi){const u=this.elements,d=1/(e-t),p=1/(i-r),m=1/(c-a),_=(e+t)*d,v=(i+r)*p;let M,w;if(h===vi)M=(c+a)*m,w=-2*m;else if(h===Bo)M=a*m,w=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return u[0]=2*d,u[4]=0,u[8]=0,u[12]=-_,u[1]=0,u[5]=2*p,u[9]=0,u[13]=-v,u[2]=0,u[6]=0,u[10]=w,u[14]=-M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ys=new B,Vn=new De,Pm=new B(0,0,0),Cm=new B(1,1,1),Pi=new B,uo=new B,Ln=new B,Uh=new De,Oh=new Hr;class jn{constructor(t=0,e=0,i=0,r=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,a=r[0],c=r[4],h=r[8],u=r[1],d=r[5],p=r[9],m=r[2],_=r[6],v=r[10];switch(e){case"XYZ":this._y=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,v),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(h,v),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-m,a),this._z=0);break;case"ZXY":this._x=Math.asin($e(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,v),this._z=Math.atan2(-c,d)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-$e(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,v),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-c,d));break;case"YZX":this._z=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-m,a)):(this._x=0,this._y=Math.atan2(h,v));break;case"XZY":this._z=Math.asin(-$e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(h,a)):(this._x=Math.atan2(-p,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class _d{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rm=0;const Fh=new B,Ms=new Hr,fi=new De,fo=new B,vr=new B,Lm=new B,Im=new Hr,zh=new B(1,0,0),Bh=new B(0,1,0),kh=new B(0,0,1),Hh={type:"added"},Dm={type:"removed"},Ss={type:"childadded",child:null},Fa={type:"childremoved",child:null};class tn extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const t=new B,e=new jn,i=new Hr,r=new B(1,1,1);function a(){i.setFromEuler(e,!1)}function c(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new De},normalMatrix:{value:new he}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _d,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(zh,t)}rotateY(t){return this.rotateOnAxis(Bh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Fh.copy(t).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zh,t)}translateY(t){return this.translateOnAxis(Bh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fo.copy(t):fo.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(vr,fo,this.up):fi.lookAt(fo,vr,this.up),this.quaternion.setFromRotationMatrix(fi),r&&(fi.extractRotation(r.matrixWorld),Ms.setFromRotationMatrix(fi),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dm),Fa.child=t,this.dispatchEvent(Fa),Fa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const c=this.children[i].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,Lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Im,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(h,u){return h[u.uuid]===void 0&&(h[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const u=h.shapes;if(Array.isArray(u))for(let d=0,p=u.length;d<p;d++){const m=u[d];a(t.shapes,m)}else a(t.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let u=0,d=this.material.length;u<d;u++)h.push(a(t.materials,this.material[u]));r.material=h}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let h=0;h<this.children.length;h++)r.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let h=0;h<this.animations.length;h++){const u=this.animations[h];r.animations.push(a(t.animations,u))}}if(e){const h=c(t.geometries),u=c(t.materials),d=c(t.textures),p=c(t.images),m=c(t.shapes),_=c(t.skeletons),v=c(t.animations),M=c(t.nodes);h.length>0&&(i.geometries=h),u.length>0&&(i.materials=u),d.length>0&&(i.textures=d),p.length>0&&(i.images=p),m.length>0&&(i.shapes=m),_.length>0&&(i.skeletons=_),v.length>0&&(i.animations=v),M.length>0&&(i.nodes=M)}return i.object=r,i;function c(h){const u=[];for(const d in h){const p=h[d];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}tn.DEFAULT_UP=new B(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new B,pi=new B,za=new B,mi=new B,ws=new B,Es=new B,Gh=new B,Ba=new B,ka=new B,Ha=new B,Ga=new Ie,Va=new Ie,Wa=new Ie;class Zn{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Wn.subVectors(t,e),r.cross(Wn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,e,i,r,a){Wn.subVectors(r,e),pi.subVectors(i,e),za.subVectors(t,e);const c=Wn.dot(Wn),h=Wn.dot(pi),u=Wn.dot(za),d=pi.dot(pi),p=pi.dot(za),m=c*d-h*h;if(m===0)return a.set(0,0,0),null;const _=1/m,v=(d*u-h*p)*_,M=(c*p-h*u)*_;return a.set(1-v-M,M,v)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,i,r,a,c,h,u){return this.getBarycoord(t,e,i,r,mi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,mi.x),u.addScaledVector(c,mi.y),u.addScaledVector(h,mi.z),u)}static getInterpolatedAttribute(t,e,i,r,a,c){return Ga.setScalar(0),Va.setScalar(0),Wa.setScalar(0),Ga.fromBufferAttribute(t,e),Va.fromBufferAttribute(t,i),Wa.fromBufferAttribute(t,r),c.setScalar(0),c.addScaledVector(Ga,a.x),c.addScaledVector(Va,a.y),c.addScaledVector(Wa,a.z),c}static isFrontFacing(t,e,i,r){return Wn.subVectors(i,e),pi.subVectors(t,e),Wn.cross(pi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Wn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Zn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,a){return Zn.getInterpolation(t,this.a,this.b,this.c,e,i,r,a)}containsPoint(t){return Zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,a=this.c;let c,h;ws.subVectors(r,i),Es.subVectors(a,i),Ba.subVectors(t,i);const u=ws.dot(Ba),d=Es.dot(Ba);if(u<=0&&d<=0)return e.copy(i);ka.subVectors(t,r);const p=ws.dot(ka),m=Es.dot(ka);if(p>=0&&m<=p)return e.copy(r);const _=u*m-p*d;if(_<=0&&u>=0&&p<=0)return c=u/(u-p),e.copy(i).addScaledVector(ws,c);Ha.subVectors(t,a);const v=ws.dot(Ha),M=Es.dot(Ha);if(M>=0&&v<=M)return e.copy(a);const w=v*d-u*M;if(w<=0&&d>=0&&M<=0)return h=d/(d-M),e.copy(i).addScaledVector(Es,h);const x=p*M-v*m;if(x<=0&&m-p>=0&&v-M>=0)return Gh.subVectors(a,r),h=(m-p)/(m-p+(v-M)),e.copy(r).addScaledVector(Gh,h);const g=1/(x+w+_);return c=w*g,h=_*g,e.copy(i).addScaledVector(ws,c).addScaledVector(Es,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},po={h:0,s:0,l:0};function Xa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class oe{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=Se.workingColorSpace){if(t=fl(t,1),e=$e(e,0,1),i=$e(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,c=2*i-a;this.r=Xa(c,a,t+1/3),this.g=Xa(c,a,t),this.b=Xa(c,a,t-1/3)}return Se.toWorkingColorSpace(this,r),this}setStyle(t,e=je){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const c=r[1],h=r[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=r[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const i=gd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Se.fromWorkingColorSpace(pn.copy(this),t),Math.round($e(pn.r*255,0,255))*65536+Math.round($e(pn.g*255,0,255))*256+Math.round($e(pn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(pn.copy(this),e);const i=pn.r,r=pn.g,a=pn.b,c=Math.max(i,r,a),h=Math.min(i,r,a);let u,d;const p=(h+c)/2;if(h===c)u=0,d=0;else{const m=c-h;switch(d=p<=.5?m/(c+h):m/(2-c-h),c){case i:u=(r-a)/m+(r<a?6:0);break;case r:u=(a-i)/m+2;break;case a:u=(i-r)/m+4;break}u/=6}return t.h=u,t.s=d,t.l=p,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=je){Se.fromWorkingColorSpace(pn.copy(this),t);const e=pn.r,i=pn.g,r=pn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(po);const i=Cr(Ci.h,po.h,e),r=Cr(Ci.s,po.s,e),a=Cr(Ci.l,po.l,e);return this.setHSL(i,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*r,this.g=a[1]*e+a[4]*i+a[7]*r,this.b=a[2]*e+a[5]*i+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new oe;oe.NAMES=gd;let Nm=0;class Fi extends qs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Ys(),this.name="",this.blending=Os,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=hc,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lc&&(i.blendSrc=this.blendSrc),this.blendDst!==hc&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const c=[];for(const h in a){const u=a[h];delete u.metadata,c.push(u)}return c}if(e){const a=r(t.textures),c=r(t.images);a.length>0&&(i.textures=a),c.length>0&&(i.images=c)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class le extends Fi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ye=new B,mo=new Et;class Fn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bh,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Is(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=yn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Is(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Is(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Is(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array),r=yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,a){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array),r=yn(r,this.array),a=yn(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bh&&(t.usage=this.usage),t}}class vd extends Fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class xd extends Fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ge extends Fn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Um=0;const On=new De,Za=new tn,bs=new B,In=new si,xr=new si,cn=new B;class Xe extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dd(t)?xd:vd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new he().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return Za.lookAt(t),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,a=t.length;r<a;r++){const c=t[r];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new ge(i,3))}else{for(let i=0,r=e.count;i<r;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const a=e[i];In.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let a=0,c=e.length;a<c;a++){const h=e[a];xr.setFromBufferAttribute(h),this.morphTargetsRelative?(cn.addVectors(In.min,xr.min),In.expandByPoint(cn),cn.addVectors(In.max,xr.max),In.expandByPoint(cn)):(In.expandByPoint(xr.min),In.expandByPoint(xr.max))}In.getCenter(i);let r=0;for(let a=0,c=t.count;a<c;a++)cn.fromBufferAttribute(t,a),r=Math.max(r,i.distanceToSquared(cn));if(e)for(let a=0,c=e.length;a<c;a++){const h=e[a],u=this.morphTargetsRelative;for(let d=0,p=h.count;d<p;d++)cn.fromBufferAttribute(h,d),u&&(bs.fromBufferAttribute(t,d),cn.add(bs)),r=Math.max(r,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*i.count),4));const c=this.getAttribute("tangent"),h=[],u=[];for(let z=0;z<i.count;z++)h[z]=new B,u[z]=new B;const d=new B,p=new B,m=new B,_=new Et,v=new Et,M=new Et,w=new B,x=new B;function g(z,C,S){d.fromBufferAttribute(i,z),p.fromBufferAttribute(i,C),m.fromBufferAttribute(i,S),_.fromBufferAttribute(a,z),v.fromBufferAttribute(a,C),M.fromBufferAttribute(a,S),p.sub(d),m.sub(d),v.sub(_),M.sub(_);const I=1/(v.x*M.y-M.x*v.y);isFinite(I)&&(w.copy(p).multiplyScalar(M.y).addScaledVector(m,-v.y).multiplyScalar(I),x.copy(m).multiplyScalar(v.x).addScaledVector(p,-M.x).multiplyScalar(I),h[z].add(w),h[C].add(w),h[S].add(w),u[z].add(x),u[C].add(x),u[S].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let z=0,C=T.length;z<C;++z){const S=T[z],I=S.start,H=S.count;for(let Y=I,et=I+H;Y<et;Y+=3)g(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}const P=new B,E=new B,k=new B,N=new B;function U(z){k.fromBufferAttribute(r,z),N.copy(k);const C=h[z];P.copy(C),P.sub(k.multiplyScalar(k.dot(C))).normalize(),E.crossVectors(N,C);const I=E.dot(u[z])<0?-1:1;c.setXYZW(z,P.x,P.y,P.z,I)}for(let z=0,C=T.length;z<C;++z){const S=T[z],I=S.start,H=S.count;for(let Y=I,et=I+H;Y<et;Y+=3)U(t.getX(Y+0)),U(t.getX(Y+1)),U(t.getX(Y+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let _=0,v=i.count;_<v;_++)i.setXYZ(_,0,0,0);const r=new B,a=new B,c=new B,h=new B,u=new B,d=new B,p=new B,m=new B;if(t)for(let _=0,v=t.count;_<v;_+=3){const M=t.getX(_+0),w=t.getX(_+1),x=t.getX(_+2);r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,w),c.fromBufferAttribute(e,x),p.subVectors(c,a),m.subVectors(r,a),p.cross(m),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,x),h.add(p),u.add(p),d.add(p),i.setXYZ(M,h.x,h.y,h.z),i.setXYZ(w,u.x,u.y,u.z),i.setXYZ(x,d.x,d.y,d.z)}else for(let _=0,v=e.count;_<v;_+=3)r.fromBufferAttribute(e,_+0),a.fromBufferAttribute(e,_+1),c.fromBufferAttribute(e,_+2),p.subVectors(c,a),m.subVectors(r,a),p.cross(m),i.setXYZ(_+0,p.x,p.y,p.z),i.setXYZ(_+1,p.x,p.y,p.z),i.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(h,u){const d=h.array,p=h.itemSize,m=h.normalized,_=new d.constructor(u.length*p);let v=0,M=0;for(let w=0,x=u.length;w<x;w++){h.isInterleavedBufferAttribute?v=u[w]*h.data.stride+h.offset:v=u[w]*p;for(let g=0;g<p;g++)_[M++]=d[v++]}return new Fn(_,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,i=this.index.array,r=this.attributes;for(const h in r){const u=r[h],d=t(u,i);e.setAttribute(h,d)}const a=this.morphAttributes;for(const h in a){const u=[],d=a[h];for(let p=0,m=d.length;p<m;p++){const _=d[p],v=t(_,i);u.push(v)}e.morphAttributes[h]=u}e.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let h=0,u=c.length;h<u;h++){const d=c[h];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const d in u)u[d]!==void 0&&(t[d]=u[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const u in i){const d=i[u];t.data.attributes[u]=d.toJSON(t.data)}const r={};let a=!1;for(const u in this.morphAttributes){const d=this.morphAttributes[u],p=[];for(let m=0,_=d.length;m<_;m++){const v=d[m];p.push(v.toJSON(t.data))}p.length>0&&(r[u]=p,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const d in r){const p=r[d];this.setAttribute(d,p.clone(e))}const a=t.morphAttributes;for(const d in a){const p=[],m=a[d];for(let _=0,v=m.length;_<v;_++)p.push(m[_].clone(e));this.morphAttributes[d]=p}this.morphTargetsRelative=t.morphTargetsRelative;const c=t.groups;for(let d=0,p=c.length;d<p;d++){const m=c[d];this.addGroup(m.start,m.count,m.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vh=new De,Zi=new md,_o=new js,Wh=new B,go=new B,vo=new B,xo=new B,qa=new B,yo=new B,Xh=new B,Mo=new B;class O extends tn{constructor(t=new Xe,e=new le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=r.length;a<c;a++){const h=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,c=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const h=this.morphTargetInfluences;if(a&&h){yo.set(0,0,0);for(let u=0,d=a.length;u<d;u++){const p=h[u],m=a[u];p!==0&&(qa.fromBufferAttribute(m,t),c?yo.addScaledVector(qa,p):yo.addScaledVector(qa.sub(e),p))}e.add(yo)}return e}raycast(t,e){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_o.copy(i.boundingSphere),_o.applyMatrix4(a),Zi.copy(t.ray).recast(t.near),!(_o.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(_o,Wh)===null||Zi.origin.distanceToSquared(Wh)>(t.far-t.near)**2))&&(Vh.copy(a).invert(),Zi.copy(t.ray).applyMatrix4(Vh),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,i){let r;const a=this.geometry,c=this.material,h=a.index,u=a.attributes.position,d=a.attributes.uv,p=a.attributes.uv1,m=a.attributes.normal,_=a.groups,v=a.drawRange;if(h!==null)if(Array.isArray(c))for(let M=0,w=_.length;M<w;M++){const x=_[M],g=c[x.materialIndex],T=Math.max(x.start,v.start),P=Math.min(h.count,Math.min(x.start+x.count,v.start+v.count));for(let E=T,k=P;E<k;E+=3){const N=h.getX(E),U=h.getX(E+1),z=h.getX(E+2);r=So(this,g,t,i,d,p,m,N,U,z),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{const M=Math.max(0,v.start),w=Math.min(h.count,v.start+v.count);for(let x=M,g=w;x<g;x+=3){const T=h.getX(x),P=h.getX(x+1),E=h.getX(x+2);r=So(this,c,t,i,d,p,m,T,P,E),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(u!==void 0)if(Array.isArray(c))for(let M=0,w=_.length;M<w;M++){const x=_[M],g=c[x.materialIndex],T=Math.max(x.start,v.start),P=Math.min(u.count,Math.min(x.start+x.count,v.start+v.count));for(let E=T,k=P;E<k;E+=3){const N=E,U=E+1,z=E+2;r=So(this,g,t,i,d,p,m,N,U,z),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{const M=Math.max(0,v.start),w=Math.min(u.count,v.start+v.count);for(let x=M,g=w;x<g;x+=3){const T=x,P=x+1,E=x+2;r=So(this,c,t,i,d,p,m,T,P,E),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}}function Om(s,t,e,i,r,a,c,h){let u;if(t.side===wn?u=i.intersectTriangle(c,a,r,!0,h):u=i.intersectTriangle(r,a,c,t.side===Ui,h),u===null)return null;Mo.copy(h),Mo.applyMatrix4(s.matrixWorld);const d=e.ray.origin.distanceTo(Mo);return d<e.near||d>e.far?null:{distance:d,point:Mo.clone(),object:s}}function So(s,t,e,i,r,a,c,h,u,d){s.getVertexPosition(h,go),s.getVertexPosition(u,vo),s.getVertexPosition(d,xo);const p=Om(s,t,e,i,go,vo,xo,Xh);if(p){const m=new B;Zn.getBarycoord(Xh,go,vo,xo,m),r&&(p.uv=Zn.getInterpolatedAttribute(r,h,u,d,m,new Et)),a&&(p.uv1=Zn.getInterpolatedAttribute(a,h,u,d,m,new Et)),c&&(p.normal=Zn.getInterpolatedAttribute(c,h,u,d,m,new B),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const _={a:h,b:u,c:d,normal:new B,materialIndex:0};Zn.getNormal(go,vo,xo,_.normal),p.face=_,p.barycoord=m}return p}class Gt extends Xe{constructor(t=1,e=1,i=1,r=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:a,depthSegments:c};const h=this;r=Math.floor(r),a=Math.floor(a),c=Math.floor(c);const u=[],d=[],p=[],m=[];let _=0,v=0;M("z","y","x",-1,-1,i,e,t,c,a,0),M("z","y","x",1,-1,i,e,-t,c,a,1),M("x","z","y",1,1,t,i,e,r,c,2),M("x","z","y",1,-1,t,i,-e,r,c,3),M("x","y","z",1,-1,t,e,i,r,a,4),M("x","y","z",-1,-1,t,e,-i,r,a,5),this.setIndex(u),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(p,3)),this.setAttribute("uv",new ge(m,2));function M(w,x,g,T,P,E,k,N,U,z,C){const S=E/U,I=k/z,H=E/2,Y=k/2,et=N/2,it=U+1,tt=z+1;let st=0,W=0;const xt=new B;for(let at=0;at<tt;at++){const vt=at*I-Y;for(let Ot=0;Ot<it;Ot++){const qt=Ot*S-H;xt[w]=qt*T,xt[x]=vt*P,xt[g]=et,d.push(xt.x,xt.y,xt.z),xt[w]=0,xt[x]=0,xt[g]=N>0?1:-1,p.push(xt.x,xt.y,xt.z),m.push(Ot/U),m.push(1-at/z),st+=1}}for(let at=0;at<z;at++)for(let vt=0;vt<U;vt++){const Ot=_+vt+it*at,qt=_+vt+it*(at+1),Q=_+(vt+1)+it*(at+1),rt=_+(vt+1)+it*at;u.push(Ot,qt,rt),u.push(qt,Q,rt),W+=6}h.addGroup(v,W,C),v+=W,_+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xs(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const r=s[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Mn(s){const t={};for(let e=0;e<s.length;e++){const i=Xs(s[e]);for(const r in i)t[r]=i[r]}return t}function Fm(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function yd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}const zm={clone:Xs,merge:Mn};var Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oi extends Fi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const c=this.uniforms[r].value;c&&c.isTexture?e.uniforms[r]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[r]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[r]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[r]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[r]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[r]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[r]={type:"m4",value:c.toArray()}:e.uniforms[r]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Md extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new B,Zh=new Et,qh=new Et;class Cn extends Md{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,qh),e.subVectors(qh,Zh)}setViewOffset(t,e,i,r,a,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Pr*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,a=-.5*r;const c=this.view;if(this.view!==null&&this.view.enabled){const u=c.fullWidth,d=c.fullHeight;a+=c.offsetX*r/u,e-=c.offsetY*i/d,r*=c.width/u,i*=c.height/d}const h=this.filmOffset;h!==0&&(a+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ts=-90,As=1;class Hm extends tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Cn(Ts,As,t,e);r.layers=this.layers,this.add(r);const a=new Cn(Ts,As,t,e);a.layers=this.layers,this.add(a);const c=new Cn(Ts,As,t,e);c.layers=this.layers,this.add(c);const h=new Cn(Ts,As,t,e);h.layers=this.layers,this.add(h);const u=new Cn(Ts,As,t,e);u.layers=this.layers,this.add(u);const d=new Cn(Ts,As,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,a,c,h,u]=e;for(const d of e)this.remove(d);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,c,h,u,d,p]=this.children,m=t.getRenderTarget(),_=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;const w=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,a),t.setRenderTarget(i,1,r),t.render(e,c),t.setRenderTarget(i,2,r),t.render(e,h),t.setRenderTarget(i,3,r),t.render(e,u),t.setRenderTarget(i,4,r),t.render(e,d),i.texture.generateMipmaps=w,t.setRenderTarget(i,5,r),t.render(e,p),t.setRenderTarget(m,_,v),t.xr.enabled=M,i.texture.needsPMREMUpdate=!0}}class Sd extends _n{constructor(t,e,i,r,a,c,h,u,d,p){t=t!==void 0?t:[],e=e!==void 0?e:Hs,super(t,e,i,r,a,c,h,u,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gm extends rs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Sd(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gt(5,5,5),a=new Oi({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:Ni});a.uniforms.tEquirect.value=e;const c=new O(r,a),h=e.minFilter;return e.minFilter===ns&&(e.minFilter=ni),new Hm(1,10,this).update(t,c),e.minFilter=h,c.geometry.dispose(),c.material.dispose(),this}clear(t,e,i,r){const a=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,i,r);t.setRenderTarget(a)}}const Ya=new B,Vm=new B,Wm=new he;class Ki{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Ya.subVectors(i,e).cross(Vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ya),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Wm.getNormalMatrix(t),r=this.coplanarPoint(Ya).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new js,wo=new B;class pl{constructor(t=new Ki,e=new Ki,i=new Ki,r=new Ki,a=new Ki,c=new Ki){this.planes=[t,e,i,r,a,c]}set(t,e,i,r,a,c){const h=this.planes;return h[0].copy(t),h[1].copy(e),h[2].copy(i),h[3].copy(r),h[4].copy(a),h[5].copy(c),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi){const i=this.planes,r=t.elements,a=r[0],c=r[1],h=r[2],u=r[3],d=r[4],p=r[5],m=r[6],_=r[7],v=r[8],M=r[9],w=r[10],x=r[11],g=r[12],T=r[13],P=r[14],E=r[15];if(i[0].setComponents(u-a,_-d,x-v,E-g).normalize(),i[1].setComponents(u+a,_+d,x+v,E+g).normalize(),i[2].setComponents(u+c,_+p,x+M,E+T).normalize(),i[3].setComponents(u-c,_-p,x-M,E-T).normalize(),i[4].setComponents(u-h,_-m,x-w,E-P).normalize(),e===vi)i[5].setComponents(u+h,_+m,x+w,E+P).normalize();else if(e===Bo)i[5].setComponents(h,m,w,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(wo.x=r.normal.x>0?t.max.x:t.min.x,wo.y=r.normal.y>0?t.max.y:t.min.y,wo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function wd(){let s=null,t=!1,e=null,i=null;function r(a,c){e(a,c),i=s.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(r),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Xm(s){const t=new WeakMap;function e(h,u){const d=h.array,p=h.usage,m=d.byteLength,_=s.createBuffer();s.bindBuffer(u,_),s.bufferData(u,d,p),h.onUploadCallback();let v;if(d instanceof Float32Array)v=s.FLOAT;else if(d instanceof Uint16Array)h.isFloat16BufferAttribute?v=s.HALF_FLOAT:v=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=s.SHORT;else if(d instanceof Uint32Array)v=s.UNSIGNED_INT;else if(d instanceof Int32Array)v=s.INT;else if(d instanceof Int8Array)v=s.BYTE;else if(d instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function i(h,u,d){const p=u.array,m=u.updateRanges;if(s.bindBuffer(d,h),m.length===0)s.bufferSubData(d,0,p);else{m.sort((v,M)=>v.start-M.start);let _=0;for(let v=1;v<m.length;v++){const M=m[_],w=m[v];w.start<=M.start+M.count+1?M.count=Math.max(M.count,w.start+w.count-M.start):(++_,m[_]=w)}m.length=_+1;for(let v=0,M=m.length;v<M;v++){const w=m[v];s.bufferSubData(d,w.start*p.BYTES_PER_ELEMENT,p,w.start,w.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);const u=t.get(h);u&&(s.deleteBuffer(u.buffer),t.delete(h))}function c(h,u){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const p=t.get(h);(!p||p.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const d=t.get(h);if(d===void 0)t.set(h,e(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,h,u),d.version=h.version}}return{get:r,remove:a,update:c}}class ze extends Xe{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const a=t/2,c=e/2,h=Math.floor(i),u=Math.floor(r),d=h+1,p=u+1,m=t/h,_=e/u,v=[],M=[],w=[],x=[];for(let g=0;g<p;g++){const T=g*_-c;for(let P=0;P<d;P++){const E=P*m-a;M.push(E,-T,0),w.push(0,0,1),x.push(P/h),x.push(1-g/u)}}for(let g=0;g<u;g++)for(let T=0;T<h;T++){const P=T+d*g,E=T+d*(g+1),k=T+1+d*(g+1),N=T+1+d*g;v.push(P,E,N),v.push(E,k,N)}this.setIndex(v),this.setAttribute("position",new ge(M,3)),this.setAttribute("normal",new ge(w,3)),this.setAttribute("uv",new ge(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.width,t.height,t.widthSegments,t.heightSegments)}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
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
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t_=`#ifdef USE_BATCHING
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
#endif`,e_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r_=`#ifdef USE_IRIDESCENCE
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
#endif`,o_=`#ifdef USE_BUMPMAP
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,m_=`#define PI 3.141592653589793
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
} // validated`,__=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,g_=`vec3 transformedNormal = objectNormal;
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
#endif`,v_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S_="gl_FragColor = linearToOutputTexel( gl_FragColor );",w_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D_=`#ifdef USE_GRADIENTMAP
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
}`,N_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F_=`uniform bool receiveShadow;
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
#endif`,z_=`#ifdef USE_ENVMAP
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
#endif`,B_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V_=`PhysicalMaterial material;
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
#endif`,W_=`struct PhysicalMaterial {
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
}`,X_=`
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
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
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
#endif`,q_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e0=`#if defined( USE_POINTS_UV )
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
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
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
#endif`,c0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p0=`#ifdef USE_NORMALMAP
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
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R0=`float getShadowMask() {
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
}`,L0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,U0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`#include <common>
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
}`,$0=`#if DEPTH_PACKING == 3200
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
}`,Q0=`#define DISTANCE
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
}`,tg=`#define DISTANCE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,cg=`#define LAMBERT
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
}`,lg=`#define MATCAP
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
}`,hg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,dg=`#define NORMAL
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
}`,fg=`#define PHONG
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
}`,pg=`#define PHONG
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
}`,mg=`#define STANDARD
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
}`,_g=`#define STANDARD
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
}`,gg=`#define TOON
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
}`,vg=`#define TOON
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
}`,xg=`uniform float size;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,Sg=`uniform vec3 color;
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
}`,wg=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Zm,alphahash_pars_fragment:qm,alphamap_fragment:Ym,alphamap_pars_fragment:jm,alphatest_fragment:Jm,alphatest_pars_fragment:Km,aomap_fragment:$m,aomap_pars_fragment:Qm,batching_pars_vertex:t_,batching_vertex:e_,begin_vertex:n_,beginnormal_vertex:i_,bsdfs:s_,iridescence_fragment:r_,bumpmap_pars_fragment:o_,clipping_planes_fragment:a_,clipping_planes_pars_fragment:c_,clipping_planes_pars_vertex:l_,clipping_planes_vertex:h_,color_fragment:u_,color_pars_fragment:d_,color_pars_vertex:f_,color_vertex:p_,common:m_,cube_uv_reflection_fragment:__,defaultnormal_vertex:g_,displacementmap_pars_vertex:v_,displacementmap_vertex:x_,emissivemap_fragment:y_,emissivemap_pars_fragment:M_,colorspace_fragment:S_,colorspace_pars_fragment:w_,envmap_fragment:E_,envmap_common_pars_fragment:b_,envmap_pars_fragment:T_,envmap_pars_vertex:A_,envmap_physical_pars_fragment:z_,envmap_vertex:P_,fog_vertex:C_,fog_pars_vertex:R_,fog_fragment:L_,fog_pars_fragment:I_,gradientmap_pars_fragment:D_,lightmap_pars_fragment:N_,lights_lambert_fragment:U_,lights_lambert_pars_fragment:O_,lights_pars_begin:F_,lights_toon_fragment:B_,lights_toon_pars_fragment:k_,lights_phong_fragment:H_,lights_phong_pars_fragment:G_,lights_physical_fragment:V_,lights_physical_pars_fragment:W_,lights_fragment_begin:X_,lights_fragment_maps:Z_,lights_fragment_end:q_,logdepthbuf_fragment:Y_,logdepthbuf_pars_fragment:j_,logdepthbuf_pars_vertex:J_,logdepthbuf_vertex:K_,map_fragment:$_,map_pars_fragment:Q_,map_particle_fragment:t0,map_particle_pars_fragment:e0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:i0,morphinstance_vertex:s0,morphcolor_vertex:r0,morphnormal_vertex:o0,morphtarget_pars_vertex:a0,morphtarget_vertex:c0,normal_fragment_begin:l0,normal_fragment_maps:h0,normal_pars_fragment:u0,normal_pars_vertex:d0,normal_vertex:f0,normalmap_pars_fragment:p0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:v0,opaque_fragment:x0,packing:y0,premultiplied_alpha_fragment:M0,project_vertex:S0,dithering_fragment:w0,dithering_pars_fragment:E0,roughnessmap_fragment:b0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:P0,shadowmap_vertex:C0,shadowmask_pars_fragment:R0,skinbase_vertex:L0,skinning_pars_vertex:I0,skinning_vertex:D0,skinnormal_vertex:N0,specularmap_fragment:U0,specularmap_pars_fragment:O0,tonemapping_fragment:F0,tonemapping_pars_fragment:z0,transmission_fragment:B0,transmission_pars_fragment:k0,uv_pars_fragment:H0,uv_pars_vertex:G0,uv_vertex:V0,worldpos_vertex:W0,background_vert:X0,background_frag:Z0,backgroundCube_vert:q0,backgroundCube_frag:Y0,cube_vert:j0,cube_frag:J0,depth_vert:K0,depth_frag:$0,distanceRGBA_vert:Q0,distanceRGBA_frag:tg,equirect_vert:eg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:og,meshlambert_vert:ag,meshlambert_frag:cg,meshmatcap_vert:lg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:dg,meshphong_vert:fg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:_g,meshtoon_vert:gg,meshtoon_frag:vg,points_vert:xg,points_frag:yg,shadow_vert:Mg,shadow_frag:Sg,sprite_vert:wg,sprite_frag:Eg},wt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ei={basic:{uniforms:Mn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Mn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new oe(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Mn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Mn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Mn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new oe(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Mn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Mn([wt.points,wt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Mn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Mn([wt.common,wt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Mn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Mn([wt.sprite,wt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:Mn([wt.common,wt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:Mn([wt.lights,wt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ei.physical={uniforms:Mn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const Eo={r:0,b:0,g:0},Yi=new jn,bg=new De;function Tg(s,t,e,i,r,a,c){const h=new oe(0);let u=a===!0?0:1,d,p,m=null,_=0,v=null;function M(T){let P=T.isScene===!0?T.background:null;return P&&P.isTexture&&(P=(T.backgroundBlurriness>0?e:t).get(P)),P}function w(T){let P=!1;const E=M(T);E===null?g(h,u):E&&E.isColor&&(g(E,1),P=!0);const k=s.xr.getEnvironmentBlendMode();k==="additive"?i.buffers.color.setClear(0,0,0,1,c):k==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(s.autoClear||P)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(T,P){const E=M(P);E&&(E.isCubeTexture||E.mapping===jo)?(p===void 0&&(p=new O(new Gt(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:Xs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(k,N,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),Yi.copy(P.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),p.material.uniforms.envMap.value=E,p.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(bg.makeRotationFromEuler(Yi)),p.material.toneMapped=Se.getTransfer(E.colorSpace)!==Re,(m!==E||_!==E.version||v!==s.toneMapping)&&(p.material.needsUpdate=!0,m=E,_=E.version,v=s.toneMapping),p.layers.enableAll(),T.unshift(p,p.geometry,p.material,0,0,null)):E&&E.isTexture&&(d===void 0&&(d=new O(new ze(2,2),new Oi({name:"BackgroundMaterial",uniforms:Xs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=E,d.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,d.material.toneMapped=Se.getTransfer(E.colorSpace)!==Re,E.matrixAutoUpdate===!0&&E.updateMatrix(),d.material.uniforms.uvTransform.value.copy(E.matrix),(m!==E||_!==E.version||v!==s.toneMapping)&&(d.material.needsUpdate=!0,m=E,_=E.version,v=s.toneMapping),d.layers.enableAll(),T.unshift(d,d.geometry,d.material,0,0,null))}function g(T,P){T.getRGB(Eo,yd(s)),i.buffers.color.setClear(Eo.r,Eo.g,Eo.b,P,c)}return{getClearColor:function(){return h},setClearColor:function(T,P=1){h.set(T),u=P,g(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(T){u=T,g(h,u)},render:w,addToRenderList:x}}function Ag(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=_(null);let a=r,c=!1;function h(S,I,H,Y,et){let it=!1;const tt=m(Y,H,I);a!==tt&&(a=tt,d(a.object)),it=v(S,Y,H,et),it&&M(S,Y,H,et),et!==null&&t.update(et,s.ELEMENT_ARRAY_BUFFER),(it||c)&&(c=!1,E(S,I,H,Y),et!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function u(){return s.createVertexArray()}function d(S){return s.bindVertexArray(S)}function p(S){return s.deleteVertexArray(S)}function m(S,I,H){const Y=H.wireframe===!0;let et=i[S.id];et===void 0&&(et={},i[S.id]=et);let it=et[I.id];it===void 0&&(it={},et[I.id]=it);let tt=it[Y];return tt===void 0&&(tt=_(u()),it[Y]=tt),tt}function _(S){const I=[],H=[],Y=[];for(let et=0;et<e;et++)I[et]=0,H[et]=0,Y[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:Y,object:S,attributes:{},index:null}}function v(S,I,H,Y){const et=a.attributes,it=I.attributes;let tt=0;const st=H.getAttributes();for(const W in st)if(st[W].location>=0){const at=et[W];let vt=it[W];if(vt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),at===void 0||at.attribute!==vt||vt&&at.data!==vt.data)return!0;tt++}return a.attributesNum!==tt||a.index!==Y}function M(S,I,H,Y){const et={},it=I.attributes;let tt=0;const st=H.getAttributes();for(const W in st)if(st[W].location>=0){let at=it[W];at===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(at=S.instanceColor));const vt={};vt.attribute=at,at&&at.data&&(vt.data=at.data),et[W]=vt,tt++}a.attributes=et,a.attributesNum=tt,a.index=Y}function w(){const S=a.newAttributes;for(let I=0,H=S.length;I<H;I++)S[I]=0}function x(S){g(S,0)}function g(S,I){const H=a.newAttributes,Y=a.enabledAttributes,et=a.attributeDivisors;H[S]=1,Y[S]===0&&(s.enableVertexAttribArray(S),Y[S]=1),et[S]!==I&&(s.vertexAttribDivisor(S,I),et[S]=I)}function T(){const S=a.newAttributes,I=a.enabledAttributes;for(let H=0,Y=I.length;H<Y;H++)I[H]!==S[H]&&(s.disableVertexAttribArray(H),I[H]=0)}function P(S,I,H,Y,et,it,tt){tt===!0?s.vertexAttribIPointer(S,I,H,et,it):s.vertexAttribPointer(S,I,H,Y,et,it)}function E(S,I,H,Y){w();const et=Y.attributes,it=H.getAttributes(),tt=I.defaultAttributeValues;for(const st in it){const W=it[st];if(W.location>=0){let xt=et[st];if(xt===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(xt=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(xt=S.instanceColor)),xt!==void 0){const at=xt.normalized,vt=xt.itemSize,Ot=t.get(xt);if(Ot===void 0)continue;const qt=Ot.buffer,Q=Ot.type,rt=Ot.bytesPerElement,ft=Q===s.INT||Q===s.UNSIGNED_INT||xt.gpuType===ol;if(xt.isInterleavedBufferAttribute){const mt=xt.data,Ft=mt.stride,Xt=xt.offset;if(mt.isInstancedInterleavedBuffer){for(let $t=0;$t<W.locationSize;$t++)g(W.location+$t,mt.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let $t=0;$t<W.locationSize;$t++)x(W.location+$t);s.bindBuffer(s.ARRAY_BUFFER,qt);for(let $t=0;$t<W.locationSize;$t++)P(W.location+$t,vt/W.locationSize,Q,at,Ft*rt,(Xt+vt/W.locationSize*$t)*rt,ft)}else{if(xt.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)g(W.location+mt,xt.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let mt=0;mt<W.locationSize;mt++)x(W.location+mt);s.bindBuffer(s.ARRAY_BUFFER,qt);for(let mt=0;mt<W.locationSize;mt++)P(W.location+mt,vt/W.locationSize,Q,at,vt*rt,vt/W.locationSize*mt*rt,ft)}}else if(tt!==void 0){const at=tt[st];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv(W.location,at);break;case 3:s.vertexAttrib3fv(W.location,at);break;case 4:s.vertexAttrib4fv(W.location,at);break;default:s.vertexAttrib1fv(W.location,at)}}}}T()}function k(){z();for(const S in i){const I=i[S];for(const H in I){const Y=I[H];for(const et in Y)p(Y[et].object),delete Y[et];delete I[H]}delete i[S]}}function N(S){if(i[S.id]===void 0)return;const I=i[S.id];for(const H in I){const Y=I[H];for(const et in Y)p(Y[et].object),delete Y[et];delete I[H]}delete i[S.id]}function U(S){for(const I in i){const H=i[I];if(H[S.id]===void 0)continue;const Y=H[S.id];for(const et in Y)p(Y[et].object),delete Y[et];delete H[S.id]}}function z(){C(),c=!0,a!==r&&(a=r,d(a.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:h,reset:z,resetDefaultState:C,dispose:k,releaseStatesOfGeometry:N,releaseStatesOfProgram:U,initAttributes:w,enableAttribute:x,disableUnusedAttributes:T}}function Pg(s,t,e){let i;function r(d){i=d}function a(d,p){s.drawArrays(i,d,p),e.update(p,i,1)}function c(d,p,m){m!==0&&(s.drawArraysInstanced(i,d,p,m),e.update(p,i,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,p,0,m);let v=0;for(let M=0;M<m;M++)v+=p[M];e.update(v,i,1)}function u(d,p,m,_){if(m===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let M=0;M<d.length;M++)c(d[M],p[M],_[M]);else{v.multiDrawArraysInstancedWEBGL(i,d,0,p,0,_,0,m);let M=0;for(let w=0;w<m;w++)M+=p[w]*_[w];e.update(M,i,1)}}this.setMode=r,this.render=a,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Cg(s,t,e,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");r=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function c(U){return!(U!==Yn&&i.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(U){const z=U===kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Mi&&i.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==ii&&!z)}function u(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const p=u(d);p!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);const m=e.logarithmicDepthBuffer===!0,_=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),v=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),P=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),k=M>0,N=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:m,reverseDepthBuffer:_,maxTextures:v,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:T,maxVaryings:P,maxFragmentUniforms:E,vertexTextures:k,maxSamples:N}}function Rg(s){const t=this;let e=null,i=0,r=!1,a=!1;const c=new Ki,h=new he,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){const v=m.length!==0||_||i!==0||r;return r=_,i=m.length,v},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,_){e=p(m,_,0)},this.setState=function(m,_,v){const M=m.clippingPlanes,w=m.clipIntersection,x=m.clipShadows,g=s.get(m);if(!r||M===null||M.length===0||a&&!x)a?p(null):d();else{const T=a?0:i,P=T*4;let E=g.clippingState||null;u.value=E,E=p(M,_,P,v);for(let k=0;k!==P;++k)E[k]=e[k];g.clippingState=E,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=T}};function d(){u.value!==e&&(u.value=e,u.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(m,_,v,M){const w=m!==null?m.length:0;let x=null;if(w!==0){if(x=u.value,M!==!0||x===null){const g=v+w*4,T=_.matrixWorldInverse;h.getNormalMatrix(T),(x===null||x.length<g)&&(x=new Float32Array(g));for(let P=0,E=v;P!==w;++P,E+=4)c.copy(m[P]).applyMatrix4(T,h),c.normal.toArray(x,E),x[E+3]=c.constant}u.value=x,u.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,x}}function Lg(s){let t=new WeakMap;function e(c,h){return h===vc?c.mapping=Hs:h===xc&&(c.mapping=Gs),c}function i(c){if(c&&c.isTexture){const h=c.mapping;if(h===vc||h===xc)if(t.has(c)){const u=t.get(c).texture;return e(u,c.mapping)}else{const u=c.image;if(u&&u.height>0){const d=new Gm(u.height);return d.fromEquirectangularTexture(s,c),t.set(c,d),c.addEventListener("dispose",r),e(d.texture,c.mapping)}else return null}}return c}function r(c){const h=c.target;h.removeEventListener("dispose",r);const u=t.get(h);u!==void 0&&(t.delete(h),u.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}class Ed extends Md{constructor(t=-1,e=1,i=1,r=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-t,c=i+t,h=r+e,u=r-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,c=a+d*this.view.width,h-=p*this.view.offsetY,u=h-p*this.view.height}this.projectionMatrix.makeOrthographic(a,c,h,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ds=4,Yh=[.125,.215,.35,.446,.526,.582],ts=20,ja=new Ed,jh=new oe;let Ja=null,Ka=0,$a=0,Qa=!1;const $i=(1+Math.sqrt(5))/2,Ps=1/$i,Jh=[new B(-$i,Ps,0),new B($i,Ps,0),new B(-Ps,0,$i),new B(Ps,0,$i),new B(0,$i,-Ps),new B(0,$i,Ps),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class Kh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){Ja=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,r,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ja,Ka,$a),this._renderer.xr.enabled=Qa,t.scissorTest=!1,bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ja=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:kr,format:Yn,colorSpace:Zs,depthBuffer:!1},r=$h(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$h(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ig(a)),this._blurMaterial=Dg(a,t,e)}return r}_compileMaterial(t){const e=new O(this._lodPlanes[0],t);this._renderer.compile(e,ja)}_sceneToCubeUV(t,e,i,r){const h=new Cn(90,1,e,i),u=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],p=this._renderer,m=p.autoClear,_=p.toneMapping;p.getClearColor(jh),p.toneMapping=xi,p.autoClear=!1;const v=new le({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),M=new O(new Gt,v);let w=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,w=!0):(v.color.copy(jh),w=!0);for(let g=0;g<6;g++){const T=g%3;T===0?(h.up.set(0,u[g],0),h.lookAt(d[g],0,0)):T===1?(h.up.set(0,0,u[g]),h.lookAt(0,d[g],0)):(h.up.set(0,u[g],0),h.lookAt(0,0,d[g]));const P=this._cubeSize;bo(r,T*P,g>2?P:0,P,P),p.setRenderTarget(r),w&&p.render(M,h),p.render(t,h)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=_,p.autoClear=m,t.background=x}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Hs||t.mapping===Gs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qh());const a=r?this._cubemapMaterial:this._equirectMaterial,c=new O(this._lodPlanes[0],a),h=a.uniforms;h.envMap.value=t;const u=this._cubeSize;bo(e,0,0,3*u,2*u),i.setRenderTarget(e),i.render(c,ja)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const c=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),h=Jh[(r-a-1)%Jh.length];this._blur(t,a-1,a,c,h)}e.autoClear=i}_blur(t,e,i,r,a){const c=this._pingPongRenderTarget;this._halfBlur(t,c,e,i,r,"latitudinal",a),this._halfBlur(c,t,i,i,r,"longitudinal",a)}_halfBlur(t,e,i,r,a,c,h){const u=this._renderer,d=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,m=new O(this._lodPlanes[r],d),_=d.uniforms,v=this._sizeLods[i]-1,M=isFinite(a)?Math.PI/(2*v):2*Math.PI/(2*ts-1),w=a/M,x=isFinite(a)?1+Math.floor(p*w):ts;x>ts&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ts}`);const g=[];let T=0;for(let U=0;U<ts;++U){const z=U/w,C=Math.exp(-z*z/2);g.push(C),U===0?T+=C:U<x&&(T+=2*C)}for(let U=0;U<g.length;U++)g[U]=g[U]/T;_.envMap.value=t.texture,_.samples.value=x,_.weights.value=g,_.latitudinal.value=c==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:P}=this;_.dTheta.value=M,_.mipInt.value=P-i;const E=this._sizeLods[r],k=3*E*(r>P-Ds?r-P+Ds:0),N=4*(this._cubeSize-E);bo(e,k,N,3*E,2*E),u.setRenderTarget(e),u.render(m,ja)}}function Ig(s){const t=[],e=[],i=[];let r=s;const a=s-Ds+1+Yh.length;for(let c=0;c<a;c++){const h=Math.pow(2,r);e.push(h);let u=1/h;c>s-Ds?u=Yh[c-s+Ds-1]:c===0&&(u=0),i.push(u);const d=1/(h-2),p=-d,m=1+d,_=[p,p,m,p,m,m,p,p,m,m,p,m],v=6,M=6,w=3,x=2,g=1,T=new Float32Array(w*M*v),P=new Float32Array(x*M*v),E=new Float32Array(g*M*v);for(let N=0;N<v;N++){const U=N%3*2/3-1,z=N>2?0:-1,C=[U,z,0,U+2/3,z,0,U+2/3,z+1,0,U,z,0,U+2/3,z+1,0,U,z+1,0];T.set(C,w*M*N),P.set(_,x*M*N);const S=[N,N,N,N,N,N];E.set(S,g*M*N)}const k=new Xe;k.setAttribute("position",new Fn(T,w)),k.setAttribute("uv",new Fn(P,x)),k.setAttribute("faceIndex",new Fn(E,g)),t.push(k),r>Ds&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function $h(s,t,e){const i=new rs(s,t,e);return i.texture.mapping=jo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bo(s,t,e,i,r){s.viewport.set(t,e,i,r),s.scissor.set(t,e,i,r)}function Dg(s,t,e){const i=new Float32Array(ts),r=new B(0,1,0);return new Oi({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ml(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Qh(){return new Oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function tu(){return new Oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function ml(){return`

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
	`}function Ng(s){let t=new WeakMap,e=null;function i(h){if(h&&h.isTexture){const u=h.mapping,d=u===vc||u===xc,p=u===Hs||u===Gs;if(d||p){let m=t.get(h);const _=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return e===null&&(e=new Kh(s)),m=d?e.fromEquirectangular(h,m):e.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const v=h.image;return d&&v&&v.height>0||p&&v&&r(v)?(e===null&&(e=new Kh(s)),m=d?e.fromEquirectangular(h):e.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",a),m.texture):null}}}return h}function r(h){let u=0;const d=6;for(let p=0;p<d;p++)h[p]!==void 0&&u++;return u===d}function a(h){const u=h.target;u.removeEventListener("dispose",a);const d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function c(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:c}}function Ug(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&Er("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Og(s,t,e,i){const r={},a=new WeakMap;function c(m){const _=m.target;_.index!==null&&t.remove(_.index);for(const M in _.attributes)t.remove(_.attributes[M]);for(const M in _.morphAttributes){const w=_.morphAttributes[M];for(let x=0,g=w.length;x<g;x++)t.remove(w[x])}_.removeEventListener("dispose",c),delete r[_.id];const v=a.get(_);v&&(t.remove(v),a.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function h(m,_){return r[_.id]===!0||(_.addEventListener("dispose",c),r[_.id]=!0,e.memory.geometries++),_}function u(m){const _=m.attributes;for(const M in _)t.update(_[M],s.ARRAY_BUFFER);const v=m.morphAttributes;for(const M in v){const w=v[M];for(let x=0,g=w.length;x<g;x++)t.update(w[x],s.ARRAY_BUFFER)}}function d(m){const _=[],v=m.index,M=m.attributes.position;let w=0;if(v!==null){const T=v.array;w=v.version;for(let P=0,E=T.length;P<E;P+=3){const k=T[P+0],N=T[P+1],U=T[P+2];_.push(k,N,N,U,U,k)}}else if(M!==void 0){const T=M.array;w=M.version;for(let P=0,E=T.length/3-1;P<E;P+=3){const k=P+0,N=P+1,U=P+2;_.push(k,N,N,U,U,k)}}else return;const x=new(dd(_)?xd:vd)(_,1);x.version=w;const g=a.get(m);g&&t.remove(g),a.set(m,x)}function p(m){const _=a.get(m);if(_){const v=m.index;v!==null&&_.version<v.version&&d(m)}else d(m);return a.get(m)}return{get:h,update:u,getWireframeAttribute:p}}function Fg(s,t,e){let i;function r(_){i=_}let a,c;function h(_){a=_.type,c=_.bytesPerElement}function u(_,v){s.drawElements(i,v,a,_*c),e.update(v,i,1)}function d(_,v,M){M!==0&&(s.drawElementsInstanced(i,v,a,_*c,M),e.update(v,i,M))}function p(_,v,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,a,_,0,M);let x=0;for(let g=0;g<M;g++)x+=v[g];e.update(x,i,1)}function m(_,v,M,w){if(M===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<_.length;g++)d(_[g]/c,v[g],w[g]);else{x.multiDrawElementsInstancedWEBGL(i,v,0,a,_,0,w,0,M);let g=0;for(let T=0;T<M;T++)g+=v[T]*w[T];e.update(g,i,1)}}this.setMode=r,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function zg(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,c,h){switch(e.calls++,c){case s.TRIANGLES:e.triangles+=h*(a/3);break;case s.LINES:e.lines+=h*(a/2);break;case s.LINE_STRIP:e.lines+=h*(a-1);break;case s.LINE_LOOP:e.lines+=h*a;break;case s.POINTS:e.points+=h*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Bg(s,t,e){const i=new WeakMap,r=new Ie;function a(c,h,u){const d=c.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=p!==void 0?p.length:0;let _=i.get(h);if(_===void 0||_.count!==m){let S=function(){z.dispose(),i.delete(h),h.removeEventListener("dispose",S)};var v=S;_!==void 0&&_.texture.dispose();const M=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,x=h.morphAttributes.color!==void 0,g=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],P=h.morphAttributes.color||[];let E=0;M===!0&&(E=1),w===!0&&(E=2),x===!0&&(E=3);let k=h.attributes.position.count*E,N=1;k>t.maxTextureSize&&(N=Math.ceil(k/t.maxTextureSize),k=t.maxTextureSize);const U=new Float32Array(k*N*4*m),z=new pd(U,k,N,m);z.type=ii,z.needsUpdate=!0;const C=E*4;for(let I=0;I<m;I++){const H=g[I],Y=T[I],et=P[I],it=k*N*4*I;for(let tt=0;tt<H.count;tt++){const st=tt*C;M===!0&&(r.fromBufferAttribute(H,tt),U[it+st+0]=r.x,U[it+st+1]=r.y,U[it+st+2]=r.z,U[it+st+3]=0),w===!0&&(r.fromBufferAttribute(Y,tt),U[it+st+4]=r.x,U[it+st+5]=r.y,U[it+st+6]=r.z,U[it+st+7]=0),x===!0&&(r.fromBufferAttribute(et,tt),U[it+st+8]=r.x,U[it+st+9]=r.y,U[it+st+10]=r.z,U[it+st+11]=et.itemSize===4?r.w:1)}}_={count:m,texture:z,size:new Et(k,N)},i.set(h,_),h.addEventListener("dispose",S)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",c.morphTexture,e);else{let M=0;for(let x=0;x<d.length;x++)M+=d[x];const w=h.morphTargetsRelative?1:1-M;u.getUniforms().setValue(s,"morphTargetBaseInfluence",w),u.getUniforms().setValue(s,"morphTargetInfluences",d)}u.getUniforms().setValue(s,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:a}}function kg(s,t,e,i){let r=new WeakMap;function a(u){const d=i.render.frame,p=u.geometry,m=t.get(u,p);if(r.get(m)!==d&&(t.update(m),r.set(m,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==d&&(e.update(u.instanceMatrix,s.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,s.ARRAY_BUFFER),r.set(u,d))),u.isSkinnedMesh){const _=u.skeleton;r.get(_)!==d&&(_.update(),r.set(_,d))}return m}function c(){r=new WeakMap}function h(u){const d=u.target;d.removeEventListener("dispose",h),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:c}}class bd extends _n{constructor(t,e,i,r,a,c,h,u,d,p=Fs){if(p!==Fs&&p!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&p===Fs&&(i=ss),i===void 0&&p===Ws&&(i=Vs),super(null,r,a,c,h,u,p,i,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=h!==void 0?h:En,this.minFilter=u!==void 0?u:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Td=new _n,eu=new bd(1,1),Ad=new pd,Pd=new Tm,Cd=new Sd,nu=[],iu=[],su=new Float32Array(16),ru=new Float32Array(9),ou=new Float32Array(4);function Js(s,t,e){const i=s[0];if(i<=0||i>0)return s;const r=t*e;let a=nu[r];if(a===void 0&&(a=new Float32Array(r),nu[r]=a),t!==0){i.toArray(a,0);for(let c=1,h=0;c!==t;++c)h+=e,s[c].toArray(a,h)}return a}function en(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function nn(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function $o(s,t){let e=iu[t];e===void 0&&(e=new Int32Array(t),iu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Hg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Gg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2fv(this.addr,t),nn(e,t)}}function Vg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;s.uniform3fv(this.addr,t),nn(e,t)}}function Wg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4fv(this.addr,t),nn(e,t)}}function Xg(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;ou.set(i),s.uniformMatrix2fv(this.addr,!1,ou),nn(e,i)}}function Zg(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;ru.set(i),s.uniformMatrix3fv(this.addr,!1,ru),nn(e,i)}}function qg(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;su.set(i),s.uniformMatrix4fv(this.addr,!1,su),nn(e,i)}}function Yg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function jg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2iv(this.addr,t),nn(e,t)}}function Jg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;s.uniform3iv(this.addr,t),nn(e,t)}}function Kg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4iv(this.addr,t),nn(e,t)}}function $g(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Qg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2uiv(this.addr,t),nn(e,t)}}function tv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;s.uniform3uiv(this.addr,t),nn(e,t)}}function ev(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4uiv(this.addr,t),nn(e,t)}}function nv(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let a;this.type===s.SAMPLER_2D_SHADOW?(eu.compareFunction=ud,a=eu):a=Td,e.setTexture2D(t||a,r)}function iv(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Pd,r)}function sv(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Cd,r)}function rv(s,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Ad,r)}function ov(s){switch(s){case 5126:return Hg;case 35664:return Gg;case 35665:return Vg;case 35666:return Wg;case 35674:return Xg;case 35675:return Zg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return jg;case 35668:case 35672:return Jg;case 35669:case 35673:return Kg;case 5125:return $g;case 36294:return Qg;case 36295:return tv;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}function av(s,t){s.uniform1fv(this.addr,t)}function cv(s,t){const e=Js(t,this.size,2);s.uniform2fv(this.addr,e)}function lv(s,t){const e=Js(t,this.size,3);s.uniform3fv(this.addr,e)}function hv(s,t){const e=Js(t,this.size,4);s.uniform4fv(this.addr,e)}function uv(s,t){const e=Js(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function dv(s,t){const e=Js(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function fv(s,t){const e=Js(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function pv(s,t){s.uniform1iv(this.addr,t)}function mv(s,t){s.uniform2iv(this.addr,t)}function _v(s,t){s.uniform3iv(this.addr,t)}function gv(s,t){s.uniform4iv(this.addr,t)}function vv(s,t){s.uniform1uiv(this.addr,t)}function xv(s,t){s.uniform2uiv(this.addr,t)}function yv(s,t){s.uniform3uiv(this.addr,t)}function Mv(s,t){s.uniform4uiv(this.addr,t)}function Sv(s,t,e){const i=this.cache,r=t.length,a=$o(e,r);en(i,a)||(s.uniform1iv(this.addr,a),nn(i,a));for(let c=0;c!==r;++c)e.setTexture2D(t[c]||Td,a[c])}function wv(s,t,e){const i=this.cache,r=t.length,a=$o(e,r);en(i,a)||(s.uniform1iv(this.addr,a),nn(i,a));for(let c=0;c!==r;++c)e.setTexture3D(t[c]||Pd,a[c])}function Ev(s,t,e){const i=this.cache,r=t.length,a=$o(e,r);en(i,a)||(s.uniform1iv(this.addr,a),nn(i,a));for(let c=0;c!==r;++c)e.setTextureCube(t[c]||Cd,a[c])}function bv(s,t,e){const i=this.cache,r=t.length,a=$o(e,r);en(i,a)||(s.uniform1iv(this.addr,a),nn(i,a));for(let c=0;c!==r;++c)e.setTexture2DArray(t[c]||Ad,a[c])}function Tv(s){switch(s){case 5126:return av;case 35664:return cv;case 35665:return lv;case 35666:return hv;case 35674:return uv;case 35675:return dv;case 35676:return fv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return _v;case 35669:case 35673:return gv;case 5125:return vv;case 36294:return xv;case 36295:return yv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return bv}}class Av{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ov(e.type)}}class Pv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tv(e.type)}}class Cv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let a=0,c=r.length;a!==c;++a){const h=r[a];h.setValue(t,e[h.id],i)}}}const tc=/(\w+)(\])?(\[|\.)?/g;function au(s,t){s.seq.push(t),s.map[t.id]=t}function Rv(s,t,e){const i=s.name,r=i.length;for(tc.lastIndex=0;;){const a=tc.exec(i),c=tc.lastIndex;let h=a[1];const u=a[2]==="]",d=a[3];if(u&&(h=h|0),d===void 0||d==="["&&c+2===r){au(e,d===void 0?new Av(h,s,t):new Pv(h,s,t));break}else{let m=e.map[h];m===void 0&&(m=new Cv(h),au(e,m)),e=m}}}class Fo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),c=t.getUniformLocation(e,a.name);Rv(a,c,this)}}setValue(t,e,i,r){const a=this.map[e];a!==void 0&&a.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let a=0,c=e.length;a!==c;++a){const h=e[a],u=i[h.id];u.needsUpdate!==!1&&h.setValue(t,u.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,a=t.length;r!==a;++r){const c=t[r];c.id in e&&i.push(c)}return i}}function cu(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Lv=37297;let Iv=0;function Dv(s,t){const e=s.split(`
`),i=[],r=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let c=r;c<a;c++){const h=c+1;i.push(`${h===t?">":" "} ${h}: ${e[c]}`)}return i.join(`
`)}const lu=new he;function Nv(s){Se._getMatrix(lu,Se.workingColorSpace,s);const t=`mat3( ${lu.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(s)){case Ko:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function hu(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),r=s.getShaderInfoLog(t).trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const c=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dv(s.getShaderSource(t),c)}else return r}function Uv(s,t){const e=Nv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ov(s,t){let e;switch(t){case zp:e="Linear";break;case Bp:e="Reinhard";break;case kp:e="Cineon";break;case Hp:e="ACESFilmic";break;case Vp:e="AgX";break;case Wp:e="Neutral";break;case Gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const To=new B;function Fv(){Se.getLuminanceCoefficients(To);const s=To.x.toFixed(4),t=To.y.toFixed(4),e=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function Bv(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function kv(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=s.getActiveAttrib(t,r),c=a.name;let h=1;a.type===s.FLOAT_MAT2&&(h=2),a.type===s.FLOAT_MAT3&&(h=3),a.type===s.FLOAT_MAT4&&(h=4),e[c]={type:a.type,location:s.getAttribLocation(t,c),locationSize:h}}return e}function br(s){return s!==""}function uu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function du(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(s){return s.replace(Hv,Vv)}const Gv=new Map;function Vv(s,t){let e=fe[t];if(e===void 0){const i=Gv.get(t);if(i!==void 0)e=fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return qc(e)}const Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fu(s){return s.replace(Wv,Xv)}function Xv(s,t,e,i){let r="";for(let a=parseInt(t);a<parseInt(e);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function pu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Zv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Qu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===td?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function qv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Hs:case Gs:t="ENVMAP_TYPE_CUBE";break;case jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Yv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Gs:t="ENVMAP_MODE_REFRACTION";break}return t}function jv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case rl:t="ENVMAP_BLENDING_MULTIPLY";break;case Op:t="ENVMAP_BLENDING_MIX";break;case Fp:t="ENVMAP_BLENDING_ADD";break}return t}function Jv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Kv(s,t,e,i){const r=s.getContext(),a=e.defines;let c=e.vertexShader,h=e.fragmentShader;const u=Zv(e),d=qv(e),p=Yv(e),m=jv(e),_=Jv(e),v=zv(e),M=Bv(a),w=r.createProgram();let x,g,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(br).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(br).join(`
`),g.length>0&&(g+=`
`)):(x=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),g=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?fe.tonemapping_pars_fragment:"",e.toneMapping!==xi?Ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Uv("linearToOutputTexel",e.outputColorSpace),Fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),c=qc(c),c=uu(c,e),c=du(c,e),h=qc(h),h=uu(h,e),h=du(h,e),c=fu(c),h=fu(h),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,x=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const P=T+x+c,E=T+g+h,k=cu(r,r.VERTEX_SHADER,P),N=cu(r,r.FRAGMENT_SHADER,E);r.attachShader(w,k),r.attachShader(w,N),e.index0AttributeName!==void 0?r.bindAttribLocation(w,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(w,0,"position"),r.linkProgram(w);function U(I){if(s.debug.checkShaderErrors){const H=r.getProgramInfoLog(w).trim(),Y=r.getShaderInfoLog(k).trim(),et=r.getShaderInfoLog(N).trim();let it=!0,tt=!0;if(r.getProgramParameter(w,r.LINK_STATUS)===!1)if(it=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,w,k,N);else{const st=hu(r,k,"vertex"),W=hu(r,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(w,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+st+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(Y===""||et==="")&&(tt=!1);tt&&(I.diagnostics={runnable:it,programLog:H,vertexShader:{log:Y,prefix:x},fragmentShader:{log:et,prefix:g}})}r.deleteShader(k),r.deleteShader(N),z=new Fo(r,w),C=kv(r,w)}let z;this.getUniforms=function(){return z===void 0&&U(this),z};let C;this.getAttributes=function(){return C===void 0&&U(this),C};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(w,Lv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Iv++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=k,this.fragmentShader=N,this}let $v=0;class Qv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),a=this._getShaderStage(i),c=this._getShaderCacheForMaterial(t);return c.has(r)===!1&&(c.add(r),r.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new tx(t),e.set(t,i)),i}}class tx{constructor(t){this.id=$v++,this.code=t,this.usedTimes=0}}function ex(s,t,e,i,r,a,c){const h=new _d,u=new Qv,d=new Set,p=[],m=r.logarithmicDepthBuffer,_=r.vertexTextures;let v=r.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(C){return d.add(C),C===0?"uv":`uv${C}`}function x(C,S,I,H,Y){const et=H.fog,it=Y.geometry,tt=C.isMeshStandardMaterial?H.environment:null,st=(C.isMeshStandardMaterial?e:t).get(C.envMap||tt),W=st&&st.mapping===jo?st.image.height:null,xt=M[C.type];C.precision!==null&&(v=r.getMaxPrecision(C.precision),v!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",v,"instead."));const at=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,vt=at!==void 0?at.length:0;let Ot=0;it.morphAttributes.position!==void 0&&(Ot=1),it.morphAttributes.normal!==void 0&&(Ot=2),it.morphAttributes.color!==void 0&&(Ot=3);let qt,Q,rt,ft;if(xt){const Ee=ei[xt];qt=Ee.vertexShader,Q=Ee.fragmentShader}else qt=C.vertexShader,Q=C.fragmentShader,u.update(C),rt=u.getVertexShaderID(C),ft=u.getFragmentShaderID(C);const mt=s.getRenderTarget(),Ft=s.state.buffers.depth.getReversed(),Xt=Y.isInstancedMesh===!0,$t=Y.isBatchedMesh===!0,ve=!!C.map,Qt=!!C.matcap,Me=!!st,X=!!C.aoMap,Je=!!C.lightMap,ue=!!C.bumpMap,ne=!!C.normalMap,Ht=!!C.displacementMap,we=!!C.emissiveMap,Wt=!!C.metalnessMap,D=!!C.roughnessMap,A=C.anisotropy>0,j=C.clearcoat>0,lt=C.dispersion>0,ut=C.iridescence>0,ot=C.sheen>0,Dt=C.transmission>0,Mt=A&&!!C.anisotropyMap,Pt=j&&!!C.clearcoatMap,de=j&&!!C.clearcoatNormalMap,pt=j&&!!C.clearcoatRoughnessMap,Lt=ut&&!!C.iridescenceMap,Vt=ut&&!!C.iridescenceThicknessMap,Yt=ot&&!!C.sheenColorMap,Rt=ot&&!!C.sheenRoughnessMap,ae=!!C.specularMap,jt=!!C.specularColorMap,xe=!!C.specularIntensityMap,G=Dt&&!!C.transmissionMap,St=Dt&&!!C.thicknessMap,nt=!!C.gradientMap,ht=!!C.alphaMap,At=C.alphaTest>0,bt=!!C.alphaHash,se=!!C.extensions;let He=xi;C.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(He=s.toneMapping);const sn={shaderID:xt,shaderType:C.type,shaderName:C.name,vertexShader:qt,fragmentShader:Q,defines:C.defines,customVertexShaderID:rt,customFragmentShaderID:ft,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:v,batching:$t,batchingColor:$t&&Y._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&Y.instanceColor!==null,instancingMorph:Xt&&Y.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:mt===null?s.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Zs,alphaToCoverage:!!C.alphaToCoverage,map:ve,matcap:Qt,envMap:Me,envMapMode:Me&&st.mapping,envMapCubeUVHeight:W,aoMap:X,lightMap:Je,bumpMap:ue,normalMap:ne,displacementMap:_&&Ht,emissiveMap:we,normalMapObjectSpace:ne&&C.normalMapType===Yp,normalMapTangentSpace:ne&&C.normalMapType===Jo,metalnessMap:Wt,roughnessMap:D,anisotropy:A,anisotropyMap:Mt,clearcoat:j,clearcoatMap:Pt,clearcoatNormalMap:de,clearcoatRoughnessMap:pt,dispersion:lt,iridescence:ut,iridescenceMap:Lt,iridescenceThicknessMap:Vt,sheen:ot,sheenColorMap:Yt,sheenRoughnessMap:Rt,specularMap:ae,specularColorMap:jt,specularIntensityMap:xe,transmission:Dt,transmissionMap:G,thicknessMap:St,gradientMap:nt,opaque:C.transparent===!1&&C.blending===Os&&C.alphaToCoverage===!1,alphaMap:ht,alphaTest:At,alphaHash:bt,combine:C.combine,mapUv:ve&&w(C.map.channel),aoMapUv:X&&w(C.aoMap.channel),lightMapUv:Je&&w(C.lightMap.channel),bumpMapUv:ue&&w(C.bumpMap.channel),normalMapUv:ne&&w(C.normalMap.channel),displacementMapUv:Ht&&w(C.displacementMap.channel),emissiveMapUv:we&&w(C.emissiveMap.channel),metalnessMapUv:Wt&&w(C.metalnessMap.channel),roughnessMapUv:D&&w(C.roughnessMap.channel),anisotropyMapUv:Mt&&w(C.anisotropyMap.channel),clearcoatMapUv:Pt&&w(C.clearcoatMap.channel),clearcoatNormalMapUv:de&&w(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&w(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&w(C.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&w(C.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&w(C.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&w(C.sheenRoughnessMap.channel),specularMapUv:ae&&w(C.specularMap.channel),specularColorMapUv:jt&&w(C.specularColorMap.channel),specularIntensityMapUv:xe&&w(C.specularIntensityMap.channel),transmissionMapUv:G&&w(C.transmissionMap.channel),thicknessMapUv:St&&w(C.thicknessMap.channel),alphaMapUv:ht&&w(C.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(ne||A),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!it.attributes.uv&&(ve||ht),fog:!!et,useFog:C.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Ft,skinning:Y.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:C.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:He,decodeVideoTexture:ve&&C.map.isVideoTexture===!0&&Se.getTransfer(C.map.colorSpace)===Re,decodeVideoTextureEmissive:we&&C.emissiveMap.isVideoTexture===!0&&Se.getTransfer(C.emissiveMap.colorSpace)===Re,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===ke,flipSided:C.side===wn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:se&&C.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&C.extensions.multiDraw===!0||$t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return sn.vertexUv1s=d.has(1),sn.vertexUv2s=d.has(2),sn.vertexUv3s=d.has(3),d.clear(),sn}function g(C){const S=[];if(C.shaderID?S.push(C.shaderID):(S.push(C.customVertexShaderID),S.push(C.customFragmentShaderID)),C.defines!==void 0)for(const I in C.defines)S.push(I),S.push(C.defines[I]);return C.isRawShaderMaterial===!1&&(T(S,C),P(S,C),S.push(s.outputColorSpace)),S.push(C.customProgramCacheKey),S.join()}function T(C,S){C.push(S.precision),C.push(S.outputColorSpace),C.push(S.envMapMode),C.push(S.envMapCubeUVHeight),C.push(S.mapUv),C.push(S.alphaMapUv),C.push(S.lightMapUv),C.push(S.aoMapUv),C.push(S.bumpMapUv),C.push(S.normalMapUv),C.push(S.displacementMapUv),C.push(S.emissiveMapUv),C.push(S.metalnessMapUv),C.push(S.roughnessMapUv),C.push(S.anisotropyMapUv),C.push(S.clearcoatMapUv),C.push(S.clearcoatNormalMapUv),C.push(S.clearcoatRoughnessMapUv),C.push(S.iridescenceMapUv),C.push(S.iridescenceThicknessMapUv),C.push(S.sheenColorMapUv),C.push(S.sheenRoughnessMapUv),C.push(S.specularMapUv),C.push(S.specularColorMapUv),C.push(S.specularIntensityMapUv),C.push(S.transmissionMapUv),C.push(S.thicknessMapUv),C.push(S.combine),C.push(S.fogExp2),C.push(S.sizeAttenuation),C.push(S.morphTargetsCount),C.push(S.morphAttributeCount),C.push(S.numDirLights),C.push(S.numPointLights),C.push(S.numSpotLights),C.push(S.numSpotLightMaps),C.push(S.numHemiLights),C.push(S.numRectAreaLights),C.push(S.numDirLightShadows),C.push(S.numPointLightShadows),C.push(S.numSpotLightShadows),C.push(S.numSpotLightShadowsWithMaps),C.push(S.numLightProbes),C.push(S.shadowMapType),C.push(S.toneMapping),C.push(S.numClippingPlanes),C.push(S.numClipIntersection),C.push(S.depthPacking)}function P(C,S){h.disableAll(),S.supportsVertexTextures&&h.enable(0),S.instancing&&h.enable(1),S.instancingColor&&h.enable(2),S.instancingMorph&&h.enable(3),S.matcap&&h.enable(4),S.envMap&&h.enable(5),S.normalMapObjectSpace&&h.enable(6),S.normalMapTangentSpace&&h.enable(7),S.clearcoat&&h.enable(8),S.iridescence&&h.enable(9),S.alphaTest&&h.enable(10),S.vertexColors&&h.enable(11),S.vertexAlphas&&h.enable(12),S.vertexUv1s&&h.enable(13),S.vertexUv2s&&h.enable(14),S.vertexUv3s&&h.enable(15),S.vertexTangents&&h.enable(16),S.anisotropy&&h.enable(17),S.alphaHash&&h.enable(18),S.batching&&h.enable(19),S.dispersion&&h.enable(20),S.batchingColor&&h.enable(21),C.push(h.mask),h.disableAll(),S.fog&&h.enable(0),S.useFog&&h.enable(1),S.flatShading&&h.enable(2),S.logarithmicDepthBuffer&&h.enable(3),S.reverseDepthBuffer&&h.enable(4),S.skinning&&h.enable(5),S.morphTargets&&h.enable(6),S.morphNormals&&h.enable(7),S.morphColors&&h.enable(8),S.premultipliedAlpha&&h.enable(9),S.shadowMapEnabled&&h.enable(10),S.doubleSided&&h.enable(11),S.flipSided&&h.enable(12),S.useDepthPacking&&h.enable(13),S.dithering&&h.enable(14),S.transmission&&h.enable(15),S.sheen&&h.enable(16),S.opaque&&h.enable(17),S.pointsUvs&&h.enable(18),S.decodeVideoTexture&&h.enable(19),S.decodeVideoTextureEmissive&&h.enable(20),S.alphaToCoverage&&h.enable(21),C.push(h.mask)}function E(C){const S=M[C.type];let I;if(S){const H=ei[S];I=zm.clone(H.uniforms)}else I=C.uniforms;return I}function k(C,S){let I;for(let H=0,Y=p.length;H<Y;H++){const et=p[H];if(et.cacheKey===S){I=et,++I.usedTimes;break}}return I===void 0&&(I=new Kv(s,S,C,a),p.push(I)),I}function N(C){if(--C.usedTimes===0){const S=p.indexOf(C);p[S]=p[p.length-1],p.pop(),C.destroy()}}function U(C){u.remove(C)}function z(){u.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:E,acquireProgram:k,releaseProgram:N,releaseShaderCache:U,programs:p,dispose:z}}function nx(){let s=new WeakMap;function t(c){return s.has(c)}function e(c){let h=s.get(c);return h===void 0&&(h={},s.set(c,h)),h}function i(c){s.delete(c)}function r(c,h,u){s.get(c)[h]=u}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:a}}function ix(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function mu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function _u(){const s=[];let t=0;const e=[],i=[],r=[];function a(){t=0,e.length=0,i.length=0,r.length=0}function c(m,_,v,M,w,x){let g=s[t];return g===void 0?(g={id:m.id,object:m,geometry:_,material:v,groupOrder:M,renderOrder:m.renderOrder,z:w,group:x},s[t]=g):(g.id=m.id,g.object=m,g.geometry=_,g.material=v,g.groupOrder=M,g.renderOrder=m.renderOrder,g.z=w,g.group=x),t++,g}function h(m,_,v,M,w,x){const g=c(m,_,v,M,w,x);v.transmission>0?i.push(g):v.transparent===!0?r.push(g):e.push(g)}function u(m,_,v,M,w,x){const g=c(m,_,v,M,w,x);v.transmission>0?i.unshift(g):v.transparent===!0?r.unshift(g):e.unshift(g)}function d(m,_){e.length>1&&e.sort(m||ix),i.length>1&&i.sort(_||mu),r.length>1&&r.sort(_||mu)}function p(){for(let m=t,_=s.length;m<_;m++){const v=s[m];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:r,init:a,push:h,unshift:u,finish:p,sort:d}}function sx(){let s=new WeakMap;function t(i,r){const a=s.get(i);let c;return a===void 0?(c=new _u,s.set(i,[c])):r>=a.length?(c=new _u,a.push(c)):c=a[r],c}function e(){s=new WeakMap}return{get:t,dispose:e}}function rx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new oe};break;case"SpotLight":e={position:new B,direction:new B,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function ox(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let ax=0;function cx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function lx(s){const t=new rx,e=ox(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new B);const r=new B,a=new De,c=new De;function h(d){let p=0,m=0,_=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let v=0,M=0,w=0,x=0,g=0,T=0,P=0,E=0,k=0,N=0,U=0;d.sort(cx);for(let C=0,S=d.length;C<S;C++){const I=d[C],H=I.color,Y=I.intensity,et=I.distance,it=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)p+=H.r*Y,m+=H.g*Y,_+=H.b*Y;else if(I.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(I.sh.coefficients[tt],Y);U++}else if(I.isDirectionalLight){const tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const st=I.shadow,W=e.get(I);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,i.directionalShadow[v]=W,i.directionalShadowMap[v]=it,i.directionalShadowMatrix[v]=I.shadow.matrix,T++}i.directional[v]=tt,v++}else if(I.isSpotLight){const tt=t.get(I);tt.position.setFromMatrixPosition(I.matrixWorld),tt.color.copy(H).multiplyScalar(Y),tt.distance=et,tt.coneCos=Math.cos(I.angle),tt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),tt.decay=I.decay,i.spot[w]=tt;const st=I.shadow;if(I.map&&(i.spotLightMap[k]=I.map,k++,st.updateMatrices(I),I.castShadow&&N++),i.spotLightMatrix[w]=st.matrix,I.castShadow){const W=e.get(I);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,i.spotShadow[w]=W,i.spotShadowMap[w]=it,E++}w++}else if(I.isRectAreaLight){const tt=t.get(I);tt.color.copy(H).multiplyScalar(Y),tt.halfWidth.set(I.width*.5,0,0),tt.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=tt,x++}else if(I.isPointLight){const tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),tt.distance=I.distance,tt.decay=I.decay,I.castShadow){const st=I.shadow,W=e.get(I);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,W.shadowCameraNear=st.camera.near,W.shadowCameraFar=st.camera.far,i.pointShadow[M]=W,i.pointShadowMap[M]=it,i.pointShadowMatrix[M]=I.shadow.matrix,P++}i.point[M]=tt,M++}else if(I.isHemisphereLight){const tt=t.get(I);tt.skyColor.copy(I.color).multiplyScalar(Y),tt.groundColor.copy(I.groundColor).multiplyScalar(Y),i.hemi[g]=tt,g++}}x>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=m,i.ambient[2]=_;const z=i.hash;(z.directionalLength!==v||z.pointLength!==M||z.spotLength!==w||z.rectAreaLength!==x||z.hemiLength!==g||z.numDirectionalShadows!==T||z.numPointShadows!==P||z.numSpotShadows!==E||z.numSpotMaps!==k||z.numLightProbes!==U)&&(i.directional.length=v,i.spot.length=w,i.rectArea.length=x,i.point.length=M,i.hemi.length=g,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=P,i.pointShadowMap.length=P,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=P,i.spotLightMatrix.length=E+k-N,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=U,z.directionalLength=v,z.pointLength=M,z.spotLength=w,z.rectAreaLength=x,z.hemiLength=g,z.numDirectionalShadows=T,z.numPointShadows=P,z.numSpotShadows=E,z.numSpotMaps=k,z.numLightProbes=U,i.version=ax++)}function u(d,p){let m=0,_=0,v=0,M=0,w=0;const x=p.matrixWorldInverse;for(let g=0,T=d.length;g<T;g++){const P=d[g];if(P.isDirectionalLight){const E=i.directional[m];E.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(x),m++}else if(P.isSpotLight){const E=i.spot[v];E.position.setFromMatrixPosition(P.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(x),v++}else if(P.isRectAreaLight){const E=i.rectArea[M];E.position.setFromMatrixPosition(P.matrixWorld),E.position.applyMatrix4(x),c.identity(),a.copy(P.matrixWorld),a.premultiply(x),c.extractRotation(a),E.halfWidth.set(P.width*.5,0,0),E.halfHeight.set(0,P.height*.5,0),E.halfWidth.applyMatrix4(c),E.halfHeight.applyMatrix4(c),M++}else if(P.isPointLight){const E=i.point[_];E.position.setFromMatrixPosition(P.matrixWorld),E.position.applyMatrix4(x),_++}else if(P.isHemisphereLight){const E=i.hemi[w];E.direction.setFromMatrixPosition(P.matrixWorld),E.direction.transformDirection(x),w++}}}return{setup:h,setupView:u,state:i}}function gu(s){const t=new lx(s),e=[],i=[];function r(p){d.camera=p,e.length=0,i.length=0}function a(p){e.push(p)}function c(p){i.push(p)}function h(){t.setup(e)}function u(p){t.setupView(e,p)}const d={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:c}}function hx(s){let t=new WeakMap;function e(r,a=0){const c=t.get(r);let h;return c===void 0?(h=new gu(s),t.set(r,[h])):a>=c.length?(h=new gu(s),c.push(h)):h=c[a],h}function i(){t=new WeakMap}return{get:e,dispose:i}}class ux extends Fi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dx extends Fi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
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
}`;function mx(s,t,e){let i=new pl;const r=new Et,a=new Et,c=new Ie,h=new ux({depthPacking:qp}),u=new dx,d={},p=e.maxTextureSize,m={[Ui]:wn,[wn]:Ui,[ke]:ke},_=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:fx,fragmentShader:px}),v=_.clone();v.defines.HORIZONTAL_PASS=1;const M=new Xe;M.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new O(M,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qu;let g=this.type;this.render=function(N,U,z){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||N.length===0)return;const C=s.getRenderTarget(),S=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Ni),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const Y=g!==gi&&this.type===gi,et=g===gi&&this.type!==gi;for(let it=0,tt=N.length;it<tt;it++){const st=N[it],W=st.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const xt=W.getFrameExtents();if(r.multiply(xt),a.copy(W.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(a.x=Math.floor(p/xt.x),r.x=a.x*xt.x,W.mapSize.x=a.x),r.y>p&&(a.y=Math.floor(p/xt.y),r.y=a.y*xt.y,W.mapSize.y=a.y)),W.map===null||Y===!0||et===!0){const vt=this.type!==gi?{minFilter:En,magFilter:En}:{};W.map!==null&&W.map.dispose(),W.map=new rs(r.x,r.y,vt),W.map.texture.name=st.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const at=W.getViewportCount();for(let vt=0;vt<at;vt++){const Ot=W.getViewport(vt);c.set(a.x*Ot.x,a.y*Ot.y,a.x*Ot.z,a.y*Ot.w),H.viewport(c),W.updateMatrices(st,vt),i=W.getFrustum(),E(U,z,W.camera,st,this.type)}W.isPointLightShadow!==!0&&this.type===gi&&T(W,z),W.needsUpdate=!1}g=this.type,x.needsUpdate=!1,s.setRenderTarget(C,S,I)};function T(N,U){const z=t.update(w);_.defines.VSM_SAMPLES!==N.blurSamples&&(_.defines.VSM_SAMPLES=N.blurSamples,v.defines.VSM_SAMPLES=N.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new rs(r.x,r.y)),_.uniforms.shadow_pass.value=N.map.texture,_.uniforms.resolution.value=N.mapSize,_.uniforms.radius.value=N.radius,s.setRenderTarget(N.mapPass),s.clear(),s.renderBufferDirect(U,null,z,_,w,null),v.uniforms.shadow_pass.value=N.mapPass.texture,v.uniforms.resolution.value=N.mapSize,v.uniforms.radius.value=N.radius,s.setRenderTarget(N.map),s.clear(),s.renderBufferDirect(U,null,z,v,w,null)}function P(N,U,z,C){let S=null;const I=z.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(I!==void 0)S=I;else if(S=z.isPointLight===!0?u:h,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const H=S.uuid,Y=U.uuid;let et=d[H];et===void 0&&(et={},d[H]=et);let it=et[Y];it===void 0&&(it=S.clone(),et[Y]=it,U.addEventListener("dispose",k)),S=it}if(S.visible=U.visible,S.wireframe=U.wireframe,C===gi?S.side=U.shadowSide!==null?U.shadowSide:U.side:S.side=U.shadowSide!==null?U.shadowSide:m[U.side],S.alphaMap=U.alphaMap,S.alphaTest=U.alphaTest,S.map=U.map,S.clipShadows=U.clipShadows,S.clippingPlanes=U.clippingPlanes,S.clipIntersection=U.clipIntersection,S.displacementMap=U.displacementMap,S.displacementScale=U.displacementScale,S.displacementBias=U.displacementBias,S.wireframeLinewidth=U.wireframeLinewidth,S.linewidth=U.linewidth,z.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=s.properties.get(S);H.light=z}return S}function E(N,U,z,C,S){if(N.visible===!1)return;if(N.layers.test(U.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&S===gi)&&(!N.frustumCulled||i.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,N.matrixWorld);const Y=t.update(N),et=N.material;if(Array.isArray(et)){const it=Y.groups;for(let tt=0,st=it.length;tt<st;tt++){const W=it[tt],xt=et[W.materialIndex];if(xt&&xt.visible){const at=P(N,xt,C,S);N.onBeforeShadow(s,N,U,z,Y,at,W),s.renderBufferDirect(z,null,Y,at,N,W),N.onAfterShadow(s,N,U,z,Y,at,W)}}}else if(et.visible){const it=P(N,et,C,S);N.onBeforeShadow(s,N,U,z,Y,it,null),s.renderBufferDirect(z,null,Y,it,N,null),N.onAfterShadow(s,N,U,z,Y,it,null)}}const H=N.children;for(let Y=0,et=H.length;Y<et;Y++)E(H[Y],U,z,C,S)}function k(N){N.target.removeEventListener("dispose",k);for(const z in d){const C=d[z],S=N.target.uuid;S in C&&(C[S].dispose(),delete C[S])}}}const _x={[uc]:dc,[fc]:_c,[pc]:gc,[ks]:mc,[dc]:uc,[_c]:fc,[gc]:pc,[mc]:ks};function gx(s,t){function e(){let G=!1;const St=new Ie;let nt=null;const ht=new Ie(0,0,0,0);return{setMask:function(At){nt!==At&&!G&&(s.colorMask(At,At,At,At),nt=At)},setLocked:function(At){G=At},setClear:function(At,bt,se,He,sn){sn===!0&&(At*=He,bt*=He,se*=He),St.set(At,bt,se,He),ht.equals(St)===!1&&(s.clearColor(At,bt,se,He),ht.copy(St))},reset:function(){G=!1,nt=null,ht.set(-1,0,0,0)}}}function i(){let G=!1,St=!1,nt=null,ht=null,At=null;return{setReversed:function(bt){if(St!==bt){const se=t.get("EXT_clip_control");St?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);const He=At;At=null,this.setClear(He)}St=bt},getReversed:function(){return St},setTest:function(bt){bt?mt(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(bt){nt!==bt&&!G&&(s.depthMask(bt),nt=bt)},setFunc:function(bt){if(St&&(bt=_x[bt]),ht!==bt){switch(bt){case uc:s.depthFunc(s.NEVER);break;case dc:s.depthFunc(s.ALWAYS);break;case fc:s.depthFunc(s.LESS);break;case ks:s.depthFunc(s.LEQUAL);break;case pc:s.depthFunc(s.EQUAL);break;case mc:s.depthFunc(s.GEQUAL);break;case _c:s.depthFunc(s.GREATER);break;case gc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ht=bt}},setLocked:function(bt){G=bt},setClear:function(bt){At!==bt&&(St&&(bt=1-bt),s.clearDepth(bt),At=bt)},reset:function(){G=!1,nt=null,ht=null,At=null,St=!1}}}function r(){let G=!1,St=null,nt=null,ht=null,At=null,bt=null,se=null,He=null,sn=null;return{setTest:function(Ee){G||(Ee?mt(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(Ee){St!==Ee&&!G&&(s.stencilMask(Ee),St=Ee)},setFunc:function(Ee,gn,Bn){(nt!==Ee||ht!==gn||At!==Bn)&&(s.stencilFunc(Ee,gn,Bn),nt=Ee,ht=gn,At=Bn)},setOp:function(Ee,gn,Bn){(bt!==Ee||se!==gn||He!==Bn)&&(s.stencilOp(Ee,gn,Bn),bt=Ee,se=gn,He=Bn)},setLocked:function(Ee){G=Ee},setClear:function(Ee){sn!==Ee&&(s.clearStencil(Ee),sn=Ee)},reset:function(){G=!1,St=null,nt=null,ht=null,At=null,bt=null,se=null,He=null,sn=null}}}const a=new e,c=new i,h=new r,u=new WeakMap,d=new WeakMap;let p={},m={},_=new WeakMap,v=[],M=null,w=!1,x=null,g=null,T=null,P=null,E=null,k=null,N=null,U=new oe(0,0,0),z=0,C=!1,S=null,I=null,H=null,Y=null,et=null;const it=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,st=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(W)[1]),tt=st>=1):W.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),tt=st>=2);let xt=null,at={};const vt=s.getParameter(s.SCISSOR_BOX),Ot=s.getParameter(s.VIEWPORT),qt=new Ie().fromArray(vt),Q=new Ie().fromArray(Ot);function rt(G,St,nt,ht){const At=new Uint8Array(4),bt=s.createTexture();s.bindTexture(G,bt),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let se=0;se<nt;se++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(St,0,s.RGBA,1,1,ht,0,s.RGBA,s.UNSIGNED_BYTE,At):s.texImage2D(St+se,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,At);return bt}const ft={};ft[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),ft[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ft[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),h.setClear(0),mt(s.DEPTH_TEST),c.setFunc(ks),ue(!1),ne(yh),mt(s.CULL_FACE),X(Ni);function mt(G){p[G]!==!0&&(s.enable(G),p[G]=!0)}function Ft(G){p[G]!==!1&&(s.disable(G),p[G]=!1)}function Xt(G,St){return m[G]!==St?(s.bindFramebuffer(G,St),m[G]=St,G===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=St),G===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=St),!0):!1}function $t(G,St){let nt=v,ht=!1;if(G){nt=_.get(St),nt===void 0&&(nt=[],_.set(St,nt));const At=G.textures;if(nt.length!==At.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,se=At.length;bt<se;bt++)nt[bt]=s.COLOR_ATTACHMENT0+bt;nt.length=At.length,ht=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,ht=!0);ht&&s.drawBuffers(nt)}function ve(G){return M!==G?(s.useProgram(G),M=G,!0):!1}const Qt={[Qi]:s.FUNC_ADD,[xp]:s.FUNC_SUBTRACT,[yp]:s.FUNC_REVERSE_SUBTRACT};Qt[Mp]=s.MIN,Qt[Sp]=s.MAX;const Me={[wp]:s.ZERO,[Ep]:s.ONE,[bp]:s.SRC_COLOR,[lc]:s.SRC_ALPHA,[Lp]:s.SRC_ALPHA_SATURATE,[Cp]:s.DST_COLOR,[Ap]:s.DST_ALPHA,[Tp]:s.ONE_MINUS_SRC_COLOR,[hc]:s.ONE_MINUS_SRC_ALPHA,[Rp]:s.ONE_MINUS_DST_COLOR,[Pp]:s.ONE_MINUS_DST_ALPHA,[Ip]:s.CONSTANT_COLOR,[Dp]:s.ONE_MINUS_CONSTANT_COLOR,[Np]:s.CONSTANT_ALPHA,[Up]:s.ONE_MINUS_CONSTANT_ALPHA};function X(G,St,nt,ht,At,bt,se,He,sn,Ee){if(G===Ni){w===!0&&(Ft(s.BLEND),w=!1);return}if(w===!1&&(mt(s.BLEND),w=!0),G!==vp){if(G!==x||Ee!==C){if((g!==Qi||E!==Qi)&&(s.blendEquation(s.FUNC_ADD),g=Qi,E=Qi),Ee)switch(G){case Os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mh:s.blendFunc(s.ONE,s.ONE);break;case Sh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mh:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Sh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}T=null,P=null,k=null,N=null,U.set(0,0,0),z=0,x=G,C=Ee}return}At=At||St,bt=bt||nt,se=se||ht,(St!==g||At!==E)&&(s.blendEquationSeparate(Qt[St],Qt[At]),g=St,E=At),(nt!==T||ht!==P||bt!==k||se!==N)&&(s.blendFuncSeparate(Me[nt],Me[ht],Me[bt],Me[se]),T=nt,P=ht,k=bt,N=se),(He.equals(U)===!1||sn!==z)&&(s.blendColor(He.r,He.g,He.b,sn),U.copy(He),z=sn),x=G,C=!1}function Je(G,St){G.side===ke?Ft(s.CULL_FACE):mt(s.CULL_FACE);let nt=G.side===wn;St&&(nt=!nt),ue(nt),G.blending===Os&&G.transparent===!1?X(Ni):X(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),a.setMask(G.colorWrite);const ht=G.stencilWrite;h.setTest(ht),ht&&(h.setMask(G.stencilWriteMask),h.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),h.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),we(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function ue(G){S!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),S=G)}function ne(G){G!==_p?(mt(s.CULL_FACE),G!==I&&(G===yh?s.cullFace(s.BACK):G===gp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),I=G}function Ht(G){G!==H&&(tt&&s.lineWidth(G),H=G)}function we(G,St,nt){G?(mt(s.POLYGON_OFFSET_FILL),(Y!==St||et!==nt)&&(s.polygonOffset(St,nt),Y=St,et=nt)):Ft(s.POLYGON_OFFSET_FILL)}function Wt(G){G?mt(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function D(G){G===void 0&&(G=s.TEXTURE0+it-1),xt!==G&&(s.activeTexture(G),xt=G)}function A(G,St,nt){nt===void 0&&(xt===null?nt=s.TEXTURE0+it-1:nt=xt);let ht=at[nt];ht===void 0&&(ht={type:void 0,texture:void 0},at[nt]=ht),(ht.type!==G||ht.texture!==St)&&(xt!==nt&&(s.activeTexture(nt),xt=nt),s.bindTexture(G,St||ft[G]),ht.type=G,ht.texture=St)}function j(){const G=at[xt];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function lt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ot(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Vt(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(G){qt.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),qt.copy(G))}function Rt(G){Q.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),Q.copy(G))}function ae(G,St){let nt=d.get(St);nt===void 0&&(nt=new WeakMap,d.set(St,nt));let ht=nt.get(G);ht===void 0&&(ht=s.getUniformBlockIndex(St,G.name),nt.set(G,ht))}function jt(G,St){const ht=d.get(St).get(G);u.get(St)!==ht&&(s.uniformBlockBinding(St,ht,G.__bindingPointIndex),u.set(St,ht))}function xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),p={},xt=null,at={},m={},_=new WeakMap,v=[],M=null,w=!1,x=null,g=null,T=null,P=null,E=null,k=null,N=null,U=new oe(0,0,0),z=0,C=!1,S=null,I=null,H=null,Y=null,et=null,qt.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),h.reset()}return{buffers:{color:a,depth:c,stencil:h},enable:mt,disable:Ft,bindFramebuffer:Xt,drawBuffers:$t,useProgram:ve,setBlending:X,setMaterial:Je,setFlipSided:ue,setCullFace:ne,setLineWidth:Ht,setPolygonOffset:we,setScissorTest:Wt,activeTexture:D,bindTexture:A,unbindTexture:j,compressedTexImage2D:lt,compressedTexImage3D:ut,texImage2D:Lt,texImage3D:Vt,updateUBOMapping:ae,uniformBlockBinding:jt,texStorage2D:de,texStorage3D:pt,texSubImage2D:ot,texSubImage3D:Dt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Pt,scissor:Yt,viewport:Rt,reset:xe}}function vu(s,t,e,i){const r=vx(i);switch(e){case rd:return s*t;case ad:return s*t;case cd:return s*t*2;case ll:return s*t/r.components*r.byteLength;case hl:return s*t/r.components*r.byteLength;case ld:return s*t*2/r.components*r.byteLength;case ul:return s*t*2/r.components*r.byteLength;case od:return s*t*3/r.components*r.byteLength;case Yn:return s*t*4/r.components*r.byteLength;case dl:return s*t*4/r.components*r.byteLength;case Io:case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case No:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sc:case Ec:return Math.max(s,16)*Math.max(t,8)/4;case Mc:case wc:return Math.max(s,8)*Math.max(t,8)/2;case bc:case Tc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ac:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case kc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Oo:case Gc:case Vc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case hd:case Wc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Xc:case Zc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vx(s){switch(s){case Mi:case nd:return{byteLength:1,components:1};case Ur:case id:case kr:return{byteLength:2,components:1};case al:case cl:return{byteLength:2,components:4};case ss:case ol:case ii:return{byteLength:4,components:1};case sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function xx(s,t,e,i,r,a,c){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Et,p=new WeakMap;let m;const _=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(D,A){return v?new OffscreenCanvas(D,A):ko("canvas")}function w(D,A,j){let lt=1;const ut=Wt(D);if((ut.width>j||ut.height>j)&&(lt=j/Math.max(ut.width,ut.height)),lt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ot=Math.floor(lt*ut.width),Dt=Math.floor(lt*ut.height);m===void 0&&(m=M(ot,Dt));const Mt=A?M(ot,Dt):m;return Mt.width=ot,Mt.height=Dt,Mt.getContext("2d").drawImage(D,0,0,ot,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+ot+"x"+Dt+")."),Mt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),D;return D}function x(D){return D.generateMipmaps}function g(D){s.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function P(D,A,j,lt,ut=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ot=A;if(A===s.RED&&(j===s.FLOAT&&(ot=s.R32F),j===s.HALF_FLOAT&&(ot=s.R16F),j===s.UNSIGNED_BYTE&&(ot=s.R8)),A===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(ot=s.R8UI),j===s.UNSIGNED_SHORT&&(ot=s.R16UI),j===s.UNSIGNED_INT&&(ot=s.R32UI),j===s.BYTE&&(ot=s.R8I),j===s.SHORT&&(ot=s.R16I),j===s.INT&&(ot=s.R32I)),A===s.RG&&(j===s.FLOAT&&(ot=s.RG32F),j===s.HALF_FLOAT&&(ot=s.RG16F),j===s.UNSIGNED_BYTE&&(ot=s.RG8)),A===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(ot=s.RG8UI),j===s.UNSIGNED_SHORT&&(ot=s.RG16UI),j===s.UNSIGNED_INT&&(ot=s.RG32UI),j===s.BYTE&&(ot=s.RG8I),j===s.SHORT&&(ot=s.RG16I),j===s.INT&&(ot=s.RG32I)),A===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(ot=s.RGB8UI),j===s.UNSIGNED_SHORT&&(ot=s.RGB16UI),j===s.UNSIGNED_INT&&(ot=s.RGB32UI),j===s.BYTE&&(ot=s.RGB8I),j===s.SHORT&&(ot=s.RGB16I),j===s.INT&&(ot=s.RGB32I)),A===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(ot=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(ot=s.RGBA16UI),j===s.UNSIGNED_INT&&(ot=s.RGBA32UI),j===s.BYTE&&(ot=s.RGBA8I),j===s.SHORT&&(ot=s.RGBA16I),j===s.INT&&(ot=s.RGBA32I)),A===s.RGB&&j===s.UNSIGNED_INT_5_9_9_9_REV&&(ot=s.RGB9_E5),A===s.RGBA){const Dt=ut?Ko:Se.getTransfer(lt);j===s.FLOAT&&(ot=s.RGBA32F),j===s.HALF_FLOAT&&(ot=s.RGBA16F),j===s.UNSIGNED_BYTE&&(ot=Dt===Re?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(ot=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(ot=s.RGB5_A1)}return(ot===s.R16F||ot===s.R32F||ot===s.RG16F||ot===s.RG32F||ot===s.RGBA16F||ot===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function E(D,A){let j;return D?A===null||A===ss||A===Vs?j=s.DEPTH24_STENCIL8:A===ii?j=s.DEPTH32F_STENCIL8:A===Ur&&(j=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ss||A===Vs?j=s.DEPTH_COMPONENT24:A===ii?j=s.DEPTH_COMPONENT32F:A===Ur&&(j=s.DEPTH_COMPONENT16),j}function k(D,A){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==En&&D.minFilter!==ni?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function N(D){const A=D.target;A.removeEventListener("dispose",N),z(A),A.isVideoTexture&&p.delete(A)}function U(D){const A=D.target;A.removeEventListener("dispose",U),S(A)}function z(D){const A=i.get(D);if(A.__webglInit===void 0)return;const j=D.source,lt=_.get(j);if(lt){const ut=lt[A.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&C(D),Object.keys(lt).length===0&&_.delete(j)}i.remove(D)}function C(D){const A=i.get(D);s.deleteTexture(A.__webglTexture);const j=D.source,lt=_.get(j);delete lt[A.__cacheKey],c.memory.textures--}function S(D){const A=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(A.__webglFramebuffer[lt]))for(let ut=0;ut<A.__webglFramebuffer[lt].length;ut++)s.deleteFramebuffer(A.__webglFramebuffer[lt][ut]);else s.deleteFramebuffer(A.__webglFramebuffer[lt]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[lt])}else{if(Array.isArray(A.__webglFramebuffer))for(let lt=0;lt<A.__webglFramebuffer.length;lt++)s.deleteFramebuffer(A.__webglFramebuffer[lt]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let lt=0;lt<A.__webglColorRenderbuffer.length;lt++)A.__webglColorRenderbuffer[lt]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[lt]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const j=D.textures;for(let lt=0,ut=j.length;lt<ut;lt++){const ot=i.get(j[lt]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),c.memory.textures--),i.remove(j[lt])}i.remove(D)}let I=0;function H(){I=0}function Y(){const D=I;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),I+=1,D}function et(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function it(D,A){const j=i.get(D);if(D.isVideoTexture&&Ht(D),D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){const lt=D.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(j,D,A);return}}e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+A)}function tt(D,A){const j=i.get(D);if(D.version>0&&j.__version!==D.version){Q(j,D,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+A)}function st(D,A){const j=i.get(D);if(D.version>0&&j.__version!==D.version){Q(j,D,A);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+A)}function W(D,A){const j=i.get(D);if(D.version>0&&j.__version!==D.version){rt(j,D,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+A)}const xt={[Nr]:s.REPEAT,[es]:s.CLAMP_TO_EDGE,[yc]:s.MIRRORED_REPEAT},at={[En]:s.NEAREST,[Xp]:s.NEAREST_MIPMAP_NEAREST,[ro]:s.NEAREST_MIPMAP_LINEAR,[ni]:s.LINEAR,[Pa]:s.LINEAR_MIPMAP_NEAREST,[ns]:s.LINEAR_MIPMAP_LINEAR},vt={[jp]:s.NEVER,[em]:s.ALWAYS,[Jp]:s.LESS,[ud]:s.LEQUAL,[Kp]:s.EQUAL,[tm]:s.GEQUAL,[$p]:s.GREATER,[Qp]:s.NOTEQUAL};function Ot(D,A){if(A.type===ii&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ni||A.magFilter===Pa||A.magFilter===ro||A.magFilter===ns||A.minFilter===ni||A.minFilter===Pa||A.minFilter===ro||A.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,xt[A.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,xt[A.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,xt[A.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,at[A.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,at[A.minFilter]),A.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,vt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===En||A.minFilter!==ro&&A.minFilter!==ns||A.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function qt(D,A){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",N));const lt=A.source;let ut=_.get(lt);ut===void 0&&(ut={},_.set(lt,ut));const ot=et(A);if(ot!==D.__cacheKey){ut[ot]===void 0&&(ut[ot]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,j=!0),ut[ot].usedTimes++;const Dt=ut[D.__cacheKey];Dt!==void 0&&(ut[D.__cacheKey].usedTimes--,Dt.usedTimes===0&&C(A)),D.__cacheKey=ot,D.__webglTexture=ut[ot].texture}return j}function Q(D,A,j){let lt=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(lt=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(lt=s.TEXTURE_3D);const ut=qt(D,A),ot=A.source;e.bindTexture(lt,D.__webglTexture,s.TEXTURE0+j);const Dt=i.get(ot);if(ot.version!==Dt.__version||ut===!0){e.activeTexture(s.TEXTURE0+j);const Mt=Se.getPrimaries(Se.workingColorSpace),Pt=A.colorSpace===Ii?null:Se.getPrimaries(A.colorSpace),de=A.colorSpace===Ii||Mt===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let pt=w(A.image,!1,r.maxTextureSize);pt=we(A,pt);const Lt=a.convert(A.format,A.colorSpace),Vt=a.convert(A.type);let Yt=P(A.internalFormat,Lt,Vt,A.colorSpace,A.isVideoTexture);Ot(lt,A);let Rt;const ae=A.mipmaps,jt=A.isVideoTexture!==!0,xe=Dt.__version===void 0||ut===!0,G=ot.dataReady,St=k(A,pt);if(A.isDepthTexture)Yt=E(A.format===Ws,A.type),xe&&(jt?e.texStorage2D(s.TEXTURE_2D,1,Yt,pt.width,pt.height):e.texImage2D(s.TEXTURE_2D,0,Yt,pt.width,pt.height,0,Lt,Vt,null));else if(A.isDataTexture)if(ae.length>0){jt&&xe&&e.texStorage2D(s.TEXTURE_2D,St,Yt,ae[0].width,ae[0].height);for(let nt=0,ht=ae.length;nt<ht;nt++)Rt=ae[nt],jt?G&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Rt.width,Rt.height,Lt,Vt,Rt.data):e.texImage2D(s.TEXTURE_2D,nt,Yt,Rt.width,Rt.height,0,Lt,Vt,Rt.data);A.generateMipmaps=!1}else jt?(xe&&e.texStorage2D(s.TEXTURE_2D,St,Yt,pt.width,pt.height),G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt.width,pt.height,Lt,Vt,pt.data)):e.texImage2D(s.TEXTURE_2D,0,Yt,pt.width,pt.height,0,Lt,Vt,pt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){jt&&xe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Yt,ae[0].width,ae[0].height,pt.depth);for(let nt=0,ht=ae.length;nt<ht;nt++)if(Rt=ae[nt],A.format!==Yn)if(Lt!==null)if(jt){if(G)if(A.layerUpdates.size>0){const At=vu(Rt.width,Rt.height,A.format,A.type);for(const bt of A.layerUpdates){const se=Rt.data.subarray(bt*At/Rt.data.BYTES_PER_ELEMENT,(bt+1)*At/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,bt,Rt.width,Rt.height,1,Lt,se)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,Rt.width,Rt.height,pt.depth,Lt,Rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,Yt,Rt.width,Rt.height,pt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?G&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,Rt.width,Rt.height,pt.depth,Lt,Vt,Rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,Yt,Rt.width,Rt.height,pt.depth,0,Lt,Vt,Rt.data)}else{jt&&xe&&e.texStorage2D(s.TEXTURE_2D,St,Yt,ae[0].width,ae[0].height);for(let nt=0,ht=ae.length;nt<ht;nt++)Rt=ae[nt],A.format!==Yn?Lt!==null?jt?G&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,Rt.width,Rt.height,Lt,Rt.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,Yt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?G&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Rt.width,Rt.height,Lt,Vt,Rt.data):e.texImage2D(s.TEXTURE_2D,nt,Yt,Rt.width,Rt.height,0,Lt,Vt,Rt.data)}else if(A.isDataArrayTexture)if(jt){if(xe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Yt,pt.width,pt.height,pt.depth),G)if(A.layerUpdates.size>0){const nt=vu(pt.width,pt.height,A.format,A.type);for(const ht of A.layerUpdates){const At=pt.data.subarray(ht*nt/pt.data.BYTES_PER_ELEMENT,(ht+1)*nt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ht,pt.width,pt.height,1,Lt,Vt,At)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Lt,Vt,pt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Yt,pt.width,pt.height,pt.depth,0,Lt,Vt,pt.data);else if(A.isData3DTexture)jt?(xe&&e.texStorage3D(s.TEXTURE_3D,St,Yt,pt.width,pt.height,pt.depth),G&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Lt,Vt,pt.data)):e.texImage3D(s.TEXTURE_3D,0,Yt,pt.width,pt.height,pt.depth,0,Lt,Vt,pt.data);else if(A.isFramebufferTexture){if(xe)if(jt)e.texStorage2D(s.TEXTURE_2D,St,Yt,pt.width,pt.height);else{let nt=pt.width,ht=pt.height;for(let At=0;At<St;At++)e.texImage2D(s.TEXTURE_2D,At,Yt,nt,ht,0,Lt,Vt,null),nt>>=1,ht>>=1}}else if(ae.length>0){if(jt&&xe){const nt=Wt(ae[0]);e.texStorage2D(s.TEXTURE_2D,St,Yt,nt.width,nt.height)}for(let nt=0,ht=ae.length;nt<ht;nt++)Rt=ae[nt],jt?G&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Lt,Vt,Rt):e.texImage2D(s.TEXTURE_2D,nt,Yt,Lt,Vt,Rt);A.generateMipmaps=!1}else if(jt){if(xe){const nt=Wt(pt);e.texStorage2D(s.TEXTURE_2D,St,Yt,nt.width,nt.height)}G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Lt,Vt,pt)}else e.texImage2D(s.TEXTURE_2D,0,Yt,Lt,Vt,pt);x(A)&&g(lt),Dt.__version=ot.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function rt(D,A,j){if(A.image.length!==6)return;const lt=qt(D,A),ut=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+j);const ot=i.get(ut);if(ut.version!==ot.__version||lt===!0){e.activeTexture(s.TEXTURE0+j);const Dt=Se.getPrimaries(Se.workingColorSpace),Mt=A.colorSpace===Ii?null:Se.getPrimaries(A.colorSpace),Pt=A.colorSpace===Ii||Dt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const de=A.isCompressedTexture||A.image[0].isCompressedTexture,pt=A.image[0]&&A.image[0].isDataTexture,Lt=[];for(let ht=0;ht<6;ht++)!de&&!pt?Lt[ht]=w(A.image[ht],!0,r.maxCubemapSize):Lt[ht]=pt?A.image[ht].image:A.image[ht],Lt[ht]=we(A,Lt[ht]);const Vt=Lt[0],Yt=a.convert(A.format,A.colorSpace),Rt=a.convert(A.type),ae=P(A.internalFormat,Yt,Rt,A.colorSpace),jt=A.isVideoTexture!==!0,xe=ot.__version===void 0||lt===!0,G=ut.dataReady;let St=k(A,Vt);Ot(s.TEXTURE_CUBE_MAP,A);let nt;if(de){jt&&xe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,St,ae,Vt.width,Vt.height);for(let ht=0;ht<6;ht++){nt=Lt[ht].mipmaps;for(let At=0;At<nt.length;At++){const bt=nt[At];A.format!==Yn?Yt!==null?jt?G&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At,0,0,bt.width,bt.height,Yt,bt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At,ae,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At,0,0,bt.width,bt.height,Yt,Rt,bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At,ae,bt.width,bt.height,0,Yt,Rt,bt.data)}}}else{if(nt=A.mipmaps,jt&&xe){nt.length>0&&St++;const ht=Wt(Lt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,St,ae,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(pt){jt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Lt[ht].width,Lt[ht].height,Yt,Rt,Lt[ht].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ae,Lt[ht].width,Lt[ht].height,0,Yt,Rt,Lt[ht].data);for(let At=0;At<nt.length;At++){const se=nt[At].image[ht].image;jt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At+1,0,0,se.width,se.height,Yt,Rt,se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At+1,ae,se.width,se.height,0,Yt,Rt,se.data)}}else{jt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Yt,Rt,Lt[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ae,Yt,Rt,Lt[ht]);for(let At=0;At<nt.length;At++){const bt=nt[At];jt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At+1,0,0,Yt,Rt,bt.image[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At+1,ae,Yt,Rt,bt.image[ht])}}}x(A)&&g(s.TEXTURE_CUBE_MAP),ot.__version=ut.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function ft(D,A,j,lt,ut,ot){const Dt=a.convert(j.format,j.colorSpace),Mt=a.convert(j.type),Pt=P(j.internalFormat,Dt,Mt,j.colorSpace),de=i.get(A),pt=i.get(j);if(pt.__renderTarget=A,!de.__hasExternalTextures){const Lt=Math.max(1,A.width>>ot),Vt=Math.max(1,A.height>>ot);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,ot,Pt,Lt,Vt,A.depth,0,Dt,Mt,null):e.texImage2D(ut,ot,Pt,Lt,Vt,0,Dt,Mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),ne(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,ut,pt.__webglTexture,0,ue(A)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,lt,ut,pt.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(D,A,j){if(s.bindRenderbuffer(s.RENDERBUFFER,D),A.depthBuffer){const lt=A.depthTexture,ut=lt&&lt.isDepthTexture?lt.type:null,ot=E(A.stencilBuffer,ut),Dt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=ue(A);ne(A)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt,ot,A.width,A.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt,ot,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ot,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,D)}else{const lt=A.textures;for(let ut=0;ut<lt.length;ut++){const ot=lt[ut],Dt=a.convert(ot.format,ot.colorSpace),Mt=a.convert(ot.type),Pt=P(ot.internalFormat,Dt,Mt,ot.colorSpace),de=ue(A);j&&ne(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,Pt,A.width,A.height):ne(A)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,Pt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Pt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=i.get(A.depthTexture);lt.__renderTarget=A,(!lt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),it(A.depthTexture,0);const ut=lt.__webglTexture,ot=ue(A);if(A.depthTexture.format===Fs)ne(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0);else if(A.depthTexture.format===Ws)ne(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Xt(D){const A=i.get(D),j=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const lt=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),lt){const ut=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,lt.removeEventListener("dispose",ut)};lt.addEventListener("dispose",ut),A.__depthDisposeCallback=ut}A.__boundDepthTexture=lt}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Ft(A.__webglFramebuffer,D)}else if(j){A.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[lt]),A.__webglDepthbuffer[lt]===void 0)A.__webglDepthbuffer[lt]=s.createRenderbuffer(),mt(A.__webglDepthbuffer[lt],D,!1);else{const ut=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=A.__webglDepthbuffer[lt];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),mt(A.__webglDepthbuffer,D,!1);else{const lt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,ut)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function $t(D,A,j){const lt=i.get(D);A!==void 0&&ft(lt.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Xt(D)}function ve(D){const A=D.texture,j=i.get(D),lt=i.get(A);D.addEventListener("dispose",U);const ut=D.textures,ot=D.isWebGLCubeRenderTarget===!0,Dt=ut.length>1;if(Dt||(lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture()),lt.__version=A.version,c.memory.textures++),ot){j.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer[Mt]=[];for(let Pt=0;Pt<A.mipmaps.length;Pt++)j.__webglFramebuffer[Mt][Pt]=s.createFramebuffer()}else j.__webglFramebuffer[Mt]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer=[];for(let Mt=0;Mt<A.mipmaps.length;Mt++)j.__webglFramebuffer[Mt]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let Mt=0,Pt=ut.length;Mt<Pt;Mt++){const de=i.get(ut[Mt]);de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture(),c.memory.textures++)}if(D.samples>0&&ne(D)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ut.length;Mt++){const Pt=ut[Mt];j.__webglColorRenderbuffer[Mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[Mt]);const de=a.convert(Pt.format,Pt.colorSpace),pt=a.convert(Pt.type),Lt=P(Pt.internalFormat,de,pt,Pt.colorSpace,D.isXRRenderTarget===!0),Vt=ue(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,Lt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,j.__webglColorRenderbuffer[Mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),mt(j.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,lt.__webglTexture),Ot(s.TEXTURE_CUBE_MAP,A);for(let Mt=0;Mt<6;Mt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)ft(j.__webglFramebuffer[Mt][Pt],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Pt);else ft(j.__webglFramebuffer[Mt],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);x(A)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let Mt=0,Pt=ut.length;Mt<Pt;Mt++){const de=ut[Mt],pt=i.get(de);e.bindTexture(s.TEXTURE_2D,pt.__webglTexture),Ot(s.TEXTURE_2D,de),ft(j.__webglFramebuffer,D,de,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,0),x(de)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let Mt=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Mt=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Mt,lt.__webglTexture),Ot(Mt,A),A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)ft(j.__webglFramebuffer[Pt],D,A,s.COLOR_ATTACHMENT0,Mt,Pt);else ft(j.__webglFramebuffer,D,A,s.COLOR_ATTACHMENT0,Mt,0);x(A)&&g(Mt),e.unbindTexture()}D.depthBuffer&&Xt(D)}function Qt(D){const A=D.textures;for(let j=0,lt=A.length;j<lt;j++){const ut=A[j];if(x(ut)){const ot=T(D),Dt=i.get(ut).__webglTexture;e.bindTexture(ot,Dt),g(ot),e.unbindTexture()}}}const Me=[],X=[];function Je(D){if(D.samples>0){if(ne(D)===!1){const A=D.textures,j=D.width,lt=D.height;let ut=s.COLOR_BUFFER_BIT;const ot=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=i.get(D),Mt=A.length>1;if(Mt)for(let Pt=0;Pt<A.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),Mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);const de=i.get(A[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,de,0)}s.blitFramebuffer(0,0,j,lt,0,0,j,lt,ut,s.NEAREST),u===!0&&(Me.length=0,X.length=0,Me.push(s.COLOR_ATTACHMENT0+Pt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Me.push(ot),X.push(ot),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,X)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Mt)for(let Pt=0;Pt<A.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);const de=i.get(A[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,de,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&u){const A=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function ue(D){return Math.min(r.maxSamples,D.samples)}function ne(D){const A=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ht(D){const A=c.render.frame;p.get(D)!==A&&(p.set(D,A),D.update())}function we(D,A){const j=D.colorSpace,lt=D.format,ut=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==Zs&&j!==Ii&&(Se.getTransfer(j)===Re?(lt!==Yn||ut!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),A}function Wt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(d.width=D.naturalWidth||D.width,d.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(d.width=D.displayWidth,d.height=D.displayHeight):(d.width=D.width,d.height=D.height),d}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.setTexture2D=it,this.setTexture2DArray=tt,this.setTexture3D=st,this.setTextureCube=W,this.rebindTextures=$t,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ne}function yx(s,t){function e(i,r=Ii){let a;const c=Se.getTransfer(r);if(i===Mi)return s.UNSIGNED_BYTE;if(i===al)return s.UNSIGNED_SHORT_4_4_4_4;if(i===cl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===sd)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===nd)return s.BYTE;if(i===id)return s.SHORT;if(i===Ur)return s.UNSIGNED_SHORT;if(i===ol)return s.INT;if(i===ss)return s.UNSIGNED_INT;if(i===ii)return s.FLOAT;if(i===kr)return s.HALF_FLOAT;if(i===rd)return s.ALPHA;if(i===od)return s.RGB;if(i===Yn)return s.RGBA;if(i===ad)return s.LUMINANCE;if(i===cd)return s.LUMINANCE_ALPHA;if(i===Fs)return s.DEPTH_COMPONENT;if(i===Ws)return s.DEPTH_STENCIL;if(i===ll)return s.RED;if(i===hl)return s.RED_INTEGER;if(i===ld)return s.RG;if(i===ul)return s.RG_INTEGER;if(i===dl)return s.RGBA_INTEGER;if(i===Io||i===Do||i===No||i===Uo)if(c===Re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Io)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===No)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Uo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Io)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===No)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Uo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===Sc||i===wc||i===Ec)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Mc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===Tc||i===Ac)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===bc||i===Tc)return c===Re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ac)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pc||i===Cc||i===Rc||i===Lc||i===Ic||i===Dc||i===Nc||i===Uc||i===Oc||i===Fc||i===zc||i===Bc||i===kc||i===Hc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Pc)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cc)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rc)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ic)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oc)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zc)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bc)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kc)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oo||i===Gc||i===Vc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Oo)return c===Re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hd||i===Wc||i===Xc||i===Zc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Oo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Wc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class Mx extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ue extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sx={type:"move"};class ec{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,a=null,c=null;const h=this._targetRay,u=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){c=!0;for(const w of t.hand.values()){const x=e.getJointPose(w,i),g=this._getHandJoint(d,w);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}const p=d.joints["index-finger-tip"],m=d.joints["thumb-tip"],_=p.position.distanceTo(m.position),v=.02,M=.005;d.inputState.pinching&&_>v+M?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&_<=v-M&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1));h!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Sx)))}return h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),d!==null&&(d.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ex=`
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

}`;class bx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const r=new _n,a=t.properties.get(r);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Oi({vertexShader:wx,fragmentShader:Ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new O(new ze(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tx extends qs{constructor(t,e){super();const i=this;let r=null,a=1,c=null,h="local-floor",u=1,d=null,p=null,m=null,_=null,v=null,M=null;const w=new bx,x=e.getContextAttributes();let g=null,T=null;const P=[],E=[],k=new Et;let N=null;const U=new Cn;U.viewport=new Ie;const z=new Cn;z.viewport=new Ie;const C=[U,z],S=new Mx;let I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let rt=P[Q];return rt===void 0&&(rt=new ec,P[Q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Q){let rt=P[Q];return rt===void 0&&(rt=new ec,P[Q]=rt),rt.getGripSpace()},this.getHand=function(Q){let rt=P[Q];return rt===void 0&&(rt=new ec,P[Q]=rt),rt.getHandSpace()};function Y(Q){const rt=E.indexOf(Q.inputSource);if(rt===-1)return;const ft=P[rt];ft!==void 0&&(ft.update(Q.inputSource,Q.frame,d||c),ft.dispatchEvent({type:Q.type,data:Q.inputSource}))}function et(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",et),r.removeEventListener("inputsourceschange",it);for(let Q=0;Q<P.length;Q++){const rt=E[Q];rt!==null&&(E[Q]=null,P[Q].disconnect(rt))}I=null,H=null,w.reset(),t.setRenderTarget(g),v=null,_=null,m=null,r=null,T=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(N),t.setSize(k.width,k.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){h=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||c},this.setReferenceSpace=function(Q){d=Q},this.getBaseLayer=function(){return _!==null?_:v},this.getBinding=function(){return m},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(g=t.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",et),r.addEventListener("inputsourceschange",it),x.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(k),r.renderState.layers===void 0){const rt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(r,e,rt),r.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new rs(v.framebufferWidth,v.framebufferHeight,{format:Yn,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let rt=null,ft=null,mt=null;x.depth&&(mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=x.stencil?Ws:Fs,ft=x.stencil?Vs:ss);const Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:a};m=new XRWebGLBinding(r,e),_=m.createProjectionLayer(Ft),r.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),T=new rs(_.textureWidth,_.textureHeight,{format:Yn,type:Mi,depthTexture:new bd(_.textureWidth,_.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(u),d=null,c=await r.requestReferenceSpace(h),qt.setContext(r),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function it(Q){for(let rt=0;rt<Q.removed.length;rt++){const ft=Q.removed[rt],mt=E.indexOf(ft);mt>=0&&(E[mt]=null,P[mt].disconnect(ft))}for(let rt=0;rt<Q.added.length;rt++){const ft=Q.added[rt];let mt=E.indexOf(ft);if(mt===-1){for(let Xt=0;Xt<P.length;Xt++)if(Xt>=E.length){E.push(ft),mt=Xt;break}else if(E[Xt]===null){E[Xt]=ft,mt=Xt;break}if(mt===-1)break}const Ft=P[mt];Ft&&Ft.connect(ft)}}const tt=new B,st=new B;function W(Q,rt,ft){tt.setFromMatrixPosition(rt.matrixWorld),st.setFromMatrixPosition(ft.matrixWorld);const mt=tt.distanceTo(st),Ft=rt.projectionMatrix.elements,Xt=ft.projectionMatrix.elements,$t=Ft[14]/(Ft[10]-1),ve=Ft[14]/(Ft[10]+1),Qt=(Ft[9]+1)/Ft[5],Me=(Ft[9]-1)/Ft[5],X=(Ft[8]-1)/Ft[0],Je=(Xt[8]+1)/Xt[0],ue=$t*X,ne=$t*Je,Ht=mt/(-X+Je),we=Ht*-X;if(rt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(we),Q.translateZ(Ht),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ft[10]===-1)Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Wt=$t+Ht,D=ve+Ht,A=ue-we,j=ne+(mt-we),lt=Qt*ve/D*Wt,ut=Me*ve/D*Wt;Q.projectionMatrix.makePerspective(A,j,lt,ut,Wt,D),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function xt(Q,rt){rt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(rt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let rt=Q.near,ft=Q.far;w.texture!==null&&(w.depthNear>0&&(rt=w.depthNear),w.depthFar>0&&(ft=w.depthFar)),S.near=z.near=U.near=rt,S.far=z.far=U.far=ft,(I!==S.near||H!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,H=S.far),U.layers.mask=Q.layers.mask|2,z.layers.mask=Q.layers.mask|4,S.layers.mask=U.layers.mask|z.layers.mask;const mt=Q.parent,Ft=S.cameras;xt(S,mt);for(let Xt=0;Xt<Ft.length;Xt++)xt(Ft[Xt],mt);Ft.length===2?W(S,U,z):S.projectionMatrix.copy(U.projectionMatrix),at(Q,S,mt)};function at(Q,rt,ft){ft===null?Q.matrix.copy(rt.matrixWorld):(Q.matrix.copy(ft.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(rt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Or*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(_===null&&v===null))return u},this.setFoveation=function(Q){u=Q,_!==null&&(_.fixedFoveation=Q),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=Q)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(S)};let vt=null;function Ot(Q,rt){if(p=rt.getViewerPose(d||c),M=rt,p!==null){const ft=p.views;v!==null&&(t.setRenderTargetFramebuffer(T,v.framebuffer),t.setRenderTarget(T));let mt=!1;ft.length!==S.cameras.length&&(S.cameras.length=0,mt=!0);for(let Xt=0;Xt<ft.length;Xt++){const $t=ft[Xt];let ve=null;if(v!==null)ve=v.getViewport($t);else{const Me=m.getViewSubImage(_,$t);ve=Me.viewport,Xt===0&&(t.setRenderTargetTextures(T,Me.colorTexture,_.ignoreDepthValues?void 0:Me.depthStencilTexture),t.setRenderTarget(T))}let Qt=C[Xt];Qt===void 0&&(Qt=new Cn,Qt.layers.enable(Xt),Qt.viewport=new Ie,C[Xt]=Qt),Qt.matrix.fromArray($t.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray($t.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ve.x,ve.y,ve.width,ve.height),Xt===0&&(S.matrix.copy(Qt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),mt===!0&&S.cameras.push(Qt)}const Ft=r.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){const Xt=m.getDepthInformation(ft[0]);Xt&&Xt.isValid&&Xt.texture&&w.init(t,Xt,r.renderState)}}for(let ft=0;ft<P.length;ft++){const mt=E[ft],Ft=P[ft];mt!==null&&Ft!==void 0&&Ft.update(mt,rt,d||c)}vt&&vt(Q,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),M=null}const qt=new wd;qt.setAnimationLoop(Ot),this.setAnimationLoop=function(Q){vt=Q},this.dispose=function(){}}}const ji=new jn,Ax=new De;function Px(s,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,yd(s)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function r(x,g,T,P,E){g.isMeshBasicMaterial||g.isMeshLambertMaterial?a(x,g):g.isMeshToonMaterial?(a(x,g),m(x,g)):g.isMeshPhongMaterial?(a(x,g),p(x,g)):g.isMeshStandardMaterial?(a(x,g),_(x,g),g.isMeshPhysicalMaterial&&v(x,g,E)):g.isMeshMatcapMaterial?(a(x,g),M(x,g)):g.isMeshDepthMaterial?a(x,g):g.isMeshDistanceMaterial?(a(x,g),w(x,g)):g.isMeshNormalMaterial?a(x,g):g.isLineBasicMaterial?(c(x,g),g.isLineDashedMaterial&&h(x,g)):g.isPointsMaterial?u(x,g,T,P):g.isSpriteMaterial?d(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===wn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===wn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);const T=t.get(g),P=T.envMap,E=T.envMapRotation;P&&(x.envMap.value=P,ji.copy(E),ji.x*=-1,ji.y*=-1,ji.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),x.envMapRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(ji)),x.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function h(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function u(x,g,T,P){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*T,x.scale.value=P*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function d(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function p(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function m(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function _(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function v(x,g,T){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=T.texture,x.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,g){g.matcap&&(x.matcap.value=g.matcap)}function w(x,g){const T=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(T.matrixWorld),x.nearDistance.value=T.shadow.camera.near,x.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Cx(s,t,e,i){let r={},a={},c=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function u(T,P){const E=P.program;i.uniformBlockBinding(T,E)}function d(T,P){let E=r[T.id];E===void 0&&(M(T),E=p(T),r[T.id]=E,T.addEventListener("dispose",x));const k=P.program;i.updateUBOMapping(T,k);const N=t.render.frame;a[T.id]!==N&&(_(T),a[T.id]=N)}function p(T){const P=m();T.__bindingPointIndex=P;const E=s.createBuffer(),k=T.__size,N=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,k,N),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,P,E),E}function m(){for(let T=0;T<h;T++)if(c.indexOf(T)===-1)return c.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(T){const P=r[T.id],E=T.uniforms,k=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,P);for(let N=0,U=E.length;N<U;N++){const z=Array.isArray(E[N])?E[N]:[E[N]];for(let C=0,S=z.length;C<S;C++){const I=z[C];if(v(I,N,C,k)===!0){const H=I.__offset,Y=Array.isArray(I.value)?I.value:[I.value];let et=0;for(let it=0;it<Y.length;it++){const tt=Y[it],st=w(tt);typeof tt=="number"||typeof tt=="boolean"?(I.__data[0]=tt,s.bufferSubData(s.UNIFORM_BUFFER,H+et,I.__data)):tt.isMatrix3?(I.__data[0]=tt.elements[0],I.__data[1]=tt.elements[1],I.__data[2]=tt.elements[2],I.__data[3]=0,I.__data[4]=tt.elements[3],I.__data[5]=tt.elements[4],I.__data[6]=tt.elements[5],I.__data[7]=0,I.__data[8]=tt.elements[6],I.__data[9]=tt.elements[7],I.__data[10]=tt.elements[8],I.__data[11]=0):(tt.toArray(I.__data,et),et+=st.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function v(T,P,E,k){const N=T.value,U=P+"_"+E;if(k[U]===void 0)return typeof N=="number"||typeof N=="boolean"?k[U]=N:k[U]=N.clone(),!0;{const z=k[U];if(typeof N=="number"||typeof N=="boolean"){if(z!==N)return k[U]=N,!0}else if(z.equals(N)===!1)return z.copy(N),!0}return!1}function M(T){const P=T.uniforms;let E=0;const k=16;for(let U=0,z=P.length;U<z;U++){const C=Array.isArray(P[U])?P[U]:[P[U]];for(let S=0,I=C.length;S<I;S++){const H=C[S],Y=Array.isArray(H.value)?H.value:[H.value];for(let et=0,it=Y.length;et<it;et++){const tt=Y[et],st=w(tt),W=E%k,xt=W%st.boundary,at=W+xt;E+=xt,at!==0&&k-at<st.storage&&(E+=k-at),H.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=E,E+=st.storage}}}const N=E%k;return N>0&&(E+=k-N),T.__size=E,T.__cache={},this}function w(T){const P={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(P.boundary=4,P.storage=4):T.isVector2?(P.boundary=8,P.storage=8):T.isVector3||T.isColor?(P.boundary=16,P.storage=12):T.isVector4?(P.boundary=16,P.storage=16):T.isMatrix3?(P.boundary=48,P.storage=48):T.isMatrix4?(P.boundary=64,P.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),P}function x(T){const P=T.target;P.removeEventListener("dispose",x);const E=c.indexOf(P.__bindingPointIndex);c.splice(E,1),s.deleteBuffer(r[P.id]),delete r[P.id],delete a[P.id]}function g(){for(const T in r)s.deleteBuffer(r[T]);c=[],r={},a={}}return{bind:u,update:d,dispose:g}}class Rd{constructor(t={}){const{canvas:e=vm(),context:i=null,depth:r=!0,stencil:a=!1,alpha:c=!1,antialias:h=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:_=!1}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=c;const M=new Uint32Array(4),w=new Int32Array(4);let x=null,g=null;const T=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this.toneMapping=xi,this.toneMappingExposure=1;const E=this;let k=!1,N=0,U=0,z=null,C=-1,S=null;const I=new Ie,H=new Ie;let Y=null;const et=new oe(0);let it=0,tt=e.width,st=e.height,W=1,xt=null,at=null;const vt=new Ie(0,0,tt,st),Ot=new Ie(0,0,tt,st);let qt=!1;const Q=new pl;let rt=!1,ft=!1;const mt=new De,Ft=new De,Xt=new B,$t=new Ie,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qt=!1;function Me(){return z===null?W:1}let X=i;function Je(R,V){return e.getContext(R,V)}try{const R={alpha:!0,depth:r,stencil:a,antialias:h,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sl}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",bt,!1),X===null){const V="webgl2";if(X=Je(V,R),X===null)throw Je(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ue,ne,Ht,we,Wt,D,A,j,lt,ut,ot,Dt,Mt,Pt,de,pt,Lt,Vt,Yt,Rt,ae,jt,xe,G;function St(){ue=new Ug(X),ue.init(),jt=new yx(X,ue),ne=new Cg(X,ue,t,jt),Ht=new gx(X,ue),ne.reverseDepthBuffer&&_&&Ht.buffers.depth.setReversed(!0),we=new zg(X),Wt=new nx,D=new xx(X,ue,Ht,Wt,ne,jt,we),A=new Lg(E),j=new Ng(E),lt=new Xm(X),xe=new Ag(X,lt),ut=new Og(X,lt,we,xe),ot=new kg(X,ut,lt,we),Yt=new Bg(X,ne,D),pt=new Rg(Wt),Dt=new ex(E,A,j,ue,ne,xe,pt),Mt=new Px(E,Wt),Pt=new sx,de=new hx(ue),Vt=new Tg(E,A,j,Ht,ot,v,u),Lt=new mx(E,ot,ne),G=new Cx(X,we,ne,Ht),Rt=new Pg(X,ue,we),ae=new Fg(X,ue,we),we.programs=Dt.programs,E.capabilities=ne,E.extensions=ue,E.properties=Wt,E.renderLists=Pt,E.shadowMap=Lt,E.state=Ht,E.info=we}St();const nt=new Tx(E,X);this.xr=nt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const R=ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(tt,st,!1))},this.getSize=function(R){return R.set(tt,st)},this.setSize=function(R,V,J=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=R,st=V,e.width=Math.floor(R*W),e.height=Math.floor(V*W),J===!0&&(e.style.width=R+"px",e.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(tt*W,st*W).floor()},this.setDrawingBufferSize=function(R,V,J){tt=R,st=V,W=J,e.width=Math.floor(R*J),e.height=Math.floor(V*J),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(vt)},this.setViewport=function(R,V,J,K){R.isVector4?vt.set(R.x,R.y,R.z,R.w):vt.set(R,V,J,K),Ht.viewport(I.copy(vt).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(Ot)},this.setScissor=function(R,V,J,K){R.isVector4?Ot.set(R.x,R.y,R.z,R.w):Ot.set(R,V,J,K),Ht.scissor(H.copy(Ot).multiplyScalar(W).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(R){Ht.setScissorTest(qt=R)},this.setOpaqueSort=function(R){xt=R},this.setTransparentSort=function(R){at=R},this.getClearColor=function(R){return R.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(R=!0,V=!0,J=!0){let K=0;if(R){let Z=!1;if(z!==null){const _t=z.texture.format;Z=_t===dl||_t===ul||_t===hl}if(Z){const _t=z.texture.type,Tt=_t===Mi||_t===ss||_t===Ur||_t===Vs||_t===al||_t===cl,zt=Vt.getClearColor(),Bt=Vt.getClearAlpha(),te=zt.r,re=zt.g,Ut=zt.b;Tt?(M[0]=te,M[1]=re,M[2]=Ut,M[3]=Bt,X.clearBufferuiv(X.COLOR,0,M)):(w[0]=te,w[1]=re,w[2]=Ut,w[3]=Bt,X.clearBufferiv(X.COLOR,0,w))}else K|=X.COLOR_BUFFER_BIT}V&&(K|=X.DEPTH_BUFFER_BIT),J&&(K|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Pt.dispose(),de.dispose(),Wt.dispose(),A.dispose(),j.dispose(),ot.dispose(),xe.dispose(),G.dispose(),Dt.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Gr),nt.removeEventListener("sessionend",Vr),oi.stop()};function ht(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const R=we.autoReset,V=Lt.enabled,J=Lt.autoUpdate,K=Lt.needsUpdate,Z=Lt.type;St(),we.autoReset=R,Lt.enabled=V,Lt.autoUpdate=J,Lt.needsUpdate=K,Lt.type=Z}function bt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function se(R){const V=R.target;V.removeEventListener("dispose",se),He(V)}function He(R){sn(R),Wt.remove(R)}function sn(R){const V=Wt.get(R).programs;V!==void 0&&(V.forEach(function(J){Dt.releaseProgram(J)}),R.isShaderMaterial&&Dt.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,J,K,Z,_t){V===null&&(V=ve);const Tt=Z.isMesh&&Z.matrixWorld.determinant()<0,zt=Si(R,V,J,K,Z);Ht.setMaterial(K,Tt);let Bt=J.index,te=1;if(K.wireframe===!0){if(Bt=ut.getWireframeAttribute(J),Bt===void 0)return;te=2}const re=J.drawRange,Ut=J.attributes.position;let pe=re.start*te,Ae=(re.start+re.count)*te;_t!==null&&(pe=Math.max(pe,_t.start*te),Ae=Math.min(Ae,(_t.start+_t.count)*te)),Bt!==null?(pe=Math.max(pe,0),Ae=Math.min(Ae,Bt.count)):Ut!=null&&(pe=Math.max(pe,0),Ae=Math.min(Ae,Ut.count));const Ce=Ae-pe;if(Ce<0||Ce===1/0)return;xe.setup(Z,K,zt,J,Bt);let Ze,Nt=Rt;if(Bt!==null&&(Ze=lt.get(Bt),Nt=ae,Nt.setIndex(Ze)),Z.isMesh)K.wireframe===!0?(Ht.setLineWidth(K.wireframeLinewidth*Me()),Nt.setMode(X.LINES)):Nt.setMode(X.TRIANGLES);else if(Z.isLine){let yt=K.linewidth;yt===void 0&&(yt=1),Ht.setLineWidth(yt*Me()),Z.isLineSegments?Nt.setMode(X.LINES):Z.isLineLoop?Nt.setMode(X.LINE_LOOP):Nt.setMode(X.LINE_STRIP)}else Z.isPoints?Nt.setMode(X.POINTS):Z.isSprite&&Nt.setMode(X.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Nt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))Nt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const yt=Z._multiDrawStarts,Tn=Z._multiDrawCounts,_e=Z._multiDrawCount,rn=Bt?lt.get(Bt).bytesPerElement:1,Jn=Wt.get(K).currentProgram.getUniforms();for(let Zt=0;Zt<_e;Zt++)Jn.setValue(X,"_gl_DrawID",Zt),Nt.render(yt[Zt]/rn,Tn[Zt])}else if(Z.isInstancedMesh)Nt.renderInstances(pe,Ce,Z.count);else if(J.isInstancedBufferGeometry){const yt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Tn=Math.min(J.instanceCount,yt);Nt.renderInstances(pe,Ce,Tn)}else Nt.render(pe,Ce)};function Ee(R,V,J){R.transparent===!0&&R.side===ke&&R.forceSinglePass===!1?(R.side=wn,R.needsUpdate=!0,Bi(R,V,J),R.side=Ui,R.needsUpdate=!0,Bi(R,V,J),R.side=ke):Bi(R,V,J)}this.compile=function(R,V,J=null){J===null&&(J=R),g=de.get(J),g.init(V),P.push(g),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),R!==J&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),g.setupLights();const K=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const _t=Z.material;if(_t)if(Array.isArray(_t))for(let Tt=0;Tt<_t.length;Tt++){const zt=_t[Tt];Ee(zt,J,Z),K.add(zt)}else Ee(_t,J,Z),K.add(_t)}),P.pop(),g=null,K},this.compileAsync=function(R,V,J=null){const K=this.compile(R,V,J);return new Promise(Z=>{function _t(){if(K.forEach(function(Tt){Wt.get(Tt).currentProgram.isReady()&&K.delete(Tt)}),K.size===0){Z(R);return}setTimeout(_t,10)}ue.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let gn=null;function Bn(R){gn&&gn(R)}function Gr(){oi.stop()}function Vr(){oi.start()}const oi=new wd;oi.setAnimationLoop(Bn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(R){gn=R,nt.setAnimationLoop(R),R===null?oi.stop():oi.start()},nt.addEventListener("sessionstart",Gr),nt.addEventListener("sessionend",Vr),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(V),V=nt.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,V,z),g=de.get(R,P.length),g.init(V),P.push(g),Ft.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Q.setFromProjectionMatrix(Ft),ft=this.localClippingEnabled,rt=pt.init(this.clippingPlanes,ft),x=Pt.get(R,T.length),x.init(),T.push(x),nt.enabled===!0&&nt.isPresenting===!0){const _t=E.xr.getDepthSensingMesh();_t!==null&&bn(_t,V,-1/0,E.sortObjects)}bn(R,V,0,E.sortObjects),x.finish(),E.sortObjects===!0&&x.sort(xt,at),Qt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Qt&&Vt.addToRenderList(x,R),this.info.render.frame++,rt===!0&&pt.beginShadows();const J=g.state.shadowsArray;Lt.render(J,R,V),rt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=x.opaque,Z=x.transmissive;if(g.setupLights(),V.isArrayCamera){const _t=V.cameras;if(Z.length>0)for(let Tt=0,zt=_t.length;Tt<zt;Tt++){const Bt=_t[Tt];er(K,Z,R,Bt)}Qt&&Vt.render(R);for(let Tt=0,zt=_t.length;Tt<zt;Tt++){const Bt=_t[Tt];kt(x,R,Bt,Bt.viewport)}}else Z.length>0&&er(K,Z,R,V),Qt&&Vt.render(R),kt(x,R,V);z!==null&&(D.updateMultisampleRenderTarget(z),D.updateRenderTargetMipmap(z)),R.isScene===!0&&R.onAfterRender(E,R,V),xe.resetDefaultState(),C=-1,S=null,P.pop(),P.length>0?(g=P[P.length-1],rt===!0&&pt.setGlobalState(E.clippingPlanes,g.state.camera)):g=null,T.pop(),T.length>0?x=T[T.length-1]:x=null};function bn(R,V,J,K){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){K&&$t.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ft);const Tt=ot.update(R),zt=R.material;zt.visible&&x.push(R,Tt,zt,J,$t.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){const Tt=ot.update(R),zt=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),$t.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),$t.copy(Tt.boundingSphere.center)),$t.applyMatrix4(R.matrixWorld).applyMatrix4(Ft)),Array.isArray(zt)){const Bt=Tt.groups;for(let te=0,re=Bt.length;te<re;te++){const Ut=Bt[te],pe=zt[Ut.materialIndex];pe&&pe.visible&&x.push(R,Tt,pe,J,$t.z,Ut)}}else zt.visible&&x.push(R,Tt,zt,J,$t.z,null)}}const _t=R.children;for(let Tt=0,zt=_t.length;Tt<zt;Tt++)bn(_t[Tt],V,J,K)}function kt(R,V,J,K){const Z=R.opaque,_t=R.transmissive,Tt=R.transparent;g.setupLightsView(J),rt===!0&&pt.setGlobalState(E.clippingPlanes,J),K&&Ht.viewport(I.copy(K)),Z.length>0&&zi(Z,V,J),_t.length>0&&zi(_t,V,J),Tt.length>0&&zi(Tt,V,J),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function er(R,V,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[K.id]===void 0&&(g.state.transmissionRenderTarget[K.id]=new rs(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?kr:Mi,minFilter:ns,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));const _t=g.state.transmissionRenderTarget[K.id],Tt=K.viewport||I;_t.setSize(Tt.z,Tt.w);const zt=E.getRenderTarget();E.setRenderTarget(_t),E.getClearColor(et),it=E.getClearAlpha(),it<1&&E.setClearColor(16777215,.5),E.clear(),Qt&&Vt.render(J);const Bt=E.toneMapping;E.toneMapping=xi;const te=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),g.setupLightsView(K),rt===!0&&pt.setGlobalState(E.clippingPlanes,K),zi(R,J,K),D.updateMultisampleRenderTarget(_t),D.updateRenderTargetMipmap(_t),ue.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Ut=0,pe=V.length;Ut<pe;Ut++){const Ae=V[Ut],Ce=Ae.object,Ze=Ae.geometry,Nt=Ae.material,yt=Ae.group;if(Nt.side===ke&&Ce.layers.test(K.layers)){const Tn=Nt.side;Nt.side=wn,Nt.needsUpdate=!0,nr(Ce,J,K,Ze,Nt,yt),Nt.side=Tn,Nt.needsUpdate=!0,re=!0}}re===!0&&(D.updateMultisampleRenderTarget(_t),D.updateRenderTargetMipmap(_t))}E.setRenderTarget(zt),E.setClearColor(et,it),te!==void 0&&(K.viewport=te),E.toneMapping=Bt}function zi(R,V,J){const K=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,_t=R.length;Z<_t;Z++){const Tt=R[Z],zt=Tt.object,Bt=Tt.geometry,te=K===null?Tt.material:K,re=Tt.group;zt.layers.test(J.layers)&&nr(zt,V,J,Bt,te,re)}}function nr(R,V,J,K,Z,_t){R.onBeforeRender(E,V,J,K,Z,_t),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(E,V,J,K,R,_t),Z.transparent===!0&&Z.side===ke&&Z.forceSinglePass===!1?(Z.side=wn,Z.needsUpdate=!0,E.renderBufferDirect(J,V,K,Z,R,_t),Z.side=Ui,Z.needsUpdate=!0,E.renderBufferDirect(J,V,K,Z,R,_t),Z.side=ke):E.renderBufferDirect(J,V,K,Z,R,_t),R.onAfterRender(E,V,J,K,Z,_t)}function Bi(R,V,J){V.isScene!==!0&&(V=ve);const K=Wt.get(R),Z=g.state.lights,_t=g.state.shadowsArray,Tt=Z.state.version,zt=Dt.getParameters(R,Z.state,_t,V,J),Bt=Dt.getProgramCacheKey(zt);let te=K.programs;K.environment=R.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(R.isMeshStandardMaterial?j:A).get(R.envMap||K.environment),K.envMapRotation=K.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,te===void 0&&(R.addEventListener("dispose",se),te=new Map,K.programs=te);let re=te.get(Bt);if(re!==void 0){if(K.currentProgram===re&&K.lightsStateVersion===Tt)return ir(R,zt),re}else zt.uniforms=Dt.getUniforms(R),R.onBeforeCompile(zt,E),re=Dt.acquireProgram(zt,Bt),te.set(Bt,re),K.uniforms=zt.uniforms;const Ut=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ut.clippingPlanes=pt.uniform),ir(R,zt),K.needsLights=ra(R),K.lightsStateVersion=Tt,K.needsLights&&(Ut.ambientLightColor.value=Z.state.ambient,Ut.lightProbe.value=Z.state.probe,Ut.directionalLights.value=Z.state.directional,Ut.directionalLightShadows.value=Z.state.directionalShadow,Ut.spotLights.value=Z.state.spot,Ut.spotLightShadows.value=Z.state.spotShadow,Ut.rectAreaLights.value=Z.state.rectArea,Ut.ltc_1.value=Z.state.rectAreaLTC1,Ut.ltc_2.value=Z.state.rectAreaLTC2,Ut.pointLights.value=Z.state.point,Ut.pointLightShadows.value=Z.state.pointShadow,Ut.hemisphereLights.value=Z.state.hemi,Ut.directionalShadowMap.value=Z.state.directionalShadowMap,Ut.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ut.spotShadowMap.value=Z.state.spotShadowMap,Ut.spotLightMatrix.value=Z.state.spotLightMatrix,Ut.spotLightMap.value=Z.state.spotLightMap,Ut.pointShadowMap.value=Z.state.pointShadowMap,Ut.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.currentProgram=re,K.uniformsList=null,re}function cs(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=Fo.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function ir(R,V){const J=Wt.get(R);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function Si(R,V,J,K,Z){V.isScene!==!0&&(V=ve),D.resetTextureUnits();const _t=V.fog,Tt=K.isMeshStandardMaterial?V.environment:null,zt=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Zs,Bt=(K.isMeshStandardMaterial?j:A).get(K.envMap||Tt),te=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,re=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ut=!!J.morphAttributes.position,pe=!!J.morphAttributes.normal,Ae=!!J.morphAttributes.color;let Ce=xi;K.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ce=E.toneMapping);const Ze=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Nt=Ze!==void 0?Ze.length:0,yt=Wt.get(K),Tn=g.state.lights;if(rt===!0&&(ft===!0||R!==S)){const An=R===S&&K.id===C;pt.setState(K,R,An)}let _e=!1;K.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==Tn.state.version||yt.outputColorSpace!==zt||Z.isBatchedMesh&&yt.batching===!1||!Z.isBatchedMesh&&yt.batching===!0||Z.isBatchedMesh&&yt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&yt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&yt.instancing===!1||!Z.isInstancedMesh&&yt.instancing===!0||Z.isSkinnedMesh&&yt.skinning===!1||!Z.isSkinnedMesh&&yt.skinning===!0||Z.isInstancedMesh&&yt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&yt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&yt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&yt.instancingMorph===!1&&Z.morphTexture!==null||yt.envMap!==Bt||K.fog===!0&&yt.fog!==_t||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==pt.numPlanes||yt.numIntersection!==pt.numIntersection)||yt.vertexAlphas!==te||yt.vertexTangents!==re||yt.morphTargets!==Ut||yt.morphNormals!==pe||yt.morphColors!==Ae||yt.toneMapping!==Ce||yt.morphTargetsCount!==Nt)&&(_e=!0):(_e=!0,yt.__version=K.version);let rn=yt.currentProgram;_e===!0&&(rn=Bi(K,V,Z));let Jn=!1,Zt=!1,Ne=!1;const Pe=rn.getUniforms(),vn=yt.uniforms;if(Ht.useProgram(rn.program)&&(Jn=!0,Zt=!0,Ne=!0),K.id!==C&&(C=K.id,Zt=!0),Jn||S!==R){Ht.buffers.depth.getReversed()?(mt.copy(R.projectionMatrix),ym(mt),Mm(mt),Pe.setValue(X,"projectionMatrix",mt)):Pe.setValue(X,"projectionMatrix",R.projectionMatrix),Pe.setValue(X,"viewMatrix",R.matrixWorldInverse);const Rn=Pe.map.cameraPosition;Rn!==void 0&&Rn.setValue(X,Xt.setFromMatrixPosition(R.matrixWorld)),ne.logarithmicDepthBuffer&&Pe.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Pe.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Zt=!0,Ne=!0)}if(Z.isSkinnedMesh){Pe.setOptional(X,Z,"bindMatrix"),Pe.setOptional(X,Z,"bindMatrixInverse");const An=Z.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Pe.setValue(X,"boneTexture",An.boneTexture,D))}Z.isBatchedMesh&&(Pe.setOptional(X,Z,"batchingTexture"),Pe.setValue(X,"batchingTexture",Z._matricesTexture,D),Pe.setOptional(X,Z,"batchingIdTexture"),Pe.setValue(X,"batchingIdTexture",Z._indirectTexture,D),Pe.setOptional(X,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Pe.setValue(X,"batchingColorTexture",Z._colorsTexture,D));const on=J.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Yt.update(Z,J,rn),(Zt||yt.receiveShadow!==Z.receiveShadow)&&(yt.receiveShadow=Z.receiveShadow,Pe.setValue(X,"receiveShadow",Z.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(vn.envMap.value=Bt,vn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(vn.envMapIntensity.value=V.environmentIntensity),Zt&&(Pe.setValue(X,"toneMappingExposure",E.toneMappingExposure),yt.needsLights&&Wr(vn,Ne),_t&&K.fog===!0&&Mt.refreshFogUniforms(vn,_t),Mt.refreshMaterialUniforms(vn,K,W,st,g.state.transmissionRenderTarget[R.id]),Fo.upload(X,cs(yt),vn,D)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Fo.upload(X,cs(yt),vn,D),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Pe.setValue(X,"center",Z.center),Pe.setValue(X,"modelViewMatrix",Z.modelViewMatrix),Pe.setValue(X,"normalMatrix",Z.normalMatrix),Pe.setValue(X,"modelMatrix",Z.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const An=K.uniformsGroups;for(let Rn=0,dn=An.length;Rn<dn;Rn++){const Ge=An[Rn];G.update(Ge,rn),G.bind(Ge,rn)}}return rn}function Wr(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function ra(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,V,J){Wt.get(R.texture).__webglTexture=V,Wt.get(R.depthTexture).__webglTexture=J;const K=Wt.get(R);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=J===void 0,K.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){const J=Wt.get(R);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,J=0){z=R,N=V,U=J;let K=!0,Z=null,_t=!1,Tt=!1;if(R){const Bt=Wt.get(R);if(Bt.__useDefaultFramebuffer!==void 0)Ht.bindFramebuffer(X.FRAMEBUFFER,null),K=!1;else if(Bt.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(Bt.__hasExternalTextures)D.rebindTextures(R,Wt.get(R.texture).__webglTexture,Wt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ut=R.depthTexture;if(Bt.__boundDepthTexture!==Ut){if(Ut!==null&&Wt.has(Ut)&&(R.width!==Ut.image.width||R.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const te=R.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Tt=!0);const re=Wt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(re[V])?Z=re[V][J]:Z=re[V],_t=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?Z=Wt.get(R).__webglMultisampledFramebuffer:Array.isArray(re)?Z=re[J]:Z=re,I.copy(R.viewport),H.copy(R.scissor),Y=R.scissorTest}else I.copy(vt).multiplyScalar(W).floor(),H.copy(Ot).multiplyScalar(W).floor(),Y=qt;if(Ht.bindFramebuffer(X.FRAMEBUFFER,Z)&&K&&Ht.drawBuffers(R,Z),Ht.viewport(I),Ht.scissor(H),Ht.setScissorTest(Y),_t){const Bt=Wt.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+V,Bt.__webglTexture,J)}else if(Tt){const Bt=Wt.get(R.texture),te=V||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Bt.__webglTexture,J||0,te)}C=-1},this.readRenderTargetPixels=function(R,V,J,K,Z,_t,Tt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(zt=zt[Tt]),zt){Ht.bindFramebuffer(X.FRAMEBUFFER,zt);try{const Bt=R.texture,te=Bt.format,re=Bt.type;if(!ne.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-K&&J>=0&&J<=R.height-Z&&X.readPixels(V,J,K,Z,jt.convert(te),jt.convert(re),_t)}finally{const Bt=z!==null?Wt.get(z).__webglFramebuffer:null;Ht.bindFramebuffer(X.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(R,V,J,K,Z,_t,Tt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(zt=zt[Tt]),zt){const Bt=R.texture,te=Bt.format,re=Bt.type;if(!ne.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=R.width-K&&J>=0&&J<=R.height-Z){Ht.bindFramebuffer(X.FRAMEBUFFER,zt);const Ut=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ut),X.bufferData(X.PIXEL_PACK_BUFFER,_t.byteLength,X.STREAM_READ),X.readPixels(V,J,K,Z,jt.convert(te),jt.convert(re),0);const pe=z!==null?Wt.get(z).__webglFramebuffer:null;Ht.bindFramebuffer(X.FRAMEBUFFER,pe);const Ae=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await xm(X,Ae,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ut),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,_t),X.deleteBuffer(Ut),X.deleteSync(Ae),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,J=0){R.isTexture!==!0&&(Er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1]);const K=Math.pow(2,-J),Z=Math.floor(R.image.width*K),_t=Math.floor(R.image.height*K),Tt=V!==null?V.x:0,zt=V!==null?V.y:0;D.setTexture2D(R,0),X.copyTexSubImage2D(X.TEXTURE_2D,J,0,0,Tt,zt,Z,_t),Ht.unbindTexture()},this.copyTextureToTexture=function(R,V,J=null,K=null,Z=0){R.isTexture!==!0&&(Er("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,R=arguments[1],V=arguments[2],Z=arguments[3]||0,J=null);let _t,Tt,zt,Bt,te,re,Ut,pe,Ae;const Ce=R.isCompressedTexture?R.mipmaps[Z]:R.image;J!==null?(_t=J.max.x-J.min.x,Tt=J.max.y-J.min.y,zt=J.isBox3?J.max.z-J.min.z:1,Bt=J.min.x,te=J.min.y,re=J.isBox3?J.min.z:0):(_t=Ce.width,Tt=Ce.height,zt=Ce.depth||1,Bt=0,te=0,re=0),K!==null?(Ut=K.x,pe=K.y,Ae=K.z):(Ut=0,pe=0,Ae=0);const Ze=jt.convert(V.format),Nt=jt.convert(V.type);let yt;V.isData3DTexture?(D.setTexture3D(V,0),yt=X.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(D.setTexture2DArray(V,0),yt=X.TEXTURE_2D_ARRAY):(D.setTexture2D(V,0),yt=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,V.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,V.unpackAlignment);const Tn=X.getParameter(X.UNPACK_ROW_LENGTH),_e=X.getParameter(X.UNPACK_IMAGE_HEIGHT),rn=X.getParameter(X.UNPACK_SKIP_PIXELS),Jn=X.getParameter(X.UNPACK_SKIP_ROWS),Zt=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Ce.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ce.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Bt),X.pixelStorei(X.UNPACK_SKIP_ROWS,te),X.pixelStorei(X.UNPACK_SKIP_IMAGES,re);const Ne=R.isDataArrayTexture||R.isData3DTexture,Pe=V.isDataArrayTexture||V.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const vn=Wt.get(R),on=Wt.get(V),An=Wt.get(vn.__renderTarget),Rn=Wt.get(on.__renderTarget);Ht.bindFramebuffer(X.READ_FRAMEBUFFER,An.__webglFramebuffer),Ht.bindFramebuffer(X.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let dn=0;dn<zt;dn++)Ne&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Wt.get(R).__webglTexture,Z,re+dn),R.isDepthTexture?(Pe&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Wt.get(V).__webglTexture,Z,Ae+dn),X.blitFramebuffer(Bt,te,_t,Tt,Ut,pe,_t,Tt,X.DEPTH_BUFFER_BIT,X.NEAREST)):Pe?X.copyTexSubImage3D(yt,Z,Ut,pe,Ae+dn,Bt,te,_t,Tt):X.copyTexSubImage2D(yt,Z,Ut,pe,Ae+dn,Bt,te,_t,Tt);Ht.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Pe?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(yt,Z,Ut,pe,Ae,_t,Tt,zt,Ze,Nt,Ce.data):V.isCompressedArrayTexture?X.compressedTexSubImage3D(yt,Z,Ut,pe,Ae,_t,Tt,zt,Ze,Ce.data):X.texSubImage3D(yt,Z,Ut,pe,Ae,_t,Tt,zt,Ze,Nt,Ce):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Z,Ut,pe,_t,Tt,Ze,Nt,Ce.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Z,Ut,pe,Ce.width,Ce.height,Ze,Ce.data):X.texSubImage2D(X.TEXTURE_2D,Z,Ut,pe,_t,Tt,Ze,Nt,Ce);X.pixelStorei(X.UNPACK_ROW_LENGTH,Tn),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,_e),X.pixelStorei(X.UNPACK_SKIP_PIXELS,rn),X.pixelStorei(X.UNPACK_SKIP_ROWS,Jn),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Zt),Z===0&&V.generateMipmaps&&X.generateMipmap(yt),Ht.unbindTexture()},this.copyTextureToTexture3D=function(R,V,J=null,K=null,Z=0){return R.isTexture!==!0&&(Er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,K=arguments[1]||null,R=arguments[2],V=arguments[3],Z=arguments[4]||0),Er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,V,J,K,Z)},this.initRenderTarget=function(R){Wt.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),Ht.unbindTexture()},this.resetState=function(){N=0,U=0,z=null,Ht.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}}class _l{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new oe(t),this.near=e,this.far=i}clone(){return new _l(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ld extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Id extends _n{constructor(t=null,e=1,i=1,r,a,c,h,u,d=En,p=En,m,_){super(null,c,h,u,d,p,r,a,m,_),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xu extends Fn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Cs=new De,yu=new De,Ao=[],Mu=new si,Rx=new De,yr=new O,Mr=new js;class Lx extends O{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Rx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),Mu.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Mu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new js),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),Mr.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,c=t*a+1;for(let h=0;h<i.length;h++)i[h]=r[c+h]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(i),t.ray.intersectsSphere(Mr)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Cs),yu.multiplyMatrices(i,Cs),yr.matrixWorld=yu,yr.raycast(t,Ao);for(let c=0,h=Ao.length;c<h;c++){const u=Ao[c];u.instanceId=a,u.object=this,e.push(u)}Ao.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Id(new Float32Array(r*this.count),r,this.count,ll,ii));const a=this.morphTexture.source.data.data;let c=0;for(let d=0;d<i.length;d++)c+=i[d];const h=this.geometry.morphTargetsRelative?1:1-c,u=r*t;a[u]=h,a.set(i,u+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Dd extends Fi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Su=new De,Yc=new md,Po=new js,Co=new B;class Ix extends tn{constructor(t=new Xe,e=new Dd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,a=t.params.Points.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(r),Po.radius+=a,t.ray.intersectsSphere(Po)===!1)return;Su.copy(r).invert(),Yc.copy(t.ray).applyMatrix4(Su);const h=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=h*h,d=i.index,m=i.attributes.position;if(d!==null){const _=Math.max(0,c.start),v=Math.min(d.count,c.start+c.count);for(let M=_,w=v;M<w;M++){const x=d.getX(M);Co.fromBufferAttribute(m,x),wu(Co,x,u,r,t,e,this)}}else{const _=Math.max(0,c.start),v=Math.min(m.count,c.start+c.count);for(let M=_,w=v;M<w;M++)Co.fromBufferAttribute(m,M),wu(Co,M,u,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=r.length;a<c;a++){const h=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}}function wu(s,t,e,i,r,a,c){const h=Yc.distanceSqToPoint(s);if(h<e){const u=new B;Yc.closestPointToPoint(s,u),u.applyMatrix4(i);const d=r.ray.origin.distanceTo(u);if(d<r.near||d>r.far)return;a.push({distance:d,distanceToRay:Math.sqrt(h),point:u,index:t,face:null,faceIndex:null,barycoord:null,object:c})}}class Ks extends _n{constructor(t,e,i,r,a,c,h,u,d){super(t,e,i,r,a,c,h,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ri{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),a=0;e.push(0);for(let c=1;c<=t;c++)i=this.getPoint(c/t),a+=i.distanceTo(r),e.push(a),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let r=0;const a=i.length;let c;e?c=e:c=t*i[a-1];let h=0,u=a-1,d;for(;h<=u;)if(r=Math.floor(h+(u-h)/2),d=i[r]-c,d<0)h=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,i[r]===c)return r/(a-1);const p=i[r],_=i[r+1]-p,v=(c-p)/_;return(r+v)/(a-1)}getTangent(t,e){let r=t-1e-4,a=t+1e-4;r<0&&(r=0),a>1&&(a=1);const c=this.getPoint(r),h=this.getPoint(a),u=e||(c.isVector2?new Et:new B);return u.copy(h).sub(c).normalize(),u}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new B,r=[],a=[],c=[],h=new B,u=new De;for(let v=0;v<=t;v++){const M=v/t;r[v]=this.getTangentAt(M,new B)}a[0]=new B,c[0]=new B;let d=Number.MAX_VALUE;const p=Math.abs(r[0].x),m=Math.abs(r[0].y),_=Math.abs(r[0].z);p<=d&&(d=p,i.set(1,0,0)),m<=d&&(d=m,i.set(0,1,0)),_<=d&&i.set(0,0,1),h.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],h),c[0].crossVectors(r[0],a[0]);for(let v=1;v<=t;v++){if(a[v]=a[v-1].clone(),c[v]=c[v-1].clone(),h.crossVectors(r[v-1],r[v]),h.length()>Number.EPSILON){h.normalize();const M=Math.acos($e(r[v-1].dot(r[v]),-1,1));a[v].applyMatrix4(u.makeRotationAxis(h,M))}c[v].crossVectors(r[v],a[v])}if(e===!0){let v=Math.acos($e(a[0].dot(a[t]),-1,1));v/=t,r[0].dot(h.crossVectors(a[0],a[t]))>0&&(v=-v);for(let M=1;M<=t;M++)a[M].applyMatrix4(u.makeRotationAxis(r[M],v*M)),c[M].crossVectors(r[M],a[M])}return{tangents:r,normals:a,binormals:c}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class gl extends ri{constructor(t=0,e=0,i=1,r=1,a=0,c=Math.PI*2,h=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=c,this.aClockwise=h,this.aRotation=u}getPoint(t,e=new Et){const i=e,r=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const c=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(c?a=0:a=r),this.aClockwise===!0&&!c&&(a===r?a=-r:a=a-r);const h=this.aStartAngle+t*a;let u=this.aX+this.xRadius*Math.cos(h),d=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const p=Math.cos(this.aRotation),m=Math.sin(this.aRotation),_=u-this.aX,v=d-this.aY;u=_*p-v*m+this.aX,d=_*m+v*p+this.aY}return i.set(u,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Dx extends gl{constructor(t,e,i,r,a,c){super(t,e,i,i,r,a,c),this.isArcCurve=!0,this.type="ArcCurve"}}function vl(){let s=0,t=0,e=0,i=0;function r(a,c,h,u){s=a,t=h,e=-3*a+3*c-2*h-u,i=2*a-2*c+h+u}return{initCatmullRom:function(a,c,h,u,d){r(c,h,d*(h-a),d*(u-c))},initNonuniformCatmullRom:function(a,c,h,u,d,p,m){let _=(c-a)/d-(h-a)/(d+p)+(h-c)/p,v=(h-c)/p-(u-c)/(p+m)+(u-h)/m;_*=p,v*=p,r(c,h,_,v)},calc:function(a){const c=a*a,h=c*a;return s+t*a+e*c+i*h}}}const Ro=new B,nc=new vl,ic=new vl,sc=new vl;class Ho extends ri{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new B){const i=e,r=this.points,a=r.length,c=(a-(this.closed?0:1))*t;let h=Math.floor(c),u=c-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/a)+1)*a:u===0&&h===a-1&&(h=a-2,u=1);let d,p;this.closed||h>0?d=r[(h-1)%a]:(Ro.subVectors(r[0],r[1]).add(r[0]),d=Ro);const m=r[h%a],_=r[(h+1)%a];if(this.closed||h+2<a?p=r[(h+2)%a]:(Ro.subVectors(r[a-1],r[a-2]).add(r[a-1]),p=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){const v=this.curveType==="chordal"?.5:.25;let M=Math.pow(d.distanceToSquared(m),v),w=Math.pow(m.distanceToSquared(_),v),x=Math.pow(_.distanceToSquared(p),v);w<1e-4&&(w=1),M<1e-4&&(M=w),x<1e-4&&(x=w),nc.initNonuniformCatmullRom(d.x,m.x,_.x,p.x,M,w,x),ic.initNonuniformCatmullRom(d.y,m.y,_.y,p.y,M,w,x),sc.initNonuniformCatmullRom(d.z,m.z,_.z,p.z,M,w,x)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(d.x,m.x,_.x,p.x,this.tension),ic.initCatmullRom(d.y,m.y,_.y,p.y,this.tension),sc.initCatmullRom(d.z,m.z,_.z,p.z,this.tension));return i.set(nc.calc(u),ic.calc(u),sc.calc(u)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new B().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Eu(s,t,e,i,r){const a=(i-t)*.5,c=(r-e)*.5,h=s*s,u=s*h;return(2*e-2*i+a+c)*u+(-3*e+3*i-2*a-c)*h+a*s+e}function Nx(s,t){const e=1-s;return e*e*t}function Ux(s,t){return 2*(1-s)*s*t}function Ox(s,t){return s*s*t}function Rr(s,t,e,i){return Nx(s,t)+Ux(s,e)+Ox(s,i)}function Fx(s,t){const e=1-s;return e*e*e*t}function zx(s,t){const e=1-s;return 3*e*e*s*t}function Bx(s,t){return 3*(1-s)*s*s*t}function kx(s,t){return s*s*s*t}function Lr(s,t,e,i,r){return Fx(s,t)+zx(s,e)+Bx(s,i)+kx(s,r)}class Nd extends ri{constructor(t=new Et,e=new Et,i=new Et,r=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Et){const i=e,r=this.v0,a=this.v1,c=this.v2,h=this.v3;return i.set(Lr(t,r.x,a.x,c.x,h.x),Lr(t,r.y,a.y,c.y,h.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hx extends ri{constructor(t=new B,e=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new B){const i=e,r=this.v0,a=this.v1,c=this.v2,h=this.v3;return i.set(Lr(t,r.x,a.x,c.x,h.x),Lr(t,r.y,a.y,c.y,h.y),Lr(t,r.z,a.z,c.z,h.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ud extends ri{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gx extends ri{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Od extends ri{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){const i=e,r=this.v0,a=this.v1,c=this.v2;return i.set(Rr(t,r.x,a.x,c.x),Rr(t,r.y,a.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fd extends ri{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){const i=e,r=this.v0,a=this.v1,c=this.v2;return i.set(Rr(t,r.x,a.x,c.x),Rr(t,r.y,a.y,c.y),Rr(t,r.z,a.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zd extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const i=e,r=this.points,a=(r.length-1)*t,c=Math.floor(a),h=a-c,u=r[c===0?c:c-1],d=r[c],p=r[c>r.length-2?r.length-1:c+1],m=r[c>r.length-3?r.length-1:c+2];return i.set(Eu(h,u.x,d.x,p.x,m.x),Eu(h,u.y,d.y,p.y,m.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new Et().fromArray(r))}return this}}var jc=Object.freeze({__proto__:null,ArcCurve:Dx,CatmullRomCurve3:Ho,CubicBezierCurve:Nd,CubicBezierCurve3:Hx,EllipseCurve:gl,LineCurve:Ud,LineCurve3:Gx,QuadraticBezierCurve:Od,QuadraticBezierCurve3:Fd,SplineCurve:zd});class Vx extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let a=0;for(;a<r.length;){if(r[a]>=i){const c=r[a]-i,h=this.curves[a],u=h.getLength(),d=u===0?0:1-c/u;return h.getPointAt(d,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,a=this.curves;r<a.length;r++){const c=a[r],h=c.isEllipseCurve?t*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?t*c.points.length:t,u=c.getPoints(h);for(let d=0;d<u.length;d++){const p=u[d];i&&i.equals(p)||(e.push(p),i=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new jc[r.type]().fromJSON(r))}return this}}class Wx extends Vx{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Ud(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const a=new Od(this.currentPoint.clone(),new Et(t,e),new Et(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,a,c){const h=new Nd(this.currentPoint.clone(),new Et(t,e),new Et(i,r),new Et(a,c));return this.curves.push(h),this.currentPoint.set(a,c),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new zd(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,a,c){const h=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+h,e+u,i,r,a,c),this}absarc(t,e,i,r,a,c){return this.absellipse(t,e,i,i,r,a,c),this}ellipse(t,e,i,r,a,c,h,u){const d=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+d,e+p,i,r,a,c,h,u),this}absellipse(t,e,i,r,a,c,h,u){const d=new gl(t,e,i,r,a,c,h,u);if(this.curves.length>0){const m=d.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(d);const p=d.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Qo extends Xe{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=$e(r,0,Math.PI*2);const a=[],c=[],h=[],u=[],d=[],p=1/e,m=new B,_=new Et,v=new B,M=new B,w=new B;let x=0,g=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:x=t[T+1].x-t[T].x,g=t[T+1].y-t[T].y,v.x=g*1,v.y=-x,v.z=g*0,w.copy(v),v.normalize(),u.push(v.x,v.y,v.z);break;case t.length-1:u.push(w.x,w.y,w.z);break;default:x=t[T+1].x-t[T].x,g=t[T+1].y-t[T].y,v.x=g*1,v.y=-x,v.z=g*0,M.copy(v),v.x+=w.x,v.y+=w.y,v.z+=w.z,v.normalize(),u.push(v.x,v.y,v.z),w.copy(M)}for(let T=0;T<=e;T++){const P=i+T*p*r,E=Math.sin(P),k=Math.cos(P);for(let N=0;N<=t.length-1;N++){m.x=t[N].x*E,m.y=t[N].y,m.z=t[N].x*k,c.push(m.x,m.y,m.z),_.x=T/e,_.y=N/(t.length-1),h.push(_.x,_.y);const U=u[3*N+0]*E,z=u[3*N+1],C=u[3*N+0]*k;d.push(U,z,C)}}for(let T=0;T<e;T++)for(let P=0;P<t.length-1;P++){const E=P+T*t.length,k=E,N=E+t.length,U=E+t.length+1,z=E+1;a.push(k,N,z),a.push(U,z,N)}this.setIndex(a),this.setAttribute("position",new ge(c,3)),this.setAttribute("uv",new ge(h,2)),this.setAttribute("normal",new ge(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qo(t.points,t.segments,t.phiStart,t.phiLength)}}class Sn extends Qo{constructor(t=1,e=1,i=4,r=8){const a=new Wx;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:r}}static fromJSON(t){return new Sn(t.radius,t.length,t.capSegments,t.radialSegments)}}class is extends Xe{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const a=[],c=[],h=[],u=[],d=new B,p=new Et;c.push(0,0,0),h.push(0,0,1),u.push(.5,.5);for(let m=0,_=3;m<=e;m++,_+=3){const v=i+m/e*r;d.x=t*Math.cos(v),d.y=t*Math.sin(v),c.push(d.x,d.y,d.z),h.push(0,0,1),p.x=(c[_]/t+1)/2,p.y=(c[_+1]/t+1)/2,u.push(p.x,p.y)}for(let m=1;m<=e;m++)a.push(m,m+1,0);this.setIndex(a),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class be extends Xe{constructor(t=1,e=1,i=1,r=32,a=1,c=!1,h=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:a,openEnded:c,thetaStart:h,thetaLength:u};const d=this;r=Math.floor(r),a=Math.floor(a);const p=[],m=[],_=[],v=[];let M=0;const w=[],x=i/2;let g=0;T(),c===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(p),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(v,2));function T(){const E=new B,k=new B;let N=0;const U=(e-t)/i;for(let z=0;z<=a;z++){const C=[],S=z/a,I=S*(e-t)+t;for(let H=0;H<=r;H++){const Y=H/r,et=Y*u+h,it=Math.sin(et),tt=Math.cos(et);k.x=I*it,k.y=-S*i+x,k.z=I*tt,m.push(k.x,k.y,k.z),E.set(it,U,tt).normalize(),_.push(E.x,E.y,E.z),v.push(Y,1-S),C.push(M++)}w.push(C)}for(let z=0;z<r;z++)for(let C=0;C<a;C++){const S=w[C][z],I=w[C+1][z],H=w[C+1][z+1],Y=w[C][z+1];(t>0||C!==0)&&(p.push(S,I,Y),N+=3),(e>0||C!==a-1)&&(p.push(I,H,Y),N+=3)}d.addGroup(g,N,0),g+=N}function P(E){const k=M,N=new Et,U=new B;let z=0;const C=E===!0?t:e,S=E===!0?1:-1;for(let H=1;H<=r;H++)m.push(0,x*S,0),_.push(0,S,0),v.push(.5,.5),M++;const I=M;for(let H=0;H<=r;H++){const et=H/r*u+h,it=Math.cos(et),tt=Math.sin(et);U.x=C*tt,U.y=x*S,U.z=C*it,m.push(U.x,U.y,U.z),_.push(0,S,0),N.x=it*.5+.5,N.y=tt*.5*S+.5,v.push(N.x,N.y),M++}for(let H=0;H<r;H++){const Y=k+H,et=I+H;E===!0?p.push(et,et+1,Y):p.push(et+1,et,Y),z+=3}d.addGroup(g,z,E===!0?1:2),g+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new be(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zn extends be{constructor(t=1,e=1,i=32,r=1,a=!1,c=0,h=Math.PI*2){super(0,t,e,i,r,a,c,h),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:h}}static fromJSON(t){return new zn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xl extends Xe{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const a=[],c=[];h(r),d(i),p(),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(a.slice(),3)),this.setAttribute("uv",new ge(c,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function h(T){const P=new B,E=new B,k=new B;for(let N=0;N<e.length;N+=3)v(e[N+0],P),v(e[N+1],E),v(e[N+2],k),u(P,E,k,T)}function u(T,P,E,k){const N=k+1,U=[];for(let z=0;z<=N;z++){U[z]=[];const C=T.clone().lerp(E,z/N),S=P.clone().lerp(E,z/N),I=N-z;for(let H=0;H<=I;H++)H===0&&z===N?U[z][H]=C:U[z][H]=C.clone().lerp(S,H/I)}for(let z=0;z<N;z++)for(let C=0;C<2*(N-z)-1;C++){const S=Math.floor(C/2);C%2===0?(_(U[z][S+1]),_(U[z+1][S]),_(U[z][S])):(_(U[z][S+1]),_(U[z+1][S+1]),_(U[z+1][S]))}}function d(T){const P=new B;for(let E=0;E<a.length;E+=3)P.x=a[E+0],P.y=a[E+1],P.z=a[E+2],P.normalize().multiplyScalar(T),a[E+0]=P.x,a[E+1]=P.y,a[E+2]=P.z}function p(){const T=new B;for(let P=0;P<a.length;P+=3){T.x=a[P+0],T.y=a[P+1],T.z=a[P+2];const E=x(T)/2/Math.PI+.5,k=g(T)/Math.PI+.5;c.push(E,1-k)}M(),m()}function m(){for(let T=0;T<c.length;T+=6){const P=c[T+0],E=c[T+2],k=c[T+4],N=Math.max(P,E,k),U=Math.min(P,E,k);N>.9&&U<.1&&(P<.2&&(c[T+0]+=1),E<.2&&(c[T+2]+=1),k<.2&&(c[T+4]+=1))}}function _(T){a.push(T.x,T.y,T.z)}function v(T,P){const E=T*3;P.x=t[E+0],P.y=t[E+1],P.z=t[E+2]}function M(){const T=new B,P=new B,E=new B,k=new B,N=new Et,U=new Et,z=new Et;for(let C=0,S=0;C<a.length;C+=9,S+=6){T.set(a[C+0],a[C+1],a[C+2]),P.set(a[C+3],a[C+4],a[C+5]),E.set(a[C+6],a[C+7],a[C+8]),N.set(c[S+0],c[S+1]),U.set(c[S+2],c[S+3]),z.set(c[S+4],c[S+5]),k.copy(T).add(P).add(E).divideScalar(3);const I=x(k);w(N,S+0,T,I),w(U,S+2,P,I),w(z,S+4,E,I)}}function w(T,P,E,k){k<0&&T.x===1&&(c[P]=T.x-1),E.x===0&&E.z===0&&(c[P]=k/2/Math.PI+.5)}function x(T){return Math.atan2(T.z,-T.x)}function g(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xl(t.vertices,t.indices,t.radius,t.details)}}class Go extends xl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],c=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,c,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Go(t.radius,t.detail)}}class Vo extends Xe{constructor(t=.5,e=1,i=32,r=1,a=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:c},i=Math.max(3,i),r=Math.max(1,r);const h=[],u=[],d=[],p=[];let m=t;const _=(e-t)/r,v=new B,M=new Et;for(let w=0;w<=r;w++){for(let x=0;x<=i;x++){const g=a+x/i*c;v.x=m*Math.cos(g),v.y=m*Math.sin(g),u.push(v.x,v.y,v.z),d.push(0,0,1),M.x=(v.x/e+1)/2,M.y=(v.y/e+1)/2,p.push(M.x,M.y)}m+=_}for(let w=0;w<r;w++){const x=w*(i+1);for(let g=0;g<i;g++){const T=g+x,P=T,E=T+i+1,k=T+i+2,N=T+1;h.push(P,E,N),h.push(E,k,N)}}this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Jt extends Xe{constructor(t=1,e=32,i=16,r=0,a=Math.PI*2,c=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:a,thetaStart:c,thetaLength:h},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const u=Math.min(c+h,Math.PI);let d=0;const p=[],m=new B,_=new B,v=[],M=[],w=[],x=[];for(let g=0;g<=i;g++){const T=[],P=g/i;let E=0;g===0&&c===0?E=.5/e:g===i&&u===Math.PI&&(E=-.5/e);for(let k=0;k<=e;k++){const N=k/e;m.x=-t*Math.cos(r+N*a)*Math.sin(c+P*h),m.y=t*Math.cos(c+P*h),m.z=t*Math.sin(r+N*a)*Math.sin(c+P*h),M.push(m.x,m.y,m.z),_.copy(m).normalize(),w.push(_.x,_.y,_.z),x.push(N+E,1-P),T.push(d++)}p.push(T)}for(let g=0;g<i;g++)for(let T=0;T<e;T++){const P=p[g][T+1],E=p[g][T],k=p[g+1][T],N=p[g+1][T+1];(g!==0||c>0)&&v.push(P,E,N),(g!==i-1||u<Math.PI)&&v.push(E,k,N)}this.setIndex(v),this.setAttribute("position",new ge(M,3)),this.setAttribute("normal",new ge(w,3)),this.setAttribute("uv",new ge(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class We extends Xe{constructor(t=1,e=.4,i=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);const c=[],h=[],u=[],d=[],p=new B,m=new B,_=new B;for(let v=0;v<=i;v++)for(let M=0;M<=r;M++){const w=M/r*a,x=v/i*Math.PI*2;m.x=(t+e*Math.cos(x))*Math.cos(w),m.y=(t+e*Math.cos(x))*Math.sin(w),m.z=e*Math.sin(x),h.push(m.x,m.y,m.z),p.x=t*Math.cos(w),p.y=t*Math.sin(w),_.subVectors(m,p).normalize(),u.push(_.x,_.y,_.z),d.push(M/r),d.push(v/i)}for(let v=1;v<=i;v++)for(let M=1;M<=r;M++){const w=(r+1)*v+M-1,x=(r+1)*(v-1)+M-1,g=(r+1)*(v-1)+M,T=(r+1)*v+M;c.push(w,x,T),c.push(x,g,T)}this.setIndex(c),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class yl extends Xe{constructor(t=new Fd(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:a};const c=t.computeFrenetFrames(e,a);this.tangents=c.tangents,this.normals=c.normals,this.binormals=c.binormals;const h=new B,u=new B,d=new Et;let p=new B;const m=[],_=[],v=[],M=[];w(),this.setIndex(M),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(v,2));function w(){for(let P=0;P<e;P++)x(P);x(a===!1?e:0),T(),g()}function x(P){p=t.getPointAt(P/e,p);const E=c.normals[P],k=c.binormals[P];for(let N=0;N<=r;N++){const U=N/r*Math.PI*2,z=Math.sin(U),C=-Math.cos(U);u.x=C*E.x+z*k.x,u.y=C*E.y+z*k.y,u.z=C*E.z+z*k.z,u.normalize(),_.push(u.x,u.y,u.z),h.x=p.x+i*u.x,h.y=p.y+i*u.y,h.z=p.z+i*u.z,m.push(h.x,h.y,h.z)}}function g(){for(let P=1;P<=e;P++)for(let E=1;E<=r;E++){const k=(r+1)*(P-1)+(E-1),N=(r+1)*P+(E-1),U=(r+1)*P+E,z=(r+1)*(P-1)+E;M.push(k,N,z),M.push(N,U,z)}}function T(){for(let P=0;P<=e;P++)for(let E=0;E<=r;E++)d.x=P/e,d.y=E/r,v.push(d.x,d.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new yl(new jc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class qn extends Fi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ns extends qn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Xx extends Fi{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new oe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Bd extends Fi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ml extends tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class kd extends Ml{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const rc=new De,bu=new B,Tu=new B;class Hd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),Tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tu),e.updateMatrixWorld(),rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Au=new De,Sr=new B,oc=new B;class Zx extends Hd{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,r=this.matrix,a=t.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Sr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Sr),oc.copy(i.position),oc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(oc),i.updateMatrixWorld(),r.makeTranslation(-Sr.x,-Sr.y,-Sr.z),Au.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au)}}class qx extends Ml{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Zx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Yx extends Hd{constructor(){super(new Ed(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gd extends Ml{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Yx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sl);const jx=()=>({palms:[],bushes:[],rocks:[],grass:null,taxi:null,sedan:null,van:null,cone:null});let Jx=jx();function Pu(){return Jx}function Cu(s,t){if(!s)return null;const e=s.clone(!0);e.updateMatrixWorld(!0);let i=new si().setFromObject(e),r=i.getSize(new B);r.y<r.z*.42&&r.z>r.x&&(e.rotation.x=-Math.PI/2,e.updateMatrixWorld(!0),i=new si().setFromObject(e),r=i.getSize(new B));const a=t/Math.max(r.y,.001);return e.scale.setScalar(a),e.position.y-=i.min.y*a,e.updateMatrixWorld(!0),e.traverse(c=>{c instanceof O&&(c.castShadow=!0,c.receiveShadow=!0)}),e}let Vd=null;function Kx(s){Vd=s}function Ru(){return Vd}function ta(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const i=e.getContext("2d");if(!i)throw new Error("canvas");return{el:e,ctx:i}}function ea(s,t=1,e=1){const i=new Ks(s);return i.colorSpace=je,i.anisotropy=4,i.wrapS=Nr,i.wrapT=Nr,i.repeat.set(t,e),i}function Bs(s,t,e,i=1024,r=512){const{el:a,ctx:c}=ta(i,r);return c.fillStyle=t,c.fillRect(0,0,i,r),c.strokeStyle=e,c.lineWidth=18,c.strokeRect(16,16,i-32,r-32),c.fillStyle=e,c.textAlign="center",c.textBaseline="middle",s.forEach((h,u)=>{c.font=u===0?"700 92px Poppins, sans-serif":"600 46px Jost, sans-serif",c.fillText(h,i/2,r/2+(u-(s.length-1)/2)*78,i-80)}),ea(a)}function Jc(s){const{el:t,ctx:e}=ta(256,128);return e.fillStyle="#f7f3e4",e.fillRect(0,0,256,128),e.strokeStyle="#121212",e.lineWidth=10,e.strokeRect(6,6,244,116),e.fillStyle="#121212",e.font="700 58px Poppins, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(s,128,70),ea(t)}function $x(s){const{el:t,ctx:e}=ta(256,128);return e.fillStyle="#111111",e.fillRect(0,0,256,128),e.strokeStyle="#f0c419",e.lineWidth=10,e.strokeRect(6,6,244,116),e.fillStyle="#f0c419",e.font="700 52px Poppins, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(s,128,70),ea(t)}function Wd(s){const{el:t,ctx:e}=ta(1024,1024);e.fillStyle="#121212",e.fillRect(0,0,1024,1024),e.fillStyle="#f6f1e6",e.textAlign="center",e.textBaseline="middle";const i=s.split(" "),r=i.length>2?92:i.join("").length>8?118:148;return e.font=`700 ${r}px Poppins, sans-serif`,i.forEach((a,c)=>{e.fillText(a,512,512+(c-(i.length-1)/2)*(r+18),920)}),ea(t)}const Qx=(()=>{const s=new Uint8Array([92,78,70,255,168,150,132,255,226,214,196,255,255,255,255,255]),t=new Id(s,4,1);return t.minFilter=En,t.magFilter=En,t.needsUpdate=!0,t.colorSpace=je,t})();function _i(s){const t=new O(new is(s,20),new le({color:0,transparent:!0,opacity:.34,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.035,t}function It(s,t={}){const{metalness:e,roughness:i,...r}=t;return new Xx({color:s,gradientMap:Qx,...r})}function un(s,t={}){return new qn({color:s,roughness:.72,metalness:.04,...t})}function Kc(s){s.traverse(t=>{t instanceof O&&(t.castShadow=!0,t.receiveShadow=!0)})}function Fr(s=.23,t=.07){const e=new Ue,i=new O(new We(s,t,10,18),It(1315860,{roughness:.92}));i.rotation.y=Math.PI/2;const r=new O(new be(s*.38,s*.38,t*1.3,12),It(14014684,{metalness:.65,roughness:.28}));r.rotation.z=Math.PI/2;const a=new O(new Gt(t*.4,s*1.15,.02),It(11580600,{metalness:.5}));return e.add(i,r,a),e}function $c(s,t,e){const i=new Ue,r=It(13636122,{metalness:.42,roughness:.22}),a=It(1746598,{metalness:.28,roughness:.28}),c=It(1513239,{roughness:.62}),h=It(14212836,{metalness:.78,roughness:.22}),u=It(1710618,{roughness:.88}),d=new O(new Gt(.42,.04,.7),It(2763306,{roughness:.8}));d.position.set(0,.34,.08);const p=new O(new Sn(.055,.46,4,8),r);p.rotation.x=Math.PI/2,p.position.set(0,.42,.02);const m=new O(new Sn(.16,.28,4,10),r);m.rotation.x=Math.PI/2,m.position.set(0,.54,-.34);const _=new O(new Jt(.16,12,10),r);_.scale.set(.55,.85,1.55),_.position.set(-.2,.5,-.06);const v=_.clone();v.position.x=.2;const M=new O(new Gt(.04,.08,.42),a);M.position.set(.2,.56,-.18);const w=new O(new be(.22,.26,.5,16,1,!1,0,Math.PI),r);w.rotation.y=Math.PI,w.position.set(0,.58,.42);const x=new O(new We(.22,.018,8,16,Math.PI),h);x.rotation.y=Math.PI,x.position.set(0,.82,.42);const g=new O(new Jt(.18,14,10),c);g.scale.set(1.05,.38,1.45),g.position.set(0,.78,-.18);const T=new O(new Gt(.02,.012,.34),It(13157044));T.position.set(0,.86,-.18);const P=new O(new We(.12,.016,8,14,Math.PI),h);P.rotation.x=Math.PI/2,P.position.set(0,.78,-.48);const E=new O(new We(.26,.034,8,16,Math.PI*1.2),r);E.rotation.y=Math.PI/2,E.position.set(0,.3,-.54);const k=new O(new We(.25,.03,8,14,Math.PI),r);k.rotation.y=Math.PI/2,k.position.set(0,.28,.58);const N=Fr(.23,.065);N.position.set(0,.24,.58);const U=Fr(.23,.07);U.position.set(0,.24,-.52);const z=new Ue,C=new O(new be(.02,.026,.42,8),h);C.position.set(0,.92,.38),C.rotation.x=-.16;const S=new O(new be(.016,.016,.82,8),h);S.rotation.z=Math.PI/2,S.position.set(0,1.12,.34);const I=new O(new be(.028,.028,.14,8),u);I.rotation.z=Math.PI/2,I.position.set(-.38,1.12,.34);const H=I.clone();H.position.x=.38;const Y=new O(new Gt(.12,.012,.02),h);Y.position.set(-.3,1.1,.4);const et=Y.clone();et.position.x=.3;const it=new O(new Jt(.048,10,8),h);it.scale.set(1,.7,.32),it.position.set(-.44,1.3,.34);const tt=it.clone();tt.position.x=.44,z.add(C,S,I,H,Y,et,it,tt);const st=new O(new Jt(.08,12,10),It(16774866,{emissive:16769162,emissiveIntensity:1.4,roughness:.2}));st.scale.set(1,.82,.65),st.position.set(0,.76,.66);const W=new O(new Gt(.16,.05,.03),new le({color:16722474}));W.position.set(0,.6,-.66);const xt=new O(new Jt(.028,8,6),new le({color:16756736}));xt.position.set(-.16,.58,-.64);const at=xt.clone();at.position.x=.16;const vt=new O(new ze(.36,.15),new le({map:$x(s)}));vt.position.set(0,.48,-.68),vt.rotation.y=Math.PI;const Ot=new Ue,qt=It(13010498,{roughness:.7}),Q=It(16052196,{roughness:.72}),rt=It(2371652,{roughness:.82}),ft=new O(new Sn(.16,.3,5,10),Q);ft.position.set(0,1.16,-.12),ft.rotation.x=.28;const mt=new O(new Jt(.07,8,6),Q);mt.position.set(-.16,1.28,-.08);const Ft=mt.clone();Ft.position.x=.16;const Xt=new O(new ze(.42,.46),new le({map:Wd(t)}));Xt.position.set(0,1.16,-.3),Xt.rotation.y=Math.PI,Xt.rotation.x=-.28;const $t=new O(new Jt(.13,10,8),rt);$t.position.set(0,.9,-.14);const ve=new O(new Sn(.055,.2,3,6),rt);ve.position.set(-.1,.72,-.02),ve.rotation.x=1.05;const Qt=ve.clone();Qt.position.x=.1;const Me=new O(new Sn(.042,.18,3,6),qt);Me.position.set(-.11,.5,.14);const X=Me.clone();X.position.x=.11;const Je=new O(new Gt(.09,.05,.18),It(16052714));Je.position.set(-.11,.38,.2);const ue=Je.clone();ue.position.x=.11;const ne=new O(new Sn(.038,.3,3,6),qt);ne.position.set(-.22,1.1,.1),ne.rotation.x=1.05,ne.rotation.z=.38;const Ht=ne.clone();Ht.position.x=.22,Ht.rotation.z=-.38;const we=new O(new Jt(.04,8,6),qt);we.position.set(-.36,1.12,.34);const Wt=we.clone();Wt.position.x=.36;const D=new O(new be(.045,.05,.08,8),qt);D.position.set(0,1.38,-.06);const A=e==="white"?16053492:e==="invite"?13938487:1842204,j=new O(new Jt(.168,16,12),It(A,{roughness:.22,metalness:.18}));j.scale.set(1,.9,1.08),j.position.set(0,1.52,-.04);const lt=new O(new Jt(.15,14,10,0,Math.PI*2,.2,Math.PI*.38),It(1714224,{metalness:.5,roughness:.1,transparent:!0,opacity:.82}));lt.rotation.x=1.2,lt.position.set(0,1.5,.04);const ut=new O(new We(.155,.014,6,16),It(15778841,{roughness:.35}));ut.rotation.x=Math.PI/2,ut.position.set(0,1.5,-.02);const ot=new O(new We(.12,.008,6,12,Math.PI),It(2236962));ot.rotation.x=.4,ot.position.set(0,1.46,-.08);const Dt=new O(new ze(.055,.26),new qn({color:13636122,side:ke,roughness:.65}));Dt.position.set(.13,1.22,-.2),Dt.rotation.x=-1.05,Dt.rotation.z=.16;const Mt=new O(new ze(.045,.08),new qn({color:15778841,side:ke,roughness:.65}));Mt.position.set(0,-.15,0),Dt.add(Mt),Ot.add(ft,mt,Ft,Xt,$t,ve,Qt,Me,X,Je,ue,ne,Ht,we,Wt,D,j,lt,ut,ot,Dt),i.userData.scarf=Dt,i.userData.rider=Ot;const Pt=new O(new be(.028,.034,.28,8),h);Pt.rotation.x=Math.PI/2,Pt.position.set(.2,.34,-.58);const de=new O(new be(.038,.038,.16,8),h);de.rotation.x=Math.PI/2,de.position.set(.2,.34,-.72);const pt=[];for(const Vt of[-.2,.2]){const Yt=Pt.clone();Yt.position.x=Vt;const Rt=de.clone();Rt.position.x=Vt;const ae=new O(new zn(.16,1.7,8),new le({color:16742936,transparent:!0,opacity:.92}));ae.rotation.x=-Math.PI/2,ae.position.set(Vt,.3,-1.55);const jt=new O(new zn(.05,.62,7),new le({color:16773544,transparent:!0,opacity:.95}));jt.rotation.x=-Math.PI/2,jt.position.set(Vt,.32,-1.12);const xe=new O(new Jt(.045,6,5),new le({color:16756736,transparent:!0,opacity:.7}));xe.scale.set(.8,.8,1.8),xe.position.set(Vt,.32,-1.62),ae.visible=!1,jt.visible=!1,xe.visible=!1,pt.push(ae,jt,xe),i.add(Yt,Rt,ae,jt,xe)}i.add(d,p,m,_,v,M,w,x,g,T,P,E,k,N,U,z,st,W,xt,at,vt,Ot),i.userData.torso=Xt,i.userData.spin=[N,U],i.userData.flame=pt;const Lt=new O(new zn(.55,3.2,12,1,!0),new le({color:16773570,transparent:!0,opacity:.12,depthWrite:!1,side:ke}));return Lt.rotation.x=Math.PI/2,Lt.position.set(0,.55,2.1),i}function ty(s,t){const i=s.userData.torso.material;i.map=Wd(t),i.needsUpdate=!0}const Lu={morjim:{ramp:"MORJIM PWD",barrier:"MORJIM PWD",dest:"ASHWEM"},mapusa:{ramp:"MAPUSA MARKET",barrier:"MAPUSA PWD",dest:"MAPUSA"},baga:{ramp:"BAGA LANE",barrier:"BAGA PWD",dest:"CALANGUTE"},panjim:{ramp:"PANJIM TRAFFIC",barrier:"PANJIM TRAFFIC",dest:"PANJIM"},valpoi:{ramp:"VALPOI GHAT",barrier:"VALPOI PWD",dest:"VALPOI"}};function ey(s){return Lu[s]||Lu.morjim}function ny(s,t,e="morjim"){const i=ey(e),r=new Ue;if(s==="bus"){const a=new O(new Gt(1.98,1.35,5.15),It(16250094,{roughness:.32}));a.position.y=1.12;const c=new O(new Jt(.96,12,8),It(16054267,{roughness:.32}));c.scale.set(1.02,.7,.52),c.position.set(0,1.05,2.28);const h=new O(new Gt(2.02,.28,5.2),It(1920913));h.position.y=1.28;const u=new O(new Gt(2.03,.12,5.2),It(14904108));u.position.y=1.02,r.add(u);const d=new O(new Gt(2,.28,5.18),It(1457784));d.position.y=.52;const p=new O(new Jt(.98,12,8),It(16251903));p.scale.set(1.02,.26,2.45),p.position.y=1.78,r.add(d);const m=It(9352392,{metalness:.35,roughness:.12,transparent:!0,opacity:.88}),_=new O(new ze(1.55,.72),m);_.position.set(0,1.46,2.56);const v=_.clone();v.position.z=-2.56,v.rotation.y=Math.PI;for(const E of[-1.4,-.4,.6,1.5]){const k=new O(new ze(.72,.46),m);k.position.set(.94,1.32,E),k.rotation.y=Math.PI/2;const N=k.clone();N.position.x=-.94,N.rotation.y=-Math.PI/2,r.add(k,N)}const M=new O(new Jt(.11,8,6),It(16773828,{emissive:16769162,emissiveIntensity:.9}));M.position.set(-.55,.72,2.52);const w=M.clone();w.position.x=.55;const x=new O(new Gt(.22,.12,.04),It(16722474,{emissive:11145232,emissiveIntensity:.8}));x.position.set(-.6,.85,-2.56);const g=x.clone();g.position.x=.6;for(const[E,k]of[[-.78,1.5],[.78,1.5],[-.78,-1.35],[.78,-1.35],[-.78,-1.7],[.78,-1.7]]){const N=Fr(.32,.1);N.position.set(E,.34,k),r.add(N)}const T=new O(new ze(1.35,.32),new le({map:Jc("KADAMBA")}));T.position.set(0,1.62,-2.55),T.rotation.y=Math.PI;const P=new O(new ze(1.25,.26),new le({map:Bs([i.dest],"#111111","#f0c419",512,128)}));P.position.set(0,1.82,2.55),r.add(a,c,h,p,_,v,M,w,x,g,T,P,_i(1.6))}else if(s==="cow"){const a=It(16052194,{roughness:.85}),c=It(8011298,{roughness:.86}),h=new O(new Jt(.46,12,10),a);h.scale.set(.62,.58,1.95),h.position.y=1.16;const u=new O(new Jt(.28,10,8),It(15258292));u.scale.set(.9,.45,1.5),u.position.set(0,.82,.02);const d=new O(new Jt(.2,8,6),a);d.position.set(0,1.18,.22);const p=new O(new Jt(.24,10,8),a);p.scale.set(.9,.82,1.2),p.position.set(0,.98,.82);const m=new O(new be(.12,.16,.28,8),a);m.position.set(0,.92,.62),m.rotation.x=.7,r.add(m);const _=new O(new Jt(.09,6,6),a);_.scale.set(.45,1.15,.35),_.position.set(-.2,1.05,.74);const v=_.clone();v.position.x=.2;const M=new O(new Jt(.12,8,6),It(15186084));M.position.set(0,.86,1.05);const w=new O(new zn(.035,.28,6),It(15259568));w.position.set(-.12,1.22,.74),w.rotation.z=.7;const x=w.clone();x.position.x=.12,x.rotation.z=-.7;const g=new O(new Jt(.22,8,6),c);g.scale.set(1.05,.62,1.45),g.position.set(.24,.98,.04);const T=g.clone();T.position.set(-.2,.94,-.28),T.scale.set(.9,.55,1.15);const P=g.clone();P.position.set(.08,1.02,-.42),P.scale.set(.7,.45,.8);const E=new O(new be(.028,.02,.62,6),a);E.position.set(0,.78,-.92),E.rotation.x=.35;const k=new O(new Jt(.07,6,6),c);k.position.set(0,.46,-1.02),r.add(P,k);for(const[N,U]of[[-.3,.42],[.3,.42],[-.3,-.5],[.3,-.5]]){const z=new O(new be(.05,.058,.86,6),It(12888194));z.position.set(N,.44,U);const C=new O(new be(.062,.062,.07,6),It(2763306));C.position.set(N,.04,U),r.add(z,C)}r.add(h,u,d,p,_,v,M,w,x,g,T,E,_i(.95)),r.scale.setScalar(1.28)}else if(s==="rival"){const a=ry(t);r.add(a,_i(.7)),r.userData.spin=a.userData.spin,r.userData.rider=a.userData.rider}else if(s==="boost"){const a=new O(new We(.72,.07,8,22),new le({color:4063114}));a.rotation.x=Math.PI/2,a.position.y=.85;const c=new O(new We(.52,.045,8,22),new le({color:16765514}));c.rotation.x=Math.PI/2,c.position.y=.85;const h=new O(new is(.46,18),new le({color:8257456,transparent:!0,opacity:.28,side:ke}));h.rotation.x=-Math.PI/2,h.position.y=.06,r.add(a,c,h,_i(.55)),r.userData.orb=a}else if(s==="ramp"){const a=new O(new Gt(2.7,.18,3.6),It(15778841,{roughness:.45}));a.position.set(0,.62,.1),a.rotation.x=-.38;const c=new O(new Gt(2.75,1.05,.2),It(1513239));c.position.set(0,.55,1.7);for(let p=0;p<7;p++){const m=new O(new Gt(2.72,.05,.22),It(p%2?1513239:16769162));m.position.set(0,.74,-1.25+p*.48),m.rotation.x=-.38,r.add(m)}for(const p of[-1.32,1.32]){const m=new O(new Gt(.1,.1,3.3),It(15778841));m.position.set(p,.98,.05),m.rotation.x=-.38,r.add(m)}const h=new O(new ze(2.15,.62),new le({map:Bs([i.ramp,"WORK IN PROGRESS"],"#111111","#ffe08a",768,220),side:ke}));h.position.set(0,1.45,-1.25),h.rotation.y=Math.PI;const u=new O(new Gt(.08,1.35,.08),It(3355443));u.position.set(.85,.68,-1.25);const d=u.clone();d.position.x=-.85,r.add(a,c,h,u,d,_i(1.2))}else if(s==="taxi"||s==="hatch"||s==="jeep"||s==="delivery"){const a=Pu(),c=s==="taxi"?a.taxi:s==="hatch"?a.sedan:s==="jeep"?a.van:null,h=Cu(c,s==="jeep"?1.55:1.35);if(h&&s!=="delivery"){s==="taxi"&&h.traverse(m=>{if(!(m instanceof O))return;const _=m.material;_ instanceof qn&&(m.material=_.clone(),m.material.color.offsetHSL(.08,.15,.02))}),h.updateMatrixWorld(!0);const u=new si().setFromObject(h),d=new O(new ze(.38,.12),new le({map:Jc(s==="taxi"?"GA 03 T":"GA 03")})),p=u.min.y+(u.max.y-u.min.y)*.33;d.position.set((u.min.x+u.max.x)*.5,p,u.min.z+.045),d.rotation.y=Math.PI,r.add(h,d,_i(1.15))}else{const u=sy(s);r.add(u,_i(s==="delivery"?.7:1.15)),r.userData.spin=u.userData.spin}}else if(s==="barrier"){const a=Ru(),c=un(14066710,{roughness:.48,metalness:.18}),h=un(1710618,{roughness:.62}),u=un(12038566,{map:a==null?void 0:a.concrete,normalMap:a==null?void 0:a.concreteNormal,roughnessMap:a==null?void 0:a.concreteRough,roughness:.86,metalness:.08}),d=new O(new Gt(1.7,.72,.42),u);d.position.set(0,.36,-.28);const p=new O(new Gt(1.72,.12,.44),c);p.position.set(0,.52,-.28),r.add(d,p);for(let w=0;w<4;w++){const x=new O(new Jt(.16,8,6),un(12759177,{roughness:.92}));x.scale.set(1.35,.55,.85),x.position.set(-.55+w%2*.28,.1+Math.floor(w/2)*.16,.42),x.rotation.y=w*.4,r.add(x)}for(let w=0;w<7;w++){const x=new O(new Go(.08+w%3*.03,0),un(w%2?10635826:7223848,{map:a==null?void 0:a.laterite,roughness:.95}));x.position.set(-.7+w*.22,.07,.62),x.rotation.set(w*.5,w*.3,w*.2),r.add(x)}for(const w of[-.7,.7]){const x=new O(new Gt(.08,.98,.08),c);x.position.set(w,.5,.2),x.rotation.x=.32;const g=x.clone();g.position.z=-.2,g.rotation.x=-.32;const T=new O(new Gt(.34,.1,.58),u);T.position.set(w,.05,0);const P=new O(new Gt(.3,.12,.22),It(12891274,{roughness:.95}));P.position.set(w,.14,.28),r.add(x,g,T,P)}for(const w of[.52,.86]){for(let g=0;g<7;g++){const T=new O(new Gt(.2,.15,.07),g%2?h:c);T.position.set(-.6+g*.2,w,0),r.add(T)}const x=new O(new Gt(1.48,.035,.08),It(16774866,{emissive:16770976,emissiveIntensity:.7,roughness:.25}));x.position.set(0,w+.09,.01),r.add(x)}for(const w of[-1.02,1.02]){const x=new O(new zn(.13,.42,10),It(15690258,{roughness:.55}));x.position.set(w,.24,.22);const g=new O(new be(.075,.095,.06,10),It(16052712));g.position.set(w,.28,.22);const T=new O(new Gt(.28,.045,.28),u);T.position.set(w,.025,.22),r.add(x,g,T)}const m=new O(new ze(1.35,.32),new le({map:Bs([i.barrier],"#111111","#ffe08a",512,128),side:ke}));m.position.set(0,1.18,.02),m.rotation.y=Math.PI;const _=new O(new Jt(.09,10,8),new qn({color:16756736,emissive:16751122,emissiveIntensity:1.4,roughness:.3}));_.position.set(0,1.42,0);const v=new qx(16756736,1.6,6,2);v.position.set(0,1.5,0),v.castShadow=!1,r.userData.beacon=_,r.userData.glow=v;const M=Cu(Pu().cone,.48);M&&(M.position.set(1.05,0,.15),r.add(M)),r.add(m,_,v,_i(1.15)),Kc(r)}else if(s==="pothole"||s==="puddle"){const a=Ru(),c=[new Et(.02,-.28),new Et(.42,-.28),new Et(.58,-.16),new Et(.74,-.05),new Et(.9,.012),new Et(1.08,.034)],h=new O(new Qo(c,26),un(1711134,{map:a==null?void 0:a.asphalt,roughness:.96,side:ke})),u=new O(new is(.46,20),un(855568,{roughness:.98}));u.rotation.x=-Math.PI/2,u.position.y=-.272;const d=new O(new Vo(.78,1.16,26),un(2763824,{roughness:.9,side:ke}));d.rotation.x=-Math.PI/2,d.position.y=.03;for(let p=0;p<18;p++){const m=new O(new Go(.045+p%4*.02,0),un(p%2?11569512:4864560,{roughness:.9})),_=p*.38,v=.88+p%3*.06;m.position.set(Math.cos(_)*v,.034,Math.sin(_)*v*.92),m.rotation.set(p*.4,p*.7,p*.2),r.add(m)}for(const[p,m,_,v]of[[.48,.52,.7,1.05],[-.5,.3,-.9,.88],[.16,-.58,.2,.96]]){const M=new O(new Gt(v,.012,.035),un(1315344,{roughness:.95}));M.position.set(p,.022,m),M.rotation.y=_,r.add(M)}if(s==="puddle"){const p=new O(new is(.5,22),new Ns({color:9352388,roughness:.06,metalness:.22,transparent:!0,opacity:.82,envMapIntensity:1.8}));p.rotation.x=-Math.PI/2,p.position.y=-.16,r.add(p)}r.userData.holeRadius=.86,r.add(h,u,d),Kc(r)}else if(s==="coin"){const a=new O(new Jt(.22,12,10),new le({color:16769162}));a.position.y=.85;const c=new O(new Vo(.28,.42,20),new le({color:16761162,side:ke}));c.rotation.x=-Math.PI/2,c.position.y=.08,r.userData.orb=a,r.add(a,c)}else{const a=new O(new Gt(1.7,.1,.46),It(14726179));a.position.y=.14;for(let c=-3;c<=3;c++){const h=new O(new Gt(.16,.11,.47),It(c%2===0?1710618:14726179));h.position.set(c*.22,.15,0),r.add(h)}r.add(a,_i(.9))}return r}function iy(){const t=[],e=[],i=[],r=(c,h,u,d,p)=>(t.push(c,h,u),e.push(d,p),t.length/3-1);for(let c=0;c<=8;c++){const h=c/8,u=h*2.15,d=Math.sin(h*Math.PI)*.28-h*h*.95,p=.07+Math.sin(h*Math.PI)*.16;if(r(-p,d,u,0,h),r(p,d,u,1,h),c<8){const m=c*2;i.push(m,m+1,m+2,m+1,m+3,m+2)}}for(let c=1;c<8;c++){const h=c/8,u=h*2.15,d=Math.sin(h*Math.PI)*.28-h*h*.95,p=.28*Math.sin(h*Math.PI);for(const m of[-1,1]){const _=r(m*.04,d,u,.5,h),v=r(m*p,d-.04,u+.16,m<0?0:1,h),M=r(m*.05,d-.02,u+.28,.5,h+.08);i.push(_,v,M)}}const a=new Xe;return a.setAttribute("position",new ge(t,3)),a.setAttribute("uv",new ge(e,2)),a.setIndex(i),a.computeVertexNormals(),a}iy();function sy(s){const t=new Ue,e=[],i=(r,a,c=.28)=>{const h=new O(new be(c,c,.16,10),It(1513239,{roughness:.9}));h.rotation.z=Math.PI/2,h.position.set(r,c,a),t.add(h),e.push(h)};if(s==="delivery"){const r=new O(new Sn(.16,.72,4,10),un(15778841,{roughness:.32,metalness:.18}));r.rotation.x=Math.PI/2,r.position.y=.5;const a=new O(new Jt(.2,12,8),un(16249308,{roughness:.28,metalness:.12}));a.scale.set(1.05,.7,.45),a.position.set(0,.72,.42);const c=new O(new Gt(.46,.36,.38),un(2059066,{roughness:.55}));c.position.set(0,.78,-.46);const h=new O(new Sn(.13,.32,4,8),un(2902652,{roughness:.62}));h.position.set(0,.98,.02);const u=new O(new Sn(.035,.22,3,6),un(13010498,{roughness:.55}));u.position.set(-.16,.92,.22),u.rotation.x=.9;const d=u.clone();d.position.x=.16;const p=new O(new Jt(.14,10,8),un(16053492,{roughness:.35}));p.position.set(0,1.32,.02);const m=new O(new Jt(.1,8,6),un(1716288,{roughness:.12,metalness:.4}));m.scale.set(1.1,.45,.55),m.position.set(0,1.3,.1),i(0,.42,.2),i(0,-.42,.2),t.add(r,a,c,h,u,d,p,m)}else{const r=s==="taxi"?16250094:s==="jeep"?4147762:s==="hatch"?13777723:12963542,a=s==="taxi"?1513239:s==="jeep"?3817528:2764854,c=new O(new Gt(1.52,.4,s==="jeep"?2.55:2.85),It(r,{roughness:.3,metalness:.22}));c.position.y=.5;const h=new O(new Jt(.72,10,8),It(r,{roughness:.28,metalness:.25}));h.scale.set(1.02,.28,.78),h.position.set(0,.6,.92);const u=new O(new Jt(.62,10,8),It(r));u.scale.set(1.15,.28,.55),u.position.set(0,.58,-1.05);const d=new O(new Gt(1.32,s==="jeep"?.08:.46,s==="jeep"?1.05:1.28),It(a,{roughness:.3}));d.position.set(0,s==="jeep"?1.16:.96,s==="jeep"?-.2:-.08);const p=new O(new ze(1.16,.36),It(7315124,{metalness:.45,roughness:.08,transparent:!0,opacity:.78}));p.position.set(0,.94,s==="jeep"?.38:.56),p.rotation.x=-.48;const m=p.clone();m.position.z=-.68,m.rotation.x=.42;const _=new O(new Gt(1.5,.12,.12),It(2763306));_.position.set(0,.32,1.42),t.add(h,u,m,_);const v=new O(new Jt(.09,8,6),It(16773828,{emissive:16769162,emissiveIntensity:.9}));v.position.set(-.5,.52,1.4);const M=v.clone();M.position.x=.5;const w=new O(new Gt(.22,.1,.05),It(16722474,{emissive:11145232,emissiveIntensity:.8}));w.position.set(-.48,.52,-1.42);const x=w.clone();if(x.position.x=.48,t.add(w,x),s==="taxi"){const T=new O(new Gt(.58,.18,.18),new le({map:Bs(["TAXI"],"#1d4f91","#f0c419",256,96)}));T.position.set(0,1.38,.08);const P=new O(new Gt(1.05,.04,.7),It(15778841,{metalness:.2}));P.position.set(0,1.24,-.15),t.add(T,P)}if(s==="jeep"){const T=new O(new We(.62,.035,6,12,Math.PI),It(1710618,{metalness:.4}));T.rotation.y=Math.PI/2,T.position.set(0,1.15,-.15);const P=new O(new We(.22,.07,8,12),It(1513239));P.position.set(0,.62,-1.48);const E=new O(new Gt(.08,.08,1.5),It(15778841));E.position.set(.42,1.28,-.1),E.rotation.x=.2,t.add(T,P,E)}for(const[T,P]of[[-.72,.85],[.72,.85],[-.72,-.85],[.72,-.85]]){const E=new O(new We(.3,.04,6,10,Math.PI),It(r));E.rotation.y=Math.PI/2,E.position.set(T,.32,P),t.add(E)}for(const[T,P]of[[-.68,.85],[.68,.85],[-.68,-.85],[.68,-.85]]){const E=Fr(.28,.08);E.position.set(T,.28,P),t.add(E),e.push(E)}const g=new O(new ze(.42,.14),new le({map:Jc(s==="taxi"?"GA 03 T":"GA 03")}));g.position.set(0,.4,-1.46),g.rotation.y=Math.PI,t.add(c,d,p,v,M,g)}return t.userData.spin=e,t}const Iu=[2060267,3120708,15778841,16052714,14904108,8080895,1746598];function ry(s){const t=new Ue;let e=0;for(let v=0;v<s.length;v++)e=(e+s.charCodeAt(v)*(v+3))%Iu.length;const i=Iu[e],r=new O(new Jt(.3,12,10),It(i,{metalness:.35,roughness:.28}));r.scale.set(.9,.72,1.4),r.position.set(0,.5,-.08);const a=new O(new Jt(.24,10,8),It(i,{metalness:.3,roughness:.3}));a.scale.set(.95,1.1,.72),a.position.set(0,.66,.4);const c=new O(new Jt(.16,8,6),It(1513239));c.scale.set(1,.4,1.3),c.position.set(0,.74,-.18);const h=new O(new Sn(.13,.3,3,6),It(e%2?1911364:1710618));h.position.set(0,1.08,-.1),h.rotation.x=.25;const u=new O(new Jt(.15,10,8),It(e%3===0?16053492:2105376));u.position.set(0,1.42,-.04);const d=new O(new Jt(.05,8,6),It(16722474,{emissive:13898772,emissiveIntensity:1.1}));d.position.set(0,.52,-.52),t.add(c,d);const p=[];for(const v of[.5,-.46]){const M=Fr(.22,.06);M.position.set(0,.22,v),t.add(M),p.push(M)}const m=new O(new be(.016,.016,.62,6),It(14212836,{metalness:.6}));m.rotation.z=Math.PI/2,m.position.set(0,1.02,.34);const _=new O(new ze(.42,.16),new le({map:Bs(["03 PATRAO"],"#111111","#ffe08a",512,160)}));return _.position.set(0,.62,-.58),_.rotation.y=Math.PI,t.add(r,a,h,u,m,_),t.scale.setScalar(1.18),t.userData.spin=p,t.userData.rider=h,t}function oy(s,t={}){return new Ns({color:s,metalness:.35,roughness:.28,clearcoat:.85,clearcoatRoughness:.18,...t})}function ay(){const s=document.createElement("canvas");s.width=128,s.height=64;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,64);e.addColorStop(0,"#9ec8e8"),e.addColorStop(.45,"#f0c48a"),e.addColorStop(1,"#3a2a22"),t.fillStyle=e,t.fillRect(0,0,128,64),t.fillStyle="rgba(255,255,255,0.35)",t.fillRect(8,8,46,10);const i=new Ks(s);return i.colorSpace=je,i}function cy(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");t.clearRect(0,0,256,128),t.fillStyle="rgba(255, 236, 196, 0.16)",t.fillRect(0,0,256,128),t.strokeStyle="rgba(255,255,255,0.45)",t.lineWidth=3,t.beginPath(),t.moveTo(18,96),t.quadraticCurveTo(128,18,238,88),t.stroke();for(let i=0;i<28;i++)t.fillStyle=`rgba(90, 62, 36, ${.08+i%5*.03})`,t.fillRect(i*47%250,i*29%120,2,2);const e=new Ks(s);return e.colorSpace=je,e}function Du(s,t){const e=new Ho(s);return new O(new yl(e,12,.006,5,!1),t)}function Nu(s,t){const e=new Ue,i=new O(new Jt(.05,12,8),s);i.scale.set(1.2,.58,1.35);const r=new O(new Jt(.03,8,6),s);r.position.set(-.01,.018,-.03);for(let h=0;h<4;h++){const u=new O(new Sn(.011,.034,3,6),s);u.rotation.x=1.15,u.position.set(-.028+h*.018,-.01,-.055),e.add(u)}const a=new O(new Sn(.012,.03,3,6),t);a.rotation.z=.9,a.position.set(.04,-.005,.01);const c=new O(new be(.04,.046,.08,10),s);return c.rotation.z=Math.PI/2,c.position.set(.08,-.01,.04),e.add(i,r,a,c),e}function ly(s=13636122){const t=new Ue,e=oy(s);e.envMapIntensity=1.15;const i=new Ns({color:15199986,metalness:1,roughness:.12,clearcoat:.7,envMapIntensity:1.3}),r=new qn({color:1315860,roughness:.86}),a=new qn({color:13010498,roughness:.55}),c=new qn({color:1842204,roughness:.62,metalness:.08}),h=new qn({color:15986404,roughness:.7}),u=new qn({color:1710618,roughness:.7}),d=new O(new Jt(.4,28,18),e);d.scale.set(1.58,.46,.82),d.position.set(0,-.08,.04);const p=new O(new Jt(.22,18,12),e);p.scale.set(1.15,.42,1.35),p.position.set(0,-.16,-.28);const m=new O(new We(.33,.016,8,28,Math.PI),i);m.rotation.set(Math.PI/2,0,Math.PI),m.scale.set(1.55,.62,1),m.position.set(0,.06,.1);const _=new O(new Jt(.12,16,12),e);_.scale.set(1.2,.62,.72),_.position.set(0,.08,-.24);const v=new O(new Jt(.078,16,12),new Ns({color:16774868,emissive:16769162,emissiveIntensity:.95,roughness:.08,metalness:.08,clearcoat:1}));v.scale.set(1.2,.72,.42),v.position.set(0,.08,-.3);const M=new O(new We(.086,.012,8,18),i);M.position.set(0,.08,-.292);const w=new O(new We(.07,.012,8,18),i);w.position.set(0,.12,-.16),w.rotation.x=.7;const x=new Ue,g=new O(new be(.016,.016,1.08,14),i);g.rotation.z=Math.PI/2,g.position.set(0,.15,.02);const T=new O(new Gt(.08,.05,.06),i);T.position.set(0,.13,.02);const P=new O(new be(.032,.03,.18,14),r);P.rotation.z=Math.PI/2,P.position.set(-.46,.15,.02);const E=P.clone();E.position.x=.46;for(const ve of[-1,1])for(let Qt=0;Qt<5;Qt++){const Me=new O(new We(.033,.0035,5,10),r);Me.rotation.y=Math.PI/2,Me.position.set(ve*(.4+Qt*.028),.15,.02),x.add(Me)}const k=new O(new Gt(.2,.012,.02),i);k.position.set(-.3,.125,-.06),k.rotation.y=.22;const N=k.clone();N.position.x=.3,N.rotation.y=-.22;const U=new O(new be(.012,.012,.03,8),i);U.rotation.x=Math.PI/2,U.position.set(-.22,.14,-.02);const z=U.clone();z.position.x=.22,x.add(g,T,P,E,k,N,U,z),x.add(Du([new B(-.22,.14,-.02),new B(-.12,.08,.08),new B(-.04,.02,.16)],u),Du([new B(.22,.14,-.02),new B(.12,.08,.08),new B(.05,.02,.16)],u));const C=Nu(c,a);C.position.set(-.46,.16,.03);const S=Nu(c,a);S.position.x=.46,S.scale.x=-1,x.add(C,S);const I=new Ue,H=new O(new Sn(.038,.28,4,8),h);H.rotation.z=1.15,H.position.set(.16,-.08,.12);const Y=new O(new be(.042,.046,.06,8),c);Y.rotation.z=1.15,Y.position.set(.04,-.02,.06),I.add(H,Y),I.position.set(-.52,.08,.16);const et=I.clone();et.position.x=.52,et.scale.x=-1,t.add(I,et);const it=new O(new be(.008,.008,.2,6),i);it.position.set(-.4,.3,.06),it.rotation.z=.28;const tt=it.clone();tt.position.x=.4,tt.rotation.z=-.28;const st=new O(new Jt(.062,14,10),new Ns({map:ay(),color:16777215,metalness:.72,roughness:.08,envMapIntensity:1.35,clearcoat:1})),W=new O(new We(.066,.008,6,16),i);W.scale.set(1.55,1.05,1),W.position.copy(st.position),W.position.z+=.01,st.scale.set(1.55,1.05,.34),st.position.set(-.42,.48,.08),W.position.set(-.42,.48,.09);const xt=st.clone();xt.position.x=.42;const at=W.clone();at.position.x=.42;const vt=new O(new be(.62,.66,.16,20,1,!0,Math.PI*1.15,Math.PI*.7),new Ns({map:cy(),color:16774884,transparent:!0,opacity:.12,roughness:.04,metalness:.02,clearcoat:1,clearcoatRoughness:.05,side:ke,depthWrite:!1}));vt.rotation.x=Math.PI/2,vt.position.set(0,.38,-.02);const Ot=new O(new We(.5,.0032,6,28,Math.PI*.72),new le({color:16774354,transparent:!0,opacity:.05,depthWrite:!1}));Ot.rotation.x=Math.PI/2,Ot.rotation.z=Math.PI*.14,Ot.position.set(0,.5,.02);const qt=document.createElement("canvas");qt.width=512,qt.height=256;const Q=new Ks(qt);Q.colorSpace=je;const rt=new O(new ze(.36,.18),new le({map:Q,toneMapped:!1}));rt.position.set(0,.24,.3),rt.rotation.x=.22,rt.renderOrder=4;const ft=new O(new Gt(.4,.21,.018),i);ft.position.set(0,.235,.286),ft.rotation.x=.22;const mt=new Ue,Ft=new O(new We(.02,.0045,6,12),i),Xt=new O(new be(.004,.004,.05,6),i);Xt.position.y=-.03;const $t=new O(new ze(.16,.09),new le({map:Bs(["goashirts"],"#111111","#ffe08a",256,128),side:ke}));return $t.position.y=-.09,mt.add(Ft,Xt,$t),mt.position.set(-.1,.12,.34),t.add(d,p,m,_,v,M,w,x,it,tt,st,xt,W,at,vt,Ot,ft,rt,mt),Kc(t),t.userData.bars=x,t.userData.handL=C,t.userData.handR=S,t.userData.gripR=E,t.userData.key=mt,t.userData.dashCanvas=qt,t.userData.dashTexture=Q,t.userData.dashAt=0,t}function hy(s,t,e){if(e-s.userData.dashAt<40)return;s.userData.dashAt=e;const r=s.userData.dashCanvas.getContext("2d");if(!r)return;const a=t.patrao||t.sprint;r.fillStyle="#101418",r.fillRect(0,0,512,256),r.strokeStyle=a?"#f0c419":"#3d4a44",r.lineWidth=10,r.strokeRect(8,8,496,240),r.fillStyle=a?"#ffe08a":"#f4f7f2",r.font="700 92px Poppins, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(t.kmh),168,118),r.font="600 28px Poppins, sans-serif",r.fillText("KM/H",168,188),r.beginPath(),r.strokeStyle="#2a3330",r.lineWidth=18,r.lineCap="round",r.arc(372,118,58,Math.PI*.85,Math.PI*2.15),r.stroke(),r.beginPath(),r.strokeStyle=t.patrao?"#ffb000":"#ffe08a",r.arc(372,118,58,Math.PI*.85,Math.PI*.85+Math.min(1,Math.max(.12,t.heat/5))*Math.PI*1.3),r.stroke(),r.fillStyle="#ffe08a",r.font="700 26px Poppins, sans-serif",r.fillText(t.patrao?"PATRAO":`x${t.heat}`,372,112),r.font="600 14px Poppins, sans-serif",r.fillStyle="#9aa49e",r.fillText("HEAT",372,138),r.fillStyle=t.cutmar?"#7af0ff":"#33403c",r.fillRect(292,196,86,28),r.fillStyle=t.turbo?"#ff7a18":"#33403c",r.fillRect(386,196,78,28),r.fillStyle=t.cutmar||t.turbo?"#111111":"#9aa49e",r.font="700 14px Poppins, sans-serif",r.fillText("CUT-MAR",335,211),r.fillStyle=t.turbo?"#111111":"#9aa49e",r.fillText("TURBO",425,211),s.userData.dashTexture.needsUpdate=!0}class uy{constructor(t,e,i){ee(this,"renderer");ee(this,"scene",new Ld);ee(this,"camera",new Cn(40,1,.1,40));ee(this,"scooter");ee(this,"host");this.host=t,this.renderer=new Rd({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),t.appendChild(this.renderer.domElement),this.scene.background=new oe(16777215),this.scene.add(new kd(16777215,12303291,1.1));const r=new Gd(16777215,1.2);r.position.set(3,6,4),this.scene.add(r),this.scooter=$c("GA 01",e,i),this.scene.add(this.scooter),this.camera.position.set(1.55,1.28,-3.15),this.camera.lookAt(0,.82,0),this.resize()}setLook(t,e){this.scene.remove(this.scooter),this.scooter=$c("GA 01",t,e),this.scene.add(this.scooter),ty(this.scooter,t)}resize(){const t=this.host.clientWidth||320,e=this.host.clientHeight||240;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}render(t){this.scooter.rotation.y=Math.sin(t*7e-4)*.4,this.renderer.render(this.scene,this.camera)}dispose(){this.renderer.dispose(),this.renderer.domElement.remove()}}function dy(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Tr={exports:{}};/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */var fy=Tr.exports,Uu;function py(){return Uu||(Uu=1,function(s,t){(function(e,i){i(t)})(fy,function(e){var i="1.9.4";function r(n){var o,l,f,y;for(l=1,f=arguments.length;l<f;l++){y=arguments[l];for(o in y)n[o]=y[o]}return n}var a=Object.create||function(){function n(){}return function(o){return n.prototype=o,new n}}();function c(n,o){var l=Array.prototype.slice;if(n.bind)return n.bind.apply(n,l.call(arguments,1));var f=l.call(arguments,2);return function(){return n.apply(o,f.length?f.concat(l.call(arguments)):arguments)}}var h=0;function u(n){return"_leaflet_id"in n||(n._leaflet_id=++h),n._leaflet_id}function d(n,o,l){var f,y,b,F;return F=function(){f=!1,y&&(b.apply(l,y),y=!1)},b=function(){f?y=arguments:(n.apply(l,arguments),setTimeout(F,o),f=!0)},b}function p(n,o,l){var f=o[1],y=o[0],b=f-y;return n===f&&l?n:((n-y)%b+b)%b+y}function m(){return!1}function _(n,o){if(o===!1)return n;var l=Math.pow(10,o===void 0?6:o);return Math.round(n*l)/l}function v(n){return n.trim?n.trim():n.replace(/^\s+|\s+$/g,"")}function M(n){return v(n).split(/\s+/)}function w(n,o){Object.prototype.hasOwnProperty.call(n,"options")||(n.options=n.options?a(n.options):{});for(var l in o)n.options[l]=o[l];return n.options}function x(n,o,l){var f=[];for(var y in n)f.push(encodeURIComponent(l?y.toUpperCase():y)+"="+encodeURIComponent(n[y]));return(!o||o.indexOf("?")===-1?"?":"&")+f.join("&")}var g=/\{ *([\w_ -]+) *\}/g;function T(n,o){return n.replace(g,function(l,f){var y=o[f];if(y===void 0)throw new Error("No value provided for variable "+l);return typeof y=="function"&&(y=y(o)),y})}var P=Array.isArray||function(n){return Object.prototype.toString.call(n)==="[object Array]"};function E(n,o){for(var l=0;l<n.length;l++)if(n[l]===o)return l;return-1}var k="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function N(n){return window["webkit"+n]||window["moz"+n]||window["ms"+n]}var U=0;function z(n){var o=+new Date,l=Math.max(0,16-(o-U));return U=o+l,window.setTimeout(n,l)}var C=window.requestAnimationFrame||N("RequestAnimationFrame")||z,S=window.cancelAnimationFrame||N("CancelAnimationFrame")||N("CancelRequestAnimationFrame")||function(n){window.clearTimeout(n)};function I(n,o,l){if(l&&C===z)n.call(o);else return C.call(window,c(n,o))}function H(n){n&&S.call(window,n)}var Y={__proto__:null,extend:r,create:a,bind:c,get lastId(){return h},stamp:u,throttle:d,wrapNum:p,falseFn:m,formatNum:_,trim:v,splitWords:M,setOptions:w,getParamString:x,template:T,isArray:P,indexOf:E,emptyImageUrl:k,requestFn:C,cancelFn:S,requestAnimFrame:I,cancelAnimFrame:H};function et(){}et.extend=function(n){var o=function(){w(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},l=o.__super__=this.prototype,f=a(l);f.constructor=o,o.prototype=f;for(var y in this)Object.prototype.hasOwnProperty.call(this,y)&&y!=="prototype"&&y!=="__super__"&&(o[y]=this[y]);return n.statics&&r(o,n.statics),n.includes&&(it(n.includes),r.apply(null,[f].concat(n.includes))),r(f,n),delete f.statics,delete f.includes,f.options&&(f.options=l.options?a(l.options):{},r(f.options,n.options)),f._initHooks=[],f.callInitHooks=function(){if(!this._initHooksCalled){l.callInitHooks&&l.callInitHooks.call(this),this._initHooksCalled=!0;for(var b=0,F=f._initHooks.length;b<F;b++)f._initHooks[b].call(this)}},o},et.include=function(n){var o=this.prototype.options;return r(this.prototype,n),n.options&&(this.prototype.options=o,this.mergeOptions(n.options)),this},et.mergeOptions=function(n){return r(this.prototype.options,n),this},et.addInitHook=function(n){var o=Array.prototype.slice.call(arguments,1),l=typeof n=="function"?n:function(){this[n].apply(this,o)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(l),this};function it(n){if(!(typeof L>"u"||!L||!L.Mixin)){n=P(n)?n:[n];for(var o=0;o<n.length;o++)n[o]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var tt={on:function(n,o,l){if(typeof n=="object")for(var f in n)this._on(f,n[f],o);else{n=M(n);for(var y=0,b=n.length;y<b;y++)this._on(n[y],o,l)}return this},off:function(n,o,l){if(!arguments.length)delete this._events;else if(typeof n=="object")for(var f in n)this._off(f,n[f],o);else{n=M(n);for(var y=arguments.length===1,b=0,F=n.length;b<F;b++)y?this._off(n[b]):this._off(n[b],o,l)}return this},_on:function(n,o,l,f){if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}if(this._listens(n,o,l)===!1){l===this&&(l=void 0);var y={fn:o,ctx:l};f&&(y.once=!0),this._events=this._events||{},this._events[n]=this._events[n]||[],this._events[n].push(y)}},_off:function(n,o,l){var f,y,b;if(this._events&&(f=this._events[n],!!f)){if(arguments.length===1){if(this._firingCount)for(y=0,b=f.length;y<b;y++)f[y].fn=m;delete this._events[n];return}if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}var F=this._listens(n,o,l);if(F!==!1){var q=f[F];this._firingCount&&(q.fn=m,this._events[n]=f=f.slice()),f.splice(F,1)}}},fire:function(n,o,l){if(!this.listens(n,l))return this;var f=r({},o,{type:n,target:this,sourceTarget:o&&o.sourceTarget||this});if(this._events){var y=this._events[n];if(y){this._firingCount=this._firingCount+1||1;for(var b=0,F=y.length;b<F;b++){var q=y[b],$=q.fn;q.once&&this.off(n,$,q.ctx),$.call(q.ctx||this,f)}this._firingCount--}}return l&&this._propagateEvent(f),this},listens:function(n,o,l,f){typeof n!="string"&&console.warn('"string" type argument expected');var y=o;typeof o!="function"&&(f=!!o,y=void 0,l=void 0);var b=this._events&&this._events[n];if(b&&b.length&&this._listens(n,y,l)!==!1)return!0;if(f){for(var F in this._eventParents)if(this._eventParents[F].listens(n,o,l,f))return!0}return!1},_listens:function(n,o,l){if(!this._events)return!1;var f=this._events[n]||[];if(!o)return!!f.length;l===this&&(l=void 0);for(var y=0,b=f.length;y<b;y++)if(f[y].fn===o&&f[y].ctx===l)return y;return!1},once:function(n,o,l){if(typeof n=="object")for(var f in n)this._on(f,n[f],o,!0);else{n=M(n);for(var y=0,b=n.length;y<b;y++)this._on(n[y],o,l,!0)}return this},addEventParent:function(n){return this._eventParents=this._eventParents||{},this._eventParents[u(n)]=n,this},removeEventParent:function(n){return this._eventParents&&delete this._eventParents[u(n)],this},_propagateEvent:function(n){for(var o in this._eventParents)this._eventParents[o].fire(n.type,r({layer:n.target,propagatedFrom:n.target},n),!0)}};tt.addEventListener=tt.on,tt.removeEventListener=tt.clearAllEventListeners=tt.off,tt.addOneTimeEventListener=tt.once,tt.fireEvent=tt.fire,tt.hasEventListeners=tt.listens;var st=et.extend(tt);function W(n,o,l){this.x=l?Math.round(n):n,this.y=l?Math.round(o):o}var xt=Math.trunc||function(n){return n>0?Math.floor(n):Math.ceil(n)};W.prototype={clone:function(){return new W(this.x,this.y)},add:function(n){return this.clone()._add(at(n))},_add:function(n){return this.x+=n.x,this.y+=n.y,this},subtract:function(n){return this.clone()._subtract(at(n))},_subtract:function(n){return this.x-=n.x,this.y-=n.y,this},divideBy:function(n){return this.clone()._divideBy(n)},_divideBy:function(n){return this.x/=n,this.y/=n,this},multiplyBy:function(n){return this.clone()._multiplyBy(n)},_multiplyBy:function(n){return this.x*=n,this.y*=n,this},scaleBy:function(n){return new W(this.x*n.x,this.y*n.y)},unscaleBy:function(n){return new W(this.x/n.x,this.y/n.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=xt(this.x),this.y=xt(this.y),this},distanceTo:function(n){n=at(n);var o=n.x-this.x,l=n.y-this.y;return Math.sqrt(o*o+l*l)},equals:function(n){return n=at(n),n.x===this.x&&n.y===this.y},contains:function(n){return n=at(n),Math.abs(n.x)<=Math.abs(this.x)&&Math.abs(n.y)<=Math.abs(this.y)},toString:function(){return"Point("+_(this.x)+", "+_(this.y)+")"}};function at(n,o,l){return n instanceof W?n:P(n)?new W(n[0],n[1]):n==null?n:typeof n=="object"&&"x"in n&&"y"in n?new W(n.x,n.y):new W(n,o,l)}function vt(n,o){if(n)for(var l=o?[n,o]:n,f=0,y=l.length;f<y;f++)this.extend(l[f])}vt.prototype={extend:function(n){var o,l;if(!n)return this;if(n instanceof W||typeof n[0]=="number"||"x"in n)o=l=at(n);else if(n=Ot(n),o=n.min,l=n.max,!o||!l)return this;return!this.min&&!this.max?(this.min=o.clone(),this.max=l.clone()):(this.min.x=Math.min(o.x,this.min.x),this.max.x=Math.max(l.x,this.max.x),this.min.y=Math.min(o.y,this.min.y),this.max.y=Math.max(l.y,this.max.y)),this},getCenter:function(n){return at((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,n)},getBottomLeft:function(){return at(this.min.x,this.max.y)},getTopRight:function(){return at(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(n){var o,l;return typeof n[0]=="number"||n instanceof W?n=at(n):n=Ot(n),n instanceof vt?(o=n.min,l=n.max):o=l=n,o.x>=this.min.x&&l.x<=this.max.x&&o.y>=this.min.y&&l.y<=this.max.y},intersects:function(n){n=Ot(n);var o=this.min,l=this.max,f=n.min,y=n.max,b=y.x>=o.x&&f.x<=l.x,F=y.y>=o.y&&f.y<=l.y;return b&&F},overlaps:function(n){n=Ot(n);var o=this.min,l=this.max,f=n.min,y=n.max,b=y.x>o.x&&f.x<l.x,F=y.y>o.y&&f.y<l.y;return b&&F},isValid:function(){return!!(this.min&&this.max)},pad:function(n){var o=this.min,l=this.max,f=Math.abs(o.x-l.x)*n,y=Math.abs(o.y-l.y)*n;return Ot(at(o.x-f,o.y-y),at(l.x+f,l.y+y))},equals:function(n){return n?(n=Ot(n),this.min.equals(n.getTopLeft())&&this.max.equals(n.getBottomRight())):!1}};function Ot(n,o){return!n||n instanceof vt?n:new vt(n,o)}function qt(n,o){if(n)for(var l=o?[n,o]:n,f=0,y=l.length;f<y;f++)this.extend(l[f])}qt.prototype={extend:function(n){var o=this._southWest,l=this._northEast,f,y;if(n instanceof rt)f=n,y=n;else if(n instanceof qt){if(f=n._southWest,y=n._northEast,!f||!y)return this}else return n?this.extend(ft(n)||Q(n)):this;return!o&&!l?(this._southWest=new rt(f.lat,f.lng),this._northEast=new rt(y.lat,y.lng)):(o.lat=Math.min(f.lat,o.lat),o.lng=Math.min(f.lng,o.lng),l.lat=Math.max(y.lat,l.lat),l.lng=Math.max(y.lng,l.lng)),this},pad:function(n){var o=this._southWest,l=this._northEast,f=Math.abs(o.lat-l.lat)*n,y=Math.abs(o.lng-l.lng)*n;return new qt(new rt(o.lat-f,o.lng-y),new rt(l.lat+f,l.lng+y))},getCenter:function(){return new rt((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new rt(this.getNorth(),this.getWest())},getSouthEast:function(){return new rt(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(n){typeof n[0]=="number"||n instanceof rt||"lat"in n?n=ft(n):n=Q(n);var o=this._southWest,l=this._northEast,f,y;return n instanceof qt?(f=n.getSouthWest(),y=n.getNorthEast()):f=y=n,f.lat>=o.lat&&y.lat<=l.lat&&f.lng>=o.lng&&y.lng<=l.lng},intersects:function(n){n=Q(n);var o=this._southWest,l=this._northEast,f=n.getSouthWest(),y=n.getNorthEast(),b=y.lat>=o.lat&&f.lat<=l.lat,F=y.lng>=o.lng&&f.lng<=l.lng;return b&&F},overlaps:function(n){n=Q(n);var o=this._southWest,l=this._northEast,f=n.getSouthWest(),y=n.getNorthEast(),b=y.lat>o.lat&&f.lat<l.lat,F=y.lng>o.lng&&f.lng<l.lng;return b&&F},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(n,o){return n?(n=Q(n),this._southWest.equals(n.getSouthWest(),o)&&this._northEast.equals(n.getNorthEast(),o)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function Q(n,o){return n instanceof qt?n:new qt(n,o)}function rt(n,o,l){if(isNaN(n)||isNaN(o))throw new Error("Invalid LatLng object: ("+n+", "+o+")");this.lat=+n,this.lng=+o,l!==void 0&&(this.alt=+l)}rt.prototype={equals:function(n,o){if(!n)return!1;n=ft(n);var l=Math.max(Math.abs(this.lat-n.lat),Math.abs(this.lng-n.lng));return l<=(o===void 0?1e-9:o)},toString:function(n){return"LatLng("+_(this.lat,n)+", "+_(this.lng,n)+")"},distanceTo:function(n){return Ft.distance(this,ft(n))},wrap:function(){return Ft.wrapLatLng(this)},toBounds:function(n){var o=180*n/40075017,l=o/Math.cos(Math.PI/180*this.lat);return Q([this.lat-o,this.lng-l],[this.lat+o,this.lng+l])},clone:function(){return new rt(this.lat,this.lng,this.alt)}};function ft(n,o,l){return n instanceof rt?n:P(n)&&typeof n[0]!="object"?n.length===3?new rt(n[0],n[1],n[2]):n.length===2?new rt(n[0],n[1]):null:n==null?n:typeof n=="object"&&"lat"in n?new rt(n.lat,"lng"in n?n.lng:n.lon,n.alt):o===void 0?null:new rt(n,o,l)}var mt={latLngToPoint:function(n,o){var l=this.projection.project(n),f=this.scale(o);return this.transformation._transform(l,f)},pointToLatLng:function(n,o){var l=this.scale(o),f=this.transformation.untransform(n,l);return this.projection.unproject(f)},project:function(n){return this.projection.project(n)},unproject:function(n){return this.projection.unproject(n)},scale:function(n){return 256*Math.pow(2,n)},zoom:function(n){return Math.log(n/256)/Math.LN2},getProjectedBounds:function(n){if(this.infinite)return null;var o=this.projection.bounds,l=this.scale(n),f=this.transformation.transform(o.min,l),y=this.transformation.transform(o.max,l);return new vt(f,y)},infinite:!1,wrapLatLng:function(n){var o=this.wrapLng?p(n.lng,this.wrapLng,!0):n.lng,l=this.wrapLat?p(n.lat,this.wrapLat,!0):n.lat,f=n.alt;return new rt(l,o,f)},wrapLatLngBounds:function(n){var o=n.getCenter(),l=this.wrapLatLng(o),f=o.lat-l.lat,y=o.lng-l.lng;if(f===0&&y===0)return n;var b=n.getSouthWest(),F=n.getNorthEast(),q=new rt(b.lat-f,b.lng-y),$=new rt(F.lat-f,F.lng-y);return new qt(q,$)}},Ft=r({},mt,{wrapLng:[-180,180],R:6371e3,distance:function(n,o){var l=Math.PI/180,f=n.lat*l,y=o.lat*l,b=Math.sin((o.lat-n.lat)*l/2),F=Math.sin((o.lng-n.lng)*l/2),q=b*b+Math.cos(f)*Math.cos(y)*F*F,$=2*Math.atan2(Math.sqrt(q),Math.sqrt(1-q));return this.R*$}}),Xt=6378137,$t={R:Xt,MAX_LATITUDE:85.0511287798,project:function(n){var o=Math.PI/180,l=this.MAX_LATITUDE,f=Math.max(Math.min(l,n.lat),-l),y=Math.sin(f*o);return new W(this.R*n.lng*o,this.R*Math.log((1+y)/(1-y))/2)},unproject:function(n){var o=180/Math.PI;return new rt((2*Math.atan(Math.exp(n.y/this.R))-Math.PI/2)*o,n.x*o/this.R)},bounds:function(){var n=Xt*Math.PI;return new vt([-n,-n],[n,n])}()};function ve(n,o,l,f){if(P(n)){this._a=n[0],this._b=n[1],this._c=n[2],this._d=n[3];return}this._a=n,this._b=o,this._c=l,this._d=f}ve.prototype={transform:function(n,o){return this._transform(n.clone(),o)},_transform:function(n,o){return o=o||1,n.x=o*(this._a*n.x+this._b),n.y=o*(this._c*n.y+this._d),n},untransform:function(n,o){return o=o||1,new W((n.x/o-this._b)/this._a,(n.y/o-this._d)/this._c)}};function Qt(n,o,l,f){return new ve(n,o,l,f)}var Me=r({},Ft,{code:"EPSG:3857",projection:$t,transformation:function(){var n=.5/(Math.PI*$t.R);return Qt(n,.5,-n,.5)}()}),X=r({},Me,{code:"EPSG:900913"});function Je(n){return document.createElementNS("http://www.w3.org/2000/svg",n)}function ue(n,o){var l="",f,y,b,F,q,$;for(f=0,b=n.length;f<b;f++){for(q=n[f],y=0,F=q.length;y<F;y++)$=q[y],l+=(y?"L":"M")+$.x+" "+$.y;l+=o?kt.svg?"z":"x":""}return l||"M0 0"}var ne=document.documentElement.style,Ht="ActiveXObject"in window,we=Ht&&!document.addEventListener,Wt="msLaunchUri"in navigator&&!("documentMode"in document),D=bn("webkit"),A=bn("android"),j=bn("android 2")||bn("android 3"),lt=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),ut=A&&bn("Google")&&lt<537&&!("AudioNode"in window),ot=!!window.opera,Dt=!Wt&&bn("chrome"),Mt=bn("gecko")&&!D&&!ot&&!Ht,Pt=!Dt&&bn("safari"),de=bn("phantom"),pt="OTransition"in ne,Lt=navigator.platform.indexOf("Win")===0,Vt=Ht&&"transition"in ne,Yt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!j,Rt="MozPerspective"in ne,ae=!window.L_DISABLE_3D&&(Vt||Yt||Rt)&&!pt&&!de,jt=typeof orientation<"u"||bn("mobile"),xe=jt&&D,G=jt&&Yt,St=!window.PointerEvent&&window.MSPointerEvent,nt=!!(window.PointerEvent||St),ht="ontouchstart"in window||!!window.TouchEvent,At=!window.L_NO_TOUCH&&(ht||nt),bt=jt&&ot,se=jt&&Mt,He=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,sn=function(){var n=!1;try{var o=Object.defineProperty({},"passive",{get:function(){n=!0}});window.addEventListener("testPassiveEventSupport",m,o),window.removeEventListener("testPassiveEventSupport",m,o)}catch{}return n}(),Ee=function(){return!!document.createElement("canvas").getContext}(),gn=!!(document.createElementNS&&Je("svg").createSVGRect),Bn=!!gn&&function(){var n=document.createElement("div");return n.innerHTML="<svg/>",(n.firstChild&&n.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"}(),Gr=!gn&&function(){try{var n=document.createElement("div");n.innerHTML='<v:shape adj="1"/>';var o=n.firstChild;return o.style.behavior="url(#default#VML)",o&&typeof o.adj=="object"}catch{return!1}}(),Vr=navigator.platform.indexOf("Mac")===0,oi=navigator.platform.indexOf("Linux")===0;function bn(n){return navigator.userAgent.toLowerCase().indexOf(n)>=0}var kt={ie:Ht,ielt9:we,edge:Wt,webkit:D,android:A,android23:j,androidStock:ut,opera:ot,chrome:Dt,gecko:Mt,safari:Pt,phantom:de,opera12:pt,win:Lt,ie3d:Vt,webkit3d:Yt,gecko3d:Rt,any3d:ae,mobile:jt,mobileWebkit:xe,mobileWebkit3d:G,msPointer:St,pointer:nt,touch:At,touchNative:ht,mobileOpera:bt,mobileGecko:se,retina:He,passiveEvents:sn,canvas:Ee,svg:gn,vml:Gr,inlineSvg:Bn,mac:Vr,linux:oi},er=kt.msPointer?"MSPointerDown":"pointerdown",zi=kt.msPointer?"MSPointerMove":"pointermove",nr=kt.msPointer?"MSPointerUp":"pointerup",Bi=kt.msPointer?"MSPointerCancel":"pointercancel",cs={touchstart:er,touchmove:zi,touchend:nr,touchcancel:Bi},ir={touchstart:Tt,touchmove:_t,touchend:_t,touchcancel:_t},Si={},Wr=!1;function ra(n,o,l){return o==="touchstart"&&Z(),ir[o]?(l=ir[o].bind(this,l),n.addEventListener(cs[o],l,!1),l):(console.warn("wrong event specified:",o),m)}function R(n,o,l){if(!cs[o]){console.warn("wrong event specified:",o);return}n.removeEventListener(cs[o],l,!1)}function V(n){Si[n.pointerId]=n}function J(n){Si[n.pointerId]&&(Si[n.pointerId]=n)}function K(n){delete Si[n.pointerId]}function Z(){Wr||(document.addEventListener(er,V,!0),document.addEventListener(zi,J,!0),document.addEventListener(nr,K,!0),document.addEventListener(Bi,K,!0),Wr=!0)}function _t(n,o){if(o.pointerType!==(o.MSPOINTER_TYPE_MOUSE||"mouse")){o.touches=[];for(var l in Si)o.touches.push(Si[l]);o.changedTouches=[o],n(o)}}function Tt(n,o){o.MSPOINTER_TYPE_TOUCH&&o.pointerType===o.MSPOINTER_TYPE_TOUCH&&ln(o),_t(n,o)}function zt(n){var o={},l,f;for(f in n)l=n[f],o[f]=l&&l.bind?l.bind(n):l;return n=o,o.type="dblclick",o.detail=2,o.isTrusted=!1,o._simulated=!0,o}var Bt=200;function te(n,o){n.addEventListener("dblclick",o);var l=0,f;function y(b){if(b.detail!==1){f=b.detail;return}if(!(b.pointerType==="mouse"||b.sourceCapabilities&&!b.sourceCapabilities.firesTouchEvents)){var F=Dl(b);if(!(F.some(function($){return $ instanceof HTMLLabelElement&&$.attributes.for})&&!F.some(function($){return $ instanceof HTMLInputElement||$ instanceof HTMLSelectElement}))){var q=Date.now();q-l<=Bt?(f++,f===2&&o(zt(b))):f=1,l=q}}}return n.addEventListener("click",y),{dblclick:o,simDblclick:y}}function re(n,o){n.removeEventListener("dblclick",o.dblclick),n.removeEventListener("click",o.simDblclick)}var Ut=Rn(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),pe=Rn(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),Ae=pe==="webkitTransition"||pe==="OTransition"?pe+"End":"transitionend";function Ce(n){return typeof n=="string"?document.getElementById(n):n}function Ze(n,o){var l=n.style[o]||n.currentStyle&&n.currentStyle[o];if((!l||l==="auto")&&document.defaultView){var f=document.defaultView.getComputedStyle(n,null);l=f?f[o]:null}return l==="auto"?null:l}function Nt(n,o,l){var f=document.createElement(n);return f.className=o||"",l&&l.appendChild(f),f}function yt(n){var o=n.parentNode;o&&o.removeChild(n)}function Tn(n){for(;n.firstChild;)n.removeChild(n.firstChild)}function _e(n){var o=n.parentNode;o&&o.lastChild!==n&&o.appendChild(n)}function rn(n){var o=n.parentNode;o&&o.firstChild!==n&&o.insertBefore(n,o.firstChild)}function Jn(n,o){if(n.classList!==void 0)return n.classList.contains(o);var l=vn(n);return l.length>0&&new RegExp("(^|\\s)"+o+"(\\s|$)").test(l)}function Zt(n,o){if(n.classList!==void 0)for(var l=M(o),f=0,y=l.length;f<y;f++)n.classList.add(l[f]);else if(!Jn(n,o)){var b=vn(n);Pe(n,(b?b+" ":"")+o)}}function Ne(n,o){n.classList!==void 0?n.classList.remove(o):Pe(n,v((" "+vn(n)+" ").replace(" "+o+" "," ")))}function Pe(n,o){n.className.baseVal===void 0?n.className=o:n.className.baseVal=o}function vn(n){return n.correspondingElement&&(n=n.correspondingElement),n.className.baseVal===void 0?n.className:n.className.baseVal}function on(n,o){"opacity"in n.style?n.style.opacity=o:"filter"in n.style&&An(n,o)}function An(n,o){var l=!1,f="DXImageTransform.Microsoft.Alpha";try{l=n.filters.item(f)}catch{if(o===1)return}o=Math.round(o*100),l?(l.Enabled=o!==100,l.Opacity=o):n.style.filter+=" progid:"+f+"(opacity="+o+")"}function Rn(n){for(var o=document.documentElement.style,l=0;l<n.length;l++)if(n[l]in o)return n[l];return!1}function dn(n,o,l){var f=o||new W(0,0);n.style[Ut]=(kt.ie3d?"translate("+f.x+"px,"+f.y+"px)":"translate3d("+f.x+"px,"+f.y+"px,0)")+(l?" scale("+l+")":"")}function Ge(n,o){n._leaflet_pos=o,kt.any3d?dn(n,o):(n.style.left=o.x+"px",n.style.top=o.y+"px")}function ki(n){return n._leaflet_pos||new W(0,0)}var sr,rr,oa;if("onselectstart"in document)sr=function(){ce(window,"selectstart",ln)},rr=function(){Oe(window,"selectstart",ln)};else{var or=Rn(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);sr=function(){if(or){var n=document.documentElement.style;oa=n[or],n[or]="none"}},rr=function(){or&&(document.documentElement.style[or]=oa,oa=void 0)}}function aa(){ce(window,"dragstart",ln)}function ca(){Oe(window,"dragstart",ln)}var Xr,la;function ha(n){for(;n.tabIndex===-1;)n=n.parentNode;n.style&&(Zr(),Xr=n,la=n.style.outlineStyle,n.style.outlineStyle="none",ce(window,"keydown",Zr))}function Zr(){Xr&&(Xr.style.outlineStyle=la,Xr=void 0,la=void 0,Oe(window,"keydown",Zr))}function Ll(n){do n=n.parentNode;while((!n.offsetWidth||!n.offsetHeight)&&n!==document.body);return n}function ua(n){var o=n.getBoundingClientRect();return{x:o.width/n.offsetWidth||1,y:o.height/n.offsetHeight||1,boundingClientRect:o}}var tf={__proto__:null,TRANSFORM:Ut,TRANSITION:pe,TRANSITION_END:Ae,get:Ce,getStyle:Ze,create:Nt,remove:yt,empty:Tn,toFront:_e,toBack:rn,hasClass:Jn,addClass:Zt,removeClass:Ne,setClass:Pe,getClass:vn,setOpacity:on,testProp:Rn,setTransform:dn,setPosition:Ge,getPosition:ki,get disableTextSelection(){return sr},get enableTextSelection(){return rr},disableImageDrag:aa,enableImageDrag:ca,preventOutline:ha,restoreOutline:Zr,getSizedParentNode:Ll,getScale:ua};function ce(n,o,l,f){if(o&&typeof o=="object")for(var y in o)fa(n,y,o[y],l);else{o=M(o);for(var b=0,F=o.length;b<F;b++)fa(n,o[b],l,f)}return this}var Kn="_leaflet_events";function Oe(n,o,l,f){if(arguments.length===1)Il(n),delete n[Kn];else if(o&&typeof o=="object")for(var y in o)pa(n,y,o[y],l);else if(o=M(o),arguments.length===2)Il(n,function(q){return E(o,q)!==-1});else for(var b=0,F=o.length;b<F;b++)pa(n,o[b],l,f);return this}function Il(n,o){for(var l in n[Kn]){var f=l.split(/\d/)[0];(!o||o(f))&&pa(n,f,null,null,l)}}var da={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function fa(n,o,l,f){var y=o+u(l)+(f?"_"+u(f):"");if(n[Kn]&&n[Kn][y])return this;var b=function(q){return l.call(f||n,q||window.event)},F=b;!kt.touchNative&&kt.pointer&&o.indexOf("touch")===0?b=ra(n,o,b):kt.touch&&o==="dblclick"?b=te(n,b):"addEventListener"in n?o==="touchstart"||o==="touchmove"||o==="wheel"||o==="mousewheel"?n.addEventListener(da[o]||o,b,kt.passiveEvents?{passive:!1}:!1):o==="mouseenter"||o==="mouseleave"?(b=function(q){q=q||window.event,_a(n,q)&&F(q)},n.addEventListener(da[o],b,!1)):n.addEventListener(o,F,!1):n.attachEvent("on"+o,b),n[Kn]=n[Kn]||{},n[Kn][y]=b}function pa(n,o,l,f,y){y=y||o+u(l)+(f?"_"+u(f):"");var b=n[Kn]&&n[Kn][y];if(!b)return this;!kt.touchNative&&kt.pointer&&o.indexOf("touch")===0?R(n,o,b):kt.touch&&o==="dblclick"?re(n,b):"removeEventListener"in n?n.removeEventListener(da[o]||o,b,!1):n.detachEvent("on"+o,b),n[Kn][y]=null}function Hi(n){return n.stopPropagation?n.stopPropagation():n.originalEvent?n.originalEvent._stopped=!0:n.cancelBubble=!0,this}function ma(n){return fa(n,"wheel",Hi),this}function ar(n){return ce(n,"mousedown touchstart dblclick contextmenu",Hi),n._leaflet_disable_click=!0,this}function ln(n){return n.preventDefault?n.preventDefault():n.returnValue=!1,this}function Gi(n){return ln(n),Hi(n),this}function Dl(n){if(n.composedPath)return n.composedPath();for(var o=[],l=n.target;l;)o.push(l),l=l.parentNode;return o}function Nl(n,o){if(!o)return new W(n.clientX,n.clientY);var l=ua(o),f=l.boundingClientRect;return new W((n.clientX-f.left)/l.x-o.clientLeft,(n.clientY-f.top)/l.y-o.clientTop)}var ef=kt.linux&&kt.chrome?window.devicePixelRatio:kt.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function Ul(n){return kt.edge?n.wheelDeltaY/2:n.deltaY&&n.deltaMode===0?-n.deltaY/ef:n.deltaY&&n.deltaMode===1?-n.deltaY*20:n.deltaY&&n.deltaMode===2?-n.deltaY*60:n.deltaX||n.deltaZ?0:n.wheelDelta?(n.wheelDeltaY||n.wheelDelta)/2:n.detail&&Math.abs(n.detail)<32765?-n.detail*20:n.detail?n.detail/-32765*60:0}function _a(n,o){var l=o.relatedTarget;if(!l)return!0;try{for(;l&&l!==n;)l=l.parentNode}catch{return!1}return l!==n}var nf={__proto__:null,on:ce,off:Oe,stopPropagation:Hi,disableScrollPropagation:ma,disableClickPropagation:ar,preventDefault:ln,stop:Gi,getPropagationPath:Dl,getMousePosition:Nl,getWheelDelta:Ul,isExternalTarget:_a,addListener:ce,removeListener:Oe},Ol=st.extend({run:function(n,o,l,f){this.stop(),this._el=n,this._inProgress=!0,this._duration=l||.25,this._easeOutPower=1/Math.max(f||.5,.2),this._startPos=ki(n),this._offset=o.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=I(this._animate,this),this._step()},_step:function(n){var o=+new Date-this._startTime,l=this._duration*1e3;o<l?this._runFrame(this._easeOut(o/l),n):(this._runFrame(1),this._complete())},_runFrame:function(n,o){var l=this._startPos.add(this._offset.multiplyBy(n));o&&l._round(),Ge(this._el,l),this.fire("step")},_complete:function(){H(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(n){return 1-Math.pow(1-n,this._easeOutPower)}}),ye=st.extend({options:{crs:Me,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(n,o){o=w(this,o),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(n),this._initLayout(),this._onResize=c(this._onResize,this),this._initEvents(),o.maxBounds&&this.setMaxBounds(o.maxBounds),o.zoom!==void 0&&(this._zoom=this._limitZoom(o.zoom)),o.center&&o.zoom!==void 0&&this.setView(ft(o.center),o.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=pe&&kt.any3d&&!kt.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),ce(this._proxy,Ae,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(n,o,l){if(o=o===void 0?this._zoom:this._limitZoom(o),n=this._limitCenter(ft(n),o,this.options.maxBounds),l=l||{},this._stop(),this._loaded&&!l.reset&&l!==!0){l.animate!==void 0&&(l.zoom=r({animate:l.animate},l.zoom),l.pan=r({animate:l.animate,duration:l.duration},l.pan));var f=this._zoom!==o?this._tryAnimatedZoom&&this._tryAnimatedZoom(n,o,l.zoom):this._tryAnimatedPan(n,l.pan);if(f)return clearTimeout(this._sizeTimer),this}return this._resetView(n,o,l.pan&&l.pan.noMoveStart),this},setZoom:function(n,o){return this._loaded?this.setView(this.getCenter(),n,{zoom:o}):(this._zoom=n,this)},zoomIn:function(n,o){return n=n||(kt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+n,o)},zoomOut:function(n,o){return n=n||(kt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-n,o)},setZoomAround:function(n,o,l){var f=this.getZoomScale(o),y=this.getSize().divideBy(2),b=n instanceof W?n:this.latLngToContainerPoint(n),F=b.subtract(y).multiplyBy(1-1/f),q=this.containerPointToLatLng(y.add(F));return this.setView(q,o,{zoom:l})},_getBoundsCenterZoom:function(n,o){o=o||{},n=n.getBounds?n.getBounds():Q(n);var l=at(o.paddingTopLeft||o.padding||[0,0]),f=at(o.paddingBottomRight||o.padding||[0,0]),y=this.getBoundsZoom(n,!1,l.add(f));if(y=typeof o.maxZoom=="number"?Math.min(o.maxZoom,y):y,y===1/0)return{center:n.getCenter(),zoom:y};var b=f.subtract(l).divideBy(2),F=this.project(n.getSouthWest(),y),q=this.project(n.getNorthEast(),y),$=this.unproject(F.add(q).divideBy(2).add(b),y);return{center:$,zoom:y}},fitBounds:function(n,o){if(n=Q(n),!n.isValid())throw new Error("Bounds are not valid.");var l=this._getBoundsCenterZoom(n,o);return this.setView(l.center,l.zoom,o)},fitWorld:function(n){return this.fitBounds([[-90,-180],[90,180]],n)},panTo:function(n,o){return this.setView(n,this._zoom,{pan:o})},panBy:function(n,o){if(n=at(n).round(),o=o||{},!n.x&&!n.y)return this.fire("moveend");if(o.animate!==!0&&!this.getSize().contains(n))return this._resetView(this.unproject(this.project(this.getCenter()).add(n)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new Ol,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),o.noMoveStart||this.fire("movestart"),o.animate!==!1){Zt(this._mapPane,"leaflet-pan-anim");var l=this._getMapPanePos().subtract(n).round();this._panAnim.run(this._mapPane,l,o.duration||.25,o.easeLinearity)}else this._rawPanBy(n),this.fire("move").fire("moveend");return this},flyTo:function(n,o,l){if(l=l||{},l.animate===!1||!kt.any3d)return this.setView(n,o,l);this._stop();var f=this.project(this.getCenter()),y=this.project(n),b=this.getSize(),F=this._zoom;n=ft(n),o=o===void 0?F:o;var q=Math.max(b.x,b.y),$=q*this.getZoomScale(F,o),dt=y.distanceTo(f)||1,Ct=1.42,Kt=Ct*Ct;function me(qe){var so=qe?-1:1,Xf=qe?$:q,Zf=$*$-q*q+so*Kt*Kt*dt*dt,qf=2*Xf*Kt*dt,Aa=Zf/qf,_h=Math.sqrt(Aa*Aa+1)-Aa,Yf=_h<1e-9?-18:Math.log(_h);return Yf}function xn(qe){return(Math.exp(qe)-Math.exp(-qe))/2}function an(qe){return(Math.exp(qe)+Math.exp(-qe))/2}function Un(qe){return xn(qe)/an(qe)}var Pn=me(0);function ps(qe){return q*(an(Pn)/an(Pn+Ct*qe))}function Hf(qe){return q*(an(Pn)*Un(Pn+Ct*qe)-xn(Pn))/Kt}function Gf(qe){return 1-Math.pow(1-qe,1.5)}var Vf=Date.now(),ph=(me(1)-Pn)/Ct,Wf=l.duration?1e3*l.duration:1e3*ph*.8;function mh(){var qe=(Date.now()-Vf)/Wf,so=Gf(qe)*ph;qe<=1?(this._flyToFrame=I(mh,this),this._move(this.unproject(f.add(y.subtract(f).multiplyBy(Hf(so)/dt)),F),this.getScaleZoom(q/ps(so),F),{flyTo:!0})):this._move(n,o)._moveEnd(!0)}return this._moveStart(!0,l.noMoveStart),mh.call(this),this},flyToBounds:function(n,o){var l=this._getBoundsCenterZoom(n,o);return this.flyTo(l.center,l.zoom,o)},setMaxBounds:function(n){return n=Q(n),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),n.isValid()?(this.options.maxBounds=n,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(n){var o=this.options.minZoom;return this.options.minZoom=n,this._loaded&&o!==n&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(n):this},setMaxZoom:function(n){var o=this.options.maxZoom;return this.options.maxZoom=n,this._loaded&&o!==n&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(n):this},panInsideBounds:function(n,o){this._enforcingBounds=!0;var l=this.getCenter(),f=this._limitCenter(l,this._zoom,Q(n));return l.equals(f)||this.panTo(f,o),this._enforcingBounds=!1,this},panInside:function(n,o){o=o||{};var l=at(o.paddingTopLeft||o.padding||[0,0]),f=at(o.paddingBottomRight||o.padding||[0,0]),y=this.project(this.getCenter()),b=this.project(n),F=this.getPixelBounds(),q=Ot([F.min.add(l),F.max.subtract(f)]),$=q.getSize();if(!q.contains(b)){this._enforcingBounds=!0;var dt=b.subtract(q.getCenter()),Ct=q.extend(b).getSize().subtract($);y.x+=dt.x<0?-Ct.x:Ct.x,y.y+=dt.y<0?-Ct.y:Ct.y,this.panTo(this.unproject(y),o),this._enforcingBounds=!1}return this},invalidateSize:function(n){if(!this._loaded)return this;n=r({animate:!1,pan:!0},n===!0?{animate:!0}:n);var o=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var l=this.getSize(),f=o.divideBy(2).round(),y=l.divideBy(2).round(),b=f.subtract(y);return!b.x&&!b.y?this:(n.animate&&n.pan?this.panBy(b):(n.pan&&this._rawPanBy(b),this.fire("move"),n.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(c(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:o,newSize:l}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(n){if(n=this._locateOptions=r({timeout:1e4,watch:!1},n),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var o=c(this._handleGeolocationResponse,this),l=c(this._handleGeolocationError,this);return n.watch?this._locationWatchId=navigator.geolocation.watchPosition(o,l,n):navigator.geolocation.getCurrentPosition(o,l,n),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(n){if(this._container._leaflet_id){var o=n.code,l=n.message||(o===1?"permission denied":o===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:o,message:"Geolocation error: "+l+"."})}},_handleGeolocationResponse:function(n){if(this._container._leaflet_id){var o=n.coords.latitude,l=n.coords.longitude,f=new rt(o,l),y=f.toBounds(n.coords.accuracy*2),b=this._locateOptions;if(b.setView){var F=this.getBoundsZoom(y);this.setView(f,b.maxZoom?Math.min(F,b.maxZoom):F)}var q={latlng:f,bounds:y,timestamp:n.timestamp};for(var $ in n.coords)typeof n.coords[$]=="number"&&(q[$]=n.coords[$]);this.fire("locationfound",q)}},addHandler:function(n,o){if(!o)return this;var l=this[n]=new o(this);return this._handlers.push(l),this.options[n]&&l.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),yt(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(H(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var n;for(n in this._layers)this._layers[n].remove();for(n in this._panes)yt(this._panes[n]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(n,o){var l="leaflet-pane"+(n?" leaflet-"+n.replace("Pane","")+"-pane":""),f=Nt("div",l,o||this._mapPane);return n&&(this._panes[n]=f),f},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var n=this.getPixelBounds(),o=this.unproject(n.getBottomLeft()),l=this.unproject(n.getTopRight());return new qt(o,l)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(n,o,l){n=Q(n),l=at(l||[0,0]);var f=this.getZoom()||0,y=this.getMinZoom(),b=this.getMaxZoom(),F=n.getNorthWest(),q=n.getSouthEast(),$=this.getSize().subtract(l),dt=Ot(this.project(q,f),this.project(F,f)).getSize(),Ct=kt.any3d?this.options.zoomSnap:1,Kt=$.x/dt.x,me=$.y/dt.y,xn=o?Math.max(Kt,me):Math.min(Kt,me);return f=this.getScaleZoom(xn,f),Ct&&(f=Math.round(f/(Ct/100))*(Ct/100),f=o?Math.ceil(f/Ct)*Ct:Math.floor(f/Ct)*Ct),Math.max(y,Math.min(b,f))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new W(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(n,o){var l=this._getTopLeftPoint(n,o);return new vt(l,l.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(n){return this.options.crs.getProjectedBounds(n===void 0?this.getZoom():n)},getPane:function(n){return typeof n=="string"?this._panes[n]:n},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(n,o){var l=this.options.crs;return o=o===void 0?this._zoom:o,l.scale(n)/l.scale(o)},getScaleZoom:function(n,o){var l=this.options.crs;o=o===void 0?this._zoom:o;var f=l.zoom(n*l.scale(o));return isNaN(f)?1/0:f},project:function(n,o){return o=o===void 0?this._zoom:o,this.options.crs.latLngToPoint(ft(n),o)},unproject:function(n,o){return o=o===void 0?this._zoom:o,this.options.crs.pointToLatLng(at(n),o)},layerPointToLatLng:function(n){var o=at(n).add(this.getPixelOrigin());return this.unproject(o)},latLngToLayerPoint:function(n){var o=this.project(ft(n))._round();return o._subtract(this.getPixelOrigin())},wrapLatLng:function(n){return this.options.crs.wrapLatLng(ft(n))},wrapLatLngBounds:function(n){return this.options.crs.wrapLatLngBounds(Q(n))},distance:function(n,o){return this.options.crs.distance(ft(n),ft(o))},containerPointToLayerPoint:function(n){return at(n).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(n){return at(n).add(this._getMapPanePos())},containerPointToLatLng:function(n){var o=this.containerPointToLayerPoint(at(n));return this.layerPointToLatLng(o)},latLngToContainerPoint:function(n){return this.layerPointToContainerPoint(this.latLngToLayerPoint(ft(n)))},mouseEventToContainerPoint:function(n){return Nl(n,this._container)},mouseEventToLayerPoint:function(n){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(n))},mouseEventToLatLng:function(n){return this.layerPointToLatLng(this.mouseEventToLayerPoint(n))},_initContainer:function(n){var o=this._container=Ce(n);if(o){if(o._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");ce(o,"scroll",this._onScroll,this),this._containerId=u(o)},_initLayout:function(){var n=this._container;this._fadeAnimated=this.options.fadeAnimation&&kt.any3d,Zt(n,"leaflet-container"+(kt.touch?" leaflet-touch":"")+(kt.retina?" leaflet-retina":"")+(kt.ielt9?" leaflet-oldie":"")+(kt.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var o=Ze(n,"position");o!=="absolute"&&o!=="relative"&&o!=="fixed"&&o!=="sticky"&&(n.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var n=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),Ge(this._mapPane,new W(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(Zt(n.markerPane,"leaflet-zoom-hide"),Zt(n.shadowPane,"leaflet-zoom-hide"))},_resetView:function(n,o,l){Ge(this._mapPane,new W(0,0));var f=!this._loaded;this._loaded=!0,o=this._limitZoom(o),this.fire("viewprereset");var y=this._zoom!==o;this._moveStart(y,l)._move(n,o)._moveEnd(y),this.fire("viewreset"),f&&this.fire("load")},_moveStart:function(n,o){return n&&this.fire("zoomstart"),o||this.fire("movestart"),this},_move:function(n,o,l,f){o===void 0&&(o=this._zoom);var y=this._zoom!==o;return this._zoom=o,this._lastCenter=n,this._pixelOrigin=this._getNewPixelOrigin(n),f?l&&l.pinch&&this.fire("zoom",l):((y||l&&l.pinch)&&this.fire("zoom",l),this.fire("move",l)),this},_moveEnd:function(n){return n&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return H(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(n){Ge(this._mapPane,this._getMapPanePos().subtract(n))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(n){this._targets={},this._targets[u(this._container)]=this;var o=n?Oe:ce;o(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&o(window,"resize",this._onResize,this),kt.any3d&&this.options.transform3DLimit&&(n?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){H(this._resizeRequest),this._resizeRequest=I(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var n=this._getMapPanePos();Math.max(Math.abs(n.x),Math.abs(n.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(n,o){for(var l=[],f,y=o==="mouseout"||o==="mouseover",b=n.target||n.srcElement,F=!1;b;){if(f=this._targets[u(b)],f&&(o==="click"||o==="preclick")&&this._draggableMoved(f)){F=!0;break}if(f&&f.listens(o,!0)&&(y&&!_a(b,n)||(l.push(f),y))||b===this._container)break;b=b.parentNode}return!l.length&&!F&&!y&&this.listens(o,!0)&&(l=[this]),l},_isClickDisabled:function(n){for(;n&&n!==this._container;){if(n._leaflet_disable_click)return!0;n=n.parentNode}},_handleDOMEvent:function(n){var o=n.target||n.srcElement;if(!(!this._loaded||o._leaflet_disable_events||n.type==="click"&&this._isClickDisabled(o))){var l=n.type;l==="mousedown"&&ha(o),this._fireDOMEvent(n,l)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(n,o,l){if(n.type==="click"){var f=r({},n);f.type="preclick",this._fireDOMEvent(f,f.type,l)}var y=this._findEventTargets(n,o);if(l){for(var b=[],F=0;F<l.length;F++)l[F].listens(o,!0)&&b.push(l[F]);y=b.concat(y)}if(y.length){o==="contextmenu"&&ln(n);var q=y[0],$={originalEvent:n};if(n.type!=="keypress"&&n.type!=="keydown"&&n.type!=="keyup"){var dt=q.getLatLng&&(!q._radius||q._radius<=10);$.containerPoint=dt?this.latLngToContainerPoint(q.getLatLng()):this.mouseEventToContainerPoint(n),$.layerPoint=this.containerPointToLayerPoint($.containerPoint),$.latlng=dt?q.getLatLng():this.layerPointToLatLng($.layerPoint)}for(F=0;F<y.length;F++)if(y[F].fire(o,$,!0),$.originalEvent._stopped||y[F].options.bubblingMouseEvents===!1&&E(this._mouseEvents,o)!==-1)return}},_draggableMoved:function(n){return n=n.dragging&&n.dragging.enabled()?n:this,n.dragging&&n.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var n=0,o=this._handlers.length;n<o;n++)this._handlers[n].disable()},whenReady:function(n,o){return this._loaded?n.call(o||this,{target:this}):this.on("load",n,o),this},_getMapPanePos:function(){return ki(this._mapPane)||new W(0,0)},_moved:function(){var n=this._getMapPanePos();return n&&!n.equals([0,0])},_getTopLeftPoint:function(n,o){var l=n&&o!==void 0?this._getNewPixelOrigin(n,o):this.getPixelOrigin();return l.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(n,o){var l=this.getSize()._divideBy(2);return this.project(n,o)._subtract(l)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(n,o,l){var f=this._getNewPixelOrigin(l,o);return this.project(n,o)._subtract(f)},_latLngBoundsToNewLayerBounds:function(n,o,l){var f=this._getNewPixelOrigin(l,o);return Ot([this.project(n.getSouthWest(),o)._subtract(f),this.project(n.getNorthWest(),o)._subtract(f),this.project(n.getSouthEast(),o)._subtract(f),this.project(n.getNorthEast(),o)._subtract(f)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(n){return this.latLngToLayerPoint(n).subtract(this._getCenterLayerPoint())},_limitCenter:function(n,o,l){if(!l)return n;var f=this.project(n,o),y=this.getSize().divideBy(2),b=new vt(f.subtract(y),f.add(y)),F=this._getBoundsOffset(b,l,o);return Math.abs(F.x)<=1&&Math.abs(F.y)<=1?n:this.unproject(f.add(F),o)},_limitOffset:function(n,o){if(!o)return n;var l=this.getPixelBounds(),f=new vt(l.min.add(n),l.max.add(n));return n.add(this._getBoundsOffset(f,o))},_getBoundsOffset:function(n,o,l){var f=Ot(this.project(o.getNorthEast(),l),this.project(o.getSouthWest(),l)),y=f.min.subtract(n.min),b=f.max.subtract(n.max),F=this._rebound(y.x,-b.x),q=this._rebound(y.y,-b.y);return new W(F,q)},_rebound:function(n,o){return n+o>0?Math.round(n-o)/2:Math.max(0,Math.ceil(n))-Math.max(0,Math.floor(o))},_limitZoom:function(n){var o=this.getMinZoom(),l=this.getMaxZoom(),f=kt.any3d?this.options.zoomSnap:1;return f&&(n=Math.round(n/f)*f),Math.max(o,Math.min(l,n))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){Ne(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(n,o){var l=this._getCenterOffset(n)._trunc();return(o&&o.animate)!==!0&&!this.getSize().contains(l)?!1:(this.panBy(l,o),!0)},_createAnimProxy:function(){var n=this._proxy=Nt("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(n),this.on("zoomanim",function(o){var l=Ut,f=this._proxy.style[l];dn(this._proxy,this.project(o.center,o.zoom),this.getZoomScale(o.zoom,1)),f===this._proxy.style[l]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){yt(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var n=this.getCenter(),o=this.getZoom();dn(this._proxy,this.project(n,o),this.getZoomScale(o,1))},_catchTransitionEnd:function(n){this._animatingZoom&&n.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(n,o,l){if(this._animatingZoom)return!0;if(l=l||{},!this._zoomAnimated||l.animate===!1||this._nothingToAnimate()||Math.abs(o-this._zoom)>this.options.zoomAnimationThreshold)return!1;var f=this.getZoomScale(o),y=this._getCenterOffset(n)._divideBy(1-1/f);return l.animate!==!0&&!this.getSize().contains(y)?!1:(I(function(){this._moveStart(!0,l.noMoveStart||!1)._animateZoom(n,o,!0)},this),!0)},_animateZoom:function(n,o,l,f){this._mapPane&&(l&&(this._animatingZoom=!0,this._animateToCenter=n,this._animateToZoom=o,Zt(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:n,zoom:o,noUpdate:f}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(c(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&Ne(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function sf(n,o){return new ye(n,o)}var kn=et.extend({options:{position:"topright"},initialize:function(n){w(this,n)},getPosition:function(){return this.options.position},setPosition:function(n){var o=this._map;return o&&o.removeControl(this),this.options.position=n,o&&o.addControl(this),this},getContainer:function(){return this._container},addTo:function(n){this.remove(),this._map=n;var o=this._container=this.onAdd(n),l=this.getPosition(),f=n._controlCorners[l];return Zt(o,"leaflet-control"),l.indexOf("bottom")!==-1?f.insertBefore(o,f.firstChild):f.appendChild(o),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(yt(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(n){this._map&&n&&n.screenX>0&&n.screenY>0&&this._map.getContainer().focus()}}),cr=function(n){return new kn(n)};ye.include({addControl:function(n){return n.addTo(this),this},removeControl:function(n){return n.remove(),this},_initControlPos:function(){var n=this._controlCorners={},o="leaflet-",l=this._controlContainer=Nt("div",o+"control-container",this._container);function f(y,b){var F=o+y+" "+o+b;n[y+b]=Nt("div",F,l)}f("top","left"),f("top","right"),f("bottom","left"),f("bottom","right")},_clearControlPos:function(){for(var n in this._controlCorners)yt(this._controlCorners[n]);yt(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var Fl=kn.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(n,o,l,f){return l<f?-1:f<l?1:0}},initialize:function(n,o,l){w(this,l),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var f in n)this._addLayer(n[f],f);for(f in o)this._addLayer(o[f],f,!0)},onAdd:function(n){this._initLayout(),this._update(),this._map=n,n.on("zoomend",this._checkDisabledLayers,this);for(var o=0;o<this._layers.length;o++)this._layers[o].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(n){return kn.prototype.addTo.call(this,n),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var n=0;n<this._layers.length;n++)this._layers[n].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(n,o){return this._addLayer(n,o),this._map?this._update():this},addOverlay:function(n,o){return this._addLayer(n,o,!0),this._map?this._update():this},removeLayer:function(n){n.off("add remove",this._onLayerChange,this);var o=this._getLayer(u(n));return o&&this._layers.splice(this._layers.indexOf(o),1),this._map?this._update():this},expand:function(){Zt(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var n=this._map.getSize().y-(this._container.offsetTop+50);return n<this._section.clientHeight?(Zt(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=n+"px"):Ne(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return Ne(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var n="leaflet-control-layers",o=this._container=Nt("div",n),l=this.options.collapsed;o.setAttribute("aria-haspopup",!0),ar(o),ma(o);var f=this._section=Nt("section",n+"-list");l&&(this._map.on("click",this.collapse,this),ce(o,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var y=this._layersLink=Nt("a",n+"-toggle",o);y.href="#",y.title="Layers",y.setAttribute("role","button"),ce(y,{keydown:function(b){b.keyCode===13&&this._expandSafely()},click:function(b){ln(b),this._expandSafely()}},this),l||this.expand(),this._baseLayersList=Nt("div",n+"-base",f),this._separator=Nt("div",n+"-separator",f),this._overlaysList=Nt("div",n+"-overlays",f),o.appendChild(f)},_getLayer:function(n){for(var o=0;o<this._layers.length;o++)if(this._layers[o]&&u(this._layers[o].layer)===n)return this._layers[o]},_addLayer:function(n,o,l){this._map&&n.on("add remove",this._onLayerChange,this),this._layers.push({layer:n,name:o,overlay:l}),this.options.sortLayers&&this._layers.sort(c(function(f,y){return this.options.sortFunction(f.layer,y.layer,f.name,y.name)},this)),this.options.autoZIndex&&n.setZIndex&&(this._lastZIndex++,n.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Tn(this._baseLayersList),Tn(this._overlaysList),this._layerControlInputs=[];var n,o,l,f,y=0;for(l=0;l<this._layers.length;l++)f=this._layers[l],this._addItem(f),o=o||f.overlay,n=n||!f.overlay,y+=f.overlay?0:1;return this.options.hideSingleBase&&(n=n&&y>1,this._baseLayersList.style.display=n?"":"none"),this._separator.style.display=o&&n?"":"none",this},_onLayerChange:function(n){this._handlingClick||this._update();var o=this._getLayer(u(n.target)),l=o.overlay?n.type==="add"?"overlayadd":"overlayremove":n.type==="add"?"baselayerchange":null;l&&this._map.fire(l,o)},_createRadioElement:function(n,o){var l='<input type="radio" class="leaflet-control-layers-selector" name="'+n+'"'+(o?' checked="checked"':"")+"/>",f=document.createElement("div");return f.innerHTML=l,f.firstChild},_addItem:function(n){var o=document.createElement("label"),l=this._map.hasLayer(n.layer),f;n.overlay?(f=document.createElement("input"),f.type="checkbox",f.className="leaflet-control-layers-selector",f.defaultChecked=l):f=this._createRadioElement("leaflet-base-layers_"+u(this),l),this._layerControlInputs.push(f),f.layerId=u(n.layer),ce(f,"click",this._onInputClick,this);var y=document.createElement("span");y.innerHTML=" "+n.name;var b=document.createElement("span");o.appendChild(b),b.appendChild(f),b.appendChild(y);var F=n.overlay?this._overlaysList:this._baseLayersList;return F.appendChild(o),this._checkDisabledLayers(),o},_onInputClick:function(){if(!this._preventClick){var n=this._layerControlInputs,o,l,f=[],y=[];this._handlingClick=!0;for(var b=n.length-1;b>=0;b--)o=n[b],l=this._getLayer(o.layerId).layer,o.checked?f.push(l):o.checked||y.push(l);for(b=0;b<y.length;b++)this._map.hasLayer(y[b])&&this._map.removeLayer(y[b]);for(b=0;b<f.length;b++)this._map.hasLayer(f[b])||this._map.addLayer(f[b]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var n=this._layerControlInputs,o,l,f=this._map.getZoom(),y=n.length-1;y>=0;y--)o=n[y],l=this._getLayer(o.layerId).layer,o.disabled=l.options.minZoom!==void 0&&f<l.options.minZoom||l.options.maxZoom!==void 0&&f>l.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var n=this._section;this._preventClick=!0,ce(n,"click",ln),this.expand();var o=this;setTimeout(function(){Oe(n,"click",ln),o._preventClick=!1})}}),rf=function(n,o,l){return new Fl(n,o,l)},ga=kn.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(n){var o="leaflet-control-zoom",l=Nt("div",o+" leaflet-bar"),f=this.options;return this._zoomInButton=this._createButton(f.zoomInText,f.zoomInTitle,o+"-in",l,this._zoomIn),this._zoomOutButton=this._createButton(f.zoomOutText,f.zoomOutTitle,o+"-out",l,this._zoomOut),this._updateDisabled(),n.on("zoomend zoomlevelschange",this._updateDisabled,this),l},onRemove:function(n){n.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(n){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(n.shiftKey?3:1))},_zoomOut:function(n){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(n.shiftKey?3:1))},_createButton:function(n,o,l,f,y){var b=Nt("a",l,f);return b.innerHTML=n,b.href="#",b.title=o,b.setAttribute("role","button"),b.setAttribute("aria-label",o),ar(b),ce(b,"click",Gi),ce(b,"click",y,this),ce(b,"click",this._refocusOnMap,this),b},_updateDisabled:function(){var n=this._map,o="leaflet-disabled";Ne(this._zoomInButton,o),Ne(this._zoomOutButton,o),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||n._zoom===n.getMinZoom())&&(Zt(this._zoomOutButton,o),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||n._zoom===n.getMaxZoom())&&(Zt(this._zoomInButton,o),this._zoomInButton.setAttribute("aria-disabled","true"))}});ye.mergeOptions({zoomControl:!0}),ye.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new ga,this.addControl(this.zoomControl))});var of=function(n){return new ga(n)},zl=kn.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(n){var o="leaflet-control-scale",l=Nt("div",o),f=this.options;return this._addScales(f,o+"-line",l),n.on(f.updateWhenIdle?"moveend":"move",this._update,this),n.whenReady(this._update,this),l},onRemove:function(n){n.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(n,o,l){n.metric&&(this._mScale=Nt("div",o,l)),n.imperial&&(this._iScale=Nt("div",o,l))},_update:function(){var n=this._map,o=n.getSize().y/2,l=n.distance(n.containerPointToLatLng([0,o]),n.containerPointToLatLng([this.options.maxWidth,o]));this._updateScales(l)},_updateScales:function(n){this.options.metric&&n&&this._updateMetric(n),this.options.imperial&&n&&this._updateImperial(n)},_updateMetric:function(n){var o=this._getRoundNum(n),l=o<1e3?o+" m":o/1e3+" km";this._updateScale(this._mScale,l,o/n)},_updateImperial:function(n){var o=n*3.2808399,l,f,y;o>5280?(l=o/5280,f=this._getRoundNum(l),this._updateScale(this._iScale,f+" mi",f/l)):(y=this._getRoundNum(o),this._updateScale(this._iScale,y+" ft",y/o))},_updateScale:function(n,o,l){n.style.width=Math.round(this.options.maxWidth*l)+"px",n.innerHTML=o},_getRoundNum:function(n){var o=Math.pow(10,(Math.floor(n)+"").length-1),l=n/o;return l=l>=10?10:l>=5?5:l>=3?3:l>=2?2:1,o*l}}),af=function(n){return new zl(n)},cf='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',va=kn.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(kt.inlineSvg?cf+" ":"")+"Leaflet</a>"},initialize:function(n){w(this,n),this._attributions={}},onAdd:function(n){n.attributionControl=this,this._container=Nt("div","leaflet-control-attribution"),ar(this._container);for(var o in n._layers)n._layers[o].getAttribution&&this.addAttribution(n._layers[o].getAttribution());return this._update(),n.on("layeradd",this._addAttribution,this),this._container},onRemove:function(n){n.off("layeradd",this._addAttribution,this)},_addAttribution:function(n){n.layer.getAttribution&&(this.addAttribution(n.layer.getAttribution()),n.layer.once("remove",function(){this.removeAttribution(n.layer.getAttribution())},this))},setPrefix:function(n){return this.options.prefix=n,this._update(),this},addAttribution:function(n){return n?(this._attributions[n]||(this._attributions[n]=0),this._attributions[n]++,this._update(),this):this},removeAttribution:function(n){return n?(this._attributions[n]&&(this._attributions[n]--,this._update()),this):this},_update:function(){if(this._map){var n=[];for(var o in this._attributions)this._attributions[o]&&n.push(o);var l=[];this.options.prefix&&l.push(this.options.prefix),n.length&&l.push(n.join(", ")),this._container.innerHTML=l.join(' <span aria-hidden="true">|</span> ')}}});ye.mergeOptions({attributionControl:!0}),ye.addInitHook(function(){this.options.attributionControl&&new va().addTo(this)});var lf=function(n){return new va(n)};kn.Layers=Fl,kn.Zoom=ga,kn.Scale=zl,kn.Attribution=va,cr.layers=rf,cr.zoom=of,cr.scale=af,cr.attribution=lf;var $n=et.extend({initialize:function(n){this._map=n},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});$n.addTo=function(n,o){return n.addHandler(o,this),this};var hf={Events:tt},Bl=kt.touch?"touchstart mousedown":"mousedown",wi=st.extend({options:{clickTolerance:3},initialize:function(n,o,l,f){w(this,f),this._element=n,this._dragStartTarget=o||n,this._preventOutline=l},enable:function(){this._enabled||(ce(this._dragStartTarget,Bl,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(wi._dragging===this&&this.finishDrag(!0),Oe(this._dragStartTarget,Bl,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(n){if(this._enabled&&(this._moved=!1,!Jn(this._element,"leaflet-zoom-anim"))){if(n.touches&&n.touches.length!==1){wi._dragging===this&&this.finishDrag();return}if(!(wi._dragging||n.shiftKey||n.which!==1&&n.button!==1&&!n.touches)&&(wi._dragging=this,this._preventOutline&&ha(this._element),aa(),sr(),!this._moving)){this.fire("down");var o=n.touches?n.touches[0]:n,l=Ll(this._element);this._startPoint=new W(o.clientX,o.clientY),this._startPos=ki(this._element),this._parentScale=ua(l);var f=n.type==="mousedown";ce(document,f?"mousemove":"touchmove",this._onMove,this),ce(document,f?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(n){if(this._enabled){if(n.touches&&n.touches.length>1){this._moved=!0;return}var o=n.touches&&n.touches.length===1?n.touches[0]:n,l=new W(o.clientX,o.clientY)._subtract(this._startPoint);!l.x&&!l.y||Math.abs(l.x)+Math.abs(l.y)<this.options.clickTolerance||(l.x/=this._parentScale.x,l.y/=this._parentScale.y,ln(n),this._moved||(this.fire("dragstart"),this._moved=!0,Zt(document.body,"leaflet-dragging"),this._lastTarget=n.target||n.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),Zt(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(l),this._moving=!0,this._lastEvent=n,this._updatePosition())}},_updatePosition:function(){var n={originalEvent:this._lastEvent};this.fire("predrag",n),Ge(this._element,this._newPos),this.fire("drag",n)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(n){Ne(document.body,"leaflet-dragging"),this._lastTarget&&(Ne(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),Oe(document,"mousemove touchmove",this._onMove,this),Oe(document,"mouseup touchend touchcancel",this._onUp,this),ca(),rr();var o=this._moved&&this._moving;this._moving=!1,wi._dragging=!1,o&&this.fire("dragend",{noInertia:n,distance:this._newPos.distanceTo(this._startPos)})}});function kl(n,o,l){var f,y=[1,4,2,8],b,F,q,$,dt,Ct,Kt,me;for(b=0,Ct=n.length;b<Ct;b++)n[b]._code=Vi(n[b],o);for(q=0;q<4;q++){for(Kt=y[q],f=[],b=0,Ct=n.length,F=Ct-1;b<Ct;F=b++)$=n[b],dt=n[F],$._code&Kt?dt._code&Kt||(me=qr(dt,$,Kt,o,l),me._code=Vi(me,o),f.push(me)):(dt._code&Kt&&(me=qr(dt,$,Kt,o,l),me._code=Vi(me,o),f.push(me)),f.push($));n=f}return n}function Hl(n,o){var l,f,y,b,F,q,$,dt,Ct;if(!n||n.length===0)throw new Error("latlngs not passed");Nn(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var Kt=ft([0,0]),me=Q(n),xn=me.getNorthWest().distanceTo(me.getSouthWest())*me.getNorthEast().distanceTo(me.getNorthWest());xn<1700&&(Kt=xa(n));var an=n.length,Un=[];for(l=0;l<an;l++){var Pn=ft(n[l]);Un.push(o.project(ft([Pn.lat-Kt.lat,Pn.lng-Kt.lng])))}for(q=$=dt=0,l=0,f=an-1;l<an;f=l++)y=Un[l],b=Un[f],F=y.y*b.x-b.y*y.x,$+=(y.x+b.x)*F,dt+=(y.y+b.y)*F,q+=F*3;q===0?Ct=Un[0]:Ct=[$/q,dt/q];var ps=o.unproject(at(Ct));return ft([ps.lat+Kt.lat,ps.lng+Kt.lng])}function xa(n){for(var o=0,l=0,f=0,y=0;y<n.length;y++){var b=ft(n[y]);o+=b.lat,l+=b.lng,f++}return ft([o/f,l/f])}var uf={__proto__:null,clipPolygon:kl,polygonCenter:Hl,centroid:xa};function Gl(n,o){if(!o||!n.length)return n.slice();var l=o*o;return n=pf(n,l),n=ff(n,l),n}function Vl(n,o,l){return Math.sqrt(lr(n,o,l,!0))}function df(n,o,l){return lr(n,o,l)}function ff(n,o){var l=n.length,f=typeof Uint8Array<"u"?Uint8Array:Array,y=new f(l);y[0]=y[l-1]=1,ya(n,y,o,0,l-1);var b,F=[];for(b=0;b<l;b++)y[b]&&F.push(n[b]);return F}function ya(n,o,l,f,y){var b=0,F,q,$;for(q=f+1;q<=y-1;q++)$=lr(n[q],n[f],n[y],!0),$>b&&(F=q,b=$);b>l&&(o[F]=1,ya(n,o,l,f,F),ya(n,o,l,F,y))}function pf(n,o){for(var l=[n[0]],f=1,y=0,b=n.length;f<b;f++)mf(n[f],n[y])>o&&(l.push(n[f]),y=f);return y<b-1&&l.push(n[b-1]),l}var Wl;function Xl(n,o,l,f,y){var b=f?Wl:Vi(n,l),F=Vi(o,l),q,$,dt;for(Wl=F;;){if(!(b|F))return[n,o];if(b&F)return!1;q=b||F,$=qr(n,o,q,l,y),dt=Vi($,l),q===b?(n=$,b=dt):(o=$,F=dt)}}function qr(n,o,l,f,y){var b=o.x-n.x,F=o.y-n.y,q=f.min,$=f.max,dt,Ct;return l&8?(dt=n.x+b*($.y-n.y)/F,Ct=$.y):l&4?(dt=n.x+b*(q.y-n.y)/F,Ct=q.y):l&2?(dt=$.x,Ct=n.y+F*($.x-n.x)/b):l&1&&(dt=q.x,Ct=n.y+F*(q.x-n.x)/b),new W(dt,Ct,y)}function Vi(n,o){var l=0;return n.x<o.min.x?l|=1:n.x>o.max.x&&(l|=2),n.y<o.min.y?l|=4:n.y>o.max.y&&(l|=8),l}function mf(n,o){var l=o.x-n.x,f=o.y-n.y;return l*l+f*f}function lr(n,o,l,f){var y=o.x,b=o.y,F=l.x-y,q=l.y-b,$=F*F+q*q,dt;return $>0&&(dt=((n.x-y)*F+(n.y-b)*q)/$,dt>1?(y=l.x,b=l.y):dt>0&&(y+=F*dt,b+=q*dt)),F=n.x-y,q=n.y-b,f?F*F+q*q:new W(y,b)}function Nn(n){return!P(n[0])||typeof n[0][0]!="object"&&typeof n[0][0]<"u"}function Zl(n){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),Nn(n)}function ql(n,o){var l,f,y,b,F,q,$,dt;if(!n||n.length===0)throw new Error("latlngs not passed");Nn(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var Ct=ft([0,0]),Kt=Q(n),me=Kt.getNorthWest().distanceTo(Kt.getSouthWest())*Kt.getNorthEast().distanceTo(Kt.getNorthWest());me<1700&&(Ct=xa(n));var xn=n.length,an=[];for(l=0;l<xn;l++){var Un=ft(n[l]);an.push(o.project(ft([Un.lat-Ct.lat,Un.lng-Ct.lng])))}for(l=0,f=0;l<xn-1;l++)f+=an[l].distanceTo(an[l+1])/2;if(f===0)dt=an[0];else for(l=0,b=0;l<xn-1;l++)if(F=an[l],q=an[l+1],y=F.distanceTo(q),b+=y,b>f){$=(b-f)/y,dt=[q.x-$*(q.x-F.x),q.y-$*(q.y-F.y)];break}var Pn=o.unproject(at(dt));return ft([Pn.lat+Ct.lat,Pn.lng+Ct.lng])}var _f={__proto__:null,simplify:Gl,pointToSegmentDistance:Vl,closestPointOnSegment:df,clipSegment:Xl,_getEdgeIntersection:qr,_getBitCode:Vi,_sqClosestPointOnSegment:lr,isFlat:Nn,_flat:Zl,polylineCenter:ql},Ma={project:function(n){return new W(n.lng,n.lat)},unproject:function(n){return new rt(n.y,n.x)},bounds:new vt([-180,-90],[180,90])},Sa={R:6378137,R_MINOR:6356752314245179e-9,bounds:new vt([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(n){var o=Math.PI/180,l=this.R,f=n.lat*o,y=this.R_MINOR/l,b=Math.sqrt(1-y*y),F=b*Math.sin(f),q=Math.tan(Math.PI/4-f/2)/Math.pow((1-F)/(1+F),b/2);return f=-l*Math.log(Math.max(q,1e-10)),new W(n.lng*o*l,f)},unproject:function(n){for(var o=180/Math.PI,l=this.R,f=this.R_MINOR/l,y=Math.sqrt(1-f*f),b=Math.exp(-n.y/l),F=Math.PI/2-2*Math.atan(b),q=0,$=.1,dt;q<15&&Math.abs($)>1e-7;q++)dt=y*Math.sin(F),dt=Math.pow((1-dt)/(1+dt),y/2),$=Math.PI/2-2*Math.atan(b*dt)-F,F+=$;return new rt(F*o,n.x*o/l)}},gf={__proto__:null,LonLat:Ma,Mercator:Sa,SphericalMercator:$t},vf=r({},Ft,{code:"EPSG:3395",projection:Sa,transformation:function(){var n=.5/(Math.PI*Sa.R);return Qt(n,.5,-n,.5)}()}),Yl=r({},Ft,{code:"EPSG:4326",projection:Ma,transformation:Qt(1/180,1,-1/180,.5)}),xf=r({},mt,{projection:Ma,transformation:Qt(1,0,-1,0),scale:function(n){return Math.pow(2,n)},zoom:function(n){return Math.log(n)/Math.LN2},distance:function(n,o){var l=o.lng-n.lng,f=o.lat-n.lat;return Math.sqrt(l*l+f*f)},infinite:!0});mt.Earth=Ft,mt.EPSG3395=vf,mt.EPSG3857=Me,mt.EPSG900913=X,mt.EPSG4326=Yl,mt.Simple=xf;var Hn=st.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(n){return n.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(n){return n&&n.removeLayer(this),this},getPane:function(n){return this._map.getPane(n?this.options[n]||n:this.options.pane)},addInteractiveTarget:function(n){return this._map._targets[u(n)]=this,this},removeInteractiveTarget:function(n){return delete this._map._targets[u(n)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(n){var o=n.target;if(o.hasLayer(this)){if(this._map=o,this._zoomAnimated=o._zoomAnimated,this.getEvents){var l=this.getEvents();o.on(l,this),this.once("remove",function(){o.off(l,this)},this)}this.onAdd(o),this.fire("add"),o.fire("layeradd",{layer:this})}}});ye.include({addLayer:function(n){if(!n._layerAdd)throw new Error("The provided object is not a Layer.");var o=u(n);return this._layers[o]?this:(this._layers[o]=n,n._mapToAdd=this,n.beforeAdd&&n.beforeAdd(this),this.whenReady(n._layerAdd,n),this)},removeLayer:function(n){var o=u(n);return this._layers[o]?(this._loaded&&n.onRemove(this),delete this._layers[o],this._loaded&&(this.fire("layerremove",{layer:n}),n.fire("remove")),n._map=n._mapToAdd=null,this):this},hasLayer:function(n){return u(n)in this._layers},eachLayer:function(n,o){for(var l in this._layers)n.call(o,this._layers[l]);return this},_addLayers:function(n){n=n?P(n)?n:[n]:[];for(var o=0,l=n.length;o<l;o++)this.addLayer(n[o])},_addZoomLimit:function(n){(!isNaN(n.options.maxZoom)||!isNaN(n.options.minZoom))&&(this._zoomBoundLayers[u(n)]=n,this._updateZoomLevels())},_removeZoomLimit:function(n){var o=u(n);this._zoomBoundLayers[o]&&(delete this._zoomBoundLayers[o],this._updateZoomLevels())},_updateZoomLevels:function(){var n=1/0,o=-1/0,l=this._getZoomSpan();for(var f in this._zoomBoundLayers){var y=this._zoomBoundLayers[f].options;n=y.minZoom===void 0?n:Math.min(n,y.minZoom),o=y.maxZoom===void 0?o:Math.max(o,y.maxZoom)}this._layersMaxZoom=o===-1/0?void 0:o,this._layersMinZoom=n===1/0?void 0:n,l!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var ls=Hn.extend({initialize:function(n,o){w(this,o),this._layers={};var l,f;if(n)for(l=0,f=n.length;l<f;l++)this.addLayer(n[l])},addLayer:function(n){var o=this.getLayerId(n);return this._layers[o]=n,this._map&&this._map.addLayer(n),this},removeLayer:function(n){var o=n in this._layers?n:this.getLayerId(n);return this._map&&this._layers[o]&&this._map.removeLayer(this._layers[o]),delete this._layers[o],this},hasLayer:function(n){var o=typeof n=="number"?n:this.getLayerId(n);return o in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(n){var o=Array.prototype.slice.call(arguments,1),l,f;for(l in this._layers)f=this._layers[l],f[n]&&f[n].apply(f,o);return this},onAdd:function(n){this.eachLayer(n.addLayer,n)},onRemove:function(n){this.eachLayer(n.removeLayer,n)},eachLayer:function(n,o){for(var l in this._layers)n.call(o,this._layers[l]);return this},getLayer:function(n){return this._layers[n]},getLayers:function(){var n=[];return this.eachLayer(n.push,n),n},setZIndex:function(n){return this.invoke("setZIndex",n)},getLayerId:function(n){return u(n)}}),yf=function(n,o){return new ls(n,o)},ai=ls.extend({addLayer:function(n){return this.hasLayer(n)?this:(n.addEventParent(this),ls.prototype.addLayer.call(this,n),this.fire("layeradd",{layer:n}))},removeLayer:function(n){return this.hasLayer(n)?(n in this._layers&&(n=this._layers[n]),n.removeEventParent(this),ls.prototype.removeLayer.call(this,n),this.fire("layerremove",{layer:n})):this},setStyle:function(n){return this.invoke("setStyle",n)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var n=new qt;for(var o in this._layers){var l=this._layers[o];n.extend(l.getBounds?l.getBounds():l.getLatLng())}return n}}),Mf=function(n,o){return new ai(n,o)},hs=et.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(n){w(this,n)},createIcon:function(n){return this._createIcon("icon",n)},createShadow:function(n){return this._createIcon("shadow",n)},_createIcon:function(n,o){var l=this._getIconUrl(n);if(!l){if(n==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var f=this._createImg(l,o&&o.tagName==="IMG"?o:null);return this._setIconStyles(f,n),(this.options.crossOrigin||this.options.crossOrigin==="")&&(f.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),f},_setIconStyles:function(n,o){var l=this.options,f=l[o+"Size"];typeof f=="number"&&(f=[f,f]);var y=at(f),b=at(o==="shadow"&&l.shadowAnchor||l.iconAnchor||y&&y.divideBy(2,!0));n.className="leaflet-marker-"+o+" "+(l.className||""),b&&(n.style.marginLeft=-b.x+"px",n.style.marginTop=-b.y+"px"),y&&(n.style.width=y.x+"px",n.style.height=y.y+"px")},_createImg:function(n,o){return o=o||document.createElement("img"),o.src=n,o},_getIconUrl:function(n){return kt.retina&&this.options[n+"RetinaUrl"]||this.options[n+"Url"]}});function Sf(n){return new hs(n)}var hr=hs.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(n){return typeof hr.imagePath!="string"&&(hr.imagePath=this._detectIconPath()),(this.options.imagePath||hr.imagePath)+hs.prototype._getIconUrl.call(this,n)},_stripUrl:function(n){var o=function(l,f,y){var b=f.exec(l);return b&&b[y]};return n=o(n,/^url\((['"])?(.+)\1\)$/,2),n&&o(n,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var n=Nt("div","leaflet-default-icon-path",document.body),o=Ze(n,"background-image")||Ze(n,"backgroundImage");if(document.body.removeChild(n),o=this._stripUrl(o),o)return o;var l=document.querySelector('link[href$="leaflet.css"]');return l?l.href.substring(0,l.href.length-11-1):""}}),jl=$n.extend({initialize:function(n){this._marker=n},addHooks:function(){var n=this._marker._icon;this._draggable||(this._draggable=new wi(n,n,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),Zt(n,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&Ne(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(n){var o=this._marker,l=o._map,f=this._marker.options.autoPanSpeed,y=this._marker.options.autoPanPadding,b=ki(o._icon),F=l.getPixelBounds(),q=l.getPixelOrigin(),$=Ot(F.min._subtract(q).add(y),F.max._subtract(q).subtract(y));if(!$.contains(b)){var dt=at((Math.max($.max.x,b.x)-$.max.x)/(F.max.x-$.max.x)-(Math.min($.min.x,b.x)-$.min.x)/(F.min.x-$.min.x),(Math.max($.max.y,b.y)-$.max.y)/(F.max.y-$.max.y)-(Math.min($.min.y,b.y)-$.min.y)/(F.min.y-$.min.y)).multiplyBy(f);l.panBy(dt,{animate:!1}),this._draggable._newPos._add(dt),this._draggable._startPos._add(dt),Ge(o._icon,this._draggable._newPos),this._onDrag(n),this._panRequest=I(this._adjustPan.bind(this,n))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(n){this._marker.options.autoPan&&(H(this._panRequest),this._panRequest=I(this._adjustPan.bind(this,n)))},_onDrag:function(n){var o=this._marker,l=o._shadow,f=ki(o._icon),y=o._map.layerPointToLatLng(f);l&&Ge(l,f),o._latlng=y,n.latlng=y,n.oldLatLng=this._oldLatLng,o.fire("move",n).fire("drag",n)},_onDragEnd:function(n){H(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",n)}}),Yr=Hn.extend({options:{icon:new hr,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(n,o){w(this,o),this._latlng=ft(n)},onAdd:function(n){this._zoomAnimated=this._zoomAnimated&&n.options.markerZoomAnimation,this._zoomAnimated&&n.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(n){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&n.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(n){var o=this._latlng;return this._latlng=ft(n),this.update(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},setZIndexOffset:function(n){return this.options.zIndexOffset=n,this.update()},getIcon:function(){return this.options.icon},setIcon:function(n){return this.options.icon=n,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var n=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(n)}return this},_initIcon:function(){var n=this.options,o="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),l=n.icon.createIcon(this._icon),f=!1;l!==this._icon&&(this._icon&&this._removeIcon(),f=!0,n.title&&(l.title=n.title),l.tagName==="IMG"&&(l.alt=n.alt||"")),Zt(l,o),n.keyboard&&(l.tabIndex="0",l.setAttribute("role","button")),this._icon=l,n.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&ce(l,"focus",this._panOnFocus,this);var y=n.icon.createShadow(this._shadow),b=!1;y!==this._shadow&&(this._removeShadow(),b=!0),y&&(Zt(y,o),y.alt=""),this._shadow=y,n.opacity<1&&this._updateOpacity(),f&&this.getPane().appendChild(this._icon),this._initInteraction(),y&&b&&this.getPane(n.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Oe(this._icon,"focus",this._panOnFocus,this),yt(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&yt(this._shadow),this._shadow=null},_setPos:function(n){this._icon&&Ge(this._icon,n),this._shadow&&Ge(this._shadow,n),this._zIndex=n.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(n){this._icon&&(this._icon.style.zIndex=this._zIndex+n)},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center).round();this._setPos(o)},_initInteraction:function(){if(this.options.interactive&&(Zt(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),jl)){var n=this.options.draggable;this.dragging&&(n=this.dragging.enabled(),this.dragging.disable()),this.dragging=new jl(this),n&&this.dragging.enable()}},setOpacity:function(n){return this.options.opacity=n,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var n=this.options.opacity;this._icon&&on(this._icon,n),this._shadow&&on(this._shadow,n)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var n=this._map;if(n){var o=this.options.icon.options,l=o.iconSize?at(o.iconSize):at(0,0),f=o.iconAnchor?at(o.iconAnchor):at(0,0);n.panInside(this._latlng,{paddingTopLeft:f,paddingBottomRight:l.subtract(f)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function wf(n,o){return new Yr(n,o)}var Ei=Hn.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(n){this._renderer=n.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(n){return w(this,n),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&n&&Object.prototype.hasOwnProperty.call(n,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),jr=Ei.extend({options:{fill:!0,radius:10},initialize:function(n,o){w(this,o),this._latlng=ft(n),this._radius=this.options.radius},setLatLng:function(n){var o=this._latlng;return this._latlng=ft(n),this.redraw(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(n){return this.options.radius=this._radius=n,this.redraw()},getRadius:function(){return this._radius},setStyle:function(n){var o=n&&n.radius||this._radius;return Ei.prototype.setStyle.call(this,n),this.setRadius(o),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var n=this._radius,o=this._radiusY||n,l=this._clickTolerance(),f=[n+l,o+l];this._pxBounds=new vt(this._point.subtract(f),this._point.add(f))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(n){return n.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Ef(n,o){return new jr(n,o)}var wa=jr.extend({initialize:function(n,o,l){if(typeof o=="number"&&(o=r({},l,{radius:o})),w(this,o),this._latlng=ft(n),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(n){return this._mRadius=n,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var n=[this._radius,this._radiusY||this._radius];return new qt(this._map.layerPointToLatLng(this._point.subtract(n)),this._map.layerPointToLatLng(this._point.add(n)))},setStyle:Ei.prototype.setStyle,_project:function(){var n=this._latlng.lng,o=this._latlng.lat,l=this._map,f=l.options.crs;if(f.distance===Ft.distance){var y=Math.PI/180,b=this._mRadius/Ft.R/y,F=l.project([o+b,n]),q=l.project([o-b,n]),$=F.add(q).divideBy(2),dt=l.unproject($).lat,Ct=Math.acos((Math.cos(b*y)-Math.sin(o*y)*Math.sin(dt*y))/(Math.cos(o*y)*Math.cos(dt*y)))/y;(isNaN(Ct)||Ct===0)&&(Ct=b/Math.cos(Math.PI/180*o)),this._point=$.subtract(l.getPixelOrigin()),this._radius=isNaN(Ct)?0:$.x-l.project([dt,n-Ct]).x,this._radiusY=$.y-F.y}else{var Kt=f.unproject(f.project(this._latlng).subtract([this._mRadius,0]));this._point=l.latLngToLayerPoint(this._latlng),this._radius=this._point.x-l.latLngToLayerPoint(Kt).x}this._updateBounds()}});function bf(n,o,l){return new wa(n,o,l)}var ci=Ei.extend({options:{smoothFactor:1,noClip:!1},initialize:function(n,o){w(this,o),this._setLatLngs(n)},getLatLngs:function(){return this._latlngs},setLatLngs:function(n){return this._setLatLngs(n),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(n){for(var o=1/0,l=null,f=lr,y,b,F=0,q=this._parts.length;F<q;F++)for(var $=this._parts[F],dt=1,Ct=$.length;dt<Ct;dt++){y=$[dt-1],b=$[dt];var Kt=f(n,y,b,!0);Kt<o&&(o=Kt,l=f(n,y,b))}return l&&(l.distance=Math.sqrt(o)),l},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return ql(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(n,o){return o=o||this._defaultShape(),n=ft(n),o.push(n),this._bounds.extend(n),this.redraw()},_setLatLngs:function(n){this._bounds=new qt,this._latlngs=this._convertLatLngs(n)},_defaultShape:function(){return Nn(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(n){for(var o=[],l=Nn(n),f=0,y=n.length;f<y;f++)l?(o[f]=ft(n[f]),this._bounds.extend(o[f])):o[f]=this._convertLatLngs(n[f]);return o},_project:function(){var n=new vt;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,n),this._bounds.isValid()&&n.isValid()&&(this._rawPxBounds=n,this._updateBounds())},_updateBounds:function(){var n=this._clickTolerance(),o=new W(n,n);this._rawPxBounds&&(this._pxBounds=new vt([this._rawPxBounds.min.subtract(o),this._rawPxBounds.max.add(o)]))},_projectLatlngs:function(n,o,l){var f=n[0]instanceof rt,y=n.length,b,F;if(f){for(F=[],b=0;b<y;b++)F[b]=this._map.latLngToLayerPoint(n[b]),l.extend(F[b]);o.push(F)}else for(b=0;b<y;b++)this._projectLatlngs(n[b],o,l)},_clipPoints:function(){var n=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}var o=this._parts,l,f,y,b,F,q,$;for(l=0,y=0,b=this._rings.length;l<b;l++)for($=this._rings[l],f=0,F=$.length;f<F-1;f++)q=Xl($[f],$[f+1],n,f,!0),q&&(o[y]=o[y]||[],o[y].push(q[0]),(q[1]!==$[f+1]||f===F-2)&&(o[y].push(q[1]),y++))}},_simplifyPoints:function(){for(var n=this._parts,o=this.options.smoothFactor,l=0,f=n.length;l<f;l++)n[l]=Gl(n[l],o)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(n,o){var l,f,y,b,F,q,$=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(l=0,b=this._parts.length;l<b;l++)for(q=this._parts[l],f=0,F=q.length,y=F-1;f<F;y=f++)if(!(!o&&f===0)&&Vl(n,q[y],q[f])<=$)return!0;return!1}});function Tf(n,o){return new ci(n,o)}ci._flat=Zl;var us=ci.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Hl(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(n){var o=ci.prototype._convertLatLngs.call(this,n),l=o.length;return l>=2&&o[0]instanceof rt&&o[0].equals(o[l-1])&&o.pop(),o},_setLatLngs:function(n){ci.prototype._setLatLngs.call(this,n),Nn(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return Nn(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var n=this._renderer._bounds,o=this.options.weight,l=new W(o,o);if(n=new vt(n.min.subtract(l),n.max.add(l)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}for(var f=0,y=this._rings.length,b;f<y;f++)b=kl(this._rings[f],n,!0),b.length&&this._parts.push(b)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(n){var o=!1,l,f,y,b,F,q,$,dt;if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(b=0,$=this._parts.length;b<$;b++)for(l=this._parts[b],F=0,dt=l.length,q=dt-1;F<dt;q=F++)f=l[F],y=l[q],f.y>n.y!=y.y>n.y&&n.x<(y.x-f.x)*(n.y-f.y)/(y.y-f.y)+f.x&&(o=!o);return o||ci.prototype._containsPoint.call(this,n,!0)}});function Af(n,o){return new us(n,o)}var li=ai.extend({initialize:function(n,o){w(this,o),this._layers={},n&&this.addData(n)},addData:function(n){var o=P(n)?n:n.features,l,f,y;if(o){for(l=0,f=o.length;l<f;l++)y=o[l],(y.geometries||y.geometry||y.features||y.coordinates)&&this.addData(y);return this}var b=this.options;if(b.filter&&!b.filter(n))return this;var F=Jr(n,b);return F?(F.feature=Qr(n),F.defaultOptions=F.options,this.resetStyle(F),b.onEachFeature&&b.onEachFeature(n,F),this.addLayer(F)):this},resetStyle:function(n){return n===void 0?this.eachLayer(this.resetStyle,this):(n.options=r({},n.defaultOptions),this._setLayerStyle(n,this.options.style),this)},setStyle:function(n){return this.eachLayer(function(o){this._setLayerStyle(o,n)},this)},_setLayerStyle:function(n,o){n.setStyle&&(typeof o=="function"&&(o=o(n.feature)),n.setStyle(o))}});function Jr(n,o){var l=n.type==="Feature"?n.geometry:n,f=l?l.coordinates:null,y=[],b=o&&o.pointToLayer,F=o&&o.coordsToLatLng||Ea,q,$,dt,Ct;if(!f&&!l)return null;switch(l.type){case"Point":return q=F(f),Jl(b,n,q,o);case"MultiPoint":for(dt=0,Ct=f.length;dt<Ct;dt++)q=F(f[dt]),y.push(Jl(b,n,q,o));return new ai(y);case"LineString":case"MultiLineString":return $=Kr(f,l.type==="LineString"?0:1,F),new ci($,o);case"Polygon":case"MultiPolygon":return $=Kr(f,l.type==="Polygon"?1:2,F),new us($,o);case"GeometryCollection":for(dt=0,Ct=l.geometries.length;dt<Ct;dt++){var Kt=Jr({geometry:l.geometries[dt],type:"Feature",properties:n.properties},o);Kt&&y.push(Kt)}return new ai(y);case"FeatureCollection":for(dt=0,Ct=l.features.length;dt<Ct;dt++){var me=Jr(l.features[dt],o);me&&y.push(me)}return new ai(y);default:throw new Error("Invalid GeoJSON object.")}}function Jl(n,o,l,f){return n?n(o,l):new Yr(l,f&&f.markersInheritOptions&&f)}function Ea(n){return new rt(n[1],n[0],n[2])}function Kr(n,o,l){for(var f=[],y=0,b=n.length,F;y<b;y++)F=o?Kr(n[y],o-1,l):(l||Ea)(n[y]),f.push(F);return f}function ba(n,o){return n=ft(n),n.alt!==void 0?[_(n.lng,o),_(n.lat,o),_(n.alt,o)]:[_(n.lng,o),_(n.lat,o)]}function $r(n,o,l,f){for(var y=[],b=0,F=n.length;b<F;b++)y.push(o?$r(n[b],Nn(n[b])?0:o-1,l,f):ba(n[b],f));return!o&&l&&y.length>0&&y.push(y[0].slice()),y}function ds(n,o){return n.feature?r({},n.feature,{geometry:o}):Qr(o)}function Qr(n){return n.type==="Feature"||n.type==="FeatureCollection"?n:{type:"Feature",properties:{},geometry:n}}var Ta={toGeoJSON:function(n){return ds(this,{type:"Point",coordinates:ba(this.getLatLng(),n)})}};Yr.include(Ta),wa.include(Ta),jr.include(Ta),ci.include({toGeoJSON:function(n){var o=!Nn(this._latlngs),l=$r(this._latlngs,o?1:0,!1,n);return ds(this,{type:(o?"Multi":"")+"LineString",coordinates:l})}}),us.include({toGeoJSON:function(n){var o=!Nn(this._latlngs),l=o&&!Nn(this._latlngs[0]),f=$r(this._latlngs,l?2:o?1:0,!0,n);return o||(f=[f]),ds(this,{type:(l?"Multi":"")+"Polygon",coordinates:f})}}),ls.include({toMultiPoint:function(n){var o=[];return this.eachLayer(function(l){o.push(l.toGeoJSON(n).geometry.coordinates)}),ds(this,{type:"MultiPoint",coordinates:o})},toGeoJSON:function(n){var o=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(o==="MultiPoint")return this.toMultiPoint(n);var l=o==="GeometryCollection",f=[];return this.eachLayer(function(y){if(y.toGeoJSON){var b=y.toGeoJSON(n);if(l)f.push(b.geometry);else{var F=Qr(b);F.type==="FeatureCollection"?f.push.apply(f,F.features):f.push(F)}}}),l?ds(this,{geometries:f,type:"GeometryCollection"}):{type:"FeatureCollection",features:f}}});function Kl(n,o){return new li(n,o)}var Pf=Kl,to=Hn.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(n,o,l){this._url=n,this._bounds=Q(o),w(this,l)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(Zt(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){yt(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(n){return this.options.opacity=n,this._image&&this._updateOpacity(),this},setStyle:function(n){return n.opacity&&this.setOpacity(n.opacity),this},bringToFront:function(){return this._map&&_e(this._image),this},bringToBack:function(){return this._map&&rn(this._image),this},setUrl:function(n){return this._url=n,this._image&&(this._image.src=n),this},setBounds:function(n){return this._bounds=Q(n),this._map&&this._reset(),this},getEvents:function(){var n={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var n=this._url.tagName==="IMG",o=this._image=n?this._url:Nt("img");if(Zt(o,"leaflet-image-layer"),this._zoomAnimated&&Zt(o,"leaflet-zoom-animated"),this.options.className&&Zt(o,this.options.className),o.onselectstart=m,o.onmousemove=m,o.onload=c(this.fire,this,"load"),o.onerror=c(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(o.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),n){this._url=o.src;return}o.src=this._url,o.alt=this.options.alt},_animateZoom:function(n){var o=this._map.getZoomScale(n.zoom),l=this._map._latLngBoundsToNewLayerBounds(this._bounds,n.zoom,n.center).min;dn(this._image,l,o)},_reset:function(){var n=this._image,o=new vt(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),l=o.getSize();Ge(n,o.min),n.style.width=l.x+"px",n.style.height=l.y+"px"},_updateOpacity:function(){on(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var n=this.options.errorOverlayUrl;n&&this._url!==n&&(this._url=n,this._image.src=n)},getCenter:function(){return this._bounds.getCenter()}}),Cf=function(n,o,l){return new to(n,o,l)},$l=to.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var n=this._url.tagName==="VIDEO",o=this._image=n?this._url:Nt("video");if(Zt(o,"leaflet-image-layer"),this._zoomAnimated&&Zt(o,"leaflet-zoom-animated"),this.options.className&&Zt(o,this.options.className),o.onselectstart=m,o.onmousemove=m,o.onloadeddata=c(this.fire,this,"load"),n){for(var l=o.getElementsByTagName("source"),f=[],y=0;y<l.length;y++)f.push(l[y].src);this._url=l.length>0?f:[o.src];return}P(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(o.style,"objectFit")&&(o.style.objectFit="fill"),o.autoplay=!!this.options.autoplay,o.loop=!!this.options.loop,o.muted=!!this.options.muted,o.playsInline=!!this.options.playsInline;for(var b=0;b<this._url.length;b++){var F=Nt("source");F.src=this._url[b],o.appendChild(F)}}});function Rf(n,o,l){return new $l(n,o,l)}var Ql=to.extend({_initImage:function(){var n=this._image=this._url;Zt(n,"leaflet-image-layer"),this._zoomAnimated&&Zt(n,"leaflet-zoom-animated"),this.options.className&&Zt(n,this.options.className),n.onselectstart=m,n.onmousemove=m}});function Lf(n,o,l){return new Ql(n,o,l)}var Qn=Hn.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(n,o){n&&(n instanceof rt||P(n))?(this._latlng=ft(n),w(this,o)):(w(this,n),this._source=o),this.options.content&&(this._content=this.options.content)},openOn:function(n){return n=arguments.length?n:this._source._map,n.hasLayer(this)||n.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(n){return this._map?this.close():(arguments.length?this._source=n:n=this._source,this._prepareOpen(),this.openOn(n._map)),this},onAdd:function(n){this._zoomAnimated=n._zoomAnimated,this._container||this._initLayout(),n._fadeAnimated&&on(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),n._fadeAnimated&&on(this._container,1),this.bringToFront(),this.options.interactive&&(Zt(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(n){n._fadeAnimated?(on(this._container,0),this._removeTimeout=setTimeout(c(yt,void 0,this._container),200)):yt(this._container),this.options.interactive&&(Ne(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(n){return this._latlng=ft(n),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(n){return this._content=n,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var n={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&_e(this._container),this},bringToBack:function(){return this._map&&rn(this._container),this},_prepareOpen:function(n){var o=this._source;if(!o._map)return!1;if(o instanceof ai){o=null;var l=this._source._layers;for(var f in l)if(l[f]._map){o=l[f];break}if(!o)return!1;this._source=o}if(!n)if(o.getCenter)n=o.getCenter();else if(o.getLatLng)n=o.getLatLng();else if(o.getBounds)n=o.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(n),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var n=this._contentNode,o=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof o=="string")n.innerHTML=o;else{for(;n.hasChildNodes();)n.removeChild(n.firstChild);n.appendChild(o)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var n=this._map.latLngToLayerPoint(this._latlng),o=at(this.options.offset),l=this._getAnchor();this._zoomAnimated?Ge(this._container,n.add(l)):o=o.add(n).add(l);var f=this._containerBottom=-o.y,y=this._containerLeft=-Math.round(this._containerWidth/2)+o.x;this._container.style.bottom=f+"px",this._container.style.left=y+"px"}},_getAnchor:function(){return[0,0]}});ye.include({_initOverlay:function(n,o,l,f){var y=o;return y instanceof n||(y=new n(f).setContent(o)),l&&y.setLatLng(l),y}}),Hn.include({_initOverlay:function(n,o,l,f){var y=l;return y instanceof n?(w(y,f),y._source=this):(y=o&&!f?o:new n(f,this),y.setContent(l)),y}});var eo=Qn.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(n){return n=arguments.length?n:this._source._map,!n.hasLayer(this)&&n._popup&&n._popup.options.autoClose&&n.removeLayer(n._popup),n._popup=this,Qn.prototype.openOn.call(this,n)},onAdd:function(n){Qn.prototype.onAdd.call(this,n),n.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Ei||this._source.on("preclick",Hi))},onRemove:function(n){Qn.prototype.onRemove.call(this,n),n.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Ei||this._source.off("preclick",Hi))},getEvents:function(){var n=Qn.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(n.preclick=this.close),this.options.keepInView&&(n.moveend=this._adjustPan),n},_initLayout:function(){var n="leaflet-popup",o=this._container=Nt("div",n+" "+(this.options.className||"")+" leaflet-zoom-animated"),l=this._wrapper=Nt("div",n+"-content-wrapper",o);if(this._contentNode=Nt("div",n+"-content",l),ar(o),ma(this._contentNode),ce(o,"contextmenu",Hi),this._tipContainer=Nt("div",n+"-tip-container",o),this._tip=Nt("div",n+"-tip",this._tipContainer),this.options.closeButton){var f=this._closeButton=Nt("a",n+"-close-button",o);f.setAttribute("role","button"),f.setAttribute("aria-label","Close popup"),f.href="#close",f.innerHTML='<span aria-hidden="true">&#215;</span>',ce(f,"click",function(y){ln(y),this.close()},this)}},_updateLayout:function(){var n=this._contentNode,o=n.style;o.width="",o.whiteSpace="nowrap";var l=n.offsetWidth;l=Math.min(l,this.options.maxWidth),l=Math.max(l,this.options.minWidth),o.width=l+1+"px",o.whiteSpace="",o.height="";var f=n.offsetHeight,y=this.options.maxHeight,b="leaflet-popup-scrolled";y&&f>y?(o.height=y+"px",Zt(n,b)):Ne(n,b),this._containerWidth=this._container.offsetWidth},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center),l=this._getAnchor();Ge(this._container,o.add(l))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var n=this._map,o=parseInt(Ze(this._container,"marginBottom"),10)||0,l=this._container.offsetHeight+o,f=this._containerWidth,y=new W(this._containerLeft,-l-this._containerBottom);y._add(ki(this._container));var b=n.layerPointToContainerPoint(y),F=at(this.options.autoPanPadding),q=at(this.options.autoPanPaddingTopLeft||F),$=at(this.options.autoPanPaddingBottomRight||F),dt=n.getSize(),Ct=0,Kt=0;b.x+f+$.x>dt.x&&(Ct=b.x+f-dt.x+$.x),b.x-Ct-q.x<0&&(Ct=b.x-q.x),b.y+l+$.y>dt.y&&(Kt=b.y+l-dt.y+$.y),b.y-Kt-q.y<0&&(Kt=b.y-q.y),(Ct||Kt)&&(this.options.keepInView&&(this._autopanning=!0),n.fire("autopanstart").panBy([Ct,Kt]))}},_getAnchor:function(){return at(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),If=function(n,o){return new eo(n,o)};ye.mergeOptions({closePopupOnClick:!0}),ye.include({openPopup:function(n,o,l){return this._initOverlay(eo,n,o,l).openOn(this),this},closePopup:function(n){return n=arguments.length?n:this._popup,n&&n.close(),this}}),Hn.include({bindPopup:function(n,o){return this._popup=this._initOverlay(eo,this._popup,n,o),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(n){return this._popup&&(this instanceof ai||(this._popup._source=this),this._popup._prepareOpen(n||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(n){return this._popup&&this._popup.setContent(n),this},getPopup:function(){return this._popup},_openPopup:function(n){if(!(!this._popup||!this._map)){Gi(n);var o=n.layer||n.target;if(this._popup._source===o&&!(o instanceof Ei)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(n.latlng);return}this._popup._source=o,this.openPopup(n.latlng)}},_movePopup:function(n){this._popup.setLatLng(n.latlng)},_onKeyPress:function(n){n.originalEvent.keyCode===13&&this._openPopup(n)}});var no=Qn.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(n){Qn.prototype.onAdd.call(this,n),this.setOpacity(this.options.opacity),n.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(n){Qn.prototype.onRemove.call(this,n),n.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var n=Qn.prototype.getEvents.call(this);return this.options.permanent||(n.preclick=this.close),n},_initLayout:function(){var n="leaflet-tooltip",o=n+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=Nt("div",o),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+u(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(n){var o,l,f=this._map,y=this._container,b=f.latLngToContainerPoint(f.getCenter()),F=f.layerPointToContainerPoint(n),q=this.options.direction,$=y.offsetWidth,dt=y.offsetHeight,Ct=at(this.options.offset),Kt=this._getAnchor();q==="top"?(o=$/2,l=dt):q==="bottom"?(o=$/2,l=0):q==="center"?(o=$/2,l=dt/2):q==="right"?(o=0,l=dt/2):q==="left"?(o=$,l=dt/2):F.x<b.x?(q="right",o=0,l=dt/2):(q="left",o=$+(Ct.x+Kt.x)*2,l=dt/2),n=n.subtract(at(o,l,!0)).add(Ct).add(Kt),Ne(y,"leaflet-tooltip-right"),Ne(y,"leaflet-tooltip-left"),Ne(y,"leaflet-tooltip-top"),Ne(y,"leaflet-tooltip-bottom"),Zt(y,"leaflet-tooltip-"+q),Ge(y,n)},_updatePosition:function(){var n=this._map.latLngToLayerPoint(this._latlng);this._setPosition(n)},setOpacity:function(n){this.options.opacity=n,this._container&&on(this._container,n)},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center);this._setPosition(o)},_getAnchor:function(){return at(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),Df=function(n,o){return new no(n,o)};ye.include({openTooltip:function(n,o,l){return this._initOverlay(no,n,o,l).openOn(this),this},closeTooltip:function(n){return n.close(),this}}),Hn.include({bindTooltip:function(n,o){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(no,this._tooltip,n,o),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(n){if(!(!n&&this._tooltipHandlersAdded)){var o=n?"off":"on",l={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?l.add=this._openTooltip:(l.mouseover=this._openTooltip,l.mouseout=this.closeTooltip,l.click=this._openTooltip,this._map?this._addFocusListeners():l.add=this._addFocusListeners),this._tooltip.options.sticky&&(l.mousemove=this._moveTooltip),this[o](l),this._tooltipHandlersAdded=!n}},openTooltip:function(n){return this._tooltip&&(this instanceof ai||(this._tooltip._source=this),this._tooltip._prepareOpen(n)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(n){return this._tooltip&&this._tooltip.setContent(n),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(n){var o=typeof n.getElement=="function"&&n.getElement();o&&(ce(o,"focus",function(){this._tooltip._source=n,this.openTooltip()},this),ce(o,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(n){var o=typeof n.getElement=="function"&&n.getElement();o&&o.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(n){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var o=this;this._map.once("moveend",function(){o._openOnceFlag=!1,o._openTooltip(n)});return}this._tooltip._source=n.layer||n.target,this.openTooltip(this._tooltip.options.sticky?n.latlng:void 0)}},_moveTooltip:function(n){var o=n.latlng,l,f;this._tooltip.options.sticky&&n.originalEvent&&(l=this._map.mouseEventToContainerPoint(n.originalEvent),f=this._map.containerPointToLayerPoint(l),o=this._map.layerPointToLatLng(f)),this._tooltip.setLatLng(o)}});var th=hs.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(n){var o=n&&n.tagName==="DIV"?n:document.createElement("div"),l=this.options;if(l.html instanceof Element?(Tn(o),o.appendChild(l.html)):o.innerHTML=l.html!==!1?l.html:"",l.bgPos){var f=at(l.bgPos);o.style.backgroundPosition=-f.x+"px "+-f.y+"px"}return this._setIconStyles(o,"icon"),o},createShadow:function(){return null}});function Nf(n){return new th(n)}hs.Default=hr;var ur=Hn.extend({options:{tileSize:256,opacity:1,updateWhenIdle:kt.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(n){w(this,n)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(n){n._addZoomLimit(this)},onRemove:function(n){this._removeAllTiles(),yt(this._container),n._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(_e(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(rn(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(n){return this.options.opacity=n,this._updateOpacity(),this},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var n=this._clampZoom(this._map.getZoom());n!==this._tileZoom&&(this._tileZoom=n,this._updateLevels()),this._update()}return this},getEvents:function(){var n={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=d(this._onMoveEnd,this.options.updateInterval,this)),n.move=this._onMove),this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},createTile:function(){return document.createElement("div")},getTileSize:function(){var n=this.options.tileSize;return n instanceof W?n:new W(n,n)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(n){for(var o=this.getPane().children,l=-n(-1/0,1/0),f=0,y=o.length,b;f<y;f++)b=o[f].style.zIndex,o[f]!==this._container&&b&&(l=n(l,+b));isFinite(l)&&(this.options.zIndex=l+n(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!kt.ielt9){on(this._container,this.options.opacity);var n=+new Date,o=!1,l=!1;for(var f in this._tiles){var y=this._tiles[f];if(!(!y.current||!y.loaded)){var b=Math.min(1,(n-y.loaded)/200);on(y.el,b),b<1?o=!0:(y.active?l=!0:this._onOpaqueTile(y),y.active=!0)}}l&&!this._noPrune&&this._pruneTiles(),o&&(H(this._fadeFrame),this._fadeFrame=I(this._updateOpacity,this))}},_onOpaqueTile:m,_initContainer:function(){this._container||(this._container=Nt("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var n=this._tileZoom,o=this.options.maxZoom;if(n!==void 0){for(var l in this._levels)l=Number(l),this._levels[l].el.children.length||l===n?(this._levels[l].el.style.zIndex=o-Math.abs(n-l),this._onUpdateLevel(l)):(yt(this._levels[l].el),this._removeTilesAtZoom(l),this._onRemoveLevel(l),delete this._levels[l]);var f=this._levels[n],y=this._map;return f||(f=this._levels[n]={},f.el=Nt("div","leaflet-tile-container leaflet-zoom-animated",this._container),f.el.style.zIndex=o,f.origin=y.project(y.unproject(y.getPixelOrigin()),n).round(),f.zoom=n,this._setZoomTransform(f,y.getCenter(),y.getZoom()),m(f.el.offsetWidth),this._onCreateLevel(f)),this._level=f,f}},_onUpdateLevel:m,_onRemoveLevel:m,_onCreateLevel:m,_pruneTiles:function(){if(this._map){var n,o,l=this._map.getZoom();if(l>this.options.maxZoom||l<this.options.minZoom){this._removeAllTiles();return}for(n in this._tiles)o=this._tiles[n],o.retain=o.current;for(n in this._tiles)if(o=this._tiles[n],o.current&&!o.active){var f=o.coords;this._retainParent(f.x,f.y,f.z,f.z-5)||this._retainChildren(f.x,f.y,f.z,f.z+2)}for(n in this._tiles)this._tiles[n].retain||this._removeTile(n)}},_removeTilesAtZoom:function(n){for(var o in this._tiles)this._tiles[o].coords.z===n&&this._removeTile(o)},_removeAllTiles:function(){for(var n in this._tiles)this._removeTile(n)},_invalidateAll:function(){for(var n in this._levels)yt(this._levels[n].el),this._onRemoveLevel(Number(n)),delete this._levels[n];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(n,o,l,f){var y=Math.floor(n/2),b=Math.floor(o/2),F=l-1,q=new W(+y,+b);q.z=+F;var $=this._tileCoordsToKey(q),dt=this._tiles[$];return dt&&dt.active?(dt.retain=!0,!0):(dt&&dt.loaded&&(dt.retain=!0),F>f?this._retainParent(y,b,F,f):!1)},_retainChildren:function(n,o,l,f){for(var y=2*n;y<2*n+2;y++)for(var b=2*o;b<2*o+2;b++){var F=new W(y,b);F.z=l+1;var q=this._tileCoordsToKey(F),$=this._tiles[q];if($&&$.active){$.retain=!0;continue}else $&&$.loaded&&($.retain=!0);l+1<f&&this._retainChildren(y,b,l+1,f)}},_resetView:function(n){var o=n&&(n.pinch||n.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),o,o)},_animateZoom:function(n){this._setView(n.center,n.zoom,!0,n.noUpdate)},_clampZoom:function(n){var o=this.options;return o.minNativeZoom!==void 0&&n<o.minNativeZoom?o.minNativeZoom:o.maxNativeZoom!==void 0&&o.maxNativeZoom<n?o.maxNativeZoom:n},_setView:function(n,o,l,f){var y=Math.round(o);this.options.maxZoom!==void 0&&y>this.options.maxZoom||this.options.minZoom!==void 0&&y<this.options.minZoom?y=void 0:y=this._clampZoom(y);var b=this.options.updateWhenZooming&&y!==this._tileZoom;(!f||b)&&(this._tileZoom=y,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),y!==void 0&&this._update(n),l||this._pruneTiles(),this._noPrune=!!l),this._setZoomTransforms(n,o)},_setZoomTransforms:function(n,o){for(var l in this._levels)this._setZoomTransform(this._levels[l],n,o)},_setZoomTransform:function(n,o,l){var f=this._map.getZoomScale(l,n.zoom),y=n.origin.multiplyBy(f).subtract(this._map._getNewPixelOrigin(o,l)).round();kt.any3d?dn(n.el,y,f):Ge(n.el,y)},_resetGrid:function(){var n=this._map,o=n.options.crs,l=this._tileSize=this.getTileSize(),f=this._tileZoom,y=this._map.getPixelWorldBounds(this._tileZoom);y&&(this._globalTileRange=this._pxBoundsToTileRange(y)),this._wrapX=o.wrapLng&&!this.options.noWrap&&[Math.floor(n.project([0,o.wrapLng[0]],f).x/l.x),Math.ceil(n.project([0,o.wrapLng[1]],f).x/l.y)],this._wrapY=o.wrapLat&&!this.options.noWrap&&[Math.floor(n.project([o.wrapLat[0],0],f).y/l.x),Math.ceil(n.project([o.wrapLat[1],0],f).y/l.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(n){var o=this._map,l=o._animatingZoom?Math.max(o._animateToZoom,o.getZoom()):o.getZoom(),f=o.getZoomScale(l,this._tileZoom),y=o.project(n,this._tileZoom).floor(),b=o.getSize().divideBy(f*2);return new vt(y.subtract(b),y.add(b))},_update:function(n){var o=this._map;if(o){var l=this._clampZoom(o.getZoom());if(n===void 0&&(n=o.getCenter()),this._tileZoom!==void 0){var f=this._getTiledPixelBounds(n),y=this._pxBoundsToTileRange(f),b=y.getCenter(),F=[],q=this.options.keepBuffer,$=new vt(y.getBottomLeft().subtract([q,-q]),y.getTopRight().add([q,-q]));if(!(isFinite(y.min.x)&&isFinite(y.min.y)&&isFinite(y.max.x)&&isFinite(y.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var dt in this._tiles){var Ct=this._tiles[dt].coords;(Ct.z!==this._tileZoom||!$.contains(new W(Ct.x,Ct.y)))&&(this._tiles[dt].current=!1)}if(Math.abs(l-this._tileZoom)>1){this._setView(n,l);return}for(var Kt=y.min.y;Kt<=y.max.y;Kt++)for(var me=y.min.x;me<=y.max.x;me++){var xn=new W(me,Kt);if(xn.z=this._tileZoom,!!this._isValidTile(xn)){var an=this._tiles[this._tileCoordsToKey(xn)];an?an.current=!0:F.push(xn)}}if(F.sort(function(Pn,ps){return Pn.distanceTo(b)-ps.distanceTo(b)}),F.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var Un=document.createDocumentFragment();for(me=0;me<F.length;me++)this._addTile(F[me],Un);this._level.el.appendChild(Un)}}}},_isValidTile:function(n){var o=this._map.options.crs;if(!o.infinite){var l=this._globalTileRange;if(!o.wrapLng&&(n.x<l.min.x||n.x>l.max.x)||!o.wrapLat&&(n.y<l.min.y||n.y>l.max.y))return!1}if(!this.options.bounds)return!0;var f=this._tileCoordsToBounds(n);return Q(this.options.bounds).overlaps(f)},_keyToBounds:function(n){return this._tileCoordsToBounds(this._keyToTileCoords(n))},_tileCoordsToNwSe:function(n){var o=this._map,l=this.getTileSize(),f=n.scaleBy(l),y=f.add(l),b=o.unproject(f,n.z),F=o.unproject(y,n.z);return[b,F]},_tileCoordsToBounds:function(n){var o=this._tileCoordsToNwSe(n),l=new qt(o[0],o[1]);return this.options.noWrap||(l=this._map.wrapLatLngBounds(l)),l},_tileCoordsToKey:function(n){return n.x+":"+n.y+":"+n.z},_keyToTileCoords:function(n){var o=n.split(":"),l=new W(+o[0],+o[1]);return l.z=+o[2],l},_removeTile:function(n){var o=this._tiles[n];o&&(yt(o.el),delete this._tiles[n],this.fire("tileunload",{tile:o.el,coords:this._keyToTileCoords(n)}))},_initTile:function(n){Zt(n,"leaflet-tile");var o=this.getTileSize();n.style.width=o.x+"px",n.style.height=o.y+"px",n.onselectstart=m,n.onmousemove=m,kt.ielt9&&this.options.opacity<1&&on(n,this.options.opacity)},_addTile:function(n,o){var l=this._getTilePos(n),f=this._tileCoordsToKey(n),y=this.createTile(this._wrapCoords(n),c(this._tileReady,this,n));this._initTile(y),this.createTile.length<2&&I(c(this._tileReady,this,n,null,y)),Ge(y,l),this._tiles[f]={el:y,coords:n,current:!0},o.appendChild(y),this.fire("tileloadstart",{tile:y,coords:n})},_tileReady:function(n,o,l){o&&this.fire("tileerror",{error:o,tile:l,coords:n});var f=this._tileCoordsToKey(n);l=this._tiles[f],l&&(l.loaded=+new Date,this._map._fadeAnimated?(on(l.el,0),H(this._fadeFrame),this._fadeFrame=I(this._updateOpacity,this)):(l.active=!0,this._pruneTiles()),o||(Zt(l.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:l.el,coords:n})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),kt.ielt9||!this._map._fadeAnimated?I(this._pruneTiles,this):setTimeout(c(this._pruneTiles,this),250)))},_getTilePos:function(n){return n.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(n){var o=new W(this._wrapX?p(n.x,this._wrapX):n.x,this._wrapY?p(n.y,this._wrapY):n.y);return o.z=n.z,o},_pxBoundsToTileRange:function(n){var o=this.getTileSize();return new vt(n.min.unscaleBy(o).floor(),n.max.unscaleBy(o).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var n in this._tiles)if(!this._tiles[n].loaded)return!1;return!0}});function Uf(n){return new ur(n)}var fs=ur.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(n,o){this._url=n,o=w(this,o),o.detectRetina&&kt.retina&&o.maxZoom>0?(o.tileSize=Math.floor(o.tileSize/2),o.zoomReverse?(o.zoomOffset--,o.minZoom=Math.min(o.maxZoom,o.minZoom+1)):(o.zoomOffset++,o.maxZoom=Math.max(o.minZoom,o.maxZoom-1)),o.minZoom=Math.max(0,o.minZoom)):o.zoomReverse?o.minZoom=Math.min(o.maxZoom,o.minZoom):o.maxZoom=Math.max(o.minZoom,o.maxZoom),typeof o.subdomains=="string"&&(o.subdomains=o.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(n,o){return this._url===n&&o===void 0&&(o=!0),this._url=n,o||this.redraw(),this},createTile:function(n,o){var l=document.createElement("img");return ce(l,"load",c(this._tileOnLoad,this,o,l)),ce(l,"error",c(this._tileOnError,this,o,l)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(l.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(l.referrerPolicy=this.options.referrerPolicy),l.alt="",l.src=this.getTileUrl(n),l},getTileUrl:function(n){var o={r:kt.retina?"@2x":"",s:this._getSubdomain(n),x:n.x,y:n.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var l=this._globalTileRange.max.y-n.y;this.options.tms&&(o.y=l),o["-y"]=l}return T(this._url,r(o,this.options))},_tileOnLoad:function(n,o){kt.ielt9?setTimeout(c(n,this,null,o),0):n(null,o)},_tileOnError:function(n,o,l){var f=this.options.errorTileUrl;f&&o.getAttribute("src")!==f&&(o.src=f),n(l,o)},_onTileRemove:function(n){n.tile.onload=null},_getZoomForUrl:function(){var n=this._tileZoom,o=this.options.maxZoom,l=this.options.zoomReverse,f=this.options.zoomOffset;return l&&(n=o-n),n+f},_getSubdomain:function(n){var o=Math.abs(n.x+n.y)%this.options.subdomains.length;return this.options.subdomains[o]},_abortLoading:function(){var n,o;for(n in this._tiles)if(this._tiles[n].coords.z!==this._tileZoom&&(o=this._tiles[n].el,o.onload=m,o.onerror=m,!o.complete)){o.src=k;var l=this._tiles[n].coords;yt(o),delete this._tiles[n],this.fire("tileabort",{tile:o,coords:l})}},_removeTile:function(n){var o=this._tiles[n];if(o)return o.el.setAttribute("src",k),ur.prototype._removeTile.call(this,n)},_tileReady:function(n,o,l){if(!(!this._map||l&&l.getAttribute("src")===k))return ur.prototype._tileReady.call(this,n,o,l)}});function eh(n,o){return new fs(n,o)}var nh=fs.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(n,o){this._url=n;var l=r({},this.defaultWmsParams);for(var f in o)f in this.options||(l[f]=o[f]);o=w(this,o);var y=o.detectRetina&&kt.retina?2:1,b=this.getTileSize();l.width=b.x*y,l.height=b.y*y,this.wmsParams=l},onAdd:function(n){this._crs=this.options.crs||n.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var o=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[o]=this._crs.code,fs.prototype.onAdd.call(this,n)},getTileUrl:function(n){var o=this._tileCoordsToNwSe(n),l=this._crs,f=Ot(l.project(o[0]),l.project(o[1])),y=f.min,b=f.max,F=(this._wmsVersion>=1.3&&this._crs===Yl?[y.y,y.x,b.y,b.x]:[y.x,y.y,b.x,b.y]).join(","),q=fs.prototype.getTileUrl.call(this,n);return q+x(this.wmsParams,q,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+F},setParams:function(n,o){return r(this.wmsParams,n),o||this.redraw(),this}});function Of(n,o){return new nh(n,o)}fs.WMS=nh,eh.wms=Of;var hi=Hn.extend({options:{padding:.1},initialize:function(n){w(this,n),u(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),Zt(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var n={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(n.zoomanim=this._onAnimZoom),n},_onAnimZoom:function(n){this._updateTransform(n.center,n.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(n,o){var l=this._map.getZoomScale(o,this._zoom),f=this._map.getSize().multiplyBy(.5+this.options.padding),y=this._map.project(this._center,o),b=f.multiplyBy(-l).add(y).subtract(this._map._getNewPixelOrigin(n,o));kt.any3d?dn(this._container,b,l):Ge(this._container,b)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var n in this._layers)this._layers[n]._reset()},_onZoomEnd:function(){for(var n in this._layers)this._layers[n]._project()},_updatePaths:function(){for(var n in this._layers)this._layers[n]._update()},_update:function(){var n=this.options.padding,o=this._map.getSize(),l=this._map.containerPointToLayerPoint(o.multiplyBy(-n)).round();this._bounds=new vt(l,l.add(o.multiplyBy(1+n*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),ih=hi.extend({options:{tolerance:0},getEvents:function(){var n=hi.prototype.getEvents.call(this);return n.viewprereset=this._onViewPreReset,n},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){hi.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var n=this._container=document.createElement("canvas");ce(n,"mousemove",this._onMouseMove,this),ce(n,"click dblclick mousedown mouseup contextmenu",this._onClick,this),ce(n,"mouseout",this._handleMouseOut,this),n._leaflet_disable_events=!0,this._ctx=n.getContext("2d")},_destroyContainer:function(){H(this._redrawRequest),delete this._ctx,yt(this._container),Oe(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var n;this._redrawBounds=null;for(var o in this._layers)n=this._layers[o],n._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){hi.prototype._update.call(this);var n=this._bounds,o=this._container,l=n.getSize(),f=kt.retina?2:1;Ge(o,n.min),o.width=f*l.x,o.height=f*l.y,o.style.width=l.x+"px",o.style.height=l.y+"px",kt.retina&&this._ctx.scale(2,2),this._ctx.translate(-n.min.x,-n.min.y),this.fire("update")}},_reset:function(){hi.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(n){this._updateDashArray(n),this._layers[u(n)]=n;var o=n._order={layer:n,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=o),this._drawLast=o,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(n){this._requestRedraw(n)},_removePath:function(n){var o=n._order,l=o.next,f=o.prev;l?l.prev=f:this._drawLast=f,f?f.next=l:this._drawFirst=l,delete n._order,delete this._layers[u(n)],this._requestRedraw(n)},_updatePath:function(n){this._extendRedrawBounds(n),n._project(),n._update(),this._requestRedraw(n)},_updateStyle:function(n){this._updateDashArray(n),this._requestRedraw(n)},_updateDashArray:function(n){if(typeof n.options.dashArray=="string"){var o=n.options.dashArray.split(/[, ]+/),l=[],f,y;for(y=0;y<o.length;y++){if(f=Number(o[y]),isNaN(f))return;l.push(f)}n.options._dashArray=l}else n.options._dashArray=n.options.dashArray},_requestRedraw:function(n){this._map&&(this._extendRedrawBounds(n),this._redrawRequest=this._redrawRequest||I(this._redraw,this))},_extendRedrawBounds:function(n){if(n._pxBounds){var o=(n.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new vt,this._redrawBounds.extend(n._pxBounds.min.subtract([o,o])),this._redrawBounds.extend(n._pxBounds.max.add([o,o]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var n=this._redrawBounds;if(n){var o=n.getSize();this._ctx.clearRect(n.min.x,n.min.y,o.x,o.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var n,o=this._redrawBounds;if(this._ctx.save(),o){var l=o.getSize();this._ctx.beginPath(),this._ctx.rect(o.min.x,o.min.y,l.x,l.y),this._ctx.clip()}this._drawing=!0;for(var f=this._drawFirst;f;f=f.next)n=f.layer,(!o||n._pxBounds&&n._pxBounds.intersects(o))&&n._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(n,o){if(this._drawing){var l,f,y,b,F=n._parts,q=F.length,$=this._ctx;if(q){for($.beginPath(),l=0;l<q;l++){for(f=0,y=F[l].length;f<y;f++)b=F[l][f],$[f?"lineTo":"moveTo"](b.x,b.y);o&&$.closePath()}this._fillStroke($,n)}}},_updateCircle:function(n){if(!(!this._drawing||n._empty())){var o=n._point,l=this._ctx,f=Math.max(Math.round(n._radius),1),y=(Math.max(Math.round(n._radiusY),1)||f)/f;y!==1&&(l.save(),l.scale(1,y)),l.beginPath(),l.arc(o.x,o.y/y,f,0,Math.PI*2,!1),y!==1&&l.restore(),this._fillStroke(l,n)}},_fillStroke:function(n,o){var l=o.options;l.fill&&(n.globalAlpha=l.fillOpacity,n.fillStyle=l.fillColor||l.color,n.fill(l.fillRule||"evenodd")),l.stroke&&l.weight!==0&&(n.setLineDash&&n.setLineDash(o.options&&o.options._dashArray||[]),n.globalAlpha=l.opacity,n.lineWidth=l.weight,n.strokeStyle=l.color,n.lineCap=l.lineCap,n.lineJoin=l.lineJoin,n.stroke())},_onClick:function(n){for(var o=this._map.mouseEventToLayerPoint(n),l,f,y=this._drawFirst;y;y=y.next)l=y.layer,l.options.interactive&&l._containsPoint(o)&&(!(n.type==="click"||n.type==="preclick")||!this._map._draggableMoved(l))&&(f=l);this._fireEvent(f?[f]:!1,n)},_onMouseMove:function(n){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var o=this._map.mouseEventToLayerPoint(n);this._handleMouseHover(n,o)}},_handleMouseOut:function(n){var o=this._hoveredLayer;o&&(Ne(this._container,"leaflet-interactive"),this._fireEvent([o],n,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(n,o){if(!this._mouseHoverThrottled){for(var l,f,y=this._drawFirst;y;y=y.next)l=y.layer,l.options.interactive&&l._containsPoint(o)&&(f=l);f!==this._hoveredLayer&&(this._handleMouseOut(n),f&&(Zt(this._container,"leaflet-interactive"),this._fireEvent([f],n,"mouseover"),this._hoveredLayer=f)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,n),this._mouseHoverThrottled=!0,setTimeout(c(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(n,o,l){this._map._fireDOMEvent(o,l||o.type,n)},_bringToFront:function(n){var o=n._order;if(o){var l=o.next,f=o.prev;if(l)l.prev=f;else return;f?f.next=l:l&&(this._drawFirst=l),o.prev=this._drawLast,this._drawLast.next=o,o.next=null,this._drawLast=o,this._requestRedraw(n)}},_bringToBack:function(n){var o=n._order;if(o){var l=o.next,f=o.prev;if(f)f.next=l;else return;l?l.prev=f:f&&(this._drawLast=f),o.prev=null,o.next=this._drawFirst,this._drawFirst.prev=o,this._drawFirst=o,this._requestRedraw(n)}}});function sh(n){return kt.canvas?new ih(n):null}var dr=function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(n){return document.createElement("<lvml:"+n+' class="lvml">')}}catch{}return function(n){return document.createElement("<"+n+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}}(),Ff={_initContainer:function(){this._container=Nt("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(hi.prototype._update.call(this),this.fire("update"))},_initPath:function(n){var o=n._container=dr("shape");Zt(o,"leaflet-vml-shape "+(this.options.className||"")),o.coordsize="1 1",n._path=dr("path"),o.appendChild(n._path),this._updateStyle(n),this._layers[u(n)]=n},_addPath:function(n){var o=n._container;this._container.appendChild(o),n.options.interactive&&n.addInteractiveTarget(o)},_removePath:function(n){var o=n._container;yt(o),n.removeInteractiveTarget(o),delete this._layers[u(n)]},_updateStyle:function(n){var o=n._stroke,l=n._fill,f=n.options,y=n._container;y.stroked=!!f.stroke,y.filled=!!f.fill,f.stroke?(o||(o=n._stroke=dr("stroke")),y.appendChild(o),o.weight=f.weight+"px",o.color=f.color,o.opacity=f.opacity,f.dashArray?o.dashStyle=P(f.dashArray)?f.dashArray.join(" "):f.dashArray.replace(/( *, *)/g," "):o.dashStyle="",o.endcap=f.lineCap.replace("butt","flat"),o.joinstyle=f.lineJoin):o&&(y.removeChild(o),n._stroke=null),f.fill?(l||(l=n._fill=dr("fill")),y.appendChild(l),l.color=f.fillColor||f.color,l.opacity=f.fillOpacity):l&&(y.removeChild(l),n._fill=null)},_updateCircle:function(n){var o=n._point.round(),l=Math.round(n._radius),f=Math.round(n._radiusY||l);this._setPath(n,n._empty()?"M0 0":"AL "+o.x+","+o.y+" "+l+","+f+" 0,"+65535*360)},_setPath:function(n,o){n._path.v=o},_bringToFront:function(n){_e(n._container)},_bringToBack:function(n){rn(n._container)}},io=kt.vml?dr:Je,fr=hi.extend({_initContainer:function(){this._container=io("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=io("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){yt(this._container),Oe(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){hi.prototype._update.call(this);var n=this._bounds,o=n.getSize(),l=this._container;(!this._svgSize||!this._svgSize.equals(o))&&(this._svgSize=o,l.setAttribute("width",o.x),l.setAttribute("height",o.y)),Ge(l,n.min),l.setAttribute("viewBox",[n.min.x,n.min.y,o.x,o.y].join(" ")),this.fire("update")}},_initPath:function(n){var o=n._path=io("path");n.options.className&&Zt(o,n.options.className),n.options.interactive&&Zt(o,"leaflet-interactive"),this._updateStyle(n),this._layers[u(n)]=n},_addPath:function(n){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(n._path),n.addInteractiveTarget(n._path)},_removePath:function(n){yt(n._path),n.removeInteractiveTarget(n._path),delete this._layers[u(n)]},_updatePath:function(n){n._project(),n._update()},_updateStyle:function(n){var o=n._path,l=n.options;o&&(l.stroke?(o.setAttribute("stroke",l.color),o.setAttribute("stroke-opacity",l.opacity),o.setAttribute("stroke-width",l.weight),o.setAttribute("stroke-linecap",l.lineCap),o.setAttribute("stroke-linejoin",l.lineJoin),l.dashArray?o.setAttribute("stroke-dasharray",l.dashArray):o.removeAttribute("stroke-dasharray"),l.dashOffset?o.setAttribute("stroke-dashoffset",l.dashOffset):o.removeAttribute("stroke-dashoffset")):o.setAttribute("stroke","none"),l.fill?(o.setAttribute("fill",l.fillColor||l.color),o.setAttribute("fill-opacity",l.fillOpacity),o.setAttribute("fill-rule",l.fillRule||"evenodd")):o.setAttribute("fill","none"))},_updatePoly:function(n,o){this._setPath(n,ue(n._parts,o))},_updateCircle:function(n){var o=n._point,l=Math.max(Math.round(n._radius),1),f=Math.max(Math.round(n._radiusY),1)||l,y="a"+l+","+f+" 0 1,0 ",b=n._empty()?"M0 0":"M"+(o.x-l)+","+o.y+y+l*2+",0 "+y+-l*2+",0 ";this._setPath(n,b)},_setPath:function(n,o){n._path.setAttribute("d",o)},_bringToFront:function(n){_e(n._path)},_bringToBack:function(n){rn(n._path)}});kt.vml&&fr.include(Ff);function rh(n){return kt.svg||kt.vml?new fr(n):null}ye.include({getRenderer:function(n){var o=n.options.renderer||this._getPaneRenderer(n.options.pane)||this.options.renderer||this._renderer;return o||(o=this._renderer=this._createRenderer()),this.hasLayer(o)||this.addLayer(o),o},_getPaneRenderer:function(n){if(n==="overlayPane"||n===void 0)return!1;var o=this._paneRenderers[n];return o===void 0&&(o=this._createRenderer({pane:n}),this._paneRenderers[n]=o),o},_createRenderer:function(n){return this.options.preferCanvas&&sh(n)||rh(n)}});var oh=us.extend({initialize:function(n,o){us.prototype.initialize.call(this,this._boundsToLatLngs(n),o)},setBounds:function(n){return this.setLatLngs(this._boundsToLatLngs(n))},_boundsToLatLngs:function(n){return n=Q(n),[n.getSouthWest(),n.getNorthWest(),n.getNorthEast(),n.getSouthEast()]}});function zf(n,o){return new oh(n,o)}fr.create=io,fr.pointsToPath=ue,li.geometryToLayer=Jr,li.coordsToLatLng=Ea,li.coordsToLatLngs=Kr,li.latLngToCoords=ba,li.latLngsToCoords=$r,li.getFeature=ds,li.asFeature=Qr,ye.mergeOptions({boxZoom:!0});var ah=$n.extend({initialize:function(n){this._map=n,this._container=n._container,this._pane=n._panes.overlayPane,this._resetStateTimeout=0,n.on("unload",this._destroy,this)},addHooks:function(){ce(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){Oe(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){yt(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(n){if(!n.shiftKey||n.which!==1&&n.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),sr(),aa(),this._startPoint=this._map.mouseEventToContainerPoint(n),ce(document,{contextmenu:Gi,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(n){this._moved||(this._moved=!0,this._box=Nt("div","leaflet-zoom-box",this._container),Zt(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(n);var o=new vt(this._point,this._startPoint),l=o.getSize();Ge(this._box,o.min),this._box.style.width=l.x+"px",this._box.style.height=l.y+"px"},_finish:function(){this._moved&&(yt(this._box),Ne(this._container,"leaflet-crosshair")),rr(),ca(),Oe(document,{contextmenu:Gi,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(n){if(!(n.which!==1&&n.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(c(this._resetState,this),0);var o=new qt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(o).fire("boxzoomend",{boxZoomBounds:o})}},_onKeyDown:function(n){n.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});ye.addInitHook("addHandler","boxZoom",ah),ye.mergeOptions({doubleClickZoom:!0});var ch=$n.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(n){var o=this._map,l=o.getZoom(),f=o.options.zoomDelta,y=n.originalEvent.shiftKey?l-f:l+f;o.options.doubleClickZoom==="center"?o.setZoom(y):o.setZoomAround(n.containerPoint,y)}});ye.addInitHook("addHandler","doubleClickZoom",ch),ye.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var lh=$n.extend({addHooks:function(){if(!this._draggable){var n=this._map;this._draggable=new wi(n._mapPane,n._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),n.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),n.on("zoomend",this._onZoomEnd,this),n.whenReady(this._onZoomEnd,this))}Zt(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){Ne(this._map._container,"leaflet-grab"),Ne(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var n=this._map;if(n._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var o=Q(this._map.options.maxBounds);this._offsetLimit=Ot(this._map.latLngToContainerPoint(o.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(o.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;n.fire("movestart").fire("dragstart"),n.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(n){if(this._map.options.inertia){var o=this._lastTime=+new Date,l=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(l),this._times.push(o),this._prunePositions(o)}this._map.fire("move",n).fire("drag",n)},_prunePositions:function(n){for(;this._positions.length>1&&n-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var n=this._map.getSize().divideBy(2),o=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=o.subtract(n).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(n,o){return n-(n-o)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var n=this._draggable._newPos.subtract(this._draggable._startPos),o=this._offsetLimit;n.x<o.min.x&&(n.x=this._viscousLimit(n.x,o.min.x)),n.y<o.min.y&&(n.y=this._viscousLimit(n.y,o.min.y)),n.x>o.max.x&&(n.x=this._viscousLimit(n.x,o.max.x)),n.y>o.max.y&&(n.y=this._viscousLimit(n.y,o.max.y)),this._draggable._newPos=this._draggable._startPos.add(n)}},_onPreDragWrap:function(){var n=this._worldWidth,o=Math.round(n/2),l=this._initialWorldOffset,f=this._draggable._newPos.x,y=(f-o+l)%n+o-l,b=(f+o+l)%n-o-l,F=Math.abs(y+l)<Math.abs(b+l)?y:b;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=F},_onDragEnd:function(n){var o=this._map,l=o.options,f=!l.inertia||n.noInertia||this._times.length<2;if(o.fire("dragend",n),f)o.fire("moveend");else{this._prunePositions(+new Date);var y=this._lastPos.subtract(this._positions[0]),b=(this._lastTime-this._times[0])/1e3,F=l.easeLinearity,q=y.multiplyBy(F/b),$=q.distanceTo([0,0]),dt=Math.min(l.inertiaMaxSpeed,$),Ct=q.multiplyBy(dt/$),Kt=dt/(l.inertiaDeceleration*F),me=Ct.multiplyBy(-Kt/2).round();!me.x&&!me.y?o.fire("moveend"):(me=o._limitOffset(me,o.options.maxBounds),I(function(){o.panBy(me,{duration:Kt,easeLinearity:F,noMoveStart:!0,animate:!0})}))}}});ye.addInitHook("addHandler","dragging",lh),ye.mergeOptions({keyboard:!0,keyboardPanDelta:80});var hh=$n.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(n){this._map=n,this._setPanDelta(n.options.keyboardPanDelta),this._setZoomDelta(n.options.zoomDelta)},addHooks:function(){var n=this._map._container;n.tabIndex<=0&&(n.tabIndex="0"),ce(n,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),Oe(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var n=document.body,o=document.documentElement,l=n.scrollTop||o.scrollTop,f=n.scrollLeft||o.scrollLeft;this._map._container.focus(),window.scrollTo(f,l)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(n){var o=this._panKeys={},l=this.keyCodes,f,y;for(f=0,y=l.left.length;f<y;f++)o[l.left[f]]=[-1*n,0];for(f=0,y=l.right.length;f<y;f++)o[l.right[f]]=[n,0];for(f=0,y=l.down.length;f<y;f++)o[l.down[f]]=[0,n];for(f=0,y=l.up.length;f<y;f++)o[l.up[f]]=[0,-1*n]},_setZoomDelta:function(n){var o=this._zoomKeys={},l=this.keyCodes,f,y;for(f=0,y=l.zoomIn.length;f<y;f++)o[l.zoomIn[f]]=n;for(f=0,y=l.zoomOut.length;f<y;f++)o[l.zoomOut[f]]=-n},_addHooks:function(){ce(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){Oe(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(n){if(!(n.altKey||n.ctrlKey||n.metaKey)){var o=n.keyCode,l=this._map,f;if(o in this._panKeys){if(!l._panAnim||!l._panAnim._inProgress)if(f=this._panKeys[o],n.shiftKey&&(f=at(f).multiplyBy(3)),l.options.maxBounds&&(f=l._limitOffset(at(f),l.options.maxBounds)),l.options.worldCopyJump){var y=l.wrapLatLng(l.unproject(l.project(l.getCenter()).add(f)));l.panTo(y)}else l.panBy(f)}else if(o in this._zoomKeys)l.setZoom(l.getZoom()+(n.shiftKey?3:1)*this._zoomKeys[o]);else if(o===27&&l._popup&&l._popup.options.closeOnEscapeKey)l.closePopup();else return;Gi(n)}}});ye.addInitHook("addHandler","keyboard",hh),ye.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var uh=$n.extend({addHooks:function(){ce(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){Oe(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(n){var o=Ul(n),l=this._map.options.wheelDebounceTime;this._delta+=o,this._lastMousePos=this._map.mouseEventToContainerPoint(n),this._startTime||(this._startTime=+new Date);var f=Math.max(l-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(c(this._performZoom,this),f),Gi(n)},_performZoom:function(){var n=this._map,o=n.getZoom(),l=this._map.options.zoomSnap||0;n._stop();var f=this._delta/(this._map.options.wheelPxPerZoomLevel*4),y=4*Math.log(2/(1+Math.exp(-Math.abs(f))))/Math.LN2,b=l?Math.ceil(y/l)*l:y,F=n._limitZoom(o+(this._delta>0?b:-b))-o;this._delta=0,this._startTime=null,F&&(n.options.scrollWheelZoom==="center"?n.setZoom(o+F):n.setZoomAround(this._lastMousePos,o+F))}});ye.addInitHook("addHandler","scrollWheelZoom",uh);var Bf=600;ye.mergeOptions({tapHold:kt.touchNative&&kt.safari&&kt.mobile,tapTolerance:15});var dh=$n.extend({addHooks:function(){ce(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){Oe(this._map._container,"touchstart",this._onDown,this)},_onDown:function(n){if(clearTimeout(this._holdTimeout),n.touches.length===1){var o=n.touches[0];this._startPos=this._newPos=new W(o.clientX,o.clientY),this._holdTimeout=setTimeout(c(function(){this._cancel(),this._isTapValid()&&(ce(document,"touchend",ln),ce(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",o))},this),Bf),ce(document,"touchend touchcancel contextmenu",this._cancel,this),ce(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function n(){Oe(document,"touchend",ln),Oe(document,"touchend touchcancel",n)},_cancel:function(){clearTimeout(this._holdTimeout),Oe(document,"touchend touchcancel contextmenu",this._cancel,this),Oe(document,"touchmove",this._onMove,this)},_onMove:function(n){var o=n.touches[0];this._newPos=new W(o.clientX,o.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(n,o){var l=new MouseEvent(n,{bubbles:!0,cancelable:!0,view:window,screenX:o.screenX,screenY:o.screenY,clientX:o.clientX,clientY:o.clientY});l._simulated=!0,o.target.dispatchEvent(l)}});ye.addInitHook("addHandler","tapHold",dh),ye.mergeOptions({touchZoom:kt.touch,bounceAtZoomLimits:!0});var fh=$n.extend({addHooks:function(){Zt(this._map._container,"leaflet-touch-zoom"),ce(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){Ne(this._map._container,"leaflet-touch-zoom"),Oe(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(n){var o=this._map;if(!(!n.touches||n.touches.length!==2||o._animatingZoom||this._zooming)){var l=o.mouseEventToContainerPoint(n.touches[0]),f=o.mouseEventToContainerPoint(n.touches[1]);this._centerPoint=o.getSize()._divideBy(2),this._startLatLng=o.containerPointToLatLng(this._centerPoint),o.options.touchZoom!=="center"&&(this._pinchStartLatLng=o.containerPointToLatLng(l.add(f)._divideBy(2))),this._startDist=l.distanceTo(f),this._startZoom=o.getZoom(),this._moved=!1,this._zooming=!0,o._stop(),ce(document,"touchmove",this._onTouchMove,this),ce(document,"touchend touchcancel",this._onTouchEnd,this),ln(n)}},_onTouchMove:function(n){if(!(!n.touches||n.touches.length!==2||!this._zooming)){var o=this._map,l=o.mouseEventToContainerPoint(n.touches[0]),f=o.mouseEventToContainerPoint(n.touches[1]),y=l.distanceTo(f)/this._startDist;if(this._zoom=o.getScaleZoom(y,this._startZoom),!o.options.bounceAtZoomLimits&&(this._zoom<o.getMinZoom()&&y<1||this._zoom>o.getMaxZoom()&&y>1)&&(this._zoom=o._limitZoom(this._zoom)),o.options.touchZoom==="center"){if(this._center=this._startLatLng,y===1)return}else{var b=l._add(f)._divideBy(2)._subtract(this._centerPoint);if(y===1&&b.x===0&&b.y===0)return;this._center=o.unproject(o.project(this._pinchStartLatLng,this._zoom).subtract(b),this._zoom)}this._moved||(o._moveStart(!0,!1),this._moved=!0),H(this._animRequest);var F=c(o._move,o,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=I(F,this,!0),ln(n)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,H(this._animRequest),Oe(document,"touchmove",this._onTouchMove,this),Oe(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});ye.addInitHook("addHandler","touchZoom",fh),ye.BoxZoom=ah,ye.DoubleClickZoom=ch,ye.Drag=lh,ye.Keyboard=hh,ye.ScrollWheelZoom=uh,ye.TapHold=dh,ye.TouchZoom=fh,e.Bounds=vt,e.Browser=kt,e.CRS=mt,e.Canvas=ih,e.Circle=wa,e.CircleMarker=jr,e.Class=et,e.Control=kn,e.DivIcon=th,e.DivOverlay=Qn,e.DomEvent=nf,e.DomUtil=tf,e.Draggable=wi,e.Evented=st,e.FeatureGroup=ai,e.GeoJSON=li,e.GridLayer=ur,e.Handler=$n,e.Icon=hs,e.ImageOverlay=to,e.LatLng=rt,e.LatLngBounds=qt,e.Layer=Hn,e.LayerGroup=ls,e.LineUtil=_f,e.Map=ye,e.Marker=Yr,e.Mixin=hf,e.Path=Ei,e.Point=W,e.PolyUtil=uf,e.Polygon=us,e.Polyline=ci,e.Popup=eo,e.PosAnimation=Ol,e.Projection=gf,e.Rectangle=oh,e.Renderer=hi,e.SVG=fr,e.SVGOverlay=Ql,e.TileLayer=fs,e.Tooltip=no,e.Transformation=ve,e.Util=Y,e.VideoOverlay=$l,e.bind=c,e.bounds=Ot,e.canvas=sh,e.circle=bf,e.circleMarker=Ef,e.control=cr,e.divIcon=Nf,e.extend=r,e.featureGroup=Mf,e.geoJSON=Kl,e.geoJson=Pf,e.gridLayer=Uf,e.icon=Sf,e.imageOverlay=Cf,e.latLng=ft,e.latLngBounds=Q,e.layerGroup=yf,e.map=sf,e.marker=wf,e.point=at,e.polygon=Af,e.polyline=Tf,e.popup=If,e.rectangle=zf,e.setOptions=w,e.stamp=u,e.svg=rh,e.svgOverlay=Lf,e.tileLayer=eh,e.tooltip=Df,e.transformation=Qt,e.version=i,e.videoOverlay=Rf;var kf=window.L;e.noConflict=function(){return window.L=kf,this},window.L=e})}(Tr,Tr.exports)),Tr.exports}var my=py();const Ji=dy(my),_y=[[73.67,15.79],[73.78,15.81],[73.92,15.79],[74.08,15.77],[74.22,15.74],[74.32,15.68],[74.35,15.56],[74.35,15.42],[74.34,15.3],[74.3,15.16],[74.24,15.04],[74.12,14.95],[74,14.96],[73.92,15.04],[73.88,15.14],[73.84,15.24],[73.8,15.34],[73.77,15.42],[73.75,15.48],[73.73,15.54],[73.71,15.6],[73.69,15.66],[73.67,15.72],[73.67,15.79]],gy=[[73.8,15.5],[73.84,15.51],[73.9,15.5],[73.96,15.49],[74.04,15.48],[74.12,15.46]],vy=[[73.8,15.4],[73.86,15.39],[73.94,15.38],[74.02,15.36],[74.1,15.34],[74.16,15.32]];function ac(s,t,e,i,r=18){const d=r+(s-73.64)/.7399999999999949*(e-r*2),p=r+(15.84-t)/(15.84-14.92)*(i-r*2);return{x:d,y:p}}function Ou(s,t){const e=s.getContext("2d");if(!e)return;const i=s.width,r=s.height;e.fillStyle="#d7e4ea",e.fillRect(0,0,i,r),e.beginPath(),_y.forEach(([a,c],h)=>{const u=ac(a,c,i,r,22);h===0?e.moveTo(u.x,u.y):e.lineTo(u.x,u.y)}),e.closePath(),e.fillStyle="#f4f1e8",e.fill(),e.strokeStyle="#121212",e.stroke();for(const a of[gy,vy])e.beginPath(),a.forEach(([c,h],u)=>{const d=ac(c,h,i,r,22);u===0?e.moveTo(d.x,d.y):e.lineTo(d.x,d.y)}),e.strokeStyle="#7aa0b5",e.stroke();for(const a of Di){const c=ac(a.lon,a.lat,i,r,22);e.beginPath(),e.arc(c.x,c.y,a.id===t?6:4,0,Math.PI*2),e.fillStyle=a.playable?"#121212":"#9a9a9a",e.fill()}}let Ve=null;function xy(s,t){return`<span class="pin pin-${t}">${String(s.n).padStart(2,"0")}</span>`}function yy(s,t,e,i,r){Ve==null||Ve.remove(),Ve=null,s.innerHTML="",t.classList.add("hidden"),s.classList.remove("hidden");try{Ve=Ji.map(s,{zoomControl:!0,attributionControl:!0}).setView([15.38,74.02],10);const a=Ji.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:"&copy; OpenStreetMap"});let c=0;a.on("tileerror",()=>{c+=1,c>6&&(Ve==null||Ve.remove(),Ve=null,s.classList.add("hidden"),t.classList.remove("hidden"),Ou(t,e))}),a.addTo(Ve);const h=Di.map(d=>[d.lat,d.lon]);Ji.polyline(h,{color:"#ff5a1f",weight:4,opacity:.9}).addTo(Ve),Ji.polyline(h,{color:"#ffd27a",weight:1.5,opacity:.9}).addTo(Ve);for(const d of Di){const p=i(d),m=d.id===e?"active":p==="Play"?"open":p==="Preview"?"locked":"soon",_=Ji.marker([d.lat,d.lon],{icon:Ji.divIcon({className:"pin-wrap",html:xy(d,m),iconSize:[28,28],iconAnchor:[14,14]})}).addTo(Ve),v=d.playable?`<button type="button" class="map-go" data-circuit="${d.id}">${p==="Play"?"Ride":"Preview"}</button>`:"<em>Coming soon</em>";_.bindPopup(`<strong>${String(d.n).padStart(2,"0")} ${d.name}</strong><br>${d.lat.toFixed(4)}°N, ${d.lon.toFixed(4)}°E<br>${d.difficulty} · ${p}<br>${v}`),_.on("popupopen",()=>{const M=s.querySelector(`.map-go[data-circuit="${d.id}"]`);M==null||M.addEventListener("click",()=>r(d.id))})}const u=Ji.latLngBounds(Di.map(d=>[d.lat,d.lon]));window.setTimeout(()=>{Ve==null||Ve.invalidateSize(),Ve==null||Ve.fitBounds(u,{padding:[18,18]})},80)}catch{s.classList.add("hidden"),t.classList.remove("hidden"),Ou(t,e)}}function My(){window.setTimeout(()=>Ve==null?void 0:Ve.invalidateSize(),40)}const Sy={morjim:2060,mapusa:2080,baga:2180,panjim:2280,valpoi:2420},Fu=new Map;function wr(s,t,e,i,r,a,c){const h=[];for(let u=0;u<s;u++){const d=u/s*Math.PI*2,p=1+i*Math.sin(d*r)+i*.45*Math.sin(d*(r+2)+.7),m=a+Math.sin(d*2)*c+Math.sin(d*5+.4)*c*.35;h.push(new B(Math.cos(d)*t*p,m,Math.sin(d)*e*p))}return h}function wy(s){return s==="mapusa"?wr(16,150,118,.16,4,2.2,1.4):s==="baga"?wr(18,168,126,.14,4,1.8,1.3):s==="panjim"?wr(16,176,132,.14,3,2.2,1.5):s==="valpoi"?wr(16,160,124,.18,3,22,12):wr(18,188,142,.17,3,4.4,3.8)}function Ey(s){const t=Fu.get(s);if(t)return t;const e=wy(s),i=new Ho(e,!0,"centripetal",.5);i.arcLengthDivisions=1600;const a=(Sy[s]||2060)/Math.max(1,i.getLength()),c=e.map(u=>new B(u.x*a,u.y,u.z*a)),h=new Ho(c,!0,"centripetal",.5);return h.arcLengthDivisions=2e3,h.updateArcLengths(),Fu.set(s,h),h}function $s(s,t,e){const i=Ey(s),r=Math.max(1,t/1e3),a=e/r,c=(a%1+1)%1,h=a>=0&&a<=1,u=i.getPointAt(h?a:c),d=i.getTangentAt(h?a:c).normalize();if(!h){const m=e<0?e:e-r;u.addScaledVector(d,m)}const p=Math.hypot(d.x,d.z)||1;return{x:u.x,y:u.y,z:u.z,tx:d.x,ty:d.y,tz:d.z,rx:-d.z/p,rz:d.x/p}}function by(s,t,e=120){const i=[];for(let r=0;r<=e;r++){const a=$s(s,t,r/e*(t/1e3));i.push({x:a.x,z:a.z})}return i}const Qc=3.55,tl=4.2,mn=6.15,Rs=1.55,Ty=1450,zu=[15778122,14715194,16052196,13919562,15914122,13206618],Ay=12075826,Py=["MORJIM BEACH","CHAPORA FORT","ANJUNA","GOASHIRTS.COM","MORJIM PWD"];function Te(s,t={}){return new Bd({color:s,...t})}function Fe(s,t,e=0){return new B(s.x+s.rx*t,s.y+e,s.z+s.rz*t)}function Xn(s){return Math.atan2(s.tx,s.tz)}function zo(s){return-Math.atan2(s.ty,Math.hypot(s.tx,s.tz)||1)}function Sl(s,t="#f4c430",e="#1a1a1a"){const i=document.createElement("canvas");i.width=1024,i.height=256;const r=i.getContext("2d");r.fillStyle=t,r.fillRect(0,0,1024,256),r.fillStyle="#1a1a1a",r.fillRect(0,0,1024,18),r.fillRect(0,238,1024,18),r.fillStyle=e,r.font="700 92px sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(s,512,132);const a=new Ks(i);return a.colorSpace=je,a}function Cy(){const s=document.createElement("canvas");s.width=1024,s.height=512;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,512);e.addColorStop(0,"#3eb4f0"),e.addColorStop(.42,"#7ed0f6"),e.addColorStop(.72,"#c8eefc"),e.addColorStop(1,"#f7fbff"),t.fillStyle=e,t.fillRect(0,0,1024,512),t.fillStyle="rgba(255,255,255,0.88)";const i=(c,h,u)=>{t.beginPath(),t.ellipse(c,h,78*u,24*u,0,0,Math.PI*2),t.ellipse(c+40*u,h+4,46*u,18*u,0,0,Math.PI*2),t.ellipse(c-36*u,h+6,40*u,16*u,0,0,Math.PI*2),t.fill()};i(180,120,1.1),i(460,90,.85),i(760,140,1),i(620,170,.7);const r=new Ks(s);return r.colorSpace=je,new O(new Jt(780,24,16),new le({map:r,side:wn,fog:!1}))}function Ls(s,t,e,i,r,a=1.4){const c=s.length/1e3,h=Math.ceil(c/a),u=[],d=[];for(let _=0;_<=h;_++){const v=$s(s.id,s.length,_/h*c),M=Fe(v,t,i),w=Fe(v,e,i);if(u.push(M.x,M.y,M.z,w.x,w.y,w.z),_<h){const x=_*2;d.push(x,x+1,x+2,x+1,x+3,x+2)}}const p=new Xe;p.setAttribute("position",new ge(u,3)),p.setIndex(d),p.computeVertexNormals();const m=new O(p,r);return m.receiveShadow=!0,m}function Bu(s,t){const e=s.length/1e3,i=Math.ceil(e/.85),r=[],a=[],c=[],h=t*(Qc-.04),u=t*tl;for(let m=0;m<=i;m++){const _=m/i*e,v=$s(s.id,s.length,_),M=Fe(v,h,.06),w=Fe(v,u,.06),x=Fe(v,h,.28),g=Fe(v,u,.28);r.push(M.x,M.y,M.z,w.x,w.y,w.z,x.x,x.y,x.z,g.x,g.y,g.z);const P=Math.floor(_/1.05)%2===0?[.98,.82,.12]:[.08,.08,.08];for(let E=0;E<4;E++)a.push(P[0],P[1],P[2]);if(m<i){const E=m*4,k=E+4;c.push(E+2,k+2,E+3,E+3,k+2,k+3),c.push(E,E+2,k,k,E+2,k+2),c.push(E+1,k+1,E+3,E+3,k+1,k+3)}}const d=new Xe;d.setAttribute("position",new ge(r,3)),d.setAttribute("color",new ge(a,3)),d.setIndex(c),d.computeVertexNormals();const p=new O(d,new Bd({vertexColors:!0,side:ke}));return p.castShadow=!0,p.receiveShadow=!0,p}function Ry(s){const t=s.length/1e3,e=Math.ceil(t/1.6),i=[],r=[];for(let h=0;h<=e;h++){const u=$s(s.id,s.length,h/e*t),d=Fe(u,-mn-.2,-.05),p=Fe(u,-mn-2.4,-1.8),m=Fe(u,-mn-3.2,-4.4);if(i.push(d.x,d.y,d.z,p.x,p.y,p.z,m.x,m.y,m.z),h<e){const _=h*3,v=_+3;r.push(_,v,_+1,_+1,v,v+1),r.push(_+1,v+1,_+2,_+2,v+1,v+2)}}const a=new Xe;a.setAttribute("position",new ge(i,3)),a.setIndex(r),a.computeVertexNormals();const c=new O(a,Te(13206618,{side:ke}));return c.receiveShadow=!0,c}function ku(s,t){const e=s.length/1e3,i=[];for(let c=0;c<e;c+=7)i.push(c);const r=new Lx(new Gt(.16,.03,2.2),new le({color:16250090}),i.length),a=new tn;return i.forEach((c,h)=>{const u=$s(s.id,s.length,c);a.position.copy(Fe(u,t,.1)),a.rotation.set(zo(u),Xn(u),0),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}),r.instanceMatrix.needsUpdate=!0,r}function Ly(s,t){const e=new Ue,i=t?4.4:3.2,r=new O(new Gt(4.6,i,3.8),Te(s));r.position.y=i/2;const a=new O(new zn(3.5,1.35,4),Te(Ay));a.position.y=i+.55,a.rotation.y=Math.PI/4;const c=new O(new Gt(3.4,.12,.7),Te(16249316));c.position.set(0,t?2.5:1.8,2.15);const h=new O(new Gt(3.4,.42,.08),Te(4025162));h.position.set(0,t?2.72:2.02,2.46);const u=new O(new Gt(.7,1.3,.08),Te(5911588));u.position.set(0,.7,1.94);for(const d of[-1.3,1.3]){const p=new O(new Gt(.7,.8,.08),Te(8308960));p.position.set(d,t?2.55:1.9,1.94);const m=new O(new Gt(.16,.84,.06),Te(3107653));m.position.set(d-.42,p.position.y,1.96);const _=m.clone();_.position.x=d+.42,e.add(p,m,_)}return e.add(r,a,c,h,u),e.traverse(d=>{d instanceof O&&(d.castShadow=!0,d.receiveShadow=!0)}),e}function Iy(s=1){const t=new Ue,e=Te(9067058);let i=0,r=0;for(let h=0;h<8;h++){const u=new O(new be(.12-h*.006,.16-h*.006,.72,7),e);r+=.08*s,i+=.66,u.position.set(r,i,0),u.rotation.z=-.12*s,t.add(u)}const a=new Ue;a.position.set(r,i+.15,0);for(let h=0;h<8;h++){const u=h/8*Math.PI*2,d=new Ue,p=new O(new Gt(.42,.07,2.5),Te(h%2?3119685:4441187));p.position.z=1.15,d.add(p),d.rotation.y=u,d.rotation.x=.72,a.add(d)}const c=new O(new Jt(.18,6,5),Te(7029286));return a.add(c),t.add(a),t.userData.crown=a,t.traverse(h=>{h instanceof O&&(h.castShadow=!0)}),t}function Dy(){const s=new Ue,t=new O(new be(.12,.18,2.2,6),Te(6963752));t.position.y=1.1,s.add(t);const e=[16732067,14826394,16742592,14035082];for(let i=0;i<9;i++){const r=new O(new Jt(.55+i%3*.12,7,6),Te(i%3===0?3115580:e[i%e.length]));r.position.set((i%3-1)*.55,2.3+i%4*.28,(i*2%3-1)*.4),s.add(r)}return s.traverse(i=>{i instanceof O&&(i.castShadow=!0)}),s}function Ny(s){const t=new Ue,e=new O(new Gt(3.6,2.2,2.6),Te(13804906));e.position.y=1.1;const i=new O(new zn(2.7,1.1,4),Te(4164165));i.position.y=2.75,i.rotation.y=Math.PI/4;const r=new Ue;for(let c=0;c<6;c++){const h=new O(new Gt(.52,.06,1.2),Te(c%2?16052714:14826299));h.position.set(-1.3+c*.52,1.95,1.55),h.rotation.x=.28,r.add(h)}const a=new O(new ze(1.8,.42),new le({map:Sl(s,"#1b4d3e","#f6e7b2")}));return a.position.set(0,1.5,1.34),t.add(e,i,r,a),t.traverse(c=>{c instanceof O&&(c.castShadow=!0)}),t}function Uy(){const s=new Ue,t=new O(new be(.06,.08,4.4,6),Te(3815994));t.position.y=2.2;const e=new O(new Gt(.9,.06,.06),Te(3815994));e.position.set(.35,4.3,0);const i=new O(new Jt(.16,8,6),new le({color:16773570}));return i.position.set(.75,4.15,0),s.add(t,e,i),t.castShadow=!0,s}function Oy(){const s=new Ue,t=[14826299,15778841,3120708,3108827,16052714,16732067],e=new O(new be(.02,.02,12.4,5),Te(3811868));e.rotation.z=Math.PI/2,e.position.y=5.7,s.add(e);for(const i of[-6.1,6.1]){const r=new O(new be(.06,.07,5.7,6),Te(5916212));r.position.set(i,2.85,0),s.add(r)}for(let i=0;i<11;i++){const r=new O(new zn(.16,.38,3),Te(t[i%t.length]));r.rotation.x=Math.PI,r.position.set(-5+i*1,5.38,0),s.add(r)}return s}function Fy(s){const t=new Ue,e=new O(new ze(4.6,1.15),new le({map:Sl(s),side:ke}));e.position.y=3.5;const i=new O(new Gt(.1,3.5,.1),Te(3355443));i.position.set(-1.8,1.75,0);const r=i.clone();return r.position.x=1.8,t.add(e,i,r),t}class zy{constructor(t,e,i,r,a=null){ee(this,"renderer");ee(this,"scene",new Ld);ee(this,"camera",new Cn(58,1,.08,980));ee(this,"scooter");ee(this,"cockpit");ee(this,"camMode","chase");ee(this,"circuit");ee(this,"celebrate",0);ee(this,"canvas");ee(this,"obstacles",new Map);ee(this,"palms",[]);ee(this,"scenery",[]);ee(this,"lastLane",0);ee(this,"shake",0);ee(this,"sky");ee(this,"sun",new Gd(16769712,1.85));ee(this,"bursts",[]);ee(this,"flyers",[]);ee(this,"skids",[]);ee(this,"skidAt",0);ee(this,"sparks",[]);ee(this,"camPos",new B);ee(this,"lookPos",new B);ee(this,"wasAir",!1);ee(this,"landBounce",0);ee(this,"polyline",[]);ee(this,"confetti",null);ee(this,"headLean",0);ee(this,"blob",null);ee(this,"exhaust",[]);this.canvas=t,this.circuit=e,this.renderer=new Rd({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.6)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=td,this.renderer.outputColorSpace=je,this.renderer.toneMapping=xi,this.scooter=$c(e.rto.replace("-"," "),i,r),this.cockpit=ly(13636122),this.scene.add(this.camera),this.camera.add(this.cockpit),this.cockpit.scale.setScalar(.5),this.cockpit.position.set(0,-.46,-.74),this.cockpit.visible=!1,this.sky=Cy(),this.build(),this.resize()}sample(t){return $s(this.circuit.id,this.circuit.length,t)}build(){const t=this.circuit,e=t.sea||t.id==="morjim"||t.id==="baga"||t.id==="panjim";this.scene.background=new oe(7260402),this.scene.fog=new _l(12051702,90,280),this.scene.add(this.sky),this.scene.add(new kd(15202047,11569496,.62)),this.sun.intensity=2.35,this.sun.castShadow=!0;const i=window.innerWidth<720?1024:2048;this.sun.shadow.mapSize.set(i,i),this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=80,this.sun.shadow.camera.left=-28,this.sun.shadow.camera.right=28,this.sun.shadow.camera.top=28,this.sun.shadow.camera.bottom=-28,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun),this.scene.add(this.sun.target),this.polyline=by(t.id,t.length,140);let r=1/0,a=-1/0,c=1/0,h=-1/0;for(const p of this.polyline)r=Math.min(r,p.x),a=Math.max(a,p.x),c=Math.min(c,p.z),h=Math.max(h,p.z);const u=new O(new ze(a-r+220,h-c+220),Te(e?14861450:8367957));if(u.rotation.x=-Math.PI/2,u.position.set((r+a)/2,t.id==="valpoi"?2:-.35,(c+h)/2),u.receiveShadow=!0,this.scene.add(u),e){const p=new O(new ze(a-r+420,h-c+420),new le({color:2017476}));p.rotation.x=-Math.PI/2,p.position.set((r+a)/2,-1.7,(c+h)/2),this.scene.add(p),this.scene.add(Ry(t)),this.scene.add(Ls(t,-mn-18,-mn-2.2,-1.55,new le({color:1685448,side:ke})))}this.scene.add(Ls(t,-Qc,Qc,.06,Te(5133404))),this.scene.add(ku(t,-Rs)),this.scene.add(ku(t,Rs)),this.scene.add(Bu(t,-1)),this.scene.add(Bu(t,1)),this.scene.add(Ls(t,-mn,-tl,.16,Te(15190432))),this.scene.add(Ls(t,tl,mn,.16,Te(15190432))),this.scene.add(Ls(t,mn,mn+8,-.02,Te(e?14136698:7316298))),this.scene.add(Ls(t,-mn-1.2,-mn,.02,Te(13206618))),this.dress(),this.buildVfx(),this.scooter.traverse(p=>{p instanceof O&&(p.castShadow=!0,p.receiveShadow=!0)}),this.scooter.scale.setScalar(1.18),this.scene.add(this.scooter),this.blob=new O(new is(.7,18),new le({color:1708556,transparent:!0,opacity:.38,depthWrite:!1})),this.blob.rotation.x=-Math.PI/2,this.scene.add(this.blob);for(const p of[-.22,.22]){const m=new O(new zn(.16,1.8,8),new le({color:16742936,transparent:!0,opacity:.95}));m.visible=!1,m.userData.side=p,this.exhaust.push(m),this.scene.add(m);const _=new O(new zn(.08,1.1,8),new le({color:16774064,transparent:!0,opacity:.95}));_.visible=!1,_.userData.side=p,_.userData.core=!0,this.exhaust.push(_),this.scene.add(_)}const d=new O(new Jt(14,16,12),new le({color:16774340,fog:!1}));d.position.set(80,120,-40),this.scene.add(d)}place(t,e,i,r=0){const a=this.sample(e);t.position.copy(Fe(a,i,r)),t.rotation.y=Xn(a)+(i<0?Math.PI/2:-Math.PI/2),this.scene.add(t),this.scenery.push({node:t,z:e})}dress(){const t=this.circuit.length/1e3,e=["FISH THALI","MORJIM SHACK","CHILLED BEER","SUSEGAD"];let i=0;for(let u=8;u<t-6;u+=8){const d=i%2===0?1:-1;if(i%3===0){const p=Iy(i%2===0?1:-.7);p.scale.setScalar(1.15+i%3*.08),this.place(p,u,d*(mn+1.6)),this.palms.push(p)}else if(i%3===1){const p=Ly(zu[i%zu.length],i%4===0);this.place(p,u,1*(mn+4.4))}else{const p=Dy();p.scale.setScalar(1.35),this.place(p,u,d*(mn+2.2))}if(i%4===0){const p=Uy();this.place(p,u+3,(i%8===0?1:-1)*(mn+.4))}if(i%7===2){const p=Ny(e[i%e.length]);this.place(p,u,-1*(mn+3.6))}i+=1}for(let u=28;u<t-20;u+=46){const d=Oy(),p=this.sample(u);d.position.copy(Fe(p,0,0)),d.rotation.y=Xn(p),this.scene.add(d),this.scenery.push({node:d,z:u})}Py.forEach((u,d)=>{const p=42+d*78,m=Fy(u);m.scale.setScalar(1.25);const _=this.sample(p);m.position.copy(Fe(_,0,.2)),m.rotation.y=Xn(_)+Math.PI,this.scene.add(m),this.scenery.push({node:m,z:p})});const r=this.sample(48),a=new Ue,c=new O(new Gt(9.2,.4,.4),Te(1710618));c.position.y=5.2;const h=new O(new ze(6.4,1.1),new le({map:Sl("GOA GRAND PRIX","#121212","#ffe08a"),side:ke}));h.position.y=4.4,a.add(c,h);for(const u of[-4.4,4.4]){const d=new O(new Gt(.28,5.2,.28),Te(15778841));d.position.set(u,2.6,0),a.add(d)}a.position.copy(Fe(r,0,0)),a.rotation.y=Xn(r),this.scene.add(a)}buildVfx(){for(let r=0;r<28;r++){const a=new O(new Jt(.28,7,6),new le({color:16769162,transparent:!0,opacity:.95}));a.visible=!1,this.bursts.push({mesh:a,life:0,vx:0,vy:0,vz:0}),this.scene.add(a)}for(let r=0;r<18;r++){const a=new O(new Jt(.05,5,4),new le({color:16765514}));a.visible=!1,this.sparks.push(a),this.scene.add(a)}const t=new le({color:1710618,transparent:!0,opacity:.45,depthWrite:!1});for(let r=0;r<40;r++){const a=new O(new ze(.16,.7),t);a.rotation.x=-Math.PI/2,a.visible=!1,this.skids.push(a),this.scene.add(a)}const e=new Float32Array(80*3),i=new Xe;i.setAttribute("position",new Fn(e,3)),this.confetti=new Ix(i,new Dd({color:16769162,size:.18})),this.confetti.visible=!1,this.scene.add(this.confetti)}setCamMode(t){this.camMode=t,this.cockpit.visible=t==="helmet"}burst(t){this.explode(this.scooter.position,t==="boost"?8057087:16769162,8)}impact(t){const e=this.scooter.position.clone();let i=null,r=22;for(const c of this.obstacles.values()){if(!c.visible)continue;const h=c.userData.kind;if(h&&h!=="rival"&&h!=="taxi"&&h!=="bus"&&h!=="hatch"&&h!=="jeep"&&h!=="delivery"&&h!=="cow")continue;const u=c.position.distanceTo(e);u<r&&(i=c,r=u)}const a=t==="honk"||t==="clear"?16769162:16738874;this.explode(i?i.position:e,a,14),this.shake=t==="smash"||t==="bump"?.16:.1,i&&(this.flyers.push({mesh:i,life:1.4,spin:(Math.random()>.5?1:-1)*.34}),i.userData.flying=!0)}explode(t,e,i){let r=0;for(const a of this.bursts)if(!(a.life>0)&&(a.life=1,a.mesh.visible=!0,a.mesh.position.copy(t),a.mesh.position.y+=.6,a.mesh.material.color.set(r%3===0?16777215:e),a.vx=(Math.random()-.5)*.28,a.vy=.08+Math.random()*.18,a.vz=(Math.random()-.5)*.28,a.mesh.scale.setScalar(.5+Math.random()),r+=1,r>=i))break}drawMinimap(t,e,i){const r=t.getContext("2d");if(!r||this.polyline.length<2)return;const a=t.width,c=t.height;r.clearRect(0,0,a,c),r.fillStyle="rgba(12, 28, 24, 0.72)",r.beginPath(),r.roundRect(0,0,a,c,16),r.fill();let h=1/0,u=-1/0,d=1/0,p=-1/0;for(const x of this.polyline)h=Math.min(h,x.x),u=Math.max(u,x.x),d=Math.min(d,x.z),p=Math.max(p,x.z);const m=14,_=Math.min((a-m*2)/Math.max(1,u-h),(c-m*2)/Math.max(1,p-d)),v=(x,g)=>({x:m+(x-h)*_+(a-m*2-(u-h)*_)/2,y:m+(g-d)*_+(c-m*2-(p-d)*_)/2});r.strokeStyle="#f4f1ea",r.lineWidth=5,r.lineJoin="round",r.beginPath(),this.polyline.forEach((x,g)=>{const T=v(x.x,x.z);g===0?r.moveTo(T.x,T.y):r.lineTo(T.x,T.y)}),r.closePath(),r.stroke(),r.strokeStyle="#1ec8c4",r.lineWidth=2,r.stroke();for(const x of i){if(x.kind!=="rival")continue;const g=this.sample(x.z/1e3),T=v(g.x+g.rx*x.lane*Rs,g.z+g.rz*x.lane*Rs);r.fillStyle="#ff5a4a",r.beginPath(),r.arc(T.x,T.y,3.2,0,Math.PI*2),r.fill()}const M=this.sample(e/1e3),w=v(M.x,M.z);r.fillStyle="#ffe08a",r.beginPath(),r.arc(w.x,w.y,4.4,0,Math.PI*2),r.fill(),r.strokeStyle="#121212",r.lineWidth=1.5,r.stroke()}sync(t,e,i,r,a=0,c=0,h={}){const u=this.sample(t/1e3),d=e/1e3*Rs,p=i/Ty;this.sky.position.set(u.x,u.y,u.z);const m=p>.08;this.wasAir&&!m&&(this.landBounce=.18),this.wasAir=m,this.landBounce*=.84,this.scooter.position.copy(Fe(u,d,.05+p+this.landBounce)),this.blob&&(this.blob.position.copy(Fe(u,d,.08)),this.blob.scale.setScalar(1+p*.15),this.blob.material.opacity=p>.2?.18:.4),this.scooter.visible=this.camMode!=="helmet"&&!(h.invuln&&h.invuln%6<3),this.cockpit.visible=this.camMode==="helmet",this.sun.position.copy(Fe(u,-18,22)),this.sun.position.x-=u.tx*8,this.sun.position.z-=u.tz*8,this.sun.target.position.copy(Fe(u,0,0)),this.sun.target.updateMatrixWorld();const _=Math.abs(e-this.lastLane)>18&&a>360,M=ti.clamp((e-this.lastLane)*.018,-.48,.48)+e/1e3*.12;this.scooter.rotation.y=Xn(u),this.scooter.rotation.x=ti.lerp(this.scooter.rotation.x,zo(u)+(c>40||p>.2?-.18:0),.22),this.scooter.rotation.z=ti.lerp(this.scooter.rotation.z,M,.34);const w=this.scooter.userData.rider;w.rotation.z=ti.lerp(w.rotation.z,M*.7,.3),w.rotation.x=ti.lerp(w.rotation.x,h.tuck?.42:0,.25);const x=this.scooter.userData.scarf;if(x&&(x.rotation.x=-1.05+Math.sin(performance.now()*.012)*.08,x.rotation.z=.16),_){const S=this.skids[this.skidAt%this.skids.length];this.skidAt+=1,S.visible=!0,S.position.copy(Fe(u,d,.08)),S.position.x-=u.tx*.7,S.position.z-=u.tz*.7,S.rotation.z=-Xn(u)}this.lastLane=e;const g=c>0||!!h.turbo||!!h.patrao,T=1.05+Math.sin(performance.now()*.04)*.16,P=this.scooter.userData.flame;if(P)for(const S of P)S.visible=g,S.scale.setScalar(g?T:1);for(const S of this.exhaust){if(S.visible=g&&this.camMode!=="helmet",!S.visible)continue;const I=S.userData.side,H=S.userData.core?1.15:1.45;S.position.copy(Fe(u,d+I,.38+p)),S.position.x-=u.tx*H,S.position.z-=u.tz*H,S.rotation.set(zo(u)-Math.PI/2,Xn(u),0),S.scale.setScalar(T)}const E=this.scooter.userData.spin;if(E)for(const S of E)S.rotation.x+=.28+a*4e-4;this.sparks.forEach((S,I)=>{if(S.visible=_||c>0,!S.visible)return;const H=.7+I%6*.18;S.position.copy(Fe(u,d+(I%5-2)*.08,.08)),S.position.x-=u.tx*H,S.position.z-=u.tz*H,S.position.y+=I%3*.04});for(const S of this.bursts)S.life<=0||(S.life-=.04,S.mesh.position.x+=S.vx,S.mesh.position.y+=S.vy,S.mesh.position.z+=S.vz,S.vy-=.008,S.mesh.scale.setScalar(.4+(1-Math.max(0,S.life))*2.2),S.mesh.material.opacity=Math.max(0,S.life),S.life<=0&&(S.mesh.visible=!1));for(const S of this.flyers)S.life<=0||(S.life-=.018,S.mesh.position.y+=.34+S.life*.16,S.mesh.position.x+=S.spin*.12,S.mesh.rotation.x+=S.spin*1.4,S.mesh.rotation.z+=S.spin,S.life<=0&&(S.mesh.userData.flying=!1));this.flyers=this.flyers.filter(S=>S.life>0);const k=t/1e3;for(const S of this.scenery){const I=S.z-k,H=Math.min(Math.abs(I),Math.abs(I-this.circuit.length/1e3),Math.abs(I+this.circuit.length/1e3));S.node.visible=H<120||S.z>this.circuit.length/1e3-8}const N=new Set,U=this.sample(t/1e3+18),z=Xn(U)-Xn(u),C=Math.atan2(Math.sin(z),Math.cos(z));for(const S of r){const I=S.z-t;if(I<-12e3||I>9e4)continue;N.add(S.id);let H=this.obstacles.get(S.id);if(H||(H=ny(S.kind,`${this.circuit.rto} ${S.id}`,this.circuit.id),H.userData.kind=S.kind,S.kind==="ramp"&&H.scale.setScalar(1.35),H.traverse(st=>{st instanceof O&&(st.castShadow=!0,st.receiveShadow=!0)}),this.obstacles.set(S.id,H),this.scene.add(H)),H.userData.flying)continue;const Y=this.sample(S.z/1e3),et=S.kind==="pothole"||S.kind==="puddle"?.07:.05;if(H.position.copy(Fe(Y,S.lane*Rs,et)),H.rotation.set(zo(Y),Xn(Y),0),S.kind==="rival"){const st=ti.clamp(-C*1.2,-.28,.28);H.rotation.z=ti.lerp(H.rotation.z,st,.16)}H.visible=S.z>t-2500;const it=H.userData.spin;if(it)for(const st of it)st.rotation.x+=.2;const tt=H.userData.orb;tt&&(tt.rotation.z+=.06),S.kind==="boost"&&(H.position.y+=Math.sin(performance.now()*.008)*.04)}for(const[S,I]of this.obstacles)!N.has(S)&&!I.userData.flying&&(this.scene.remove(I),this.obstacles.delete(S));this.placeCamera(u,d,p,a,c,h,C)}placeCamera(t,e,i,r,a,c,h){const u=this.camera.aspect<.8,d=c.kmh??Math.round(r*.216);if(this.camMode==="helmet"){const p=Fe(t,e,1.42+i*.7);p.x+=t.tx*.22,p.z+=t.tz*.22,this.camera.position.copy(p);const m=Fe(t,e*.15,1.18+i*.2);m.x+=t.tx*16,m.z+=t.tz*16,m.y+=t.ty*16,this.camera.lookAt(m),this.camera.fov=Math.min(86,72+Math.max(0,d-90)*.12);const _=this.cockpit.userData.bars;_&&(_.rotation.z=-this.scooter.rotation.z*1.4),hy(this.cockpit,{kmh:d,heat:c.heat??1,patrao:!!c.patrao,sprint:!!c.sprint,cutmar:!!c.drafting||a>40,turbo:!!c.turbo},performance.now())}else{const p=i>.15,m=(u?6.2:5.5)+(p?1.1:0)+Math.min(1.1,Math.max(0,d-100)*.018),_=(u?2.7:2.25)+i*.55+(p?.35:0),v=Fe(t,e*.22,_);v.x-=t.tx*m,v.z-=t.tz*m,v.y-=t.ty*m*.35,this.camPos.lengthSq()<.01?this.camPos.copy(v):this.camPos.lerp(v,p?.08:.14),this.camera.position.copy(this.camPos);const M=Fe(t,e*.08,1.25+i*.45),w=p?12:22;M.x+=t.tx*w,M.z+=t.tz*w,M.y+=t.ty*w,this.lookPos.lengthSq()<.01?this.lookPos.copy(M):this.lookPos.lerp(M,.16),this.camera.lookAt(this.lookPos);const x=ti.clamp(-h*.55-this.scooter.rotation.z*.25,-.12,.12);this.headLean=ti.lerp(this.headLean,x,.08),this.camera.rotateZ(this.headLean);const g=ti.clamp((d-88)/70,0,1),T=a>0||c.turbo||c.patrao?7:0;this.camera.fov=(u?70:62)+g*10+T}this.camera.updateProjectionMatrix(),(a>70||c.smash)&&(this.shake=Math.max(this.shake,c.smash?.14:.07)),this.shake>.002&&(this.camera.position.x+=(Math.random()-.5)*this.shake,this.camera.position.y+=(Math.random()-.5)*this.shake*.6,this.shake*=.84)}resize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}screenState(){const t=this.renderer.domElement.clientWidth||window.innerWidth,e=this.renderer.domElement.clientHeight||window.innerHeight,i=this.scooter.position.clone().project(this.camera),r=this.scooter.position.clone();r.y+=1.7,r.project(this.camera);const a=this.scooter.position.clone();a.y-=.05,a.project(this.camera);const c=h=>({x:(h.x*.5+.5)*t,y:(-h.y*.5+.5)*e});return{body:c(i),helmet:c(r),feet:c(a),width:t,height:e}}render(t=0){const e=Math.sin(t*.0014)*.06;for(const i of this.palms){const r=i.userData.crown;r&&(r.rotation.z=e)}if(this.celebrate>0&&this.confetti){this.confetti.visible=!0;const i=this.confetti.geometry.getAttribute("position");for(let r=0;r<i.count;r++)i.setXYZ(r,(Math.random()-.5)*6,1+Math.random()*3,(Math.random()-.5)*4);i.needsUpdate=!0,this.confetti.position.copy(this.scooter.position),this.celebrate-=.016}else this.confetti&&(this.confetti.visible=!1);this.renderer.render(this.scene,this.camera)}dispose(){this.renderer.dispose(),this.obstacles.clear(),this.palms=[],this.scenery=[]}}class By{constructor(){ee(this,"ctx",null);ee(this,"master",null);ee(this,"engine",null);ee(this,"engineGain",null);ee(this,"engineFilter",null);ee(this,"grooveTimer",0);ee(this,"step",0);ee(this,"muted",localStorage.getItem("ggp-mute")==="1");ee(this,"unlocked",!1)}unlock(){var e;if(this.unlocked){(e=this.ctx)==null||e.resume();return}const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.22,this.master.connect(this.ctx.destination),this.engine=this.ctx.createOscillator(),this.engine.type="sawtooth",this.engine.frequency.value=72,this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=420,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=1e-4,this.engine.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.master),this.engine.start(),this.unlocked=!0,this.ctx.resume())}setMuted(t){this.muted=t,localStorage.setItem("ggp-mute",t?"1":"0"),this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.22,this.ctx.currentTime,.03)}tick(t,e,i){if(!this.ctx||!this.engine||!this.engineGain||!this.engineFilter)return;const r=this.ctx.currentTime,a=68+t*.72;if(this.engine.frequency.setTargetAtTime(a,r,.08),this.engineFilter.frequency.setTargetAtTime(280+t*4.2,r,.1),this.engineGain.gain.setTargetAtTime(e&&!this.muted?.045:1e-4,r,.08),!e||this.muted)return;this.grooveTimer+=i;const c=60/104;this.grooveTimer>=c&&(this.grooveTimer-=c,this.drum(this.step%4===0?92:180,this.step%2===0?.05:.028),this.step%4===2&&this.tone(392,.08,.025,"triangle"),this.step%8===6&&this.tone(523,.1,.02,"sine"),this.step+=1)}cue(t){!this.ctx||this.muted||(t==="lane"?this.noise(.08,900,.05):t==="jump"||t==="ramp"?this.noise(.16,500,.07):t==="boost"?(this.noise(.22,1400,.08),this.tone(660,.16,.05,"sawtooth")):t==="pickup"||t==="near"?(this.tone(784,.09,.05,"sine"),this.tone(1174,.12,.035,"triangle")):t==="bump"?this.tone(140,.12,.06,"square"):t==="cutmar"||t==="turbo"?(this.noise(.18,1200,.07),this.tone(520,.12,.05,"sawtooth")):t==="honk"?(this.tone(740,.09,.06,"square"),this.tone(980,.11,.05,"square")):t==="patrao"||t==="finish"||t==="sprint"?(this.tone(523,.12,.05,"triangle"),this.tone(784,.16,.045,"sine"),this.tone(1046,.2,.04,"triangle")):(t==="smash"||t==="clear"||t==="coin")&&(this.tone(880,.1,.05,"sine"),this.tone(1320,.12,.03,"triangle")))}tone(t,e,i,r){if(!this.ctx||!this.master)return;const a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type=r,a.frequency.value=t,c.gain.value=i,c.gain.exponentialRampToValueAtTime(1e-4,this.ctx.currentTime+e),a.connect(c),c.connect(this.master),a.start(),a.stop(this.ctx.currentTime+e)}drum(t,e){if(!this.ctx||!this.master)return;const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.value=t,i.frequency.exponentialRampToValueAtTime(48,this.ctx.currentTime+.12),r.gain.value=e,r.gain.exponentialRampToValueAtTime(1e-4,this.ctx.currentTime+.14),i.connect(r),r.connect(this.master),i.start(),i.stop(this.ctx.currentTime+.15)}noise(t,e,i){if(!this.ctx||!this.master)return;const r=Math.floor(this.ctx.sampleRate*t),a=this.ctx.createBuffer(1,r,this.ctx.sampleRate),c=a.getChannelData(0);for(let p=0;p<r;p++)c[p]=(Math.random()*2-1)*(1-p/r);const h=this.ctx.createBufferSource();h.buffer=a;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=e;const d=this.ctx.createGain();d.gain.value=i,h.connect(u),u.connect(d),d.connect(this.master),h.start()}}const ky=/(^|\.)github\.io$/.test(location.hostname)?"https://goashirts-paach-mintan-pavlo.onrender.com":"";function Qs(s,t={},e=8e3){const i=new AbortController,r=setTimeout(()=>i.abort(),e);return fetch(ky+s,{...t,signal:i.signal}).finally(()=>clearTimeout(r))}const wl=document.querySelector("#view"),tr=document.querySelector("#attract"),El=document.querySelector("#hud"),bl=document.querySelector("#pitstop"),na=document.querySelector("#result"),Tl=document.querySelector("#garage"),Al=document.querySelector("#map"),Xd=document.querySelector("#board"),as=localStorage.getItem("ggp-player")||crypto.randomUUID();localStorage.setItem("ggp-player",as);const ct={circuitId:new URLSearchParams(location.search).get("circuit")||"morjim",mode:"attract",tee:localStorage.getItem("ggp-tee")||"patrao",helmet:localStorage.getItem("ggp-helmet")||"black",cam:localStorage.getItem("ggp-cam-v6")==="helmet"?"helmet":"chase",smashUntil:0,invite:localStorage.getItem("ggp-invite")==="1",cleared:JSON.parse(localStorage.getItem("ggp-cleared")||"[]"),token:"",seed:1,events:[],lastBits:0,pitChoice:null,pending:null};let ie=null,Zd=null;const Ke=new By;let Hu=0,Gu=8,Qe=null,gt=qo(ct.circuitId,1),ia=Yo(),cc=0,Vu=performance.now(),qd=0;const Le={left:!1,right:!1,jump:!1,honk:!1,tuck:!1};let Dn=null;const zr=[];let Us=0,el=0,Yd=0,Ir=0;function Wo(s){var t;return((t=ju.find(e=>e.id===s))==null?void 0:t.name)||"PATRAO"}function Wu(s){if(!s.playable)return!1;if(s.n===1)return!0;const t=Yu().find(e=>e.n===s.n-1);return!!t&&ct.cleared.includes(t.id)}function Hy(s){return`${s.lat.toFixed(4)}°N, ${s.lon.toFixed(4)}°E`}function Gy(s){const t=Number(localStorage.getItem(`ggp-best-${s}`)||0);return t>0?String(t):"—"}function jd(){const s=os(ct.circuitId);document.querySelector("#attract-name").textContent=s.name,document.querySelector("#attract-gps").textContent=Hy(s),document.querySelector("#attract-best").textContent=`Personal best ${Gy(s.id)}`,document.querySelector("#hud-circuit").textContent=s.name,tr.classList.remove("hidden"),El.classList.add("hidden"),document.body.classList.add("attract-on"),na.classList.add("hidden"),bl.classList.add("hidden")}function Xo(s){ct.circuitId=s,ie==null||ie.dispose(),ie=new zy(wl,os(s),Wo(ct.tee),ct.helmet,Zd),ie.setCamMode(ct.cam),document.body.classList.toggle("helmet",ct.cam==="helmet");const t=document.querySelector("#cam-btn");t&&(t.textContent=ct.cam==="helmet"?"HELMET":"CHASE"),gt=qo(s,ct.seed||1),ia=Yo(),ct.mode="attract",ct.events=[],ct.lastBits=0,ct.pitChoice=null,jd(),ie.sync(gt.z,gt.laneMilli,gt.jumpY,gt.obstacles,gt.speed,gt.boost)}function Vy(s){const t=Math.max(0,s)/60,e=Math.floor(t/60),i=t-e*60;return`${e}:${i.toFixed(2).padStart(5,"0")}`}function Wy(s){const t=document.querySelector("#speedo"),e=t==null?void 0:t.getContext("2d");if(!t||!e)return;const i=t.width,r=t.height;e.clearRect(0,0,i,r),e.fillStyle="rgba(12, 28, 24, 0.78)",e.beginPath(),e.arc(i/2,r/2,i*.46,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(255,255,255,0.86)",e.lineWidth=4,e.stroke();const a=Math.PI*.75,c=Math.PI*2.25;e.strokeStyle="#f4f1ea",e.lineWidth=7,e.beginPath(),e.arc(i/2,r/2,i*.34,a,c),e.stroke();const h=Math.min(1,s/160);e.strokeStyle=s>130?"#ff5a4a":"#ffe08a",e.beginPath(),e.arc(i/2,r/2,i*.34,a,a+(c-a)*h),e.stroke();const u=a+(c-a)*h;e.strokeStyle="#ff5a4a",e.lineWidth=3,e.beginPath(),e.moveTo(i/2,r/2),e.lineTo(i/2+Math.cos(u)*i*.28,r/2+Math.sin(u)*i*.28),e.stroke(),e.fillStyle="#fff",e.font="700 28px Poppins, sans-serif",e.textAlign="center",e.fillText(String(s),i/2,r/2+8),e.font="600 11px Poppins, sans-serif",e.fillText("KM/H",i/2,r/2+24)}function nl(){var p,m,_;document.querySelector("#hud-hearts").textContent="♥ ".repeat(gt.hearts).trim()||"—",document.querySelector("#hud-score").textContent=String(gt.score);const s=Math.min(100,Math.round(gt.z/gt.length*100));document.querySelector("#hud-progress").textContent=`${s}%`,document.querySelector("#hud-kmh").textContent=String(Ar(gt.speed)),document.querySelector("#hud-place").textContent=`${gt.place} / 8`;const t=document.querySelector("#hud-timer");t&&(t.textContent=Vy(gt.frame));const e=document.querySelector("#boost-fill");e&&(e.style.width=`${Math.min(100,Math.round(gt.boost/90*100))}%`);const i=document.querySelector("#hud-heat");i&&(i.textContent=gt.patrao>0?"PATRAO MODE":gt.z/gt.length>=.75?"FINAL SPRINT!":`HEAT x${gt.heat||1}`);const r=document.querySelector("#horn-btn");r==null||r.classList.toggle("cool",gt.honkCd>0),(p=document.querySelector("#patrao-tint"))==null||p.classList.toggle("hidden",!(gt.patrao>0));const a=document.querySelector("#speedlines"),c=gt.z/gt.length>=.75,h=Ar(gt.speed);a.classList.toggle("on",(h>=115||gt.boost>0)&&(ct.mode==="run"||ct.mode==="finish")),a.classList.toggle("sprint",h>=115&&(c||gt.patrao>0));const u=Ar(gt.speed);Wy(u);const d=document.querySelector("#minimap");d&&(ie==null||ie.drawMinimap(d,gt.z,gt.obstacles)),(m=document.querySelector("#edge-blur"))==null||m.classList.toggle("on",ct.cam==="helmet"&&u>=115&&(ct.mode==="run"||ct.mode==="finish")),performance.now()>Yd&&((_=document.querySelector("#callout"))==null||_.classList.add("hidden"))}function Li(s){const t=document.querySelector("#callout");t&&(t.textContent=s,t.classList.remove("hidden"),Yd=performance.now()+2400)}async function sa(){const s=os(ct.circuitId);if(s.playable){try{const t=await Qs("/api/ggp/runs/start",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:as,circuitId:s.id})});if(t.ok){const e=await t.json();ct.token=e.token,ct.seed=e.seed}else ct.token="",ct.seed=Date.now()/1e3|0}catch{ct.token="",ct.seed=1}gt=qo(s.id,ct.seed),ia=Yo(),ct.mode="run",ct.events=[],ct.lastBits=0,ct.pitChoice=null,tr.classList.add("hidden"),document.body.classList.remove("attract-on"),El.classList.remove("hidden"),na.classList.add("hidden"),nl()}}function Xy(){const s=il(ct.circuitId);ct.mode="pitstop",qd=performance.now(),document.querySelector("#pit-q").textContent=s.q,document.querySelector("#pit-timer").textContent="6";const t=document.querySelector("#pit-options");t.innerHTML="",s.options.forEach((e,i)=>{const r=document.createElement("button");r.type="button",r.textContent=e,r.addEventListener("click",()=>Pl(i)),t.appendChild(r)}),bl.classList.remove("hidden")}function Pl(s){ct.mode==="pitstop"&&(s!==null&&(ct.pitChoice=s,pp(gt,s)),bl.classList.add("hidden"),ct.mode="run")}function Zy(){gt.state==="pavlo"&&!ct.cleared.includes(ct.circuitId)&&(ct.cleared.push(ct.circuitId),localStorage.setItem("ggp-cleared",JSON.stringify(ct.cleared)));const s=Number(localStorage.getItem(`ggp-best-${ct.circuitId}`)||0);gt.score>s&&localStorage.setItem(`ggp-best-${ct.circuitId}`,String(gt.score))}function qy(){const s=$u(gt);ct.pending=s,ct.mode="finish",el=performance.now()+2e3,ie&&(ie.celebrate=2),Ke.cue(s.finishState==="PAVLO"?"finish":"bump");const t=gt.place===1?"1ST PLACE!":`${gt.place} PLACE`;Li(s.finishState==="PAVLO"?`FINISH! · ${t}`:"FALYA")}async function Yy(){const s=ct.pending||$u(gt);ct.pending=s,Zy(),ct.mode="result",document.querySelector("#result-kicker").textContent=s.finishState==="PAVLO"?"Circuit clear":"Falya",document.querySelector("#result-title").textContent=s.finishState==="PAVLO"?"Pavlo":"Ride again",document.querySelector("#result-score").textContent=`${s.score} · ${(s.finishMs/1e3).toFixed(1)}s · ${gt.hearts} hearts`;const t=document.querySelector("#result-sponsor");s.pitstopCorrect?(t.textContent=`Pitstop bonus · ${il(ct.circuitId).sponsor}`,t.classList.remove("hidden")):t.classList.add("hidden"),na.classList.remove("hidden"),tr.classList.add("hidden"),ct.token&&await Jd()}async function Jd(){if(!ct.pending||!ct.token)return;const s=localStorage.getItem("ggp-username")||"";try{await Qs("/api/ggp/runs/submit",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({token:ct.token,playerId:as,username:s,events:ct.events,pitstopChoice:ct.pitChoice,...ct.pending,circuitId:ct.circuitId})})}catch{}}function Cl(s){const t=Yu(),e=t.findIndex(r=>r.id===ct.circuitId),i=t[(e+s+t.length)%t.length];Xo(i.id)}function jy(){if(ct.mode==="attract")return ia(gt);if(Us>0)Us-=1,Us===0&&(Le.left=!1,Le.right=!1,Le.jump=!1,Le.honk=!1);else if(zr.length&&ct.mode==="run"){const s=zr.shift();Le.left=s==="left",Le.right=s==="right",Le.jump=s==="jump",Us=2}return Dn&&!Dn.moved&&ct.mode==="run"&&performance.now()-Dn.t>180&&(Le.tuck=!0),{left:Le.left,right:Le.right,jump:Le.jump,honk:Le.honk,tuck:Le.tuck}}function Kd(s){var e;const t=Math.min(.05,(s-Vu)/1e3);if(Vu=s,Qe&&!Tl.classList.contains("hidden"))Qe.render(s);else if(ie&&(ct.mode==="attract"||ct.mode==="run")){for(cc+=t;cc>=1/60;){const i=jy();if(ct.mode==="run"){const r=mp(i);r!==ct.lastBits&&(ct.events.push({f:gt.frame,v:r}),ct.lastBits=r)}if(fp(gt,i),ct.mode==="run"){gt.targetLane!==Hu&&Ke.cue("lane"),Hu=gt.targetLane,gt.place<Gu&&(Ke.cue("pickup"),ie==null||ie.burst("pickup")),Gu=gt.place;for(const r of gt.fx)r.k==="jump"?Ke.cue("jump"):r.k==="boost"?(Ke.cue("boost"),ie==null||ie.burst("boost")):r.k==="ramp"?(Ke.cue("ramp"),Li("PAACH MINTAN!")):r.k==="near"?(Ke.cue("near"),ie==null||ie.burst("pickup"),Li("NEAR MISS! +50")):r.k==="bump"||r.k==="crash"?(Ke.cue("bump"),ie==null||ie.impact(r.k),Li(gt.boost>0||gt.patrao>0?"PATRAO!":r.text||"ARRE!")):(r.k==="cutmar"||r.k==="turbo"||r.k==="honk"||r.k==="patrao"||r.k==="smash"||r.k==="sprint"||r.k==="clear"||r.k==="coin")&&(Ke.cue(r.k),r.k==="smash"&&(ct.smashUntil=s+220),(r.k==="smash"||r.k==="honk"||r.k==="clear")&&(ie==null||ie.impact(r.k)),r.k==="cutmar"?Li("CUT-MAR!"):r.k==="honk"?Li("PIP-PIP!"):r.k==="patrao"?Li("PATRAO!"):Li(r.text||r.k.toUpperCase()))}if(gt.fx.some(r=>r.k==="pitstop")&&ct.mode==="run"&&Xy(),gt.fx=[],cc-=1/60,gt.state!=="run")break}ie.sync(gt.z,gt.laneMilli,gt.jumpY,gt.obstacles,gt.speed,gt.boost,{tuck:gt.tucking,patrao:gt.patrao>0,drafting:gt.drafting,invuln:gt.invuln,heat:gt.heat,turbo:gt.turbo>0,sprint:gt.z/gt.length>=.75,kmh:Ar(gt.speed),smash:s<ct.smashUntil}),ie.render(s),Ke.tick(Number(((e=document.querySelector("#hud-kmh"))==null?void 0:e.textContent)||0),ct.mode==="run"&&gt.state==="run",t),ct.mode==="run"&&nl(),gt.state!=="run"&&ct.mode==="run"&&qy(),gt.state!=="run"&&ct.mode==="attract"&&(gt=qo(ct.circuitId,ct.seed||1),ia=Yo())}else if(ie&&ct.mode==="finish"){const i=Math.min(1,Math.max(0,1-(el-s)/2e3));ie.sync(Math.min(gt.length+18e3,gt.z+i*16e3),gt.laneMilli,0,gt.obstacles,Math.max(80,gt.speed*(1-i)),0,{patrao:!1,drafting:!1,invuln:0,heat:gt.heat,sprint:!0,kmh:Ar(gt.speed)}),ie.render(s),nl(),s>=el&&Yy()}else ie&&(ct.mode==="pitstop"&&ie.sync(gt.z,gt.laneMilli,gt.jumpY,gt.obstacles,gt.speed,gt.boost),ie.render(s));if(ct.mode==="pitstop"){const i=Math.max(0,6-(s-qd)/1e3);document.querySelector("#pit-timer").textContent=String(Math.ceil(i)),i<=0&&Pl(null)}requestAnimationFrame(Kd)}function Jy(s,t){if(!Dn)return;const e=s-Dn.x,i=t-Dn.y,r=performance.now()-Dn.t,a=Le.tuck;if(Dn=null,Le.tuck=!1,!(a||r>180)&&!(Math.hypot(e,i)<28)){if(ct.mode==="attract"){Math.abs(i)>Math.abs(e)?Cl(i<0?1:-1):sa();return}ct.mode==="run"&&(Math.abs(e)>Math.abs(i)?zr.push(e<0?"left":"right"):i<0&&zr.push("jump"))}}function Zo(){const s=document.querySelector("#tee-row"),t=document.querySelector("#helmet-row"),e=document.querySelector("#vehicle-row");s.innerHTML="",ju.forEach(i=>{const r=document.createElement("button");r.type="button",r.textContent=i.name,r.className=ct.tee===i.id?"on":"",r.addEventListener("click",()=>{ct.tee=i.id,localStorage.setItem("ggp-tee",i.id),Qe==null||Qe.setLook(Wo(ct.tee),ct.helmet),Zo()}),s.appendChild(r)}),t.innerHTML="",Kf.forEach(i=>{const r=document.createElement("button");r.type="button";const a=i.locked&&!ct.invite;r.textContent=a?`${i.name} · invite`:i.name,r.disabled=a,r.className=ct.helmet===i.id?"on":"",r.addEventListener("click",()=>{ct.helmet=i.id,localStorage.setItem("ggp-helmet",i.id),Qe==null||Qe.setLook(Wo(ct.tee),ct.helmet),Zo()}),t.appendChild(r)}),e.innerHTML="",$f.forEach(i=>{const r=document.createElement("button");r.type="button",r.textContent=i.locked?`${i.name} · upcoming`:i.name,r.disabled=i.locked,r.className=i.locked?"":"on",e.appendChild(r)}),document.querySelector("#invite-code").textContent=localStorage.getItem("ggp-code")||"GOA-····"}function Ky(){ct.mode="panel",Tl.classList.remove("hidden"),tr.classList.add("hidden");const s=document.querySelector("#garage-stage");Qe==null||Qe.dispose(),Qe=new uy(s,Wo(ct.tee),ct.helmet),Zo()}function Br(){Tl.classList.add("hidden"),Al.classList.add("hidden"),Xd.classList.add("hidden"),Qe==null||Qe.dispose(),Qe=null,ct.pending&&na.classList.contains("hidden")===!1?ct.mode="result":gt.state==="run"&&tr.classList.contains("hidden")?ct.mode="run":(ct.mode="attract",jd())}function $d(){const s=document.querySelector("#leaflet-map"),t=document.querySelector("#map-canvas");yy(s,t,ct.circuitId,i=>i.playable?Wu(i)?"Play":"Preview":"Coming soon",i=>{Br(),Xo(i)}),My();const e=document.querySelector("#map-list");e.innerHTML="",Di.forEach(i=>{const r=document.createElement("li");if(i.playable){const a=document.createElement("button");a.type="button";const c=Wu(i)?"Play":"Preview";a.textContent=`${String(i.n).padStart(2,"0")} ${i.name} · ${i.difficulty} · ${c}`,a.addEventListener("click",()=>{Br(),Xo(i.id)}),r.appendChild(a)}else r.textContent=`${String(i.n).padStart(2,"0")} ${i.name} · ${i.lat.toFixed(3)}°N ${i.lon.toFixed(3)}°E · ${i.difficulty} · Coming soon`;e.appendChild(r)})}async function Qd(s){var i;const t=document.querySelector("#board-list"),e=document.querySelector("#board-you");t.innerHTML="",e.textContent="Loading";try{const r=new URLSearchParams({scope:s,circuitId:ct.circuitId,playerId:as}),c=await(await Qs(`/api/ggp/leaderboard?${r}`)).json();(i=c.entries)!=null&&i.length?e.textContent=c.you?`You are #${c.you.rank}`:"":e.textContent="The board is open. Finish a circuit and claim a name.";for(const h of c.entries||[]){const u=document.createElement("li");u.textContent=`${h.rank}. ${h.nickname} · ${h.score}`,t.appendChild(u)}}catch{e.textContent="Board unavailable offline."}}document.querySelector("#play-btn").addEventListener("click",()=>sa());document.querySelector("#prev-circuit").addEventListener("click",()=>Cl(-1));document.querySelector("#next-circuit").addEventListener("click",()=>Cl(1));document.querySelector("#open-map").addEventListener("click",()=>{Al.classList.remove("hidden"),tr.classList.add("hidden"),ct.mode="panel",$d()});document.querySelector("#pit-skip").addEventListener("click",()=>Pl(null));document.querySelector("#again-btn").addEventListener("click",()=>sa());document.querySelector("#result-garage").addEventListener("click",Ky);document.querySelector("#result-map").addEventListener("click",()=>{Al.classList.remove("hidden"),$d()});document.querySelector("#result-board").addEventListener("click",()=>{Xd.classList.remove("hidden"),Qd("season")});document.querySelector("#garage-close").addEventListener("click",Br);document.querySelector("#map-close").addEventListener("click",Br);document.querySelector("#board-close").addEventListener("click",Br);document.querySelectorAll(".board-tabs button").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll(".board-tabs button").forEach(t=>t.classList.remove("on")),s.classList.add("on"),Qd(s.dataset.scope==="circuit"?"circuit":"season")})});document.querySelector("#claim-form").addEventListener("submit",async s=>{s.preventDefault();const t=document.querySelector("#claim-user").value.trim(),e=document.querySelector("#claim-email").value.trim(),i=document.querySelector("#claim-opt").checked,r=document.querySelector("#claim-msg");try{const a=await Qs("/api/ggp/players/claim",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:as,username:t,email:e,optIn:i})}),c=await a.json();if(!a.ok){r.textContent=c.error==="taken"?"That name is taken.":"Use 3–16 letters, numbers, or _.";return}localStorage.setItem("ggp-username",c.username),r.textContent=`Riding as ${c.username}`,await Jd()}catch{r.textContent="Saved on this phone. Board syncs when the server is back."}});document.querySelector("#invite-form").addEventListener("submit",async s=>{s.preventDefault();const t=document.querySelector("#invite-input").value.trim().toUpperCase(),e=document.querySelector("#invite-msg");try{const i=await Qs("/api/ggp/invite/redeem",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:as,code:t})}),r=await i.json();if(!i.ok){e.textContent="That invite code did not unlock a skin.";return}ct.invite=!0,localStorage.setItem("ggp-invite","1"),e.textContent=r.message||"Invite helmet unlocked. Cosmetic only.",Zo()}catch{e.textContent="Invite check needs the server."}});window.addEventListener("keydown",s=>{(s.key==="ArrowLeft"||s.key==="a"||s.key==="A")&&(Le.left=!0),(s.key==="ArrowRight"||s.key==="d"||s.key==="D")&&(Le.right=!0),(s.key==="ArrowUp"||s.key==="w"||s.key==="W")&&(Le.jump=!0,s.preventDefault()),(s.key===" "||s.key==="ArrowDown"||s.key==="s"||s.key==="S")&&(Ir=performance.now(),window.setTimeout(()=>{Ir&&performance.now()-Ir>=180&&(Le.tuck=!0)},180),s.preventDefault()),(s.key==="h"||s.key==="H")&&(Le.honk=!0,Us=2),ct.mode==="attract"&&(s.key==="Enter"||s.key==="ArrowLeft"||s.key==="ArrowRight")&&sa()});window.addEventListener("keyup",s=>{(s.key==="ArrowLeft"||s.key==="a"||s.key==="A")&&(Le.left=!1),(s.key==="ArrowRight"||s.key==="d"||s.key==="D")&&(Le.right=!1),(s.key==="ArrowUp"||s.key==="w"||s.key==="W")&&(Le.jump=!1),(s.key===" "||s.key==="ArrowDown"||s.key==="s"||s.key==="S")&&(!Le.tuck&&performance.now()-Ir<180&&zr.push("jump"),Le.tuck=!1,Ir=0)});wl.addEventListener("pointerdown",s=>{Ke.unlock(),Dn={x:s.clientX,y:s.clientY,t:performance.now(),moved:!1}});wl.addEventListener("pointermove",s=>{Dn&&Math.hypot(s.clientX-Dn.x,s.clientY-Dn.y)>18&&(Dn.moved=!0)});var Xu;(Xu=document.querySelector("#cam-btn"))==null||Xu.addEventListener("pointerdown",s=>{s.stopPropagation(),ct.cam=ct.cam==="helmet"?"chase":"helmet",localStorage.setItem("ggp-cam-v6",ct.cam),ie==null||ie.setCamMode(ct.cam),document.body.classList.toggle("helmet",ct.cam==="helmet");const t=document.querySelector("#cam-btn");t&&(t.textContent=ct.cam==="helmet"?"HELMET":"CHASE")});var Zu;(Zu=document.querySelector("#horn-btn"))==null||Zu.addEventListener("pointerdown",s=>{s.stopPropagation(),Ke.unlock(),!(ct.mode!=="run"||gt.honkCd>0)&&(Le.honk=!0,Us=2)});function Rl(s,t){const e=document.querySelector(s);e==null||e.addEventListener("pointerdown",r=>{r.stopPropagation(),r.preventDefault(),Ke.unlock(),ct.mode==="run"&&(Le[t]=!0)});const i=()=>{Le[t]=!1};e==null||e.addEventListener("pointerup",i),e==null||e.addEventListener("pointerleave",i),e==null||e.addEventListener("pointercancel",i)}Rl("#steer-left","left");Rl("#steer-right","right");Rl("#boost-btn","tuck");var qu;(qu=document.querySelector("#play-btn"))==null||qu.addEventListener("pointerdown",()=>Ke.unlock());const Lo=document.querySelector("#mute-btn");Lo&&(Lo.textContent=Ke.muted?"×":"♪",Lo.addEventListener("click",s=>{s.stopPropagation(),Ke.unlock(),Ke.setMuted(!Ke.muted),Lo.textContent=Ke.muted?"×":"♪"}));window.addEventListener("pointerup",s=>Jy(s.clientX,s.clientY));window.addEventListener("resize",()=>{ie==null||ie.resize(),Qe==null||Qe.resize()});async function $y(){try{const t=await Qs("/api/ggp/session",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:as})});if(t.ok){const e=await t.json();e.inviteCode&&localStorage.setItem("ggp-code",e.inviteCode),e.inviteUnlocked&&(ct.invite=!0,localStorage.setItem("ggp-invite","1")),Array.isArray(e.cleared)&&(ct.cleared=e.cleared,localStorage.setItem("ggp-cleared",JSON.stringify(ct.cleared)))}}catch{}Zd=null,Kx(null);const s=os(ct.circuitId);Xo(s.playable?s.id:"morjim"),requestAnimationFrame(Kd)}new URLSearchParams(location.search).get("qa")==="1"&&(window.__ggp=()=>gt,window.__ggpView=()=>(ie==null?void 0:ie.screenState())??null);$y();El.classList.remove("hidden");new URLSearchParams(location.search).get("embed")==="1"&&document.body.classList.add("embed");
