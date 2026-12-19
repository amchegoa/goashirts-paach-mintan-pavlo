var _p=Object.defineProperty;var gp=(s,t,e)=>t in s?_p(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Qt=(s,t,e)=>gp(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function e(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(o){if(o.ep)return;o.ep=!0;const a=e(o);fetch(o.href,a)}})();const zi=[_o("morjim",1,"Morjim Circuit","North Goa",15.6305,73.733,"GA-03","Ashwem–Morjim Beach Rd","Easy","Golden beach road, palms, light traffic.",{sky:["#f08a3c","#f7c98a","#7ec4d4"],fog:"#f0c898",ground:"#d8c39a",sea:!0,palms:!0,houses:"beach",kerb:"laterite",length:206e4,speed:430,signs:["MORJIM PWD","TURTLE BEACH RD","SIOLIM BRIDGE","CHAPORA 3 KM","ASHWEM"]}),_o("mapusa",2,"Mapusa Circuit","Bardez",15.5915,73.809,"GA-03","Mapusa Market → Bodgeshwar Temple Rd","Easy","Friday market stalls and the Bodgeshwar temple arch.",{sky:["#8eb7d8","#f0d2a0","#f6e2c0"],fog:"#efc49a",ground:"#c9845a",palms:!1,houses:"market",kerb:"laterite",length:208e4,speed:445,signs:["MAPUSA MARKET","BODGESHWAR","PANAJI 13 KM"]}),_o("baga",3,"Baga Circuit","Calangute–Baga",15.5553,73.7517,"GA-03","Tito's Lane & Baga Strip","Medium","Neon dusk, pitstop bars, roadwork barriers.",{sky:["#1a1430","#6a2a58","#f0a060"],fog:"#3a2448",ground:"#2a2430",palms:!0,houses:"strip",kerb:"barrier",length:218e4,speed:460,signs:["BAGA LANE","CALANGUTE CIRCLE","ANJUNA FLEA MKT","VAGATOR HILL"]}),_o("panjim",4,"Panjim Circuit","Capital",15.4989,73.8278,"GA-01","DB Marg → Fontainhas → Panjim Church","Medium","Fontainhas houses, Mandovi riverfront, Panjim Church.",{sky:["#f08a3c","#f6c27a","#8ec4d4"],fog:"#f0c49a",ground:"#c9845a",palms:!0,houses:"fontainhas",kerb:"stone",length:228e4,speed:475,signs:["PANJIM TRAFFIC","FONTAINHAS","MANDOVI PROMENADE","MIRAMAR 2 KM","CHURCH SQUARE"]}),_o("valpoi",5,"Valpoi Circuit","Sattari",15.5326,74.1363,"GA-04","Valpoi Ghat Road","Hard","Western Ghats canopy, climbs, misty falls.",{sky:["#9eb8c8","#d5e0d4","#6f8f78"],fog:"#c5d2c4",ground:"#3f6a3a",palms:!1,houses:"ghat",kerb:"stone",length:242e4,speed:490,signs:["VALPOI GHAT","SANQUELIM 14 KM","CHORLA 22 KM"]}),Be(6,"arambol","Arambol Circuit","North Goa",15.6869,73.7045,"GA-03","Easy"),Be(7,"ashwem","Ashwem Circuit","North Goa",15.647,73.718,"GA-03","Easy"),Be(8,"mandrem","Mandrem Circuit","North Goa",15.658,73.713,"GA-03","Easy"),Be(9,"anjuna","Anjuna Circuit","North Goa",15.5736,73.741,"GA-03","Medium"),Be(10,"vagator","Vagator Circuit","North Goa",15.5977,73.7445,"GA-03","Medium"),Be(11,"chapora","Chapora Circuit","North Goa",15.605,73.736,"GA-03","Medium"),Be(12,"calangute","Calangute Circuit","North Goa",15.5439,73.7553,"GA-03","Medium"),Be(13,"candolim","Candolim Circuit","North Goa",15.518,73.7626,"GA-03","Medium"),Be(14,"sinquerim","Sinquerim Circuit","North Goa",15.498,73.768,"GA-03","Medium"),Be(15,"assagao","Assagao Circuit","North Goa",15.593,73.772,"GA-03","Medium"),Be(16,"siolim","Siolim Circuit","North Goa",15.624,73.763,"GA-03","Medium"),Be(17,"oldgoa","Old Goa Circuit","Ilhas",15.5009,73.9116,"GA-01","Medium"),Be(18,"donapaula","Dona Paula Circuit","Tiswadi",15.456,73.805,"GA-01","Medium"),Be(19,"vasco","Vasco Circuit","Mormugao",15.3982,73.8113,"GA-06","Hard"),Be(20,"margao","Margao Circuit","Salcete",15.2832,73.9862,"GA-02","Hard"),Be(21,"colva","Colva Circuit","Salcete",15.279,73.922,"GA-02","Medium"),Be(22,"benaulim","Benaulim Circuit","Salcete",15.264,73.928,"GA-02","Medium"),Be(23,"palolem","Palolem Circuit","Canacona",15.01,74.0232,"GA-10","Hard"),Be(24,"agonda","Agonda Circuit","Canacona",15.045,73.988,"GA-10","Hard"),Be(25,"chorla","Chorla Ghat MTB","Sattari",15.654,74.176,"GA-04","Hard"),Be(26,"dudhsagar","Dudhsagar Circuit","Dharbandora",15.3144,74.3143,"GA-09","Hard"),Be(27,"tambdisurla","Tambdi Surla Circuit","Sanguem",15.439,74.253,"GA-09","Hard"),Be(28,"netravali","Netravali Circuit","Sanguem",15.088,74.24,"GA-09","Hard"),Be(29,"mollem","Mollem Circuit","Dharbandora",15.38,74.23,"GA-09","Hard"),Be(30,"bondla","Bondla Circuit","Ponda",15.44,74.1,"GA-05","Hard")];function _o(s,t,e,i,o,a,l,c,u,f,m){return{id:s,n:t,name:e,region:i,lat:o,lon:a,rto:l,route:c,difficulty:u,blurb:f,playable:!0,...m}}function Be(s,t,e,i,o,a,l,c){return{id:t,n:s,name:e,region:i,lat:o,lon:a,rto:l,difficulty:c,playable:!1,comingSoon:!0}}function ls(s){return zi.find(t=>t.id===s)||zi[0]}function mf(){return zi.filter(s=>s.playable)}function vp(s,t){const e=Math.max(0,Math.min(1,t)),i=e*(s.length/1e3);if(s.id==="morjim")return{x:Math.sin(e*Math.PI*2.2)*18+Math.sin(e*Math.PI*5)*4,y:1.4+Math.sin(e*Math.PI*3.2)*2.1+Math.sin(e*Math.PI*8)*.55,z:i};if(s.id==="mapusa")return{x:Math.sin(e*Math.PI*4.4)*22+Math.sin(e*Math.PI*9)*6,y:2.2+Math.sin(e*Math.PI*5)*1.8,z:i};if(s.id==="baga"){let a=0;if(e>.34&&e<.7){const l=Math.sin((e-.34)/.36*Math.PI),c=(e-.34)/.36*Math.PI*2;a=Math.sin(c)*11*l}return{x:a+Math.sin(e*Math.PI*1.2)*6,y:1.5+Math.sin(e*Math.PI*4)*1.6,z:i}}if(s.id==="panjim")return{x:Math.sin(e*Math.PI*1.6)*28+Math.sin(e*Math.PI*3.2)*8,y:2.4+Math.sin(e*Math.PI*3.4)*2.3+Math.sin(e*Math.PI*7.5)*.7,z:i};const o=Math.sin(e*Math.PI)*46+Math.sin(e*Math.PI*3)*10;return{x:Math.sin(e*Math.PI*3.4)*34+Math.sin(e*Math.PI*7)*8,y:18+o,z:i}}const _f=[{id:"patrao",name:"PATRAO",price:"₹599"},{id:"susegad",name:"SUSEGAD",price:"₹599"},{id:"pavlo",name:"PAACH MINTAN PAVLO",price:"₹599"},{id:"goemkar",name:"GOEMKAR",price:"₹599"}],xp=[{id:"black",name:"Black lid",locked:!1},{id:"white",name:"White lid",locked:!1},{id:"invite",name:"Invite gold",locked:!0}],yp=[{id:"scooter",name:"GA 01 Red Scooter",locked:!1},{id:"cruiser",name:"Cruiser Bike",locked:!0},{id:"mtb",name:"Downhill MTB",locked:!0}],Mp={morjim:{q:"Morjim beach is a nesting shore for which animal, called kasav in Konkani?",options:["Olive ridley turtle","King cobra","Indian bison"],answer:0,sponsor:"Cafe Tato"},mapusa:{q:"Mapusa's Friday market sits in which taluka?",options:["Bardez","Canacona","Sanguem"],answer:0,sponsor:"Healthkey Lab"},baga:{q:"Baga beach lies just north of which neighbouring beach town?",options:["Calangute","Palolem","Agonda"],answer:0,sponsor:"Crown Medical"},panjim:{q:"Which river meets the Arabian Sea beside Panjim?",options:["Mandovi","Zuari","Chapora"],answer:0,sponsor:"Cafe Tato"},valpoi:{q:"Valpoi is the main town of which Goa taluka in the Western Ghats?",options:["Sattari","Mormugao","Tiswadi"],answer:0,sponsor:"Healthkey Lab"}},Sp=[{q:"What does susegad describe?",options:["A relaxed Goan pace","A fishing net","A temple drum"],answer:0},{q:"GA 01 is the RTO code for which city?",options:["Panaji","Margao","Vasco"],answer:0},{q:"The Zuari is one of Goa's two main...",options:["Rivers","Forts","Islands"],answer:0},{q:"Fontainhas is the Latin Quarter of which city?",options:["Panjim","Margao","Mapusa"],answer:0},{q:"Dudhsagar Falls stands on which river?",options:["Mandovi","Sal","Talpona"],answer:0},{q:"Bodgeshwar temple is a landmark of which town?",options:["Mapusa","Colva","Ponda"],answer:0}];function fc(s){return Mp[s]||Sp[0]}const gf=60,Oo=148,wp=3,bp=90,Ph=520,Tp=30,Ep=150,Ap=10,Cp=160*gf,Pp={cow:{half:280,depth:2e3,fatal:!0},bus:{half:380,depth:6200,fatal:!0,pace:42},taxi:{half:240,depth:2200,fatal:!0,pace:68},hatch:{half:230,depth:2e3,fatal:!0,pace:74},jeep:{half:250,depth:2300,fatal:!0,pace:62},delivery:{half:200,depth:1600,fatal:!0,pace:58},barrier:{half:260,depth:1400,fatal:!0,jumpable:!0},pothole:{half:240,depth:1200,fatal:!1,jumpable:!0},breaker:{half:280,depth:1e3,fatal:!1,jumpable:!0},boost:{half:260,depth:1600,fatal:!1},ramp:{half:300,depth:2200,fatal:!1,jumpable:!0},rival:{half:190,depth:1700,fatal:!0,pace:250},coin:{half:220,depth:900,fatal:!1},puddle:{half:260,depth:1400,fatal:!1,jumpable:!0}};function Rp(s){return Math.round(s*.216)}function Lp(s){let t=s+1831565813>>>0,e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,[t,(e^e>>>14)>>>0]}function hn(s,t,e,i){const o=Pp[t];return{id:s,kind:t,z:e,lane:i,half:o.half,depth:o.depth,fatal:!!o.fatal,jumpable:!!o.jumpable,pace:o.pace||0,passed:!1,taken:!1}}function Ip(s,t){return Math.abs(s.lane*1e3-t*1e3)<s.half+Oo}function Dp(s,t){const e=s.depth>>1;return t>=s.z-e-200&&t<=s.z+e+200}function vf(s,t,e){for(const i of s)if(!(!i.fatal||i.jumpable)&&Dp(i,t)&&Ip(i,e))return!0;return!1}function Rh(s,t){let e=[!1,!0,!1];for(let i=0;i<=t;i+=700){const o=[-1,0,1].map(l=>!vf(s,i,l)),a=[!1,!1,!1];for(let l=0;l<3;l++)e[l]&&(o[l]&&(a[l]=!0),l>0&&o[l-1]&&(a[l-1]=!0),l<2&&o[l+1]&&(a[l+1]=!0));if(e=a,!e[0]&&!e[1]&&!e[2])return!1}return!0}function Up(s,t){const e=ls(s);let i=t>>>0||1;const o=d=>{const _=Lp(i);return i=_[0],_[1]%d},a=[];let l=1,c=18e3;const u=e.id==="morjim"?["cow","taxi","pothole","delivery","breaker"]:e.id==="baga"?["delivery","barrier","bus","taxi","pothole","hatch"]:e.id==="valpoi"?["cow","bus","pothole","jeep","cow"]:["bus","cow","taxi","pothole","breaker","barrier","hatch"],f=e.id==="morjim"?52e3:e.id==="valpoi"?46e3:5e4;for(;c<e.length-22e3;){const d=c>e.length*.75;c+=(d?Math.floor(f*.62):f)+o(d?4e3:7e3);const _=u[o(u.length)],g=[-1,0,1];o(2)&&g.reverse();let M=!1;for(const S of g){const x=hn(l,_,c,S);if(a.push(x),![-1,0,1].some(T=>!vf(a,c,T))||!Rh(a,e.length)){a.pop();continue}l+=1,M=!0;break}M&&_==="bus"&&(c+=2400)}a.some(d=>d.kind==="cow")||a.push(hn(l++,"cow",42e3,-1)),a.some(d=>d.kind==="bus")||a.push(hn(l++,"bus",78e3,1)),u.includes("pothole")&&!a.some(d=>d.kind==="pothole")&&a.push(hn(l++,"pothole",56e3,-1)),u.includes("barrier")&&!a.some(d=>d.kind==="barrier")&&a.push(hn(l++,"barrier",98e3,1));const m=[1,-1,0,1,-1,1,-1];for(let d=0;d<m.length;d++){const _=hn(l++,"rival",36e3+d*28e3,m[d]);_.pace=220+d%3*18,a.push(_)}for(let d=7e4;d<e.length-4e4;d+=16e4)a.push(hn(l++,"boost",d,d%32e4===7e4?0:1));for(let d=12e4;d<e.length-8e4;d+=28e4)a.push(hn(l++,"ramp",d,0));for(let d=48e3;d<e.length-3e4;d+=9e4)a.push(hn(l++,"coin",d,d%18e4===48e3?-1:1));return e.id==="morjim"&&(a.push(hn(l++,"cow",64e3,1)),a.push(hn(l++,"barrier",7e4,-1)),a.push(hn(l++,"pothole",76e3,0)),a.push(hn(l++,"puddle",88e3,0)),a.push(hn(l++,"puddle",156e3,-1)),a.push(hn(l++,"boost",Math.floor(e.length*.22),0))),e.id==="panjim"&&(a.push(hn(l++,"taxi",102e3,-1)),a.push(hn(l++,"delivery",148e3,1))),a.sort((d,_)=>d.z-_.z||d.lane-_.lane),Rh(a,e.length)?a:a.filter(d=>d.jumpable||d.lane!==0)}function ta(s,t,e){const i=ls(s),o=t>>>0||1;return{circuitId:i.id,seed:o,frame:0,z:0,speed:i.speed,laneMilli:0,targetLane:0,score:0,hearts:wp,invuln:0,jumpY:0,jumpVel:0,jumpBuffer:0,jumpCount:0,boost:0,heat:1,patrao:0,draft:0,drafting:!1,honkCd:0,tuckHold:0,tucking:!1,tuckCharge:0,turbo:0,splash:0,finishFrame:0,sprintCalled:!1,place:8,state:"run",heldHonk:!1,heldTuck:!1,reason:"",length:i.length,obstacles:Up(i.id,o),pitstop:!1,pitstopAsked:!1,pitstopCorrect:!1,fx:[],heldLeft:!1,heldRight:!1,heldJump:!1}}function go(s){s.patrao>0||(s.heat=Math.min(5,(s.heat||1)+1),s.heat>=5&&(s.patrao=300,s.fx.push({k:"patrao",text:"PATRAO MODE"})))}function Np(s,t){return s.invuln>0?(t.passed=!0,!1):(s.hearts-=1,s.invuln=bp,t.passed=!0,s.fx.push({k:"bump",text:s.hearts===2?"ARRE!":"EASY GHE!"}),s.hearts<=0?(s.hearts=0,s.state="falya",s.reason="crash",s.fx.push({k:"crash",text:"FALYA YETAM"}),!0):!1)}function Op(s,t){if(s.state!=="run")return s;const e=!!(t!=null&&t.left),i=!!(t!=null&&t.right),o=!!(t!=null&&t.jump),a=!!(t!=null&&t.honk),l=!!(t!=null&&t.tuck),c=e&&!s.heldLeft,u=i&&!s.heldRight,f=o&&!s.heldJump,m=a&&!s.heldHonk;s.heldLeft=e,s.heldRight=i,s.heldJump=o,s.heldHonk=a,s.heldTuck=l;const d=s.drafting&&(c&&!u||u&&!c);c&&!u?s.targetLane=Math.max(-1,s.targetLane-1):u&&!c&&(s.targetLane=Math.min(1,s.targetLane+1)),d&&(s.speed+=162,s.boost=Math.max(s.boost,48),s.draft=0,s.drafting=!1,s.score+=120,s.fx.push({k:"cutmar",text:"CUT-MAR! +35 KM/H"}),go(s));const _=s.targetLane*1e3,g=_-s.laneMilli;Math.abs(g)<=36?s.laneMilli=_:s.laneMilli+=Math.sign(g)*Math.min(Math.abs(g),Math.max(64,Math.round(Math.abs(g)*.28))),f?s.jumpBuffer=Ap:s.jumpBuffer>0&&(s.jumpBuffer-=1);const M=s.jumpY<=0&&s.jumpVel<=0;s.jumpBuffer>0&&M&&(s.jumpVel=Ph,s.jumpY=1,s.jumpBuffer=0,s.jumpCount+=1,s.fx.push({k:"jump",text:""})),(s.jumpY>0||s.jumpVel>0)&&(s.jumpY+=s.jumpVel,s.jumpVel-=Tp,s.jumpY<=0&&(s.jumpY=0,s.jumpVel=0));const S=s.jumpY>=Ep,x=ls(s.circuitId),v=s.z/x.length;let T=v<.3?90+v/.3*14:v<.75?115+(v-.3)/.45*17:145+(v-.75)/.25*10;s.patrao>0&&(T=Math.max(T,152));let b=Math.round(T/.216);if(s.boost>0&&(b+=36),s.turbo>0&&(b+=93),s.splash>0&&(b-=70),s.speed<b?s.speed+=8:s.speed>b&&(s.speed-=6),s.patrao<=0&&s.turbo<=0&&s.speed>725&&(s.speed=725),s.speed>760&&(s.speed=760),s.boost>0&&(s.boost-=1),s.turbo>0&&(s.turbo-=1),s.splash>0&&(s.splash-=1),s.honkCd>0&&(s.honkCd-=1),s.patrao>0&&(s.patrao-=1,s.patrao===0&&(s.heat=1)),v>=.75&&!s.sprintCalled&&(s.sprintCalled=!0,s.fx.push({k:"sprint",text:"FINAL SPRINT!"})),l?(s.tuckHold+=1,s.tuckHold>=11&&(s.tucking=!0,s.tuckCharge+=1)):(s.tucking&&s.tuckCharge>=42&&(s.turbo=108,s.score+=60,s.fx.push({k:"turbo",text:"TURBO EXIT!"}),go(s)),s.tuckHold=0,s.tucking=!1,s.tuckCharge=0),m&&s.honkCd<=0){s.honkCd=240,s.fx.push({k:"honk",text:"PIP-PIP!"});for(const I of s.obstacles){if(I.kind!=="cow"&&I.kind!=="delivery"||I.passed||I.cleared)continue;const q=I.z-s.z;q<400||q>28e3||Math.abs(s.laneMilli-I.lane*1e3)>700||(I.lane=I.lane>=0?-1:1,I.cleared=!0,I.pace=0,s.score+=75,s.fx.push({k:"clear",text:"CLEAR! +75"}),go(s))}}let w=!1;for(const I of s.obstacles){if(I.kind!=="taxi"&&I.kind!=="bus"&&I.kind!=="jeep"&&I.kind!=="hatch")continue;const q=I.z-s.z;q>1600&&q<9800&&Math.abs(s.laneMilli-I.lane*1e3)<460&&(w=!0)}w?s.draft=Math.min(80,s.draft+1):d||(s.draft=0),s.drafting=s.draft>=33,s.z+=s.speed,s.score+=Math.floor(s.speed/40),s.invuln>0&&(s.invuln-=1);const B=Math.floor(x.length*.5),U=B+48e3;!s.pitstopAsked&&s.z>=B&&s.z<=U&&s.targetLane===1&&(s.pitstopAsked=!0,s.pitstop=!0,s.fx.push({k:"pitstop",text:"PITSTOP"}));for(const I of s.obstacles)I.pace&&!I.passed&&(I.z+=I.pace);const N=s.z+1400,F=s.z+80;let P=!1;for(const I of s.obstacles){const q=I.depth>>1;if(F>I.z+q){I.passed=!0;continue}if(N<I.z-q||I.passed)continue;const K=Math.abs(s.laneMilli-I.lane*1e3),Z=s.patrao>0&&I.kind==="coin"?900:0;if(K>=I.half+Oo+Z){!I.taken&&K<I.half+Oo+260&&I.kind!=="boost"&&I.kind!=="ramp"&&I.kind!=="coin"&&(I.taken=!0,s.boost=Math.max(s.boost,36),s.score+=50,s.fx.push({k:"near",text:"NEAR MISS! +50"}),go(s));continue}if(I.kind==="ramp"&&M){s.jumpVel=Ph,s.jumpY=1,s.jumpCount+=1,I.passed=!0,s.score+=140,s.fx.push({k:"ramp",text:"RAMP"});continue}if(I.kind==="boost"&&!I.taken){I.taken=!0,I.passed=!0,s.boost=90,s.score+=80,s.fx.push({k:"boost",text:"BOOST"});continue}if(I.kind==="coin"&&!I.taken){I.taken=!0,I.passed=!0,s.score+=40,s.fx.push({k:"coin",text:"PICKUP"});continue}if(S&&I.jumpable){I.passed=!0,s.score+=80,(I.kind==="pothole"||I.kind==="puddle")&&go(s);continue}if(s.patrao>0&&I.kind==="barrier"){I.passed=!0,s.score+=150,s.fx.push({k:"smash",text:"SMASH! +150"});continue}if(I.fatal){if(P=Np(s,I),P)break}else I.taken||(I.taken=!0,I.kind==="puddle"||I.kind==="pothole"?(s.splash=48,s.fx.push({k:"splash",text:"SPLASH"})):(s.score=Math.max(0,s.score-20),s.fx.push({k:"rattle",text:""})))}let A=0;for(const I of s.obstacles)I.kind==="rival"&&I.z>s.z+600&&(A+=1);return s.place=1+A,s.state==="run"&&s.z>=x.length&&(s.state="pavlo",s.reason="clear",s.score+=2500,s.finishFrame=s.frame+1,s.fx.push({k:"pavlo",text:"PAVLO!"})),s.score<0&&(s.score=0),s.frame+=1,s.state==="run"&&s.frame>=Cp&&(s.state="falya",s.reason="late"),s}function Fp(s,t){if(!s.pitstopAsked||s.pitstopCorrect)return!1;const e=fc(s.circuitId);return t===e.answer?(s.pitstopCorrect=!0,s.score+=1500,!0):!1}function xf(s){return{score:s.score|0,finishMs:Math.round((s.finishFrame||s.frame)*1e3/gf),distance:s.z|0,finishState:s.state==="pavlo"?"PAVLO":"FALYA",reason:s.reason||"",hearts:s.hearts|0,jumpCount:s.jumpCount|0,pitstopCorrect:!!s.pitstopCorrect,circuitId:s.circuitId}}function zp(s){return(s.left?1:0)|(s.right?2:0)|(s.jump?4:0)|(s.honk?8:0)|(s.tuck?16:0)}function Lh(s,t){for(const e of s.obstacles){if(!e.fatal||e.passed||Math.abs(t*1e3-e.lane*1e3)>=e.half+Oo)continue;const i=e.z-(e.depth>>1);if(!(e.z+(e.depth>>1)<s.z)&&i-s.z<16e3)return!0}return!1}function ea(){let s=!1,t=!1;return e=>{let i=e.targetLane;if(Lh(e,i)){for(const c of[-1,0,1])if(!Lh(e,c)){i=c;break}}let o=!1,a=!1;s||(i<e.targetLane?o=!0:i>e.targetLane&&(a=!0)),s=o||a;let l=!1;if(!t)for(const c of e.obstacles){if(!c.jumpable||c.passed||c.taken||Math.abs(e.laneMilli-c.lane*1e3)>=c.half+Oo)continue;const u=c.z-(c.depth>>1)-(e.z+1400);u>-200&&u<Math.max(2600,e.speed*9)&&(l=!0)}return t=l,{left:o,right:a,jump:l}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dc="170",Bp=0,Ih=1,kp=2,yf=1,Mf=2,Mi=3,ki=0,gn=1,ye=2,wi=0,ks=1,_l=2,Dh=3,Uh=4,Hp=5,is=100,Gp=101,Vp=102,Wp=103,Xp=104,Zp=200,qp=201,Yp=202,jp=203,gl=204,vl=205,Kp=206,Jp=207,$p=208,Qp=209,tm=210,em=211,nm=212,im=213,sm=214,xl=0,yl=1,Ml=2,Vs=3,Sl=4,wl=5,bl=6,Tl=7,pc=0,om=1,rm=2,Bi=0,am=1,lm=2,cm=3,Sf=4,hm=5,um=6,fm=7,wf=300,Ws=301,Xs=302,El=303,Al=304,na=306,Kn=1e3,ri=1001,Cl=1002,un=1003,dm=1004,ur=1005,ai=1006,Oa=1007,os=1008,Ei=1009,bf=1010,Tf=1011,Fo=1012,mc=1013,rs=1014,li=1015,bi=1016,_c=1017,gc=1018,Zs=1020,Ef=35902,Af=1021,Cf=1022,Yn=1023,Pf=1024,Rf=1025,Hs=1026,qs=1027,vc=1028,xc=1029,Lf=1030,yc=1031,Mc=1033,Hr=33776,Gr=33777,Vr=33778,Wr=33779,Pl=35840,Rl=35841,Ll=35842,Il=35843,Dl=36196,Ul=37492,Nl=37496,Ol=37808,Fl=37809,zl=37810,Bl=37811,kl=37812,Hl=37813,Gl=37814,Vl=37815,Wl=37816,Xl=37817,Zl=37818,ql=37819,Yl=37820,jl=37821,Xr=36492,Kl=36494,Jl=36495,If=36283,$l=36284,Ql=36285,tc=36286,pm=3200,mm=3201,ia=0,_m=1,Fi="",je="srgb",Ks="srgb-linear",sa="linear",Ue="srgb",xs=7680,Nh=519,gm=512,vm=513,xm=514,Df=515,ym=516,Mm=517,Sm=518,wm=519,Oh=35044,Fh="300 es",Si=2e3,Yr=2001;class Js{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const o=this._listeners[t];if(o!==void 0){const a=o.indexOf(e);a!==-1&&o.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const o=i.slice(0);for(let a=0,l=o.length;a<l;a++)o[a].call(this,t);t.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zh=1234567;const Ro=Math.PI/180,zo=180/Math.PI;function cs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[s&255]+pn[s>>8&255]+pn[s>>16&255]+pn[s>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function ln(s,t,e){return Math.max(t,Math.min(e,s))}function Sc(s,t){return(s%t+t)%t}function bm(s,t,e,i,o){return i+(s-t)*(o-i)/(e-t)}function Tm(s,t,e){return s!==t?(e-s)/(t-s):0}function Lo(s,t,e){return(1-e)*s+e*t}function Em(s,t,e,i){return Lo(s,t,1-Math.exp(-e*i))}function Am(s,t=1){return t-Math.abs(Sc(s,t*2)-t)}function Cm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Pm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Rm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Lm(s,t){return s+Math.random()*(t-s)}function Im(s){return s*(.5-Math.random())}function Dm(s){s!==void 0&&(zh=s);let t=zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Um(s){return s*Ro}function Nm(s){return s*zo}function Om(s){return(s&s-1)===0&&s!==0}function Fm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function zm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Bm(s,t,e,i,o){const a=Math.cos,l=Math.sin,c=a(e/2),u=l(e/2),f=a((t+i)/2),m=l((t+i)/2),d=a((t-i)/2),_=l((t-i)/2),g=a((i-t)/2),M=l((i-t)/2);switch(o){case"XYX":s.set(c*m,u*d,u*_,c*f);break;case"YZY":s.set(u*_,c*m,u*d,c*f);break;case"ZXZ":s.set(u*d,u*_,c*m,c*f);break;case"XZX":s.set(c*m,u*M,u*g,c*f);break;case"YXY":s.set(u*g,c*m,u*M,c*f);break;case"ZYZ":s.set(u*M,u*g,c*m,c*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Ns(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Mn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ys={DEG2RAD:Ro,RAD2DEG:zo,generateUUID:cs,clamp:ln,euclideanModulo:Sc,mapLinear:bm,inverseLerp:Tm,lerp:Lo,damp:Em,pingpong:Am,smoothstep:Cm,smootherstep:Pm,randInt:Rm,randFloat:Lm,randFloatSpread:Im,seededRandom:Dm,degToRad:Um,radToDeg:Nm,isPowerOfTwo:Om,ceilPowerOfTwo:Fm,floorPowerOfTwo:zm,setQuaternionFromProperEuler:Bm,normalize:Mn,denormalize:Ns};class St{constructor(t=0,e=0){St.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6],this.y=o[1]*e+o[4]*i+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),o=Math.sin(e),a=this.x-t.x,l=this.y-t.y;return this.x=a*i-l*o+t.x,this.y=a*o+l*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ce{constructor(t,e,i,o,a,l,c,u,f){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,o,a,l,c,u,f)}set(t,e,i,o,a,l,c,u,f){const m=this.elements;return m[0]=t,m[1]=o,m[2]=c,m[3]=e,m[4]=a,m[5]=u,m[6]=i,m[7]=l,m[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,a=this.elements,l=i[0],c=i[3],u=i[6],f=i[1],m=i[4],d=i[7],_=i[2],g=i[5],M=i[8],S=o[0],x=o[3],v=o[6],T=o[1],b=o[4],w=o[7],B=o[2],U=o[5],N=o[8];return a[0]=l*S+c*T+u*B,a[3]=l*x+c*b+u*U,a[6]=l*v+c*w+u*N,a[1]=f*S+m*T+d*B,a[4]=f*x+m*b+d*U,a[7]=f*v+m*w+d*N,a[2]=_*S+g*T+M*B,a[5]=_*x+g*b+M*U,a[8]=_*v+g*w+M*N,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],o=t[2],a=t[3],l=t[4],c=t[5],u=t[6],f=t[7],m=t[8];return e*l*m-e*c*f-i*a*m+i*c*u+o*a*f-o*l*u}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],a=t[3],l=t[4],c=t[5],u=t[6],f=t[7],m=t[8],d=m*l-c*f,_=c*u-m*a,g=f*a-l*u,M=e*d+i*_+o*g;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/M;return t[0]=d*S,t[1]=(o*f-m*i)*S,t[2]=(c*i-o*l)*S,t[3]=_*S,t[4]=(m*e-o*u)*S,t[5]=(o*a-c*e)*S,t[6]=g*S,t[7]=(i*u-f*e)*S,t[8]=(l*e-i*a)*S,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,o,a,l,c){const u=Math.cos(a),f=Math.sin(a);return this.set(i*u,i*f,-i*(u*l+f*c)+l+t,-o*f,o*u,-o*(-f*l+u*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(Fa.makeScale(t,e)),this}rotate(t){return this.premultiply(Fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<9;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fa=new ce;function Uf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Bo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function km(){const s=Bo("canvas");return s.style.display="block",s}const Bh={};function To(s){s in Bh||(Bh[s]=!0,console.warn(s))}function Hm(s,t,e){return new Promise(function(i,o){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function Gm(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vm(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Me={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ue&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ue&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?sa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ti(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const kh=[.64,.33,.3,.6,.15,.06],Hh=[.2126,.7152,.0722],Gh=[.3127,.329],Vh=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Me.define({[Ks]:{primaries:kh,whitePoint:Gh,transfer:sa,toXYZ:Vh,fromXYZ:Wh,luminanceCoefficients:Hh,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:kh,whitePoint:Gh,transfer:Ue,toXYZ:Vh,fromXYZ:Wh,luminanceCoefficients:Hh,outputColorSpaceConfig:{drawingBufferColorSpace:je}}});let Ms;class Wm{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ms===void 0&&(Ms=Bo("canvas")),Ms.width=t.width,Ms.height=t.height;const i=Ms.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ms}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Bo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const o=i.getImageData(0,0,t.width,t.height),a=o.data;for(let l=0;l<a.length;l++)a[l]=Ti(a[l]/255)*255;return i.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ti(e[i]/255)*255):e[i]=Ti(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xm=0;class Nf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let l=0,c=o.length;l<c;l++)o[l].isDataTexture?a.push(za(o[l].image)):a.push(za(o[l]))}else a=za(o);i.url=a}return e||(t.images[this.uuid]=i),i}}function za(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wm.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zm=0;class fn extends Js{constructor(t=fn.DEFAULT_IMAGE,e=fn.DEFAULT_MAPPING,i=ri,o=ri,a=ai,l=os,c=Yn,u=Ei,f=fn.DEFAULT_ANISOTROPY,m=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=cs(),this.name="",this.source=new Nf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=a,this.minFilter=l,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=u,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kn:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kn:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=wf;fn.DEFAULT_ANISOTROPY=1;class Xe{constructor(t=0,e=0,i=0,o=1){Xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,o){return this.x=t,this.y=e,this.z=i,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,a=this.w,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*o+l[12]*a,this.y=l[1]*e+l[5]*i+l[9]*o+l[13]*a,this.z=l[2]*e+l[6]*i+l[10]*o+l[14]*a,this.w=l[3]*e+l[7]*i+l[11]*o+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,o,a;const u=t.elements,f=u[0],m=u[4],d=u[8],_=u[1],g=u[5],M=u[9],S=u[2],x=u[6],v=u[10];if(Math.abs(m-_)<.01&&Math.abs(d-S)<.01&&Math.abs(M-x)<.01){if(Math.abs(m+_)<.1&&Math.abs(d+S)<.1&&Math.abs(M+x)<.1&&Math.abs(f+g+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(f+1)/2,w=(g+1)/2,B=(v+1)/2,U=(m+_)/4,N=(d+S)/4,F=(M+x)/4;return b>w&&b>B?b<.01?(i=0,o=.707106781,a=.707106781):(i=Math.sqrt(b),o=U/i,a=N/i):w>B?w<.01?(i=.707106781,o=0,a=.707106781):(o=Math.sqrt(w),i=U/o,a=F/o):B<.01?(i=.707106781,o=.707106781,a=0):(a=Math.sqrt(B),i=N/a,o=F/a),this.set(i,o,a,e),this}let T=Math.sqrt((x-M)*(x-M)+(d-S)*(d-S)+(_-m)*(_-m));return Math.abs(T)<.001&&(T=1),this.x=(x-M)/T,this.y=(d-S)/T,this.z=(_-m)/T,this.w=Math.acos((f+g+v-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qm extends Js{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e);const o={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new fn(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const l=i.count;for(let c=0;c<l;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,o=t.textures.length;i<o;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Nf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends qm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Of extends fn{constructor(t=null,e=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=un,this.minFilter=un,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ym extends fn{constructor(t=null,e=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=un,this.minFilter=un,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zo{constructor(t=0,e=0,i=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=o}static slerpFlat(t,e,i,o,a,l,c){let u=i[o+0],f=i[o+1],m=i[o+2],d=i[o+3];const _=a[l+0],g=a[l+1],M=a[l+2],S=a[l+3];if(c===0){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=d;return}if(c===1){t[e+0]=_,t[e+1]=g,t[e+2]=M,t[e+3]=S;return}if(d!==S||u!==_||f!==g||m!==M){let x=1-c;const v=u*_+f*g+m*M+d*S,T=v>=0?1:-1,b=1-v*v;if(b>Number.EPSILON){const B=Math.sqrt(b),U=Math.atan2(B,v*T);x=Math.sin(x*U)/B,c=Math.sin(c*U)/B}const w=c*T;if(u=u*x+_*w,f=f*x+g*w,m=m*x+M*w,d=d*x+S*w,x===1-c){const B=1/Math.sqrt(u*u+f*f+m*m+d*d);u*=B,f*=B,m*=B,d*=B}}t[e]=u,t[e+1]=f,t[e+2]=m,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,o,a,l){const c=i[o],u=i[o+1],f=i[o+2],m=i[o+3],d=a[l],_=a[l+1],g=a[l+2],M=a[l+3];return t[e]=c*M+m*d+u*g-f*_,t[e+1]=u*M+m*_+f*d-c*g,t[e+2]=f*M+m*g+c*_-u*d,t[e+3]=m*M-c*d-u*_-f*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,o){return this._x=t,this._y=e,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,o=t._y,a=t._z,l=t._order,c=Math.cos,u=Math.sin,f=c(i/2),m=c(o/2),d=c(a/2),_=u(i/2),g=u(o/2),M=u(a/2);switch(l){case"XYZ":this._x=_*m*d+f*g*M,this._y=f*g*d-_*m*M,this._z=f*m*M+_*g*d,this._w=f*m*d-_*g*M;break;case"YXZ":this._x=_*m*d+f*g*M,this._y=f*g*d-_*m*M,this._z=f*m*M-_*g*d,this._w=f*m*d+_*g*M;break;case"ZXY":this._x=_*m*d-f*g*M,this._y=f*g*d+_*m*M,this._z=f*m*M+_*g*d,this._w=f*m*d-_*g*M;break;case"ZYX":this._x=_*m*d-f*g*M,this._y=f*g*d+_*m*M,this._z=f*m*M-_*g*d,this._w=f*m*d+_*g*M;break;case"YZX":this._x=_*m*d+f*g*M,this._y=f*g*d+_*m*M,this._z=f*m*M-_*g*d,this._w=f*m*d-_*g*M;break;case"XZY":this._x=_*m*d-f*g*M,this._y=f*g*d-_*m*M,this._z=f*m*M+_*g*d,this._w=f*m*d+_*g*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,o=Math.sin(i);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],o=e[4],a=e[8],l=e[1],c=e[5],u=e[9],f=e[2],m=e[6],d=e[10],_=i+c+d;if(_>0){const g=.5/Math.sqrt(_+1);this._w=.25/g,this._x=(m-u)*g,this._y=(a-f)*g,this._z=(l-o)*g}else if(i>c&&i>d){const g=2*Math.sqrt(1+i-c-d);this._w=(m-u)/g,this._x=.25*g,this._y=(o+l)/g,this._z=(a+f)/g}else if(c>d){const g=2*Math.sqrt(1+c-i-d);this._w=(a-f)/g,this._x=(o+l)/g,this._y=.25*g,this._z=(u+m)/g}else{const g=2*Math.sqrt(1+d-i-c);this._w=(l-o)/g,this._x=(a+f)/g,this._y=(u+m)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const o=Math.min(1,e/i);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,o=t._y,a=t._z,l=t._w,c=e._x,u=e._y,f=e._z,m=e._w;return this._x=i*m+l*c+o*f-a*u,this._y=o*m+l*u+a*c-i*f,this._z=a*m+l*f+i*u-o*c,this._w=l*m-i*c-o*u-a*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,o=this._y,a=this._z,l=this._w;let c=l*t._w+i*t._x+o*t._y+a*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=l,this._x=i,this._y=o,this._z=a,this;const u=1-c*c;if(u<=Number.EPSILON){const g=1-e;return this._w=g*l+e*this._w,this._x=g*i+e*this._x,this._y=g*o+e*this._y,this._z=g*a+e*this._z,this.normalize(),this}const f=Math.sqrt(u),m=Math.atan2(f,c),d=Math.sin((1-e)*m)/f,_=Math.sin(e*m)/f;return this._w=l*d+this._w*_,this._x=i*d+this._x*_,this._y=o*d+this._y*_,this._z=a*d+this._z*_,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,i=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,o=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*o,this.y=a[1]*e+a[4]*i+a[7]*o,this.z=a[2]*e+a[5]*i+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,a=t.elements,l=1/(a[3]*e+a[7]*i+a[11]*o+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*o+a[12])*l,this.y=(a[1]*e+a[5]*i+a[9]*o+a[13])*l,this.z=(a[2]*e+a[6]*i+a[10]*o+a[14])*l,this}applyQuaternion(t){const e=this.x,i=this.y,o=this.z,a=t.x,l=t.y,c=t.z,u=t.w,f=2*(l*o-c*i),m=2*(c*e-a*o),d=2*(a*i-l*e);return this.x=e+u*f+l*d-c*m,this.y=i+u*m+c*f-a*d,this.z=o+u*d+a*m-l*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,o=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*o,this.y=a[1]*e+a[5]*i+a[9]*o,this.z=a[2]*e+a[6]*i+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,o=t.y,a=t.z,l=e.x,c=e.y,u=e.z;return this.x=o*u-a*c,this.y=a*l-i*u,this.z=i*c-o*l,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ba.copy(this).projectOnVector(t),this.sub(Ba)}reflect(t){return this.sub(Ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,o=this.z-t.z;return e*e+i*i+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const o=Math.sin(e)*t;return this.x=o*Math.sin(i),this.y=Math.cos(e)*t,this.z=o*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ba=new k,Xh=new Zo;class hs{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,c=a.count;l<c;l++)t.isMesh===!0?t.getVertexPosition(l,Wn):Wn.fromBufferAttribute(a,l),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fr.copy(i.boundingBox)),fr.applyMatrix4(t.matrixWorld),this.union(fr)}const o=t.children;for(let a=0,l=o.length;a<l;a++)this.expandByObject(o[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),dr.subVectors(this.max,vo),Ss.subVectors(t.a,vo),ws.subVectors(t.b,vo),bs.subVectors(t.c,vo),Ri.subVectors(ws,Ss),Li.subVectors(bs,ws),Yi.subVectors(Ss,bs);let e=[0,-Ri.z,Ri.y,0,-Li.z,Li.y,0,-Yi.z,Yi.y,Ri.z,0,-Ri.x,Li.z,0,-Li.x,Yi.z,0,-Yi.x,-Ri.y,Ri.x,0,-Li.y,Li.x,0,-Yi.y,Yi.x,0];return!ka(e,Ss,ws,bs,dr)||(e=[1,0,0,0,1,0,0,0,1],!ka(e,Ss,ws,bs,dr))?!1:(pr.crossVectors(Ri,Li),e=[pr.x,pr.y,pr.z],ka(e,Ss,ws,bs,dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const mi=[new k,new k,new k,new k,new k,new k,new k,new k],Wn=new k,fr=new hs,Ss=new k,ws=new k,bs=new k,Ri=new k,Li=new k,Yi=new k,vo=new k,dr=new k,pr=new k,ji=new k;function ka(s,t,e,i,o){for(let a=0,l=s.length-3;a<=l;a+=3){ji.fromArray(s,a);const c=o.x*Math.abs(ji.x)+o.y*Math.abs(ji.y)+o.z*Math.abs(ji.z),u=t.dot(ji),f=e.dot(ji),m=i.dot(ji);if(Math.max(-Math.max(u,f,m),Math.min(u,f,m))>c)return!1}return!0}const jm=new hs,xo=new k,Ha=new k;class $s{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):jm.setFromPoints(t).getCenter(i);let o=0;for(let a=0,l=t.length;a<l;a++)o=Math.max(o,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);const e=xo.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),o=(i-this.radius)*.5;this.center.addScaledVector(xo,o/i),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(Ha)),this.expandByPoint(xo.copy(t.center).sub(Ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _i=new k,Ga=new k,mr=new k,Ii=new k,Va=new k,_r=new k,Wa=new k;class Ff{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,i,o){Ga.copy(t).add(e).multiplyScalar(.5),mr.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(Ga);const a=t.distanceTo(e)*.5,l=-this.direction.dot(mr),c=Ii.dot(this.direction),u=-Ii.dot(mr),f=Ii.lengthSq(),m=Math.abs(1-l*l);let d,_,g,M;if(m>0)if(d=l*u-c,_=l*c-u,M=a*m,d>=0)if(_>=-M)if(_<=M){const S=1/m;d*=S,_*=S,g=d*(d+l*_+2*c)+_*(l*d+_+2*u)+f}else _=a,d=Math.max(0,-(l*_+c)),g=-d*d+_*(_+2*u)+f;else _=-a,d=Math.max(0,-(l*_+c)),g=-d*d+_*(_+2*u)+f;else _<=-M?(d=Math.max(0,-(-l*a+c)),_=d>0?-a:Math.min(Math.max(-a,-u),a),g=-d*d+_*(_+2*u)+f):_<=M?(d=0,_=Math.min(Math.max(-a,-u),a),g=_*(_+2*u)+f):(d=Math.max(0,-(l*a+c)),_=d>0?a:Math.min(Math.max(-a,-u),a),g=-d*d+_*(_+2*u)+f);else _=l>0?-a:a,d=Math.max(0,-(l*_+c)),g=-d*d+_*(_+2*u)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,d),o&&o.copy(Ga).addScaledVector(mr,_),g}intersectSphere(t,e){_i.subVectors(t.center,this.origin);const i=_i.dot(this.direction),o=_i.dot(_i)-i*i,a=t.radius*t.radius;if(o>a)return null;const l=Math.sqrt(a-o),c=i-l,u=i+l;return u<0?null:c<0?this.at(u,e):this.at(c,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,o,a,l,c,u;const f=1/this.direction.x,m=1/this.direction.y,d=1/this.direction.z,_=this.origin;return f>=0?(i=(t.min.x-_.x)*f,o=(t.max.x-_.x)*f):(i=(t.max.x-_.x)*f,o=(t.min.x-_.x)*f),m>=0?(a=(t.min.y-_.y)*m,l=(t.max.y-_.y)*m):(a=(t.max.y-_.y)*m,l=(t.min.y-_.y)*m),i>l||a>o||((a>i||isNaN(i))&&(i=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(t.min.z-_.z)*d,u=(t.max.z-_.z)*d):(c=(t.max.z-_.z)*d,u=(t.min.z-_.z)*d),i>u||c>o)||((c>i||i!==i)&&(i=c),(u<o||o!==o)&&(o=u),o<0)?null:this.at(i>=0?i:o,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,i,o,a){Va.subVectors(e,t),_r.subVectors(i,t),Wa.crossVectors(Va,_r);let l=this.direction.dot(Wa),c;if(l>0){if(o)return null;c=1}else if(l<0)c=-1,l=-l;else return null;Ii.subVectors(this.origin,t);const u=c*this.direction.dot(_r.crossVectors(Ii,_r));if(u<0)return null;const f=c*this.direction.dot(Va.cross(Ii));if(f<0||u+f>l)return null;const m=-c*Ii.dot(Wa);return m<0?null:this.at(m/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Oe{constructor(t,e,i,o,a,l,c,u,f,m,d,_,g,M,S,x){Oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,o,a,l,c,u,f,m,d,_,g,M,S,x)}set(t,e,i,o,a,l,c,u,f,m,d,_,g,M,S,x){const v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=o,v[1]=a,v[5]=l,v[9]=c,v[13]=u,v[2]=f,v[6]=m,v[10]=d,v[14]=_,v[3]=g,v[7]=M,v[11]=S,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,o=1/Ts.setFromMatrixColumn(t,0).length(),a=1/Ts.setFromMatrixColumn(t,1).length(),l=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*o,e[1]=i[1]*o,e[2]=i[2]*o,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*l,e[9]=i[9]*l,e[10]=i[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,o=t.y,a=t.z,l=Math.cos(i),c=Math.sin(i),u=Math.cos(o),f=Math.sin(o),m=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const _=l*m,g=l*d,M=c*m,S=c*d;e[0]=u*m,e[4]=-u*d,e[8]=f,e[1]=g+M*f,e[5]=_-S*f,e[9]=-c*u,e[2]=S-_*f,e[6]=M+g*f,e[10]=l*u}else if(t.order==="YXZ"){const _=u*m,g=u*d,M=f*m,S=f*d;e[0]=_+S*c,e[4]=M*c-g,e[8]=l*f,e[1]=l*d,e[5]=l*m,e[9]=-c,e[2]=g*c-M,e[6]=S+_*c,e[10]=l*u}else if(t.order==="ZXY"){const _=u*m,g=u*d,M=f*m,S=f*d;e[0]=_-S*c,e[4]=-l*d,e[8]=M+g*c,e[1]=g+M*c,e[5]=l*m,e[9]=S-_*c,e[2]=-l*f,e[6]=c,e[10]=l*u}else if(t.order==="ZYX"){const _=l*m,g=l*d,M=c*m,S=c*d;e[0]=u*m,e[4]=M*f-g,e[8]=_*f+S,e[1]=u*d,e[5]=S*f+_,e[9]=g*f-M,e[2]=-f,e[6]=c*u,e[10]=l*u}else if(t.order==="YZX"){const _=l*u,g=l*f,M=c*u,S=c*f;e[0]=u*m,e[4]=S-_*d,e[8]=M*d+g,e[1]=d,e[5]=l*m,e[9]=-c*m,e[2]=-f*m,e[6]=g*d+M,e[10]=_-S*d}else if(t.order==="XZY"){const _=l*u,g=l*f,M=c*u,S=c*f;e[0]=u*m,e[4]=-d,e[8]=f*m,e[1]=_*d+S,e[5]=l*m,e[9]=g*d-M,e[2]=M*d-g,e[6]=c*m,e[10]=S*d+_}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Km,t,Jm)}lookAt(t,e,i){const o=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Di.crossVectors(i,In),Di.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Di.crossVectors(i,In)),Di.normalize(),gr.crossVectors(In,Di),o[0]=Di.x,o[4]=gr.x,o[8]=In.x,o[1]=Di.y,o[5]=gr.y,o[9]=In.y,o[2]=Di.z,o[6]=gr.z,o[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,a=this.elements,l=i[0],c=i[4],u=i[8],f=i[12],m=i[1],d=i[5],_=i[9],g=i[13],M=i[2],S=i[6],x=i[10],v=i[14],T=i[3],b=i[7],w=i[11],B=i[15],U=o[0],N=o[4],F=o[8],P=o[12],A=o[1],I=o[5],q=o[9],K=o[13],Z=o[2],nt=o[6],tt=o[10],ct=o[14],X=o[3],yt=o[7],rt=o[11],vt=o[15];return a[0]=l*U+c*A+u*Z+f*X,a[4]=l*N+c*I+u*nt+f*yt,a[8]=l*F+c*q+u*tt+f*rt,a[12]=l*P+c*K+u*ct+f*vt,a[1]=m*U+d*A+_*Z+g*X,a[5]=m*N+d*I+_*nt+g*yt,a[9]=m*F+d*q+_*tt+g*rt,a[13]=m*P+d*K+_*ct+g*vt,a[2]=M*U+S*A+x*Z+v*X,a[6]=M*N+S*I+x*nt+v*yt,a[10]=M*F+S*q+x*tt+v*rt,a[14]=M*P+S*K+x*ct+v*vt,a[3]=T*U+b*A+w*Z+B*X,a[7]=T*N+b*I+w*nt+B*yt,a[11]=T*F+b*q+w*tt+B*rt,a[15]=T*P+b*K+w*ct+B*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],o=t[8],a=t[12],l=t[1],c=t[5],u=t[9],f=t[13],m=t[2],d=t[6],_=t[10],g=t[14],M=t[3],S=t[7],x=t[11],v=t[15];return M*(+a*u*d-o*f*d-a*c*_+i*f*_+o*c*g-i*u*g)+S*(+e*u*g-e*f*_+a*l*_-o*l*g+o*f*m-a*u*m)+x*(+e*f*d-e*c*g-a*l*d+i*l*g+a*c*m-i*f*m)+v*(-o*c*m-e*u*d+e*c*_+o*l*d-i*l*_+i*u*m)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],a=t[3],l=t[4],c=t[5],u=t[6],f=t[7],m=t[8],d=t[9],_=t[10],g=t[11],M=t[12],S=t[13],x=t[14],v=t[15],T=d*x*f-S*_*f+S*u*g-c*x*g-d*u*v+c*_*v,b=M*_*f-m*x*f-M*u*g+l*x*g+m*u*v-l*_*v,w=m*S*f-M*d*f+M*c*g-l*S*g-m*c*v+l*d*v,B=M*d*u-m*S*u-M*c*_+l*S*_+m*c*x-l*d*x,U=e*T+i*b+o*w+a*B;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/U;return t[0]=T*N,t[1]=(S*_*a-d*x*a-S*o*g+i*x*g+d*o*v-i*_*v)*N,t[2]=(c*x*a-S*u*a+S*o*f-i*x*f-c*o*v+i*u*v)*N,t[3]=(d*u*a-c*_*a-d*o*f+i*_*f+c*o*g-i*u*g)*N,t[4]=b*N,t[5]=(m*x*a-M*_*a+M*o*g-e*x*g-m*o*v+e*_*v)*N,t[6]=(M*u*a-l*x*a-M*o*f+e*x*f+l*o*v-e*u*v)*N,t[7]=(l*_*a-m*u*a+m*o*f-e*_*f-l*o*g+e*u*g)*N,t[8]=w*N,t[9]=(M*d*a-m*S*a-M*i*g+e*S*g+m*i*v-e*d*v)*N,t[10]=(l*S*a-M*c*a+M*i*f-e*S*f-l*i*v+e*c*v)*N,t[11]=(m*c*a-l*d*a-m*i*f+e*d*f+l*i*g-e*c*g)*N,t[12]=B*N,t[13]=(m*S*o-M*d*o+M*i*_-e*S*_-m*i*x+e*d*x)*N,t[14]=(M*c*o-l*S*o-M*i*u+e*S*u+l*i*x-e*c*x)*N,t[15]=(l*d*o-m*c*o+m*i*u-e*d*u-l*i*_+e*c*_)*N,this}scale(t){const e=this.elements,i=t.x,o=t.y,a=t.z;return e[0]*=i,e[4]*=o,e[8]*=a,e[1]*=i,e[5]*=o,e[9]*=a,e[2]*=i,e[6]*=o,e[10]*=a,e[3]*=i,e[7]*=o,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,o))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),o=Math.sin(e),a=1-i,l=t.x,c=t.y,u=t.z,f=a*l,m=a*c;return this.set(f*l+i,f*c-o*u,f*u+o*c,0,f*c+o*u,m*c+i,m*u-o*l,0,f*u-o*c,m*u+o*l,a*u*u+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,o,a,l){return this.set(1,i,a,0,t,1,l,0,e,o,1,0,0,0,0,1),this}compose(t,e,i){const o=this.elements,a=e._x,l=e._y,c=e._z,u=e._w,f=a+a,m=l+l,d=c+c,_=a*f,g=a*m,M=a*d,S=l*m,x=l*d,v=c*d,T=u*f,b=u*m,w=u*d,B=i.x,U=i.y,N=i.z;return o[0]=(1-(S+v))*B,o[1]=(g+w)*B,o[2]=(M-b)*B,o[3]=0,o[4]=(g-w)*U,o[5]=(1-(_+v))*U,o[6]=(x+T)*U,o[7]=0,o[8]=(M+b)*N,o[9]=(x-T)*N,o[10]=(1-(_+S))*N,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,i){const o=this.elements;let a=Ts.set(o[0],o[1],o[2]).length();const l=Ts.set(o[4],o[5],o[6]).length(),c=Ts.set(o[8],o[9],o[10]).length();this.determinant()<0&&(a=-a),t.x=o[12],t.y=o[13],t.z=o[14],Xn.copy(this);const f=1/a,m=1/l,d=1/c;return Xn.elements[0]*=f,Xn.elements[1]*=f,Xn.elements[2]*=f,Xn.elements[4]*=m,Xn.elements[5]*=m,Xn.elements[6]*=m,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,e.setFromRotationMatrix(Xn),i.x=a,i.y=l,i.z=c,this}makePerspective(t,e,i,o,a,l,c=Si){const u=this.elements,f=2*a/(e-t),m=2*a/(i-o),d=(e+t)/(e-t),_=(i+o)/(i-o);let g,M;if(c===Si)g=-(l+a)/(l-a),M=-2*l*a/(l-a);else if(c===Yr)g=-l/(l-a),M=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return u[0]=f,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=m,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,o,a,l,c=Si){const u=this.elements,f=1/(e-t),m=1/(i-o),d=1/(l-a),_=(e+t)*f,g=(i+o)*m;let M,S;if(c===Si)M=(l+a)*d,S=-2*d;else if(c===Yr)M=a*d,S=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return u[0]=2*f,u[4]=0,u[8]=0,u[12]=-_,u[1]=0,u[5]=2*m,u[9]=0,u[13]=-g,u[2]=0,u[6]=0,u[10]=S,u[14]=-M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<16;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ts=new k,Xn=new Oe,Km=new k(0,0,0),Jm=new k(1,1,1),Di=new k,gr=new k,In=new k,Zh=new Oe,qh=new Zo;class Jn{constructor(t=0,e=0,i=0,o=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,o=this._order){return this._x=t,this._y=e,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const o=t.elements,a=o[0],l=o[4],c=o[8],u=o[1],f=o[5],m=o[9],d=o[2],_=o[6],g=o[10];switch(e){case"XYZ":this._y=Math.asin(ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-m,g),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(_,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(u,f)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ln(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-ln(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,g),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,f),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(_,f),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-m,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class zf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $m=0;const Yh=new k,Es=new Zo,gi=new Oe,vr=new k,yo=new k,Qm=new k,t_=new Zo,jh=new k(1,0,0),Kh=new k(0,1,0),Jh=new k(0,0,1),$h={type:"added"},e_={type:"removed"},As={type:"childadded",child:null},Xa={type:"childremoved",child:null};class $e extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new k,e=new Jn,i=new Zo,o=new k(1,1,1);function a(){i.setFromEuler(e,!1)}function l(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Oe},normalMatrix:{value:new ce}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?vr.copy(t):vr.set(t,e,i);const o=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(yo,vr,this.up):gi.lookAt(vr,yo,this.up),this.quaternion.setFromRotationMatrix(gi),o&&(gi.extractRotation(o.matrixWorld),Es.setFromRotationMatrix(gi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),As.child=t,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(e_),Xa.child=t,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,o=this.children.length;i<o;i++){const l=this.children[i].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,t,Qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,t_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function a(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(t.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const u=c.shapes;if(Array.isArray(u))for(let f=0,m=u.length;f<m;f++){const d=u[f];a(t.shapes,d)}else a(t.shapes,u)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let u=0,f=this.material.length;u<f;u++)c.push(a(t.materials,this.material[u]));o.material=c}else o.material=a(t.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){const u=this.animations[c];o.animations.push(a(t.animations,u))}}if(e){const c=l(t.geometries),u=l(t.materials),f=l(t.textures),m=l(t.images),d=l(t.shapes),_=l(t.skeletons),g=l(t.animations),M=l(t.nodes);c.length>0&&(i.geometries=c),u.length>0&&(i.materials=u),f.length>0&&(i.textures=f),m.length>0&&(i.images=m),d.length>0&&(i.shapes=d),_.length>0&&(i.skeletons=_),g.length>0&&(i.animations=g),M.length>0&&(i.nodes=M)}return i.object=o,i;function l(c){const u=[];for(const f in c){const m=c[f];delete m.metadata,u.push(m)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const o=t.children[i];this.add(o.clone())}return this}}$e.DEFAULT_UP=new k(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new k,vi=new k,Za=new k,xi=new k,Cs=new k,Ps=new k,Qh=new k,qa=new k,Ya=new k,ja=new k,Ka=new Xe,Ja=new Xe,$a=new Xe;class qn{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,o){o.subVectors(i,e),Zn.subVectors(t,e),o.cross(Zn);const a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(t,e,i,o,a){Zn.subVectors(o,e),vi.subVectors(i,e),Za.subVectors(t,e);const l=Zn.dot(Zn),c=Zn.dot(vi),u=Zn.dot(Za),f=vi.dot(vi),m=vi.dot(Za),d=l*f-c*c;if(d===0)return a.set(0,0,0),null;const _=1/d,g=(f*u-c*m)*_,M=(l*m-c*u)*_;return a.set(1-g-M,M,g)}static containsPoint(t,e,i,o){return this.getBarycoord(t,e,i,o,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,i,o,a,l,c,u){return this.getBarycoord(t,e,i,o,xi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,xi.x),u.addScaledVector(l,xi.y),u.addScaledVector(c,xi.z),u)}static getInterpolatedAttribute(t,e,i,o,a,l){return Ka.setScalar(0),Ja.setScalar(0),$a.setScalar(0),Ka.fromBufferAttribute(t,e),Ja.fromBufferAttribute(t,i),$a.fromBufferAttribute(t,o),l.setScalar(0),l.addScaledVector(Ka,a.x),l.addScaledVector(Ja,a.y),l.addScaledVector($a,a.z),l}static isFrontFacing(t,e,i,o){return Zn.subVectors(i,e),vi.subVectors(t,e),Zn.cross(vi).dot(o)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,o){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,i,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Zn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,o,a){return qn.getInterpolation(t,this.a,this.b,this.c,e,i,o,a)}containsPoint(t){return qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,o=this.b,a=this.c;let l,c;Cs.subVectors(o,i),Ps.subVectors(a,i),qa.subVectors(t,i);const u=Cs.dot(qa),f=Ps.dot(qa);if(u<=0&&f<=0)return e.copy(i);Ya.subVectors(t,o);const m=Cs.dot(Ya),d=Ps.dot(Ya);if(m>=0&&d<=m)return e.copy(o);const _=u*d-m*f;if(_<=0&&u>=0&&m<=0)return l=u/(u-m),e.copy(i).addScaledVector(Cs,l);ja.subVectors(t,a);const g=Cs.dot(ja),M=Ps.dot(ja);if(M>=0&&g<=M)return e.copy(a);const S=g*f-u*M;if(S<=0&&f>=0&&M<=0)return c=f/(f-M),e.copy(i).addScaledVector(Ps,c);const x=m*M-g*d;if(x<=0&&d-m>=0&&g-M>=0)return Qh.subVectors(a,o),c=(d-m)/(d-m+(g-M)),e.copy(o).addScaledVector(Qh,c);const v=1/(x+S+_);return l=S*v,c=_*v,e.copy(i).addScaledVector(Cs,l).addScaledVector(Ps,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},xr={h:0,s:0,l:0};function Qa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class se{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,i,o=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.toWorkingColorSpace(this,o),this}setHSL(t,e,i,o=Me.workingColorSpace){if(t=Sc(t,1),e=ln(e,0,1),i=ln(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,l=2*i-a;this.r=Qa(l,a,t+1/3),this.g=Qa(l,a,t),this.b=Qa(l,a,t-1/3)}return Me.toWorkingColorSpace(this,o),this}setStyle(t,e=je){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const l=o[1],c=o[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=o[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const i=Bf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Me.fromWorkingColorSpace(mn.copy(this),t),Math.round(ln(mn.r*255,0,255))*65536+Math.round(ln(mn.g*255,0,255))*256+Math.round(ln(mn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(mn.copy(this),e);const i=mn.r,o=mn.g,a=mn.b,l=Math.max(i,o,a),c=Math.min(i,o,a);let u,f;const m=(c+l)/2;if(c===l)u=0,f=0;else{const d=l-c;switch(f=m<=.5?d/(l+c):d/(2-l-c),l){case i:u=(o-a)/d+(o<a?6:0);break;case o:u=(a-i)/d+2;break;case a:u=(i-o)/d+4;break}u/=6}return t.h=u,t.s=f,t.l=m,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=je){Me.fromWorkingColorSpace(mn.copy(this),t);const e=mn.r,i=mn.g,o=mn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(xr);const i=Lo(Ui.h,xr.h,e),o=Lo(Ui.s,xr.s,e),a=Lo(Ui.l,xr.l,e);return this.setHSL(i,o,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,o=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*o,this.g=a[1]*e+a[4]*i+a[7]*o,this.b=a[2]*e+a[5]*i+a[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new se;se.NAMES=Bf;let n_=0;class Hi extends Js{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=cs(),this.name="",this.blending=ks,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=vl,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gl&&(i.blendSrc=this.blendSrc),this.blendDst!==vl&&(i.blendDst=this.blendDst),this.blendEquation!==is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}if(e){const a=o(t.textures),l=o(t.images);a.length>0&&(i.textures=a),l.length>0&&(i.images=l)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const o=e.length;i=new Array(o);for(let a=0;a!==o;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bt extends Hi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ye=new k,yr=new St;class wn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Oh,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[t+o]=e.array[i+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)yr.fromBufferAttribute(this,e),yr.applyMatrix3(t),this.setXY(e,yr.x,yr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ns(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Mn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,o){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array),o=Mn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this}setXYZW(t,e,i,o,a){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array),o=Mn(o,this.array),a=Mn(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oh&&(t.usage=this.usage),t}}class kf extends wn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Hf extends wn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class de extends wn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let i_=0;const zn=new Oe,tl=new $e,Rs=new k,Dn=new hs,Mo=new hs,rn=new k;class He extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uf(t)?Hf:kf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new ce().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,i){return zn.makeTranslation(t,e,i),this.applyMatrix4(zn),this}scale(t,e,i){return zn.makeScale(t,e,i),this.applyMatrix4(zn),this}lookAt(t){return tl.lookAt(t),tl.updateMatrix(),this.applyMatrix4(tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let o=0,a=t.length;o<a;o++){const l=t[o];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new de(i,3))}else{for(let i=0,o=e.count;i<o;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,o=e.length;i<o;i++){const a=e[i];Dn.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let a=0,l=e.length;a<l;a++){const c=e[a];Mo.setFromBufferAttribute(c),this.morphTargetsRelative?(rn.addVectors(Dn.min,Mo.min),Dn.expandByPoint(rn),rn.addVectors(Dn.max,Mo.max),Dn.expandByPoint(rn)):(Dn.expandByPoint(Mo.min),Dn.expandByPoint(Mo.max))}Dn.getCenter(i);let o=0;for(let a=0,l=t.count;a<l;a++)rn.fromBufferAttribute(t,a),o=Math.max(o,i.distanceToSquared(rn));if(e)for(let a=0,l=e.length;a<l;a++){const c=e[a],u=this.morphTargetsRelative;for(let f=0,m=c.count;f<m;f++)rn.fromBufferAttribute(c,f),u&&(Rs.fromBufferAttribute(t,f),rn.add(Rs)),o=Math.max(o,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,o=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*i.count),4));const l=this.getAttribute("tangent"),c=[],u=[];for(let F=0;F<i.count;F++)c[F]=new k,u[F]=new k;const f=new k,m=new k,d=new k,_=new St,g=new St,M=new St,S=new k,x=new k;function v(F,P,A){f.fromBufferAttribute(i,F),m.fromBufferAttribute(i,P),d.fromBufferAttribute(i,A),_.fromBufferAttribute(a,F),g.fromBufferAttribute(a,P),M.fromBufferAttribute(a,A),m.sub(f),d.sub(f),g.sub(_),M.sub(_);const I=1/(g.x*M.y-M.x*g.y);isFinite(I)&&(S.copy(m).multiplyScalar(M.y).addScaledVector(d,-g.y).multiplyScalar(I),x.copy(d).multiplyScalar(g.x).addScaledVector(m,-M.x).multiplyScalar(I),c[F].add(S),c[P].add(S),c[A].add(S),u[F].add(x),u[P].add(x),u[A].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,P=T.length;F<P;++F){const A=T[F],I=A.start,q=A.count;for(let K=I,Z=I+q;K<Z;K+=3)v(t.getX(K+0),t.getX(K+1),t.getX(K+2))}const b=new k,w=new k,B=new k,U=new k;function N(F){B.fromBufferAttribute(o,F),U.copy(B);const P=c[F];b.copy(P),b.sub(B.multiplyScalar(B.dot(P))).normalize(),w.crossVectors(U,P);const I=w.dot(u[F])<0?-1:1;l.setXYZW(F,b.x,b.y,b.z,I)}for(let F=0,P=T.length;F<P;++F){const A=T[F],I=A.start,q=A.count;for(let K=I,Z=I+q;K<Z;K+=3)N(t.getX(K+0)),N(t.getX(K+1)),N(t.getX(K+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let _=0,g=i.count;_<g;_++)i.setXYZ(_,0,0,0);const o=new k,a=new k,l=new k,c=new k,u=new k,f=new k,m=new k,d=new k;if(t)for(let _=0,g=t.count;_<g;_+=3){const M=t.getX(_+0),S=t.getX(_+1),x=t.getX(_+2);o.fromBufferAttribute(e,M),a.fromBufferAttribute(e,S),l.fromBufferAttribute(e,x),m.subVectors(l,a),d.subVectors(o,a),m.cross(d),c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,x),c.add(m),u.add(m),f.add(m),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(S,u.x,u.y,u.z),i.setXYZ(x,f.x,f.y,f.z)}else for(let _=0,g=e.count;_<g;_+=3)o.fromBufferAttribute(e,_+0),a.fromBufferAttribute(e,_+1),l.fromBufferAttribute(e,_+2),m.subVectors(l,a),d.subVectors(o,a),m.cross(d),i.setXYZ(_+0,m.x,m.y,m.z),i.setXYZ(_+1,m.x,m.y,m.z),i.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(c,u){const f=c.array,m=c.itemSize,d=c.normalized,_=new f.constructor(u.length*m);let g=0,M=0;for(let S=0,x=u.length;S<x;S++){c.isInterleavedBufferAttribute?g=u[S]*c.data.stride+c.offset:g=u[S]*m;for(let v=0;v<m;v++)_[M++]=f[g++]}return new wn(_,m,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new He,i=this.index.array,o=this.attributes;for(const c in o){const u=o[c],f=t(u,i);e.setAttribute(c,f)}const a=this.morphAttributes;for(const c in a){const u=[],f=a[c];for(let m=0,d=f.length;m<d;m++){const _=f[m],g=t(_,i);u.push(g)}e.morphAttributes[c]=u}e.morphTargetsRelative=this.morphTargetsRelative;const l=this.groups;for(let c=0,u=l.length;c<u;c++){const f=l[c];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const f in u)u[f]!==void 0&&(t[f]=u[f]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const u in i){const f=i[u];t.data.attributes[u]=f.toJSON(t.data)}const o={};let a=!1;for(const u in this.morphAttributes){const f=this.morphAttributes[u],m=[];for(let d=0,_=f.length;d<_;d++){const g=f[d];m.push(g.toJSON(t.data))}m.length>0&&(o[u]=m,a=!0)}a&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));const c=this.boundingSphere;return c!==null&&(t.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const o=t.attributes;for(const f in o){const m=o[f];this.setAttribute(f,m.clone(e))}const a=t.morphAttributes;for(const f in a){const m=[],d=a[f];for(let _=0,g=d.length;_<g;_++)m.push(d[_].clone(e));this.morphAttributes[f]=m}this.morphTargetsRelative=t.morphTargetsRelative;const l=t.groups;for(let f=0,m=l.length;f<m;f++){const d=l[f];this.addGroup(d.start,d.count,d.materialIndex)}const c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());const u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tu=new Oe,Ki=new Ff,Mr=new $s,eu=new k,Sr=new k,wr=new k,br=new k,el=new k,Tr=new k,nu=new k,Er=new k;class O extends $e{constructor(t=new He,e=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){const c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(t,e){const i=this.geometry,o=i.attributes.position,a=i.morphAttributes.position,l=i.morphTargetsRelative;e.fromBufferAttribute(o,t);const c=this.morphTargetInfluences;if(a&&c){Tr.set(0,0,0);for(let u=0,f=a.length;u<f;u++){const m=c[u],d=a[u];m!==0&&(el.fromBufferAttribute(d,t),l?Tr.addScaledVector(el,m):Tr.addScaledVector(el.sub(e),m))}e.add(Tr)}return e}raycast(t,e){const i=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mr.copy(i.boundingSphere),Mr.applyMatrix4(a),Ki.copy(t.ray).recast(t.near),!(Mr.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Mr,eu)===null||Ki.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(a).invert(),Ki.copy(t.ray).applyMatrix4(tu),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,i){let o;const a=this.geometry,l=this.material,c=a.index,u=a.attributes.position,f=a.attributes.uv,m=a.attributes.uv1,d=a.attributes.normal,_=a.groups,g=a.drawRange;if(c!==null)if(Array.isArray(l))for(let M=0,S=_.length;M<S;M++){const x=_[M],v=l[x.materialIndex],T=Math.max(x.start,g.start),b=Math.min(c.count,Math.min(x.start+x.count,g.start+g.count));for(let w=T,B=b;w<B;w+=3){const U=c.getX(w),N=c.getX(w+1),F=c.getX(w+2);o=Ar(this,v,t,i,f,m,d,U,N,F),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=x.materialIndex,e.push(o))}}else{const M=Math.max(0,g.start),S=Math.min(c.count,g.start+g.count);for(let x=M,v=S;x<v;x+=3){const T=c.getX(x),b=c.getX(x+1),w=c.getX(x+2);o=Ar(this,l,t,i,f,m,d,T,b,w),o&&(o.faceIndex=Math.floor(x/3),e.push(o))}}else if(u!==void 0)if(Array.isArray(l))for(let M=0,S=_.length;M<S;M++){const x=_[M],v=l[x.materialIndex],T=Math.max(x.start,g.start),b=Math.min(u.count,Math.min(x.start+x.count,g.start+g.count));for(let w=T,B=b;w<B;w+=3){const U=w,N=w+1,F=w+2;o=Ar(this,v,t,i,f,m,d,U,N,F),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=x.materialIndex,e.push(o))}}else{const M=Math.max(0,g.start),S=Math.min(u.count,g.start+g.count);for(let x=M,v=S;x<v;x+=3){const T=x,b=x+1,w=x+2;o=Ar(this,l,t,i,f,m,d,T,b,w),o&&(o.faceIndex=Math.floor(x/3),e.push(o))}}}}function s_(s,t,e,i,o,a,l,c){let u;if(t.side===gn?u=i.intersectTriangle(l,a,o,!0,c):u=i.intersectTriangle(o,a,l,t.side===ki,c),u===null)return null;Er.copy(c),Er.applyMatrix4(s.matrixWorld);const f=e.ray.origin.distanceTo(Er);return f<e.near||f>e.far?null:{distance:f,point:Er.clone(),object:s}}function Ar(s,t,e,i,o,a,l,c,u,f){s.getVertexPosition(c,Sr),s.getVertexPosition(u,wr),s.getVertexPosition(f,br);const m=s_(s,t,e,i,Sr,wr,br,nu);if(m){const d=new k;qn.getBarycoord(nu,Sr,wr,br,d),o&&(m.uv=qn.getInterpolatedAttribute(o,c,u,f,d,new St)),a&&(m.uv1=qn.getInterpolatedAttribute(a,c,u,f,d,new St)),l&&(m.normal=qn.getInterpolatedAttribute(l,c,u,f,d,new k),m.normal.dot(i.direction)>0&&m.normal.multiplyScalar(-1));const _={a:c,b:u,c:f,normal:new k,materialIndex:0};qn.getNormal(Sr,wr,br,_.normal),m.face=_,m.barycoord=d}return m}class _t extends He{constructor(t=1,e=1,i=1,o=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:o,heightSegments:a,depthSegments:l};const c=this;o=Math.floor(o),a=Math.floor(a),l=Math.floor(l);const u=[],f=[],m=[],d=[];let _=0,g=0;M("z","y","x",-1,-1,i,e,t,l,a,0),M("z","y","x",1,-1,i,e,-t,l,a,1),M("x","z","y",1,1,t,i,e,o,l,2),M("x","z","y",1,-1,t,i,-e,o,l,3),M("x","y","z",1,-1,t,e,i,o,a,4),M("x","y","z",-1,-1,t,e,-i,o,a,5),this.setIndex(u),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(m,3)),this.setAttribute("uv",new de(d,2));function M(S,x,v,T,b,w,B,U,N,F,P){const A=w/N,I=B/F,q=w/2,K=B/2,Z=U/2,nt=N+1,tt=F+1;let ct=0,X=0;const yt=new k;for(let rt=0;rt<tt;rt++){const vt=rt*I-K;for(let Xt=0;Xt<nt;Xt++){const $t=Xt*A-q;yt[S]=$t*T,yt[x]=vt*b,yt[v]=Z,f.push(yt.x,yt.y,yt.z),yt[S]=0,yt[x]=0,yt[v]=U>0?1:-1,m.push(yt.x,yt.y,yt.z),d.push(Xt/N),d.push(1-rt/F),ct+=1}}for(let rt=0;rt<F;rt++)for(let vt=0;vt<N;vt++){const Xt=_+vt+nt*rt,$t=_+vt+nt*(rt+1),et=_+(vt+1)+nt*(rt+1),at=_+(vt+1)+nt*rt;u.push(Xt,$t,at),u.push($t,et,at),X+=6}c.addGroup(g,X,P),g+=X,_+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _t(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ys(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const o=s[e][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=o.clone():Array.isArray(o)?t[e][i]=o.slice():t[e][i]=o}}return t}function Sn(s){const t={};for(let e=0;e<s.length;e++){const i=Ys(s[e]);for(const o in i)t[o]=i[o]}return t}function o_(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Gf(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const jr={clone:Ys,merge:Sn};var r_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pn extends Hi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r_,this.fragmentShader=a_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=o_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const l=this.uniforms[o].value;l&&l.isTexture?e.uniforms[o]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[o]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[o]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[o]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[o]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[o]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[o]={type:"m4",value:l.toArray()}:e.uniforms[o]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Vf extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new k,iu=new St,su=new St;class Un extends Vf{constructor(t=50,e=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,iu,su),e.subVectors(su,iu)}setViewOffset(t,e,i,o,a,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ro*.5*this.fov)/this.zoom,i=2*e,o=this.aspect*i,a=-.5*o;const l=this.view;if(this.view!==null&&this.view.enabled){const u=l.fullWidth,f=l.fullHeight;a+=l.offsetX*o/u,e-=l.offsetY*i/f,o*=l.width/u,i*=l.height/f}const c=this.filmOffset;c!==0&&(a+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ls=-90,Is=1;class l_ extends $e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Un(Ls,Is,t,e);o.layers=this.layers,this.add(o);const a=new Un(Ls,Is,t,e);a.layers=this.layers,this.add(a);const l=new Un(Ls,Is,t,e);l.layers=this.layers,this.add(l);const c=new Un(Ls,Is,t,e);c.layers=this.layers,this.add(c);const u=new Un(Ls,Is,t,e);u.layers=this.layers,this.add(u);const f=new Un(Ls,Is,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,o,a,l,c,u]=e;for(const f of e)this.remove(f);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,l,c,u,f,m]=this.children,d=t.getRenderTarget(),_=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;const S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,o),t.render(e,a),t.setRenderTarget(i,1,o),t.render(e,l),t.setRenderTarget(i,2,o),t.render(e,c),t.setRenderTarget(i,3,o),t.render(e,u),t.setRenderTarget(i,4,o),t.render(e,f),i.texture.generateMipmaps=S,t.setRenderTarget(i,5,o),t.render(e,m),t.setRenderTarget(d,_,g),t.xr.enabled=M,i.texture.needsPMREMUpdate=!0}}class Wf extends fn{constructor(t,e,i,o,a,l,c,u,f,m){t=t!==void 0?t:[],e=e!==void 0?e:Ws,super(t,e,i,o,a,l,c,u,f,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class c_ extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},o=[i,i,i,i,i,i];this.texture=new Wf(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ai}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new _t(5,5,5),a=new Pn({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:wi});a.uniforms.tEquirect.value=e;const l=new O(o,a),c=e.minFilter;return e.minFilter===os&&(e.minFilter=ai),new l_(1,10,this).update(t,l),e.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,e,i,o){const a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,i,o);t.setRenderTarget(a)}}const nl=new k,h_=new k,u_=new ce;class es{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,o){return this.normal.set(t,e,i),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const o=nl.subVectors(i,e).cross(h_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(nl),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/o;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||u_.getNormalMatrix(t),o=this.coplanarPoint(nl).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new $s,Cr=new k;class wc{constructor(t=new es,e=new es,i=new es,o=new es,a=new es,l=new es){this.planes=[t,e,i,o,a,l]}set(t,e,i,o,a,l){const c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(o),c[4].copy(a),c[5].copy(l),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si){const i=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],u=o[3],f=o[4],m=o[5],d=o[6],_=o[7],g=o[8],M=o[9],S=o[10],x=o[11],v=o[12],T=o[13],b=o[14],w=o[15];if(i[0].setComponents(u-a,_-f,x-g,w-v).normalize(),i[1].setComponents(u+a,_+f,x+g,w+v).normalize(),i[2].setComponents(u+l,_+m,x+M,w+T).normalize(),i[3].setComponents(u-l,_-m,x-M,w-T).normalize(),i[4].setComponents(u-c,_-d,x-S,w-b).normalize(),e===Si)i[5].setComponents(u+c,_+d,x+S,w+b).normalize();else if(e===Yr)i[5].setComponents(c,d,S,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){const e=this.planes,i=t.center,o=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const o=e[i];if(Cr.x=o.normal.x>0?t.max.x:t.min.x,Cr.y=o.normal.y>0?t.max.y:t.min.y,Cr.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xf(){let s=null,t=!1,e=null,i=null;function o(a,l){e(a,l),i=s.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(o),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function f_(s){const t=new WeakMap;function e(c,u){const f=c.array,m=c.usage,d=f.byteLength,_=s.createBuffer();s.bindBuffer(u,_),s.bufferData(u,f,m),c.onUploadCallback();let g;if(f instanceof Float32Array)g=s.FLOAT;else if(f instanceof Uint16Array)c.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=s.SHORT;else if(f instanceof Uint32Array)g=s.UNSIGNED_INT;else if(f instanceof Int32Array)g=s.INT;else if(f instanceof Int8Array)g=s.BYTE;else if(f instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,u,f){const m=u.array,d=u.updateRanges;if(s.bindBuffer(f,c),d.length===0)s.bufferSubData(f,0,m);else{d.sort((g,M)=>g.start-M.start);let _=0;for(let g=1;g<d.length;g++){const M=d[_],S=d[g];S.start<=M.start+M.count+1?M.count=Math.max(M.count,S.start+S.count-M.start):(++_,d[_]=S)}d.length=_+1;for(let g=0,M=d.length;g<M;g++){const S=d[g];s.bufferSubData(f,S.start*m.BYTES_PER_ELEMENT,m,S.start,S.count)}u.clearUpdateRanges()}u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=t.get(c);u&&(s.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const m=t.get(c);(!m||m.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const f=t.get(c);if(f===void 0)t.set(c,e(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,u),f.version=c.version}}return{get:o,remove:a,update:l}}class we extends He{constructor(t=1,e=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:o};const a=t/2,l=e/2,c=Math.floor(i),u=Math.floor(o),f=c+1,m=u+1,d=t/c,_=e/u,g=[],M=[],S=[],x=[];for(let v=0;v<m;v++){const T=v*_-l;for(let b=0;b<f;b++){const w=b*d-a;M.push(w,-T,0),S.push(0,0,1),x.push(b/c),x.push(1-v/u)}}for(let v=0;v<u;v++)for(let T=0;T<c;T++){const b=T+f*v,w=T+f*(v+1),B=T+1+f*(v+1),U=T+1+f*v;g.push(b,w,U),g.push(w,B,U)}this.setIndex(g),this.setAttribute("position",new de(M,3)),this.setAttribute("normal",new de(S,3)),this.setAttribute("uv",new de(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.width,t.height,t.widthSegments,t.heightSegments)}}var d_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p_=`#ifdef USE_ALPHAHASH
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
#endif`,m_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,__=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x_=`#ifdef USE_AOMAP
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
#endif`,y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M_=`#ifdef USE_BATCHING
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
#endif`,S_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E_=`#ifdef USE_IRIDESCENCE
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
#endif`,A_=`#ifdef USE_BUMPMAP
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
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,O_=`#define PI 3.141592653589793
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
} // validated`,F_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z_=`vec3 transformedNormal = objectNormal;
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
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V_="gl_FragColor = linearToOutputTexel( gl_FragColor );",W_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j_=`#ifdef USE_ENVMAP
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
#endif`,K_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h0=`PhysicalMaterial material;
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
#endif`,u0=`struct PhysicalMaterial {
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
}`,f0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,yg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Rg=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Fg=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,Bg=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:d_,alphahash_pars_fragment:p_,alphamap_fragment:m_,alphamap_pars_fragment:__,alphatest_fragment:g_,alphatest_pars_fragment:v_,aomap_fragment:x_,aomap_pars_fragment:y_,batching_pars_vertex:M_,batching_vertex:S_,begin_vertex:w_,beginnormal_vertex:b_,bsdfs:T_,iridescence_fragment:E_,bumpmap_pars_fragment:A_,clipping_planes_fragment:C_,clipping_planes_pars_fragment:P_,clipping_planes_pars_vertex:R_,clipping_planes_vertex:L_,color_fragment:I_,color_pars_fragment:D_,color_pars_vertex:U_,color_vertex:N_,common:O_,cube_uv_reflection_fragment:F_,defaultnormal_vertex:z_,displacementmap_pars_vertex:B_,displacementmap_vertex:k_,emissivemap_fragment:H_,emissivemap_pars_fragment:G_,colorspace_fragment:V_,colorspace_pars_fragment:W_,envmap_fragment:X_,envmap_common_pars_fragment:Z_,envmap_pars_fragment:q_,envmap_pars_vertex:Y_,envmap_physical_pars_fragment:o0,envmap_vertex:j_,fog_vertex:K_,fog_pars_vertex:J_,fog_fragment:$_,fog_pars_fragment:Q_,gradientmap_pars_fragment:t0,lightmap_pars_fragment:e0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:s0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:h0,lights_physical_pars_fragment:u0,lights_fragment_begin:f0,lights_fragment_maps:d0,lights_fragment_end:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:v0,map_fragment:x0,map_pars_fragment:y0,map_particle_fragment:M0,map_particle_pars_fragment:S0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:b0,morphinstance_vertex:T0,morphcolor_vertex:E0,morphnormal_vertex:A0,morphtarget_pars_vertex:C0,morphtarget_vertex:P0,normal_fragment_begin:R0,normal_fragment_maps:L0,normal_pars_fragment:I0,normal_pars_vertex:D0,normal_vertex:U0,normalmap_pars_fragment:N0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:B0,opaque_fragment:k0,packing:H0,premultiplied_alpha_fragment:G0,project_vertex:V0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:j0,shadowmap_vertex:K0,shadowmask_pars_fragment:J0,skinbase_vertex:$0,skinning_pars_vertex:Q0,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:og,transmission_fragment:rg,transmission_pars_fragment:ag,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:_g,cube_frag:gg,depth_vert:vg,depth_frag:xg,distanceRGBA_vert:yg,distanceRGBA_frag:Mg,equirect_vert:Sg,equirect_frag:wg,linedashed_vert:bg,linedashed_frag:Tg,meshbasic_vert:Eg,meshbasic_frag:Ag,meshlambert_vert:Cg,meshlambert_frag:Pg,meshmatcap_vert:Rg,meshmatcap_frag:Lg,meshnormal_vert:Ig,meshnormal_frag:Dg,meshphong_vert:Ug,meshphong_frag:Ng,meshphysical_vert:Og,meshphysical_frag:Fg,meshtoon_vert:zg,meshtoon_frag:Bg,points_vert:kg,points_frag:Hg,shadow_vert:Gg,shadow_frag:Vg,sprite_vert:Wg,sprite_frag:Xg},Tt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},si={basic:{uniforms:Sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Sn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Sn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Sn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Sn([Tt.points,Tt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Sn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Sn([Tt.common,Tt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Sn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Sn([Tt.sprite,Tt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:Sn([Tt.common,Tt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:Sn([Tt.lights,Tt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};si.physical={uniforms:Sn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const Pr={r:0,b:0,g:0},$i=new Jn,Zg=new Oe;function qg(s,t,e,i,o,a,l){const c=new se(0);let u=a===!0?0:1,f,m,d=null,_=0,g=null;function M(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?e:t).get(b)),b}function S(T){let b=!1;const w=M(T);w===null?v(c,u):w&&w.isColor&&(v(w,1),b=!0);const B=s.xr.getEnvironmentBlendMode();B==="additive"?i.buffers.color.setClear(0,0,0,1,l):B==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,l),(s.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(T,b){const w=M(b);w&&(w.isCubeTexture||w.mapping===na)?(m===void 0&&(m=new O(new _t(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Ys(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(B,U,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),$i.copy(b.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.material.uniforms.envMap.value=w,m.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler($i)),m.material.toneMapped=Me.getTransfer(w.colorSpace)!==Ue,(d!==w||_!==w.version||g!==s.toneMapping)&&(m.material.needsUpdate=!0,d=w,_=w.version,g=s.toneMapping),m.layers.enableAll(),T.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(f===void 0&&(f=new O(new we(2,2),new Pn({name:"BackgroundMaterial",uniforms:Ys(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f)),f.material.uniforms.t2D.value=w,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.toneMapped=Me.getTransfer(w.colorSpace)!==Ue,w.matrixAutoUpdate===!0&&w.updateMatrix(),f.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||_!==w.version||g!==s.toneMapping)&&(f.material.needsUpdate=!0,d=w,_=w.version,g=s.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null))}function v(T,b){T.getRGB(Pr,Gf(s)),i.buffers.color.setClear(Pr.r,Pr.g,Pr.b,b,l)}return{getClearColor:function(){return c},setClearColor:function(T,b=1){c.set(T),u=b,v(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(T){u=T,v(c,u)},render:S,addToRenderList:x}}function Yg(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},o=_(null);let a=o,l=!1;function c(A,I,q,K,Z){let nt=!1;const tt=d(K,q,I);a!==tt&&(a=tt,f(a.object)),nt=g(A,K,q,Z),nt&&M(A,K,q,Z),Z!==null&&t.update(Z,s.ELEMENT_ARRAY_BUFFER),(nt||l)&&(l=!1,w(A,I,q,K),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function u(){return s.createVertexArray()}function f(A){return s.bindVertexArray(A)}function m(A){return s.deleteVertexArray(A)}function d(A,I,q){const K=q.wireframe===!0;let Z=i[A.id];Z===void 0&&(Z={},i[A.id]=Z);let nt=Z[I.id];nt===void 0&&(nt={},Z[I.id]=nt);let tt=nt[K];return tt===void 0&&(tt=_(u()),nt[K]=tt),tt}function _(A){const I=[],q=[],K=[];for(let Z=0;Z<e;Z++)I[Z]=0,q[Z]=0,K[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:q,attributeDivisors:K,object:A,attributes:{},index:null}}function g(A,I,q,K){const Z=a.attributes,nt=I.attributes;let tt=0;const ct=q.getAttributes();for(const X in ct)if(ct[X].location>=0){const rt=Z[X];let vt=nt[X];if(vt===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(vt=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(vt=A.instanceColor)),rt===void 0||rt.attribute!==vt||vt&&rt.data!==vt.data)return!0;tt++}return a.attributesNum!==tt||a.index!==K}function M(A,I,q,K){const Z={},nt=I.attributes;let tt=0;const ct=q.getAttributes();for(const X in ct)if(ct[X].location>=0){let rt=nt[X];rt===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(rt=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(rt=A.instanceColor));const vt={};vt.attribute=rt,rt&&rt.data&&(vt.data=rt.data),Z[X]=vt,tt++}a.attributes=Z,a.attributesNum=tt,a.index=K}function S(){const A=a.newAttributes;for(let I=0,q=A.length;I<q;I++)A[I]=0}function x(A){v(A,0)}function v(A,I){const q=a.newAttributes,K=a.enabledAttributes,Z=a.attributeDivisors;q[A]=1,K[A]===0&&(s.enableVertexAttribArray(A),K[A]=1),Z[A]!==I&&(s.vertexAttribDivisor(A,I),Z[A]=I)}function T(){const A=a.newAttributes,I=a.enabledAttributes;for(let q=0,K=I.length;q<K;q++)I[q]!==A[q]&&(s.disableVertexAttribArray(q),I[q]=0)}function b(A,I,q,K,Z,nt,tt){tt===!0?s.vertexAttribIPointer(A,I,q,Z,nt):s.vertexAttribPointer(A,I,q,K,Z,nt)}function w(A,I,q,K){S();const Z=K.attributes,nt=q.getAttributes(),tt=I.defaultAttributeValues;for(const ct in nt){const X=nt[ct];if(X.location>=0){let yt=Z[ct];if(yt===void 0&&(ct==="instanceMatrix"&&A.instanceMatrix&&(yt=A.instanceMatrix),ct==="instanceColor"&&A.instanceColor&&(yt=A.instanceColor)),yt!==void 0){const rt=yt.normalized,vt=yt.itemSize,Xt=t.get(yt);if(Xt===void 0)continue;const $t=Xt.buffer,et=Xt.type,at=Xt.bytesPerElement,pt=et===s.INT||et===s.UNSIGNED_INT||yt.gpuType===mc;if(yt.isInterleavedBufferAttribute){const xt=yt.data,kt=xt.stride,Kt=yt.offset;if(xt.isInstancedInterleavedBuffer){for(let ne=0;ne<X.locationSize;ne++)v(X.location+ne,xt.meshPerAttribute);A.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ne=0;ne<X.locationSize;ne++)x(X.location+ne);s.bindBuffer(s.ARRAY_BUFFER,$t);for(let ne=0;ne<X.locationSize;ne++)b(X.location+ne,vt/X.locationSize,et,rt,kt*at,(Kt+vt/X.locationSize*ne)*at,pt)}else{if(yt.isInstancedBufferAttribute){for(let xt=0;xt<X.locationSize;xt++)v(X.location+xt,yt.meshPerAttribute);A.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let xt=0;xt<X.locationSize;xt++)x(X.location+xt);s.bindBuffer(s.ARRAY_BUFFER,$t);for(let xt=0;xt<X.locationSize;xt++)b(X.location+xt,vt/X.locationSize,et,rt,vt*at,vt/X.locationSize*xt*at,pt)}}else if(tt!==void 0){const rt=tt[ct];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(X.location,rt);break;case 3:s.vertexAttrib3fv(X.location,rt);break;case 4:s.vertexAttrib4fv(X.location,rt);break;default:s.vertexAttrib1fv(X.location,rt)}}}}T()}function B(){F();for(const A in i){const I=i[A];for(const q in I){const K=I[q];for(const Z in K)m(K[Z].object),delete K[Z];delete I[q]}delete i[A]}}function U(A){if(i[A.id]===void 0)return;const I=i[A.id];for(const q in I){const K=I[q];for(const Z in K)m(K[Z].object),delete K[Z];delete I[q]}delete i[A.id]}function N(A){for(const I in i){const q=i[I];if(q[A.id]===void 0)continue;const K=q[A.id];for(const Z in K)m(K[Z].object),delete K[Z];delete q[A.id]}}function F(){P(),l=!0,a!==o&&(a=o,f(a.object))}function P(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:c,reset:F,resetDefaultState:P,dispose:B,releaseStatesOfGeometry:U,releaseStatesOfProgram:N,initAttributes:S,enableAttribute:x,disableUnusedAttributes:T}}function jg(s,t,e){let i;function o(f){i=f}function a(f,m){s.drawArrays(i,f,m),e.update(m,i,1)}function l(f,m,d){d!==0&&(s.drawArraysInstanced(i,f,m,d),e.update(m,i,d))}function c(f,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,m,0,d);let g=0;for(let M=0;M<d;M++)g+=m[M];e.update(g,i,1)}function u(f,m,d,_){if(d===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let M=0;M<f.length;M++)l(f[M],m[M],_[M]);else{g.multiDrawArraysInstancedWEBGL(i,f,0,m,0,_,0,d);let M=0;for(let S=0;S<d;S++)M+=m[S]*_[S];e.update(M,i,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Kg(s,t,e,i){let o;function a(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const N=t.get("EXT_texture_filter_anisotropic");o=s.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function l(N){return!(N!==Yn&&i.convert(N)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(N){const F=N===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==Ei&&i.convert(N)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==li&&!F)}function u(N){if(N==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp";const m=u(f);m!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",m,"instead."),f=m);const d=e.logarithmicDepthBuffer===!0,_=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),B=M>0,U=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:c,precision:f,logarithmicDepthBuffer:d,reverseDepthBuffer:_,maxTextures:g,maxVertexTextures:M,maxTextureSize:S,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:w,vertexTextures:B,maxSamples:U}}function Jg(s){const t=this;let e=null,i=0,o=!1,a=!1;const l=new es,c=new ce,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(d,_){const g=d.length!==0||_||i!==0||o;return o=_,i=d.length,g},this.beginShadows=function(){a=!0,m(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,_){e=m(d,_,0)},this.setState=function(d,_,g){const M=d.clippingPlanes,S=d.clipIntersection,x=d.clipShadows,v=s.get(d);if(!o||M===null||M.length===0||a&&!x)a?m(null):f();else{const T=a?0:i,b=T*4;let w=v.clippingState||null;u.value=w,w=m(M,_,b,g);for(let B=0;B!==b;++B)w[B]=e[B];v.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=T}};function f(){u.value!==e&&(u.value=e,u.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function m(d,_,g,M){const S=d!==null?d.length:0;let x=null;if(S!==0){if(x=u.value,M!==!0||x===null){const v=g+S*4,T=_.matrixWorldInverse;c.getNormalMatrix(T),(x===null||x.length<v)&&(x=new Float32Array(v));for(let b=0,w=g;b!==S;++b,w+=4)l.copy(d[b]).applyMatrix4(T,c),l.normal.toArray(x,w),x[w+3]=l.constant}u.value=x,u.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,x}}function $g(s){let t=new WeakMap;function e(l,c){return c===El?l.mapping=Ws:c===Al&&(l.mapping=Xs),l}function i(l){if(l&&l.isTexture){const c=l.mapping;if(c===El||c===Al)if(t.has(l)){const u=t.get(l).texture;return e(u,l.mapping)}else{const u=l.image;if(u&&u.height>0){const f=new c_(u.height);return f.fromEquirectangularTexture(s,l),t.set(l,f),l.addEventListener("dispose",o),e(f.texture,l.mapping)}else return null}}return l}function o(l){const c=l.target;c.removeEventListener("dispose",o);const u=t.get(c);u!==void 0&&(t.delete(c),u.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}class bc extends Vf{constructor(t=-1,e=1,i=1,o=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=o,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,o,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let a=i-t,l=i+t,c=o+e,u=o-e;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,l=a+f*this.view.width,c-=m*this.view.offsetY,u=c-m*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Os=4,ou=[.125,.215,.35,.446,.526,.582],ss=20,il=new bc,ru=new se;let sl=null,ol=0,rl=0,al=!1;const ns=(1+Math.sqrt(5))/2,Ds=1/ns,au=[new k(-ns,Ds,0),new k(ns,Ds,0),new k(-Ds,0,ns),new k(Ds,0,ns),new k(0,ns,-Ds),new k(0,ns,Ds),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class lu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,o=100){sl=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,o,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sl,ol,rl),this._renderer.xr.enabled=al,t.scissorTest=!1,Rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sl=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:bi,format:Yn,colorSpace:Ks,depthBuffer:!1},o=cu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cu(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qg(a)),this._blurMaterial=tv(a,t,e)}return o}_compileMaterial(t){const e=new O(this._lodPlanes[0],t);this._renderer.compile(e,il)}_sceneToCubeUV(t,e,i,o){const c=new Un(90,1,e,i),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,d=m.autoClear,_=m.toneMapping;m.getClearColor(ru),m.toneMapping=Bi,m.autoClear=!1;const g=new Bt({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),M=new O(new _t,g);let S=!1;const x=t.background;x?x.isColor&&(g.color.copy(x),t.background=null,S=!0):(g.color.copy(ru),S=!0);for(let v=0;v<6;v++){const T=v%3;T===0?(c.up.set(0,u[v],0),c.lookAt(f[v],0,0)):T===1?(c.up.set(0,0,u[v]),c.lookAt(0,f[v],0)):(c.up.set(0,u[v],0),c.lookAt(0,0,f[v]));const b=this._cubeSize;Rr(o,T*b,v>2?b:0,b,b),m.setRenderTarget(o),S&&m.render(M,c),m.render(t,c)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=_,m.autoClear=d,t.background=x}_textureToCubeUV(t,e){const i=this._renderer,o=t.mapping===Ws||t.mapping===Xs;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());const a=o?this._cubemapMaterial:this._equirectMaterial,l=new O(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=t;const u=this._cubeSize;Rr(e,0,0,3*u,2*u),i.setRenderTarget(e),i.render(l,il)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let a=1;a<o;a++){const l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=au[(o-a-1)%au.length];this._blur(t,a-1,a,l,c)}e.autoClear=i}_blur(t,e,i,o,a){const l=this._pingPongRenderTarget;this._halfBlur(t,l,e,i,o,"latitudinal",a),this._halfBlur(l,t,i,i,o,"longitudinal",a)}_halfBlur(t,e,i,o,a,l,c){const u=this._renderer,f=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,d=new O(this._lodPlanes[o],f),_=f.uniforms,g=this._sizeLods[i]-1,M=isFinite(a)?Math.PI/(2*g):2*Math.PI/(2*ss-1),S=a/M,x=isFinite(a)?1+Math.floor(m*S):ss;x>ss&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ss}`);const v=[];let T=0;for(let N=0;N<ss;++N){const F=N/S,P=Math.exp(-F*F/2);v.push(P),N===0?T+=P:N<x&&(T+=2*P)}for(let N=0;N<v.length;N++)v[N]=v[N]/T;_.envMap.value=t.texture,_.samples.value=x,_.weights.value=v,_.latitudinal.value=l==="latitudinal",c&&(_.poleAxis.value=c);const{_lodMax:b}=this;_.dTheta.value=M,_.mipInt.value=b-i;const w=this._sizeLods[o],B=3*w*(o>b-Os?o-b+Os:0),U=4*(this._cubeSize-w);Rr(e,B,U,3*w,2*w),u.setRenderTarget(e),u.render(d,il)}}function Qg(s){const t=[],e=[],i=[];let o=s;const a=s-Os+1+ou.length;for(let l=0;l<a;l++){const c=Math.pow(2,o);e.push(c);let u=1/c;l>s-Os?u=ou[l-s+Os-1]:l===0&&(u=0),i.push(u);const f=1/(c-2),m=-f,d=1+f,_=[m,m,d,m,d,d,m,m,d,d,m,d],g=6,M=6,S=3,x=2,v=1,T=new Float32Array(S*M*g),b=new Float32Array(x*M*g),w=new Float32Array(v*M*g);for(let U=0;U<g;U++){const N=U%3*2/3-1,F=U>2?0:-1,P=[N,F,0,N+2/3,F,0,N+2/3,F+1,0,N,F,0,N+2/3,F+1,0,N,F+1,0];T.set(P,S*M*U),b.set(_,x*M*U);const A=[U,U,U,U,U,U];w.set(A,v*M*U)}const B=new He;B.setAttribute("position",new wn(T,S)),B.setAttribute("uv",new wn(b,x)),B.setAttribute("faceIndex",new wn(w,v)),t.push(B),o>Os&&o--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function cu(s,t,e){const i=new jn(s,t,e);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rr(s,t,e,i,o){s.viewport.set(t,e,i,o),s.scissor.set(t,e,i,o)}function tv(s,t,e){const i=new Float32Array(ss),o=new k(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function hu(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function uu(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Tc(){return`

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
	`}function ev(s){let t=new WeakMap,e=null;function i(c){if(c&&c.isTexture){const u=c.mapping,f=u===El||u===Al,m=u===Ws||u===Xs;if(f||m){let d=t.get(c);const _=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==_)return e===null&&(e=new lu(s)),d=f?e.fromEquirectangular(c,d):e.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),d.texture;if(d!==void 0)return d.texture;{const g=c.image;return f&&g&&g.height>0||m&&g&&o(g)?(e===null&&(e=new lu(s)),d=f?e.fromEquirectangular(c):e.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),c.addEventListener("dispose",a),d.texture):null}}}return c}function o(c){let u=0;const f=6;for(let m=0;m<f;m++)c[m]!==void 0&&u++;return u===f}function a(c){const u=c.target;u.removeEventListener("dispose",a);const f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function l(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:l}}function nv(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(i)}return t[i]=o,o}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const o=e(i);return o===null&&To("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function iv(s,t,e,i){const o={},a=new WeakMap;function l(d){const _=d.target;_.index!==null&&t.remove(_.index);for(const M in _.attributes)t.remove(_.attributes[M]);for(const M in _.morphAttributes){const S=_.morphAttributes[M];for(let x=0,v=S.length;x<v;x++)t.remove(S[x])}_.removeEventListener("dispose",l),delete o[_.id];const g=a.get(_);g&&(t.remove(g),a.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(d,_){return o[_.id]===!0||(_.addEventListener("dispose",l),o[_.id]=!0,e.memory.geometries++),_}function u(d){const _=d.attributes;for(const M in _)t.update(_[M],s.ARRAY_BUFFER);const g=d.morphAttributes;for(const M in g){const S=g[M];for(let x=0,v=S.length;x<v;x++)t.update(S[x],s.ARRAY_BUFFER)}}function f(d){const _=[],g=d.index,M=d.attributes.position;let S=0;if(g!==null){const T=g.array;S=g.version;for(let b=0,w=T.length;b<w;b+=3){const B=T[b+0],U=T[b+1],N=T[b+2];_.push(B,U,U,N,N,B)}}else if(M!==void 0){const T=M.array;S=M.version;for(let b=0,w=T.length/3-1;b<w;b+=3){const B=b+0,U=b+1,N=b+2;_.push(B,U,U,N,N,B)}}else return;const x=new(Uf(_)?Hf:kf)(_,1);x.version=S;const v=a.get(d);v&&t.remove(v),a.set(d,x)}function m(d){const _=a.get(d);if(_){const g=d.index;g!==null&&_.version<g.version&&f(d)}else f(d);return a.get(d)}return{get:c,update:u,getWireframeAttribute:m}}function sv(s,t,e){let i;function o(_){i=_}let a,l;function c(_){a=_.type,l=_.bytesPerElement}function u(_,g){s.drawElements(i,g,a,_*l),e.update(g,i,1)}function f(_,g,M){M!==0&&(s.drawElementsInstanced(i,g,a,_*l,M),e.update(g,i,M))}function m(_,g,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,a,_,0,M);let x=0;for(let v=0;v<M;v++)x+=g[v];e.update(x,i,1)}function d(_,g,M,S){if(M===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<_.length;v++)f(_[v]/l,g[v],S[v]);else{x.multiDrawElementsInstancedWEBGL(i,g,0,a,_,0,S,0,M);let v=0;for(let T=0;T<M;T++)v+=g[T]*S[T];e.update(v,i,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=f,this.renderMultiDraw=m,this.renderMultiDrawInstances=d}function ov(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,l,c){switch(e.calls++,l){case s.TRIANGLES:e.triangles+=c*(a/3);break;case s.LINES:e.lines+=c*(a/2);break;case s.LINE_STRIP:e.lines+=c*(a-1);break;case s.LINE_LOOP:e.lines+=c*a;break;case s.POINTS:e.points+=c*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:i}}function rv(s,t,e){const i=new WeakMap,o=new Xe;function a(l,c,u){const f=l.morphTargetInfluences,m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=m!==void 0?m.length:0;let _=i.get(c);if(_===void 0||_.count!==d){let A=function(){F.dispose(),i.delete(c),c.removeEventListener("dispose",A)};var g=A;_!==void 0&&_.texture.dispose();const M=c.morphAttributes.position!==void 0,S=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],T=c.morphAttributes.normal||[],b=c.morphAttributes.color||[];let w=0;M===!0&&(w=1),S===!0&&(w=2),x===!0&&(w=3);let B=c.attributes.position.count*w,U=1;B>t.maxTextureSize&&(U=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);const N=new Float32Array(B*U*4*d),F=new Of(N,B,U,d);F.type=li,F.needsUpdate=!0;const P=w*4;for(let I=0;I<d;I++){const q=v[I],K=T[I],Z=b[I],nt=B*U*4*I;for(let tt=0;tt<q.count;tt++){const ct=tt*P;M===!0&&(o.fromBufferAttribute(q,tt),N[nt+ct+0]=o.x,N[nt+ct+1]=o.y,N[nt+ct+2]=o.z,N[nt+ct+3]=0),S===!0&&(o.fromBufferAttribute(K,tt),N[nt+ct+4]=o.x,N[nt+ct+5]=o.y,N[nt+ct+6]=o.z,N[nt+ct+7]=0),x===!0&&(o.fromBufferAttribute(Z,tt),N[nt+ct+8]=o.x,N[nt+ct+9]=o.y,N[nt+ct+10]=o.z,N[nt+ct+11]=Z.itemSize===4?o.w:1)}}_={count:d,texture:F,size:new St(B,U)},i.set(c,_),c.addEventListener("dispose",A)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",l.morphTexture,e);else{let M=0;for(let x=0;x<f.length;x++)M+=f[x];const S=c.morphTargetsRelative?1:1-M;u.getUniforms().setValue(s,"morphTargetBaseInfluence",S),u.getUniforms().setValue(s,"morphTargetInfluences",f)}u.getUniforms().setValue(s,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:a}}function av(s,t,e,i){let o=new WeakMap;function a(u){const f=i.render.frame,m=u.geometry,d=t.get(u,m);if(o.get(d)!==f&&(t.update(d),o.set(d,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),o.get(u)!==f&&(e.update(u.instanceMatrix,s.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,s.ARRAY_BUFFER),o.set(u,f))),u.isSkinnedMesh){const _=u.skeleton;o.get(_)!==f&&(_.update(),o.set(_,f))}return d}function l(){o=new WeakMap}function c(u){const f=u.target;f.removeEventListener("dispose",c),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}class Zf extends fn{constructor(t,e,i,o,a,l,c,u,f,m=Hs){if(m!==Hs&&m!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&m===Hs&&(i=rs),i===void 0&&m===qs&&(i=Zs),super(null,o,a,l,c,u,m,i,f),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=c!==void 0?c:un,this.minFilter=u!==void 0?u:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const qf=new fn,fu=new Zf(1,1),Yf=new Of,jf=new Ym,Kf=new Wf,du=[],pu=[],mu=new Float32Array(16),_u=new Float32Array(9),gu=new Float32Array(4);function Qs(s,t,e){const i=s[0];if(i<=0||i>0)return s;const o=t*e;let a=du[o];if(a===void 0&&(a=new Float32Array(o),du[o]=a),t!==0){i.toArray(a,0);for(let l=1,c=0;l!==t;++l)c+=e,s[l].toArray(a,c)}return a}function Qe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function tn(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function oa(s,t){let e=pu[t];e===void 0&&(e=new Int32Array(t),pu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function lv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function cv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2fv(this.addr,t),tn(e,t)}}function hv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;s.uniform3fv(this.addr,t),tn(e,t)}}function uv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4fv(this.addr,t),tn(e,t)}}function fv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;gu.set(i),s.uniformMatrix2fv(this.addr,!1,gu),tn(e,i)}}function dv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;_u.set(i),s.uniformMatrix3fv(this.addr,!1,_u),tn(e,i)}}function pv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;mu.set(i),s.uniformMatrix4fv(this.addr,!1,mu),tn(e,i)}}function mv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function _v(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2iv(this.addr,t),tn(e,t)}}function gv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3iv(this.addr,t),tn(e,t)}}function vv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4iv(this.addr,t),tn(e,t)}}function xv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function yv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2uiv(this.addr,t),tn(e,t)}}function Mv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3uiv(this.addr,t),tn(e,t)}}function Sv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4uiv(this.addr,t),tn(e,t)}}function wv(s,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o);let a;this.type===s.SAMPLER_2D_SHADOW?(fu.compareFunction=Df,a=fu):a=qf,e.setTexture2D(t||a,o)}function bv(s,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),e.setTexture3D(t||jf,o)}function Tv(s,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),e.setTextureCube(t||Kf,o)}function Ev(s,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(s.uniform1i(this.addr,o),i[0]=o),e.setTexture2DArray(t||Yf,o)}function Av(s){switch(s){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return fv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return _v;case 35668:case 35672:return gv;case 35669:case 35673:return vv;case 5125:return xv;case 36294:return yv;case 36295:return Mv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Ev}}function Cv(s,t){s.uniform1fv(this.addr,t)}function Pv(s,t){const e=Qs(t,this.size,2);s.uniform2fv(this.addr,e)}function Rv(s,t){const e=Qs(t,this.size,3);s.uniform3fv(this.addr,e)}function Lv(s,t){const e=Qs(t,this.size,4);s.uniform4fv(this.addr,e)}function Iv(s,t){const e=Qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Dv(s,t){const e=Qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Uv(s,t){const e=Qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Nv(s,t){s.uniform1iv(this.addr,t)}function Ov(s,t){s.uniform2iv(this.addr,t)}function Fv(s,t){s.uniform3iv(this.addr,t)}function zv(s,t){s.uniform4iv(this.addr,t)}function Bv(s,t){s.uniform1uiv(this.addr,t)}function kv(s,t){s.uniform2uiv(this.addr,t)}function Hv(s,t){s.uniform3uiv(this.addr,t)}function Gv(s,t){s.uniform4uiv(this.addr,t)}function Vv(s,t,e){const i=this.cache,o=t.length,a=oa(e,o);Qe(i,a)||(s.uniform1iv(this.addr,a),tn(i,a));for(let l=0;l!==o;++l)e.setTexture2D(t[l]||qf,a[l])}function Wv(s,t,e){const i=this.cache,o=t.length,a=oa(e,o);Qe(i,a)||(s.uniform1iv(this.addr,a),tn(i,a));for(let l=0;l!==o;++l)e.setTexture3D(t[l]||jf,a[l])}function Xv(s,t,e){const i=this.cache,o=t.length,a=oa(e,o);Qe(i,a)||(s.uniform1iv(this.addr,a),tn(i,a));for(let l=0;l!==o;++l)e.setTextureCube(t[l]||Kf,a[l])}function Zv(s,t,e){const i=this.cache,o=t.length,a=oa(e,o);Qe(i,a)||(s.uniform1iv(this.addr,a),tn(i,a));for(let l=0;l!==o;++l)e.setTexture2DArray(t[l]||Yf,a[l])}function qv(s){switch(s){case 5126:return Cv;case 35664:return Pv;case 35665:return Rv;case 35666:return Lv;case 35674:return Iv;case 35675:return Dv;case 35676:return Uv;case 5124:case 35670:return Nv;case 35667:case 35671:return Ov;case 35668:case 35672:return Fv;case 35669:case 35673:return zv;case 5125:return Bv;case 36294:return kv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return Zv}}class Yv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Av(e.type)}}class jv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qv(e.type)}}class Kv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const o=this.seq;for(let a=0,l=o.length;a!==l;++a){const c=o[a];c.setValue(t,e[c.id],i)}}}const ll=/(\w+)(\])?(\[|\.)?/g;function vu(s,t){s.seq.push(t),s.map[t.id]=t}function Jv(s,t,e){const i=s.name,o=i.length;for(ll.lastIndex=0;;){const a=ll.exec(i),l=ll.lastIndex;let c=a[1];const u=a[2]==="]",f=a[3];if(u&&(c=c|0),f===void 0||f==="["&&l+2===o){vu(e,f===void 0?new Yv(c,s,t):new jv(c,s,t));break}else{let d=e.map[c];d===void 0&&(d=new Kv(c),vu(e,d)),e=d}}}class Zr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Jv(a,l,this)}}setValue(t,e,i,o){const a=this.map[e];a!==void 0&&a.setValue(t,i,o)}setOptional(t,e,i){const o=e[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,e,i,o){for(let a=0,l=e.length;a!==l;++a){const c=e[a],u=i[c.id];u.needsUpdate!==!1&&c.setValue(t,u.value,o)}}static seqWithValue(t,e){const i=[];for(let o=0,a=t.length;o!==a;++o){const l=t[o];l.id in e&&i.push(l)}return i}}function xu(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const $v=37297;let Qv=0;function tx(s,t){const e=s.split(`
`),i=[],o=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let l=o;l<a;l++){const c=l+1;i.push(`${c===t?">":" "} ${c}: ${e[l]}`)}return i.join(`
`)}const yu=new ce;function ex(s){Me._getMatrix(yu,Me.workingColorSpace,s);const t=`mat3( ${yu.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(s)){case sa:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Mu(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),o=s.getShaderInfoLog(t).trim();if(i&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const l=parseInt(a[1]);return e.toUpperCase()+`

`+o+`

`+tx(s.getShaderSource(t),l)}else return o}function nx(s,t){const e=ex(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ix(s,t){let e;switch(t){case am:e="Linear";break;case lm:e="Reinhard";break;case cm:e="Cineon";break;case Sf:e="ACESFilmic";break;case um:e="AgX";break;case fm:e="Neutral";break;case hm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Lr=new k;function sx(){Me.getLuminanceCoefficients(Lr);const s=Lr.x.toFixed(4),t=Lr.y.toFixed(4),e=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function rx(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ax(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const a=s.getActiveAttrib(t,o),l=a.name;let c=1;a.type===s.FLOAT_MAT2&&(c=2),a.type===s.FLOAT_MAT3&&(c=3),a.type===s.FLOAT_MAT4&&(c=4),e[l]={type:a.type,location:s.getAttribLocation(t,l),locationSize:c}}return e}function Eo(s){return s!==""}function Su(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(s){return s.replace(lx,hx)}const cx=new Map;function hx(s,t){let e=fe[t];if(e===void 0){const i=cx.get(t);if(i!==void 0)e=fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ec(e)}const ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(s){return s.replace(ux,fx)}function fx(s,t,e,i){let o="";for(let a=parseInt(t);a<parseInt(e);a++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function Tu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function dx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Mf?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Mi&&(t="SHADOWMAP_TYPE_VSM"),t}function px(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ws:case Xs:t="ENVMAP_TYPE_CUBE";break;case na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Xs:t="ENVMAP_MODE_REFRACTION";break}return t}function _x(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case pc:t="ENVMAP_BLENDING_MULTIPLY";break;case om:t="ENVMAP_BLENDING_MIX";break;case rm:t="ENVMAP_BLENDING_ADD";break}return t}function gx(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function vx(s,t,e,i){const o=s.getContext(),a=e.defines;let l=e.vertexShader,c=e.fragmentShader;const u=dx(e),f=px(e),m=mx(e),d=_x(e),_=gx(e),g=ox(e),M=rx(a),S=o.createProgram();let x,v,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Eo).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Eo).join(`
`),v.length>0&&(v+=`
`)):(x=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+m:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),v=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMap?"#define "+d:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?fe.tonemapping_pars_fragment:"",e.toneMapping!==Bi?ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,nx("linearToOutputTexel",e.outputColorSpace),sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Eo).join(`
`)),l=ec(l),l=Su(l,e),l=wu(l,e),c=ec(c),c=Su(c,e),c=wu(c,e),l=bu(l),c=bu(c),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,x=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const b=T+x+l,w=T+v+c,B=xu(o,o.VERTEX_SHADER,b),U=xu(o,o.FRAGMENT_SHADER,w);o.attachShader(S,B),o.attachShader(S,U),e.index0AttributeName!==void 0?o.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(S,0,"position"),o.linkProgram(S);function N(I){if(s.debug.checkShaderErrors){const q=o.getProgramInfoLog(S).trim(),K=o.getShaderInfoLog(B).trim(),Z=o.getShaderInfoLog(U).trim();let nt=!0,tt=!0;if(o.getProgramParameter(S,o.LINK_STATUS)===!1)if(nt=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,S,B,U);else{const ct=Mu(o,B,"vertex"),X=Mu(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(S,o.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+ct+`
`+X)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(K===""||Z==="")&&(tt=!1);tt&&(I.diagnostics={runnable:nt,programLog:q,vertexShader:{log:K,prefix:x},fragmentShader:{log:Z,prefix:v}})}o.deleteShader(B),o.deleteShader(U),F=new Zr(o,S),P=ax(o,S)}let F;this.getUniforms=function(){return F===void 0&&N(this),F};let P;this.getAttributes=function(){return P===void 0&&N(this),P};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=o.getProgramParameter(S,$v)),A},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=B,this.fragmentShader=U,this}let xx=0;class yx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(e),a=this._getShaderStage(i),l=this._getShaderCacheForMaterial(t);return l.has(o)===!1&&(l.add(o),o.usedTimes++),l.has(a)===!1&&(l.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Mx(t),e.set(t,i)),i}}class Mx{constructor(t){this.id=xx++,this.code=t,this.usedTimes=0}}function Sx(s,t,e,i,o,a,l){const c=new zf,u=new yx,f=new Set,m=[],d=o.logarithmicDepthBuffer,_=o.vertexTextures;let g=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(P){return f.add(P),P===0?"uv":`uv${P}`}function x(P,A,I,q,K){const Z=q.fog,nt=K.geometry,tt=P.isMeshStandardMaterial?q.environment:null,ct=(P.isMeshStandardMaterial?e:t).get(P.envMap||tt),X=ct&&ct.mapping===na?ct.image.height:null,yt=M[P.type];P.precision!==null&&(g=o.getMaxPrecision(P.precision),g!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",g,"instead."));const rt=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,vt=rt!==void 0?rt.length:0;let Xt=0;nt.morphAttributes.position!==void 0&&(Xt=1),nt.morphAttributes.normal!==void 0&&(Xt=2),nt.morphAttributes.color!==void 0&&(Xt=3);let $t,et,at,pt;if(yt){const Te=si[yt];$t=Te.vertexShader,et=Te.fragmentShader}else $t=P.vertexShader,et=P.fragmentShader,u.update(P),at=u.getVertexShaderID(P),pt=u.getFragmentShaderID(P);const xt=s.getRenderTarget(),kt=s.state.buffers.depth.getReversed(),Kt=K.isInstancedMesh===!0,ne=K.isBatchedMesh===!0,Se=!!P.map,ae=!!P.matcap,Ce=!!ct,V=!!P.aoMap,Ke=!!P.lightMap,he=!!P.bumpMap,ie=!!P.normalMap,Gt=!!P.displacementMap,be=!!P.emissiveMap,Zt=!!P.metalnessMap,D=!!P.roughnessMap,C=P.anisotropy>0,j=P.clearcoat>0,lt=P.dispersion>0,ut=P.iridescence>0,st=P.sheen>0,Ut=P.transmission>0,wt=C&&!!P.anisotropyMap,Lt=j&&!!P.clearcoatMap,ue=j&&!!P.clearcoatNormalMap,mt=j&&!!P.clearcoatRoughnessMap,Pt=ut&&!!P.iridescenceMap,Wt=ut&&!!P.iridescenceThicknessMap,jt=st&&!!P.sheenColorMap,Dt=st&&!!P.sheenRoughnessMap,ge=!!P.specularMap,te=!!P.specularColorMap,Ie=!!P.specularIntensityMap,H=Ut&&!!P.transmissionMap,bt=Ut&&!!P.thicknessMap,it=!!P.gradientMap,ht=!!P.alphaMap,Rt=P.alphaTest>0,At=!!P.alphaHash,oe=!!P.extensions;let ke=Bi;P.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(ke=s.toneMapping);const en={shaderID:yt,shaderType:P.type,shaderName:P.name,vertexShader:$t,fragmentShader:et,defines:P.defines,customVertexShaderID:at,customFragmentShaderID:pt,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:g,batching:ne,batchingColor:ne&&K._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&K.instanceColor!==null,instancingMorph:Kt&&K.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:xt===null?s.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ks,alphaToCoverage:!!P.alphaToCoverage,map:Se,matcap:ae,envMap:Ce,envMapMode:Ce&&ct.mapping,envMapCubeUVHeight:X,aoMap:V,lightMap:Ke,bumpMap:he,normalMap:ie,displacementMap:_&&Gt,emissiveMap:be,normalMapObjectSpace:ie&&P.normalMapType===_m,normalMapTangentSpace:ie&&P.normalMapType===ia,metalnessMap:Zt,roughnessMap:D,anisotropy:C,anisotropyMap:wt,clearcoat:j,clearcoatMap:Lt,clearcoatNormalMap:ue,clearcoatRoughnessMap:mt,dispersion:lt,iridescence:ut,iridescenceMap:Pt,iridescenceThicknessMap:Wt,sheen:st,sheenColorMap:jt,sheenRoughnessMap:Dt,specularMap:ge,specularColorMap:te,specularIntensityMap:Ie,transmission:Ut,transmissionMap:H,thicknessMap:bt,gradientMap:it,opaque:P.transparent===!1&&P.blending===ks&&P.alphaToCoverage===!1,alphaMap:ht,alphaTest:Rt,alphaHash:At,combine:P.combine,mapUv:Se&&S(P.map.channel),aoMapUv:V&&S(P.aoMap.channel),lightMapUv:Ke&&S(P.lightMap.channel),bumpMapUv:he&&S(P.bumpMap.channel),normalMapUv:ie&&S(P.normalMap.channel),displacementMapUv:Gt&&S(P.displacementMap.channel),emissiveMapUv:be&&S(P.emissiveMap.channel),metalnessMapUv:Zt&&S(P.metalnessMap.channel),roughnessMapUv:D&&S(P.roughnessMap.channel),anisotropyMapUv:wt&&S(P.anisotropyMap.channel),clearcoatMapUv:Lt&&S(P.clearcoatMap.channel),clearcoatNormalMapUv:ue&&S(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&S(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&S(P.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&S(P.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&S(P.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&S(P.sheenRoughnessMap.channel),specularMapUv:ge&&S(P.specularMap.channel),specularColorMapUv:te&&S(P.specularColorMap.channel),specularIntensityMapUv:Ie&&S(P.specularIntensityMap.channel),transmissionMapUv:H&&S(P.transmissionMap.channel),thicknessMapUv:bt&&S(P.thicknessMap.channel),alphaMapUv:ht&&S(P.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(ie||C),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!nt.attributes.uv&&(Se||ht),fog:!!Z,useFog:P.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:kt,skinning:K.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Xt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ke,decodeVideoTexture:Se&&P.map.isVideoTexture===!0&&Me.getTransfer(P.map.colorSpace)===Ue,decodeVideoTextureEmissive:be&&P.emissiveMap.isVideoTexture===!0&&Me.getTransfer(P.emissiveMap.colorSpace)===Ue,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===ye,flipSided:P.side===gn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:oe&&P.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&P.extensions.multiDraw===!0||ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return en.vertexUv1s=f.has(1),en.vertexUv2s=f.has(2),en.vertexUv3s=f.has(3),f.clear(),en}function v(P){const A=[];if(P.shaderID?A.push(P.shaderID):(A.push(P.customVertexShaderID),A.push(P.customFragmentShaderID)),P.defines!==void 0)for(const I in P.defines)A.push(I),A.push(P.defines[I]);return P.isRawShaderMaterial===!1&&(T(A,P),b(A,P),A.push(s.outputColorSpace)),A.push(P.customProgramCacheKey),A.join()}function T(P,A){P.push(A.precision),P.push(A.outputColorSpace),P.push(A.envMapMode),P.push(A.envMapCubeUVHeight),P.push(A.mapUv),P.push(A.alphaMapUv),P.push(A.lightMapUv),P.push(A.aoMapUv),P.push(A.bumpMapUv),P.push(A.normalMapUv),P.push(A.displacementMapUv),P.push(A.emissiveMapUv),P.push(A.metalnessMapUv),P.push(A.roughnessMapUv),P.push(A.anisotropyMapUv),P.push(A.clearcoatMapUv),P.push(A.clearcoatNormalMapUv),P.push(A.clearcoatRoughnessMapUv),P.push(A.iridescenceMapUv),P.push(A.iridescenceThicknessMapUv),P.push(A.sheenColorMapUv),P.push(A.sheenRoughnessMapUv),P.push(A.specularMapUv),P.push(A.specularColorMapUv),P.push(A.specularIntensityMapUv),P.push(A.transmissionMapUv),P.push(A.thicknessMapUv),P.push(A.combine),P.push(A.fogExp2),P.push(A.sizeAttenuation),P.push(A.morphTargetsCount),P.push(A.morphAttributeCount),P.push(A.numDirLights),P.push(A.numPointLights),P.push(A.numSpotLights),P.push(A.numSpotLightMaps),P.push(A.numHemiLights),P.push(A.numRectAreaLights),P.push(A.numDirLightShadows),P.push(A.numPointLightShadows),P.push(A.numSpotLightShadows),P.push(A.numSpotLightShadowsWithMaps),P.push(A.numLightProbes),P.push(A.shadowMapType),P.push(A.toneMapping),P.push(A.numClippingPlanes),P.push(A.numClipIntersection),P.push(A.depthPacking)}function b(P,A){c.disableAll(),A.supportsVertexTextures&&c.enable(0),A.instancing&&c.enable(1),A.instancingColor&&c.enable(2),A.instancingMorph&&c.enable(3),A.matcap&&c.enable(4),A.envMap&&c.enable(5),A.normalMapObjectSpace&&c.enable(6),A.normalMapTangentSpace&&c.enable(7),A.clearcoat&&c.enable(8),A.iridescence&&c.enable(9),A.alphaTest&&c.enable(10),A.vertexColors&&c.enable(11),A.vertexAlphas&&c.enable(12),A.vertexUv1s&&c.enable(13),A.vertexUv2s&&c.enable(14),A.vertexUv3s&&c.enable(15),A.vertexTangents&&c.enable(16),A.anisotropy&&c.enable(17),A.alphaHash&&c.enable(18),A.batching&&c.enable(19),A.dispersion&&c.enable(20),A.batchingColor&&c.enable(21),P.push(c.mask),c.disableAll(),A.fog&&c.enable(0),A.useFog&&c.enable(1),A.flatShading&&c.enable(2),A.logarithmicDepthBuffer&&c.enable(3),A.reverseDepthBuffer&&c.enable(4),A.skinning&&c.enable(5),A.morphTargets&&c.enable(6),A.morphNormals&&c.enable(7),A.morphColors&&c.enable(8),A.premultipliedAlpha&&c.enable(9),A.shadowMapEnabled&&c.enable(10),A.doubleSided&&c.enable(11),A.flipSided&&c.enable(12),A.useDepthPacking&&c.enable(13),A.dithering&&c.enable(14),A.transmission&&c.enable(15),A.sheen&&c.enable(16),A.opaque&&c.enable(17),A.pointsUvs&&c.enable(18),A.decodeVideoTexture&&c.enable(19),A.decodeVideoTextureEmissive&&c.enable(20),A.alphaToCoverage&&c.enable(21),P.push(c.mask)}function w(P){const A=M[P.type];let I;if(A){const q=si[A];I=jr.clone(q.uniforms)}else I=P.uniforms;return I}function B(P,A){let I;for(let q=0,K=m.length;q<K;q++){const Z=m[q];if(Z.cacheKey===A){I=Z,++I.usedTimes;break}}return I===void 0&&(I=new vx(s,A,P,a),m.push(I)),I}function U(P){if(--P.usedTimes===0){const A=m.indexOf(P);m[A]=m[m.length-1],m.pop(),P.destroy()}}function N(P){u.remove(P)}function F(){u.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:w,acquireProgram:B,releaseProgram:U,releaseShaderCache:N,programs:m,dispose:F}}function wx(){let s=new WeakMap;function t(l){return s.has(l)}function e(l){let c=s.get(l);return c===void 0&&(c={},s.set(l,c)),c}function i(l){s.delete(l)}function o(l,c,u){s.get(l)[c]=u}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:o,dispose:a}}function bx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Eu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Au(){const s=[];let t=0;const e=[],i=[],o=[];function a(){t=0,e.length=0,i.length=0,o.length=0}function l(d,_,g,M,S,x){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:_,material:g,groupOrder:M,renderOrder:d.renderOrder,z:S,group:x},s[t]=v):(v.id=d.id,v.object=d,v.geometry=_,v.material=g,v.groupOrder=M,v.renderOrder=d.renderOrder,v.z=S,v.group=x),t++,v}function c(d,_,g,M,S,x){const v=l(d,_,g,M,S,x);g.transmission>0?i.push(v):g.transparent===!0?o.push(v):e.push(v)}function u(d,_,g,M,S,x){const v=l(d,_,g,M,S,x);g.transmission>0?i.unshift(v):g.transparent===!0?o.unshift(v):e.unshift(v)}function f(d,_){e.length>1&&e.sort(d||bx),i.length>1&&i.sort(_||Eu),o.length>1&&o.sort(_||Eu)}function m(){for(let d=t,_=s.length;d<_;d++){const g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:o,init:a,push:c,unshift:u,finish:m,sort:f}}function Tx(){let s=new WeakMap;function t(i,o){const a=s.get(i);let l;return a===void 0?(l=new Au,s.set(i,[l])):o>=a.length?(l=new Au,a.push(l)):l=a[o],l}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ex(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new se};break;case"SpotLight":e={position:new k,direction:new k,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function Ax(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Cx=0;function Px(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Rx(s){const t=new Ex,e=Ax(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new k);const o=new k,a=new Oe,l=new Oe;function c(f){let m=0,d=0,_=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let g=0,M=0,S=0,x=0,v=0,T=0,b=0,w=0,B=0,U=0,N=0;f.sort(Px);for(let P=0,A=f.length;P<A;P++){const I=f[P],q=I.color,K=I.intensity,Z=I.distance,nt=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)m+=q.r*K,d+=q.g*K,_+=q.b*K;else if(I.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(I.sh.coefficients[tt],K);N++}else if(I.isDirectionalLight){const tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ct=I.shadow,X=e.get(I);X.shadowIntensity=ct.intensity,X.shadowBias=ct.bias,X.shadowNormalBias=ct.normalBias,X.shadowRadius=ct.radius,X.shadowMapSize=ct.mapSize,i.directionalShadow[g]=X,i.directionalShadowMap[g]=nt,i.directionalShadowMatrix[g]=I.shadow.matrix,T++}i.directional[g]=tt,g++}else if(I.isSpotLight){const tt=t.get(I);tt.position.setFromMatrixPosition(I.matrixWorld),tt.color.copy(q).multiplyScalar(K),tt.distance=Z,tt.coneCos=Math.cos(I.angle),tt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),tt.decay=I.decay,i.spot[S]=tt;const ct=I.shadow;if(I.map&&(i.spotLightMap[B]=I.map,B++,ct.updateMatrices(I),I.castShadow&&U++),i.spotLightMatrix[S]=ct.matrix,I.castShadow){const X=e.get(I);X.shadowIntensity=ct.intensity,X.shadowBias=ct.bias,X.shadowNormalBias=ct.normalBias,X.shadowRadius=ct.radius,X.shadowMapSize=ct.mapSize,i.spotShadow[S]=X,i.spotShadowMap[S]=nt,w++}S++}else if(I.isRectAreaLight){const tt=t.get(I);tt.color.copy(q).multiplyScalar(K),tt.halfWidth.set(I.width*.5,0,0),tt.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=tt,x++}else if(I.isPointLight){const tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),tt.distance=I.distance,tt.decay=I.decay,I.castShadow){const ct=I.shadow,X=e.get(I);X.shadowIntensity=ct.intensity,X.shadowBias=ct.bias,X.shadowNormalBias=ct.normalBias,X.shadowRadius=ct.radius,X.shadowMapSize=ct.mapSize,X.shadowCameraNear=ct.camera.near,X.shadowCameraFar=ct.camera.far,i.pointShadow[M]=X,i.pointShadowMap[M]=nt,i.pointShadowMatrix[M]=I.shadow.matrix,b++}i.point[M]=tt,M++}else if(I.isHemisphereLight){const tt=t.get(I);tt.skyColor.copy(I.color).multiplyScalar(K),tt.groundColor.copy(I.groundColor).multiplyScalar(K),i.hemi[v]=tt,v++}}x>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=d,i.ambient[2]=_;const F=i.hash;(F.directionalLength!==g||F.pointLength!==M||F.spotLength!==S||F.rectAreaLength!==x||F.hemiLength!==v||F.numDirectionalShadows!==T||F.numPointShadows!==b||F.numSpotShadows!==w||F.numSpotMaps!==B||F.numLightProbes!==N)&&(i.directional.length=g,i.spot.length=S,i.rectArea.length=x,i.point.length=M,i.hemi.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=w+B-U,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=N,F.directionalLength=g,F.pointLength=M,F.spotLength=S,F.rectAreaLength=x,F.hemiLength=v,F.numDirectionalShadows=T,F.numPointShadows=b,F.numSpotShadows=w,F.numSpotMaps=B,F.numLightProbes=N,i.version=Cx++)}function u(f,m){let d=0,_=0,g=0,M=0,S=0;const x=m.matrixWorldInverse;for(let v=0,T=f.length;v<T;v++){const b=f[v];if(b.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(x),d++}else if(b.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(x),g++}else if(b.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),l.identity(),a.copy(b.matrixWorld),a.premultiply(x),l.extractRotation(a),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(l),w.halfHeight.applyMatrix4(l),M++}else if(b.isPointLight){const w=i.point[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),_++}else if(b.isHemisphereLight){const w=i.hemi[S];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(x),S++}}}return{setup:c,setupView:u,state:i}}function Cu(s){const t=new Rx(s),e=[],i=[];function o(m){f.camera=m,e.length=0,i.length=0}function a(m){e.push(m)}function l(m){i.push(m)}function c(){t.setup(e)}function u(m){t.setupView(e,m)}const f={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:l}}function Lx(s){let t=new WeakMap;function e(o,a=0){const l=t.get(o);let c;return l===void 0?(c=new Cu(s),t.set(o,[c])):a>=l.length?(c=new Cu(s),l.push(c)):c=l[a],c}function i(){t=new WeakMap}return{get:e,dispose:i}}class Ix extends Hi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=pm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dx extends Hi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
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
}`;function Ox(s,t,e){let i=new wc;const o=new St,a=new St,l=new Xe,c=new Ix({depthPacking:mm}),u=new Dx,f={},m=e.maxTextureSize,d={[ki]:gn,[gn]:ki,[ye]:ye},_=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Ux,fragmentShader:Nx}),g=_.clone();g.defines.HORIZONTAL_PASS=1;const M=new He;M.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new O(M,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let v=this.type;this.render=function(U,N,F){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||U.length===0)return;const P=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),q=s.state;q.setBlending(wi),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const K=v!==Mi&&this.type===Mi,Z=v===Mi&&this.type!==Mi;for(let nt=0,tt=U.length;nt<tt;nt++){const ct=U[nt],X=ct.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;o.copy(X.mapSize);const yt=X.getFrameExtents();if(o.multiply(yt),a.copy(X.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(a.x=Math.floor(m/yt.x),o.x=a.x*yt.x,X.mapSize.x=a.x),o.y>m&&(a.y=Math.floor(m/yt.y),o.y=a.y*yt.y,X.mapSize.y=a.y)),X.map===null||K===!0||Z===!0){const vt=this.type!==Mi?{minFilter:un,magFilter:un}:{};X.map!==null&&X.map.dispose(),X.map=new jn(o.x,o.y,vt),X.map.texture.name=ct.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const rt=X.getViewportCount();for(let vt=0;vt<rt;vt++){const Xt=X.getViewport(vt);l.set(a.x*Xt.x,a.y*Xt.y,a.x*Xt.z,a.y*Xt.w),q.viewport(l),X.updateMatrices(ct,vt),i=X.getFrustum(),w(N,F,X.camera,ct,this.type)}X.isPointLightShadow!==!0&&this.type===Mi&&T(X,F),X.needsUpdate=!1}v=this.type,x.needsUpdate=!1,s.setRenderTarget(P,A,I)};function T(U,N){const F=t.update(S);_.defines.VSM_SAMPLES!==U.blurSamples&&(_.defines.VSM_SAMPLES=U.blurSamples,g.defines.VSM_SAMPLES=U.blurSamples,_.needsUpdate=!0,g.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new jn(o.x,o.y)),_.uniforms.shadow_pass.value=U.map.texture,_.uniforms.resolution.value=U.mapSize,_.uniforms.radius.value=U.radius,s.setRenderTarget(U.mapPass),s.clear(),s.renderBufferDirect(N,null,F,_,S,null),g.uniforms.shadow_pass.value=U.mapPass.texture,g.uniforms.resolution.value=U.mapSize,g.uniforms.radius.value=U.radius,s.setRenderTarget(U.map),s.clear(),s.renderBufferDirect(N,null,F,g,S,null)}function b(U,N,F,P){let A=null;const I=F.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(I!==void 0)A=I;else if(A=F.isPointLight===!0?u:c,s.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const q=A.uuid,K=N.uuid;let Z=f[q];Z===void 0&&(Z={},f[q]=Z);let nt=Z[K];nt===void 0&&(nt=A.clone(),Z[K]=nt,N.addEventListener("dispose",B)),A=nt}if(A.visible=N.visible,A.wireframe=N.wireframe,P===Mi?A.side=N.shadowSide!==null?N.shadowSide:N.side:A.side=N.shadowSide!==null?N.shadowSide:d[N.side],A.alphaMap=N.alphaMap,A.alphaTest=N.alphaTest,A.map=N.map,A.clipShadows=N.clipShadows,A.clippingPlanes=N.clippingPlanes,A.clipIntersection=N.clipIntersection,A.displacementMap=N.displacementMap,A.displacementScale=N.displacementScale,A.displacementBias=N.displacementBias,A.wireframeLinewidth=N.wireframeLinewidth,A.linewidth=N.linewidth,F.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const q=s.properties.get(A);q.light=F}return A}function w(U,N,F,P,A){if(U.visible===!1)return;if(U.layers.test(N.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&A===Mi)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,U.matrixWorld);const K=t.update(U),Z=U.material;if(Array.isArray(Z)){const nt=K.groups;for(let tt=0,ct=nt.length;tt<ct;tt++){const X=nt[tt],yt=Z[X.materialIndex];if(yt&&yt.visible){const rt=b(U,yt,P,A);U.onBeforeShadow(s,U,N,F,K,rt,X),s.renderBufferDirect(F,null,K,rt,U,X),U.onAfterShadow(s,U,N,F,K,rt,X)}}}else if(Z.visible){const nt=b(U,Z,P,A);U.onBeforeShadow(s,U,N,F,K,nt,null),s.renderBufferDirect(F,null,K,nt,U,null),U.onAfterShadow(s,U,N,F,K,nt,null)}}const q=U.children;for(let K=0,Z=q.length;K<Z;K++)w(q[K],N,F,P,A)}function B(U){U.target.removeEventListener("dispose",B);for(const F in f){const P=f[F],A=U.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}const Fx={[xl]:yl,[Ml]:bl,[Sl]:Tl,[Vs]:wl,[yl]:xl,[bl]:Ml,[Tl]:Sl,[wl]:Vs};function zx(s,t){function e(){let H=!1;const bt=new Xe;let it=null;const ht=new Xe(0,0,0,0);return{setMask:function(Rt){it!==Rt&&!H&&(s.colorMask(Rt,Rt,Rt,Rt),it=Rt)},setLocked:function(Rt){H=Rt},setClear:function(Rt,At,oe,ke,en){en===!0&&(Rt*=ke,At*=ke,oe*=ke),bt.set(Rt,At,oe,ke),ht.equals(bt)===!1&&(s.clearColor(Rt,At,oe,ke),ht.copy(bt))},reset:function(){H=!1,it=null,ht.set(-1,0,0,0)}}}function i(){let H=!1,bt=!1,it=null,ht=null,Rt=null;return{setReversed:function(At){if(bt!==At){const oe=t.get("EXT_clip_control");bt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT);const ke=Rt;Rt=null,this.setClear(ke)}bt=At},getReversed:function(){return bt},setTest:function(At){At?xt(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(At){it!==At&&!H&&(s.depthMask(At),it=At)},setFunc:function(At){if(bt&&(At=Fx[At]),ht!==At){switch(At){case xl:s.depthFunc(s.NEVER);break;case yl:s.depthFunc(s.ALWAYS);break;case Ml:s.depthFunc(s.LESS);break;case Vs:s.depthFunc(s.LEQUAL);break;case Sl:s.depthFunc(s.EQUAL);break;case wl:s.depthFunc(s.GEQUAL);break;case bl:s.depthFunc(s.GREATER);break;case Tl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ht=At}},setLocked:function(At){H=At},setClear:function(At){Rt!==At&&(bt&&(At=1-At),s.clearDepth(At),Rt=At)},reset:function(){H=!1,it=null,ht=null,Rt=null,bt=!1}}}function o(){let H=!1,bt=null,it=null,ht=null,Rt=null,At=null,oe=null,ke=null,en=null;return{setTest:function(Te){H||(Te?xt(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(Te){bt!==Te&&!H&&(s.stencilMask(Te),bt=Te)},setFunc:function(Te,vn,Hn){(it!==Te||ht!==vn||Rt!==Hn)&&(s.stencilFunc(Te,vn,Hn),it=Te,ht=vn,Rt=Hn)},setOp:function(Te,vn,Hn){(At!==Te||oe!==vn||ke!==Hn)&&(s.stencilOp(Te,vn,Hn),At=Te,oe=vn,ke=Hn)},setLocked:function(Te){H=Te},setClear:function(Te){en!==Te&&(s.clearStencil(Te),en=Te)},reset:function(){H=!1,bt=null,it=null,ht=null,Rt=null,At=null,oe=null,ke=null,en=null}}}const a=new e,l=new i,c=new o,u=new WeakMap,f=new WeakMap;let m={},d={},_=new WeakMap,g=[],M=null,S=!1,x=null,v=null,T=null,b=null,w=null,B=null,U=null,N=new se(0,0,0),F=0,P=!1,A=null,I=null,q=null,K=null,Z=null;const nt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,ct=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(X)[1]),tt=ct>=1):X.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),tt=ct>=2);let yt=null,rt={};const vt=s.getParameter(s.SCISSOR_BOX),Xt=s.getParameter(s.VIEWPORT),$t=new Xe().fromArray(vt),et=new Xe().fromArray(Xt);function at(H,bt,it,ht){const Rt=new Uint8Array(4),At=s.createTexture();s.bindTexture(H,At),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let oe=0;oe<it;oe++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(bt,0,s.RGBA,1,1,ht,0,s.RGBA,s.UNSIGNED_BYTE,Rt):s.texImage2D(bt+oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Rt);return At}const pt={};pt[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),pt[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pt[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),xt(s.DEPTH_TEST),l.setFunc(Vs),he(!1),ie(Ih),xt(s.CULL_FACE),V(wi);function xt(H){m[H]!==!0&&(s.enable(H),m[H]=!0)}function kt(H){m[H]!==!1&&(s.disable(H),m[H]=!1)}function Kt(H,bt){return d[H]!==bt?(s.bindFramebuffer(H,bt),d[H]=bt,H===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=bt),H===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=bt),!0):!1}function ne(H,bt){let it=g,ht=!1;if(H){it=_.get(bt),it===void 0&&(it=[],_.set(bt,it));const Rt=H.textures;if(it.length!==Rt.length||it[0]!==s.COLOR_ATTACHMENT0){for(let At=0,oe=Rt.length;At<oe;At++)it[At]=s.COLOR_ATTACHMENT0+At;it.length=Rt.length,ht=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,ht=!0);ht&&s.drawBuffers(it)}function Se(H){return M!==H?(s.useProgram(H),M=H,!0):!1}const ae={[is]:s.FUNC_ADD,[Gp]:s.FUNC_SUBTRACT,[Vp]:s.FUNC_REVERSE_SUBTRACT};ae[Wp]=s.MIN,ae[Xp]=s.MAX;const Ce={[Zp]:s.ZERO,[qp]:s.ONE,[Yp]:s.SRC_COLOR,[gl]:s.SRC_ALPHA,[tm]:s.SRC_ALPHA_SATURATE,[$p]:s.DST_COLOR,[Kp]:s.DST_ALPHA,[jp]:s.ONE_MINUS_SRC_COLOR,[vl]:s.ONE_MINUS_SRC_ALPHA,[Qp]:s.ONE_MINUS_DST_COLOR,[Jp]:s.ONE_MINUS_DST_ALPHA,[em]:s.CONSTANT_COLOR,[nm]:s.ONE_MINUS_CONSTANT_COLOR,[im]:s.CONSTANT_ALPHA,[sm]:s.ONE_MINUS_CONSTANT_ALPHA};function V(H,bt,it,ht,Rt,At,oe,ke,en,Te){if(H===wi){S===!0&&(kt(s.BLEND),S=!1);return}if(S===!1&&(xt(s.BLEND),S=!0),H!==Hp){if(H!==x||Te!==P){if((v!==is||w!==is)&&(s.blendEquation(s.FUNC_ADD),v=is,w=is),Te)switch(H){case ks:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _l:s.blendFunc(s.ONE,s.ONE);break;case Dh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _l:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Dh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}T=null,b=null,B=null,U=null,N.set(0,0,0),F=0,x=H,P=Te}return}Rt=Rt||bt,At=At||it,oe=oe||ht,(bt!==v||Rt!==w)&&(s.blendEquationSeparate(ae[bt],ae[Rt]),v=bt,w=Rt),(it!==T||ht!==b||At!==B||oe!==U)&&(s.blendFuncSeparate(Ce[it],Ce[ht],Ce[At],Ce[oe]),T=it,b=ht,B=At,U=oe),(ke.equals(N)===!1||en!==F)&&(s.blendColor(ke.r,ke.g,ke.b,en),N.copy(ke),F=en),x=H,P=!1}function Ke(H,bt){H.side===ye?kt(s.CULL_FACE):xt(s.CULL_FACE);let it=H.side===gn;bt&&(it=!it),he(it),H.blending===ks&&H.transparent===!1?V(wi):V(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),a.setMask(H.colorWrite);const ht=H.stencilWrite;c.setTest(ht),ht&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),be(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function he(H){A!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),A=H)}function ie(H){H!==Bp?(xt(s.CULL_FACE),H!==I&&(H===Ih?s.cullFace(s.BACK):H===kp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),I=H}function Gt(H){H!==q&&(tt&&s.lineWidth(H),q=H)}function be(H,bt,it){H?(xt(s.POLYGON_OFFSET_FILL),(K!==bt||Z!==it)&&(s.polygonOffset(bt,it),K=bt,Z=it)):kt(s.POLYGON_OFFSET_FILL)}function Zt(H){H?xt(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function D(H){H===void 0&&(H=s.TEXTURE0+nt-1),yt!==H&&(s.activeTexture(H),yt=H)}function C(H,bt,it){it===void 0&&(yt===null?it=s.TEXTURE0+nt-1:it=yt);let ht=rt[it];ht===void 0&&(ht={type:void 0,texture:void 0},rt[it]=ht),(ht.type!==H||ht.texture!==bt)&&(yt!==it&&(s.activeTexture(it),yt=it),s.bindTexture(H,bt||pt[H]),ht.type=H,ht.texture=bt)}function j(){const H=rt[yt];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function lt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Lt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Wt(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function jt(H){$t.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),$t.copy(H))}function Dt(H){et.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),et.copy(H))}function ge(H,bt){let it=f.get(bt);it===void 0&&(it=new WeakMap,f.set(bt,it));let ht=it.get(H);ht===void 0&&(ht=s.getUniformBlockIndex(bt,H.name),it.set(H,ht))}function te(H,bt){const ht=f.get(bt).get(H);u.get(bt)!==ht&&(s.uniformBlockBinding(bt,ht,H.__bindingPointIndex),u.set(bt,ht))}function Ie(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),l.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},yt=null,rt={},d={},_=new WeakMap,g=[],M=null,S=!1,x=null,v=null,T=null,b=null,w=null,B=null,U=null,N=new se(0,0,0),F=0,P=!1,A=null,I=null,q=null,K=null,Z=null,$t.set(0,0,s.canvas.width,s.canvas.height),et.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:xt,disable:kt,bindFramebuffer:Kt,drawBuffers:ne,useProgram:Se,setBlending:V,setMaterial:Ke,setFlipSided:he,setCullFace:ie,setLineWidth:Gt,setPolygonOffset:be,setScissorTest:Zt,activeTexture:D,bindTexture:C,unbindTexture:j,compressedTexImage2D:lt,compressedTexImage3D:ut,texImage2D:Pt,texImage3D:Wt,updateUBOMapping:ge,uniformBlockBinding:te,texStorage2D:ue,texStorage3D:mt,texSubImage2D:st,texSubImage3D:Ut,compressedTexSubImage2D:wt,compressedTexSubImage3D:Lt,scissor:jt,viewport:Dt,reset:Ie}}function Pu(s,t,e,i){const o=Bx(i);switch(e){case Af:return s*t;case Pf:return s*t;case Rf:return s*t*2;case vc:return s*t/o.components*o.byteLength;case xc:return s*t/o.components*o.byteLength;case Lf:return s*t*2/o.components*o.byteLength;case yc:return s*t*2/o.components*o.byteLength;case Cf:return s*t*3/o.components*o.byteLength;case Yn:return s*t*4/o.components*o.byteLength;case Mc:return s*t*4/o.components*o.byteLength;case Hr:case Gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Rl:case Il:return Math.max(s,16)*Math.max(t,8)/4;case Pl:case Ll:return Math.max(s,8)*Math.max(t,8)/2;case Dl:case Ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Xr:case Kl:case Jl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case If:case $l:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ql:case tc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bx(s){switch(s){case Ei:case bf:return{byteLength:1,components:1};case Fo:case Tf:case bi:return{byteLength:2,components:1};case _c:case gc:return{byteLength:2,components:4};case rs:case mc:case li:return{byteLength:4,components:1};case Ef:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function kx(s,t,e,i,o,a,l){const c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new St,m=new WeakMap;let d;const _=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(D,C){return g?new OffscreenCanvas(D,C):Bo("canvas")}function S(D,C,j){let lt=1;const ut=Zt(D);if((ut.width>j||ut.height>j)&&(lt=j/Math.max(ut.width,ut.height)),lt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const st=Math.floor(lt*ut.width),Ut=Math.floor(lt*ut.height);d===void 0&&(d=M(st,Ut));const wt=C?M(st,Ut):d;return wt.width=st,wt.height=Ut,wt.getContext("2d").drawImage(D,0,0,st,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+st+"x"+Ut+")."),wt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),D;return D}function x(D){return D.generateMipmaps}function v(D){s.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(D,C,j,lt,ut=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let st=C;if(C===s.RED&&(j===s.FLOAT&&(st=s.R32F),j===s.HALF_FLOAT&&(st=s.R16F),j===s.UNSIGNED_BYTE&&(st=s.R8)),C===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(st=s.R8UI),j===s.UNSIGNED_SHORT&&(st=s.R16UI),j===s.UNSIGNED_INT&&(st=s.R32UI),j===s.BYTE&&(st=s.R8I),j===s.SHORT&&(st=s.R16I),j===s.INT&&(st=s.R32I)),C===s.RG&&(j===s.FLOAT&&(st=s.RG32F),j===s.HALF_FLOAT&&(st=s.RG16F),j===s.UNSIGNED_BYTE&&(st=s.RG8)),C===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(st=s.RG8UI),j===s.UNSIGNED_SHORT&&(st=s.RG16UI),j===s.UNSIGNED_INT&&(st=s.RG32UI),j===s.BYTE&&(st=s.RG8I),j===s.SHORT&&(st=s.RG16I),j===s.INT&&(st=s.RG32I)),C===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(st=s.RGB8UI),j===s.UNSIGNED_SHORT&&(st=s.RGB16UI),j===s.UNSIGNED_INT&&(st=s.RGB32UI),j===s.BYTE&&(st=s.RGB8I),j===s.SHORT&&(st=s.RGB16I),j===s.INT&&(st=s.RGB32I)),C===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(st=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(st=s.RGBA16UI),j===s.UNSIGNED_INT&&(st=s.RGBA32UI),j===s.BYTE&&(st=s.RGBA8I),j===s.SHORT&&(st=s.RGBA16I),j===s.INT&&(st=s.RGBA32I)),C===s.RGB&&j===s.UNSIGNED_INT_5_9_9_9_REV&&(st=s.RGB9_E5),C===s.RGBA){const Ut=ut?sa:Me.getTransfer(lt);j===s.FLOAT&&(st=s.RGBA32F),j===s.HALF_FLOAT&&(st=s.RGBA16F),j===s.UNSIGNED_BYTE&&(st=Ut===Ue?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(st=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(st=s.RGB5_A1)}return(st===s.R16F||st===s.R32F||st===s.RG16F||st===s.RG32F||st===s.RGBA16F||st===s.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function w(D,C){let j;return D?C===null||C===rs||C===Zs?j=s.DEPTH24_STENCIL8:C===li?j=s.DEPTH32F_STENCIL8:C===Fo&&(j=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===rs||C===Zs?j=s.DEPTH_COMPONENT24:C===li?j=s.DEPTH_COMPONENT32F:C===Fo&&(j=s.DEPTH_COMPONENT16),j}function B(D,C){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==un&&D.minFilter!==ai?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function U(D){const C=D.target;C.removeEventListener("dispose",U),F(C),C.isVideoTexture&&m.delete(C)}function N(D){const C=D.target;C.removeEventListener("dispose",N),A(C)}function F(D){const C=i.get(D);if(C.__webglInit===void 0)return;const j=D.source,lt=_.get(j);if(lt){const ut=lt[C.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&P(D),Object.keys(lt).length===0&&_.delete(j)}i.remove(D)}function P(D){const C=i.get(D);s.deleteTexture(C.__webglTexture);const j=D.source,lt=_.get(j);delete lt[C.__cacheKey],l.memory.textures--}function A(D){const C=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(C.__webglFramebuffer[lt]))for(let ut=0;ut<C.__webglFramebuffer[lt].length;ut++)s.deleteFramebuffer(C.__webglFramebuffer[lt][ut]);else s.deleteFramebuffer(C.__webglFramebuffer[lt]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[lt])}else{if(Array.isArray(C.__webglFramebuffer))for(let lt=0;lt<C.__webglFramebuffer.length;lt++)s.deleteFramebuffer(C.__webglFramebuffer[lt]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let lt=0;lt<C.__webglColorRenderbuffer.length;lt++)C.__webglColorRenderbuffer[lt]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[lt]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const j=D.textures;for(let lt=0,ut=j.length;lt<ut;lt++){const st=i.get(j[lt]);st.__webglTexture&&(s.deleteTexture(st.__webglTexture),l.memory.textures--),i.remove(j[lt])}i.remove(D)}let I=0;function q(){I=0}function K(){const D=I;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),I+=1,D}function Z(D){const C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function nt(D,C){const j=i.get(D);if(D.isVideoTexture&&Gt(D),D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){const lt=D.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(j,D,C);return}}e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+C)}function tt(D,C){const j=i.get(D);if(D.version>0&&j.__version!==D.version){et(j,D,C);return}e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+C)}function ct(D,C){const j=i.get(D);if(D.version>0&&j.__version!==D.version){et(j,D,C);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+C)}function X(D,C){const j=i.get(D);if(D.version>0&&j.__version!==D.version){at(j,D,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+C)}const yt={[Kn]:s.REPEAT,[ri]:s.CLAMP_TO_EDGE,[Cl]:s.MIRRORED_REPEAT},rt={[un]:s.NEAREST,[dm]:s.NEAREST_MIPMAP_NEAREST,[ur]:s.NEAREST_MIPMAP_LINEAR,[ai]:s.LINEAR,[Oa]:s.LINEAR_MIPMAP_NEAREST,[os]:s.LINEAR_MIPMAP_LINEAR},vt={[gm]:s.NEVER,[wm]:s.ALWAYS,[vm]:s.LESS,[Df]:s.LEQUAL,[xm]:s.EQUAL,[Sm]:s.GEQUAL,[ym]:s.GREATER,[Mm]:s.NOTEQUAL};function Xt(D,C){if(C.type===li&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===ai||C.magFilter===Oa||C.magFilter===ur||C.magFilter===os||C.minFilter===ai||C.minFilter===Oa||C.minFilter===ur||C.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,yt[C.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,yt[C.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,yt[C.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,rt[C.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,rt[C.minFilter]),C.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,vt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===un||C.minFilter!==ur&&C.minFilter!==os||C.type===li&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function $t(D,C){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",U));const lt=C.source;let ut=_.get(lt);ut===void 0&&(ut={},_.set(lt,ut));const st=Z(C);if(st!==D.__cacheKey){ut[st]===void 0&&(ut[st]={texture:s.createTexture(),usedTimes:0},l.memory.textures++,j=!0),ut[st].usedTimes++;const Ut=ut[D.__cacheKey];Ut!==void 0&&(ut[D.__cacheKey].usedTimes--,Ut.usedTimes===0&&P(C)),D.__cacheKey=st,D.__webglTexture=ut[st].texture}return j}function et(D,C,j){let lt=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(lt=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(lt=s.TEXTURE_3D);const ut=$t(D,C),st=C.source;e.bindTexture(lt,D.__webglTexture,s.TEXTURE0+j);const Ut=i.get(st);if(st.version!==Ut.__version||ut===!0){e.activeTexture(s.TEXTURE0+j);const wt=Me.getPrimaries(Me.workingColorSpace),Lt=C.colorSpace===Fi?null:Me.getPrimaries(C.colorSpace),ue=C.colorSpace===Fi||wt===Lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let mt=S(C.image,!1,o.maxTextureSize);mt=be(C,mt);const Pt=a.convert(C.format,C.colorSpace),Wt=a.convert(C.type);let jt=b(C.internalFormat,Pt,Wt,C.colorSpace,C.isVideoTexture);Xt(lt,C);let Dt;const ge=C.mipmaps,te=C.isVideoTexture!==!0,Ie=Ut.__version===void 0||ut===!0,H=st.dataReady,bt=B(C,mt);if(C.isDepthTexture)jt=w(C.format===qs,C.type),Ie&&(te?e.texStorage2D(s.TEXTURE_2D,1,jt,mt.width,mt.height):e.texImage2D(s.TEXTURE_2D,0,jt,mt.width,mt.height,0,Pt,Wt,null));else if(C.isDataTexture)if(ge.length>0){te&&Ie&&e.texStorage2D(s.TEXTURE_2D,bt,jt,ge[0].width,ge[0].height);for(let it=0,ht=ge.length;it<ht;it++)Dt=ge[it],te?H&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Dt.width,Dt.height,Pt,Wt,Dt.data):e.texImage2D(s.TEXTURE_2D,it,jt,Dt.width,Dt.height,0,Pt,Wt,Dt.data);C.generateMipmaps=!1}else te?(Ie&&e.texStorage2D(s.TEXTURE_2D,bt,jt,mt.width,mt.height),H&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt.width,mt.height,Pt,Wt,mt.data)):e.texImage2D(s.TEXTURE_2D,0,jt,mt.width,mt.height,0,Pt,Wt,mt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){te&&Ie&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,jt,ge[0].width,ge[0].height,mt.depth);for(let it=0,ht=ge.length;it<ht;it++)if(Dt=ge[it],C.format!==Yn)if(Pt!==null)if(te){if(H)if(C.layerUpdates.size>0){const Rt=Pu(Dt.width,Dt.height,C.format,C.type);for(const At of C.layerUpdates){const oe=Dt.data.subarray(At*Rt/Dt.data.BYTES_PER_ELEMENT,(At+1)*Rt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,At,Dt.width,Dt.height,1,Pt,oe)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Dt.width,Dt.height,mt.depth,Pt,Dt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,jt,Dt.width,Dt.height,mt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?H&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Dt.width,Dt.height,mt.depth,Pt,Wt,Dt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,jt,Dt.width,Dt.height,mt.depth,0,Pt,Wt,Dt.data)}else{te&&Ie&&e.texStorage2D(s.TEXTURE_2D,bt,jt,ge[0].width,ge[0].height);for(let it=0,ht=ge.length;it<ht;it++)Dt=ge[it],C.format!==Yn?Pt!==null?te?H&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,Dt.width,Dt.height,Pt,Dt.data):e.compressedTexImage2D(s.TEXTURE_2D,it,jt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?H&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Dt.width,Dt.height,Pt,Wt,Dt.data):e.texImage2D(s.TEXTURE_2D,it,jt,Dt.width,Dt.height,0,Pt,Wt,Dt.data)}else if(C.isDataArrayTexture)if(te){if(Ie&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,jt,mt.width,mt.height,mt.depth),H)if(C.layerUpdates.size>0){const it=Pu(mt.width,mt.height,C.format,C.type);for(const ht of C.layerUpdates){const Rt=mt.data.subarray(ht*it/mt.data.BYTES_PER_ELEMENT,(ht+1)*it/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ht,mt.width,mt.height,1,Pt,Wt,Rt)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Pt,Wt,mt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,jt,mt.width,mt.height,mt.depth,0,Pt,Wt,mt.data);else if(C.isData3DTexture)te?(Ie&&e.texStorage3D(s.TEXTURE_3D,bt,jt,mt.width,mt.height,mt.depth),H&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Pt,Wt,mt.data)):e.texImage3D(s.TEXTURE_3D,0,jt,mt.width,mt.height,mt.depth,0,Pt,Wt,mt.data);else if(C.isFramebufferTexture){if(Ie)if(te)e.texStorage2D(s.TEXTURE_2D,bt,jt,mt.width,mt.height);else{let it=mt.width,ht=mt.height;for(let Rt=0;Rt<bt;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,jt,it,ht,0,Pt,Wt,null),it>>=1,ht>>=1}}else if(ge.length>0){if(te&&Ie){const it=Zt(ge[0]);e.texStorage2D(s.TEXTURE_2D,bt,jt,it.width,it.height)}for(let it=0,ht=ge.length;it<ht;it++)Dt=ge[it],te?H&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Pt,Wt,Dt):e.texImage2D(s.TEXTURE_2D,it,jt,Pt,Wt,Dt);C.generateMipmaps=!1}else if(te){if(Ie){const it=Zt(mt);e.texStorage2D(s.TEXTURE_2D,bt,jt,it.width,it.height)}H&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,Wt,mt)}else e.texImage2D(s.TEXTURE_2D,0,jt,Pt,Wt,mt);x(C)&&v(lt),Ut.__version=st.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function at(D,C,j){if(C.image.length!==6)return;const lt=$t(D,C),ut=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+j);const st=i.get(ut);if(ut.version!==st.__version||lt===!0){e.activeTexture(s.TEXTURE0+j);const Ut=Me.getPrimaries(Me.workingColorSpace),wt=C.colorSpace===Fi?null:Me.getPrimaries(C.colorSpace),Lt=C.colorSpace===Fi||Ut===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const ue=C.isCompressedTexture||C.image[0].isCompressedTexture,mt=C.image[0]&&C.image[0].isDataTexture,Pt=[];for(let ht=0;ht<6;ht++)!ue&&!mt?Pt[ht]=S(C.image[ht],!0,o.maxCubemapSize):Pt[ht]=mt?C.image[ht].image:C.image[ht],Pt[ht]=be(C,Pt[ht]);const Wt=Pt[0],jt=a.convert(C.format,C.colorSpace),Dt=a.convert(C.type),ge=b(C.internalFormat,jt,Dt,C.colorSpace),te=C.isVideoTexture!==!0,Ie=st.__version===void 0||lt===!0,H=ut.dataReady;let bt=B(C,Wt);Xt(s.TEXTURE_CUBE_MAP,C);let it;if(ue){te&&Ie&&e.texStorage2D(s.TEXTURE_CUBE_MAP,bt,ge,Wt.width,Wt.height);for(let ht=0;ht<6;ht++){it=Pt[ht].mipmaps;for(let Rt=0;Rt<it.length;Rt++){const At=it[Rt];C.format!==Yn?jt!==null?te?H&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Rt,0,0,At.width,At.height,jt,At.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Rt,ge,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Rt,0,0,At.width,At.height,jt,Dt,At.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Rt,ge,At.width,At.height,0,jt,Dt,At.data)}}}else{if(it=C.mipmaps,te&&Ie){it.length>0&&bt++;const ht=Zt(Pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,bt,ge,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(mt){te?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Pt[ht].width,Pt[ht].height,jt,Dt,Pt[ht].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ge,Pt[ht].width,Pt[ht].height,0,jt,Dt,Pt[ht].data);for(let Rt=0;Rt<it.length;Rt++){const oe=it[Rt].image[ht].image;te?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Rt+1,0,0,oe.width,oe.height,jt,Dt,oe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Rt+1,ge,oe.width,oe.height,0,jt,Dt,oe.data)}}else{te?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,jt,Dt,Pt[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ge,jt,Dt,Pt[ht]);for(let Rt=0;Rt<it.length;Rt++){const At=it[Rt];te?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Rt+1,0,0,jt,Dt,At.image[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Rt+1,ge,jt,Dt,At.image[ht])}}}x(C)&&v(s.TEXTURE_CUBE_MAP),st.__version=ut.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function pt(D,C,j,lt,ut,st){const Ut=a.convert(j.format,j.colorSpace),wt=a.convert(j.type),Lt=b(j.internalFormat,Ut,wt,j.colorSpace),ue=i.get(C),mt=i.get(j);if(mt.__renderTarget=C,!ue.__hasExternalTextures){const Pt=Math.max(1,C.width>>st),Wt=Math.max(1,C.height>>st);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,st,Lt,Pt,Wt,C.depth,0,Ut,wt,null):e.texImage2D(ut,st,Lt,Pt,Wt,0,Ut,wt,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),ie(C)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,ut,mt.__webglTexture,0,he(C)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,lt,ut,mt.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function xt(D,C,j){if(s.bindRenderbuffer(s.RENDERBUFFER,D),C.depthBuffer){const lt=C.depthTexture,ut=lt&&lt.isDepthTexture?lt.type:null,st=w(C.stencilBuffer,ut),Ut=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=he(C);ie(C)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt,st,C.width,C.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,st,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,st,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ut,s.RENDERBUFFER,D)}else{const lt=C.textures;for(let ut=0;ut<lt.length;ut++){const st=lt[ut],Ut=a.convert(st.format,st.colorSpace),wt=a.convert(st.type),Lt=b(st.internalFormat,Ut,wt,st.colorSpace),ue=he(C);j&&ie(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,Lt,C.width,C.height):ie(C)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,Lt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Lt,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function kt(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=i.get(C.depthTexture);lt.__renderTarget=C,(!lt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),nt(C.depthTexture,0);const ut=lt.__webglTexture,st=he(C);if(C.depthTexture.format===Hs)ie(C)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0);else if(C.depthTexture.format===qs)ie(C)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Kt(D){const C=i.get(D),j=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){const lt=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),lt){const ut=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,lt.removeEventListener("dispose",ut)};lt.addEventListener("dispose",ut),C.__depthDisposeCallback=ut}C.__boundDepthTexture=lt}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");kt(C.__webglFramebuffer,D)}else if(j){C.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[lt]),C.__webglDepthbuffer[lt]===void 0)C.__webglDepthbuffer[lt]=s.createRenderbuffer(),xt(C.__webglDepthbuffer[lt],D,!1);else{const ut=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=C.__webglDepthbuffer[lt];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,st)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),xt(C.__webglDepthbuffer,D,!1);else{const lt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,ut)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(D,C,j){const lt=i.get(D);C!==void 0&&pt(lt.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Kt(D)}function Se(D){const C=D.texture,j=i.get(D),lt=i.get(C);D.addEventListener("dispose",N);const ut=D.textures,st=D.isWebGLCubeRenderTarget===!0,Ut=ut.length>1;if(Ut||(lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture()),lt.__version=C.version,l.memory.textures++),st){j.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer[wt]=[];for(let Lt=0;Lt<C.mipmaps.length;Lt++)j.__webglFramebuffer[wt][Lt]=s.createFramebuffer()}else j.__webglFramebuffer[wt]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer=[];for(let wt=0;wt<C.mipmaps.length;wt++)j.__webglFramebuffer[wt]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Ut)for(let wt=0,Lt=ut.length;wt<Lt;wt++){const ue=i.get(ut[wt]);ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture(),l.memory.textures++)}if(D.samples>0&&ie(D)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let wt=0;wt<ut.length;wt++){const Lt=ut[wt];j.__webglColorRenderbuffer[wt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[wt]);const ue=a.convert(Lt.format,Lt.colorSpace),mt=a.convert(Lt.type),Pt=b(Lt.internalFormat,ue,mt,Lt.colorSpace,D.isXRRenderTarget===!0),Wt=he(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,Pt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,j.__webglColorRenderbuffer[wt])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),xt(j.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,lt.__webglTexture),Xt(s.TEXTURE_CUBE_MAP,C);for(let wt=0;wt<6;wt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Lt=0;Lt<C.mipmaps.length;Lt++)pt(j.__webglFramebuffer[wt][Lt],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt);else pt(j.__webglFramebuffer[wt],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);x(C)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let wt=0,Lt=ut.length;wt<Lt;wt++){const ue=ut[wt],mt=i.get(ue);e.bindTexture(s.TEXTURE_2D,mt.__webglTexture),Xt(s.TEXTURE_2D,ue),pt(j.__webglFramebuffer,D,ue,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,0),x(ue)&&v(s.TEXTURE_2D)}e.unbindTexture()}else{let wt=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(wt=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(wt,lt.__webglTexture),Xt(wt,C),C.mipmaps&&C.mipmaps.length>0)for(let Lt=0;Lt<C.mipmaps.length;Lt++)pt(j.__webglFramebuffer[Lt],D,C,s.COLOR_ATTACHMENT0,wt,Lt);else pt(j.__webglFramebuffer,D,C,s.COLOR_ATTACHMENT0,wt,0);x(C)&&v(wt),e.unbindTexture()}D.depthBuffer&&Kt(D)}function ae(D){const C=D.textures;for(let j=0,lt=C.length;j<lt;j++){const ut=C[j];if(x(ut)){const st=T(D),Ut=i.get(ut).__webglTexture;e.bindTexture(st,Ut),v(st),e.unbindTexture()}}}const Ce=[],V=[];function Ke(D){if(D.samples>0){if(ie(D)===!1){const C=D.textures,j=D.width,lt=D.height;let ut=s.COLOR_BUFFER_BIT;const st=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ut=i.get(D),wt=C.length>1;if(wt)for(let Lt=0;Lt<C.length;Lt++)e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Lt=0;Lt<C.length;Lt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),wt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);const ue=i.get(C[Lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ue,0)}s.blitFramebuffer(0,0,j,lt,0,0,j,lt,ut,s.NEAREST),u===!0&&(Ce.length=0,V.length=0,Ce.push(s.COLOR_ATTACHMENT0+Lt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ce.push(st),V.push(st),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),wt)for(let Lt=0;Lt<C.length;Lt++){e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);const ue=i.get(C[Lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,ue,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&u){const C=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function he(D){return Math.min(o.maxSamples,D.samples)}function ie(D){const C=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Gt(D){const C=l.render.frame;m.get(D)!==C&&(m.set(D,C),D.update())}function be(D,C){const j=D.colorSpace,lt=D.format,ut=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==Ks&&j!==Fi&&(Me.getTransfer(j)===Ue?(lt!==Yn||ut!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),C}function Zt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(f.width=D.displayWidth,f.height=D.displayHeight):(f.width=D.width,f.height=D.height),f}this.allocateTextureUnit=K,this.resetTextureUnits=q,this.setTexture2D=nt,this.setTexture2DArray=tt,this.setTexture3D=ct,this.setTextureCube=X,this.rebindTextures=ne,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ie}function Hx(s,t){function e(i,o=Fi){let a;const l=Me.getTransfer(o);if(i===Ei)return s.UNSIGNED_BYTE;if(i===_c)return s.UNSIGNED_SHORT_4_4_4_4;if(i===gc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Ef)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===bf)return s.BYTE;if(i===Tf)return s.SHORT;if(i===Fo)return s.UNSIGNED_SHORT;if(i===mc)return s.INT;if(i===rs)return s.UNSIGNED_INT;if(i===li)return s.FLOAT;if(i===bi)return s.HALF_FLOAT;if(i===Af)return s.ALPHA;if(i===Cf)return s.RGB;if(i===Yn)return s.RGBA;if(i===Pf)return s.LUMINANCE;if(i===Rf)return s.LUMINANCE_ALPHA;if(i===Hs)return s.DEPTH_COMPONENT;if(i===qs)return s.DEPTH_STENCIL;if(i===vc)return s.RED;if(i===xc)return s.RED_INTEGER;if(i===Lf)return s.RG;if(i===yc)return s.RG_INTEGER;if(i===Mc)return s.RGBA_INTEGER;if(i===Hr||i===Gr||i===Vr||i===Wr)if(l===Ue)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Hr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Hr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pl||i===Rl||i===Ll||i===Il)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Pl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ll)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Il)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dl||i===Ul||i===Nl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Dl||i===Ul)return l===Ue?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Nl)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ol||i===Fl||i===zl||i===Bl||i===kl||i===Hl||i===Gl||i===Vl||i===Wl||i===Xl||i===Zl||i===ql||i===Yl||i===jl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ol)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zl)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kl)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hl)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gl)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wl)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xl)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zl)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jl)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xr||i===Kl||i===Jl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Xr)return l===Ue?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===If||i===$l||i===Ql||i===tc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Xr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===$l)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ql)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class Gx extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ve extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vx={type:"move"};class cl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let o=null,a=null,l=null;const c=this._targetRay,u=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){l=!0;for(const S of t.hand.values()){const x=e.getJointPose(S,i),v=this._getHandJoint(f,S);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}const m=f.joints["index-finger-tip"],d=f.joints["thumb-tip"],_=m.position.distanceTo(d.position),g=.02,M=.005;f.inputState.pinching&&_>g+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&_<=g-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1));c!==null&&(o=e.getPose(t.targetRaySpace,i),o===null&&a!==null&&(o=a),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Vx)))}return c!==null&&(c.visible=o!==null),u!==null&&(u.visible=a!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`;class Zx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const o=new fn,a=t.properties.get(o);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Pn({vertexShader:Wx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new O(new we(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qx extends Js{constructor(t,e){super();const i=this;let o=null,a=1,l=null,c="local-floor",u=1,f=null,m=null,d=null,_=null,g=null,M=null;const S=new Zx,x=e.getContextAttributes();let v=null,T=null;const b=[],w=[],B=new St;let U=null;const N=new Un;N.viewport=new Xe;const F=new Un;F.viewport=new Xe;const P=[N,F],A=new Gx;let I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let at=b[et];return at===void 0&&(at=new cl,b[et]=at),at.getTargetRaySpace()},this.getControllerGrip=function(et){let at=b[et];return at===void 0&&(at=new cl,b[et]=at),at.getGripSpace()},this.getHand=function(et){let at=b[et];return at===void 0&&(at=new cl,b[et]=at),at.getHandSpace()};function K(et){const at=w.indexOf(et.inputSource);if(at===-1)return;const pt=b[at];pt!==void 0&&(pt.update(et.inputSource,et.frame,f||l),pt.dispatchEvent({type:et.type,data:et.inputSource}))}function Z(){o.removeEventListener("select",K),o.removeEventListener("selectstart",K),o.removeEventListener("selectend",K),o.removeEventListener("squeeze",K),o.removeEventListener("squeezestart",K),o.removeEventListener("squeezeend",K),o.removeEventListener("end",Z),o.removeEventListener("inputsourceschange",nt);for(let et=0;et<b.length;et++){const at=w[et];at!==null&&(w[et]=null,b[et].disconnect(at))}I=null,q=null,S.reset(),t.setRenderTarget(v),g=null,_=null,d=null,o=null,T=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(U),t.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){a=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){c=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(et){f=et},this.getBaseLayer=function(){return _!==null?_:g},this.getBinding=function(){return d},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(et){if(o=et,o!==null){if(v=t.getRenderTarget(),o.addEventListener("select",K),o.addEventListener("selectstart",K),o.addEventListener("selectend",K),o.addEventListener("squeeze",K),o.addEventListener("squeezestart",K),o.addEventListener("squeezeend",K),o.addEventListener("end",Z),o.addEventListener("inputsourceschange",nt),x.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(B),o.renderState.layers===void 0){const at={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(o,e,at),o.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new jn(g.framebufferWidth,g.framebufferHeight,{format:Yn,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let at=null,pt=null,xt=null;x.depth&&(xt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=x.stencil?qs:Hs,pt=x.stencil?Zs:rs);const kt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:a};d=new XRWebGLBinding(o,e),_=d.createProjectionLayer(kt),o.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),T=new jn(_.textureWidth,_.textureHeight,{format:Yn,type:Ei,depthTexture:new Zf(_.textureWidth,_.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(u),f=null,l=await o.requestReferenceSpace(c),$t.setContext(o),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function nt(et){for(let at=0;at<et.removed.length;at++){const pt=et.removed[at],xt=w.indexOf(pt);xt>=0&&(w[xt]=null,b[xt].disconnect(pt))}for(let at=0;at<et.added.length;at++){const pt=et.added[at];let xt=w.indexOf(pt);if(xt===-1){for(let Kt=0;Kt<b.length;Kt++)if(Kt>=w.length){w.push(pt),xt=Kt;break}else if(w[Kt]===null){w[Kt]=pt,xt=Kt;break}if(xt===-1)break}const kt=b[xt];kt&&kt.connect(pt)}}const tt=new k,ct=new k;function X(et,at,pt){tt.setFromMatrixPosition(at.matrixWorld),ct.setFromMatrixPosition(pt.matrixWorld);const xt=tt.distanceTo(ct),kt=at.projectionMatrix.elements,Kt=pt.projectionMatrix.elements,ne=kt[14]/(kt[10]-1),Se=kt[14]/(kt[10]+1),ae=(kt[9]+1)/kt[5],Ce=(kt[9]-1)/kt[5],V=(kt[8]-1)/kt[0],Ke=(Kt[8]+1)/Kt[0],he=ne*V,ie=ne*Ke,Gt=xt/(-V+Ke),be=Gt*-V;if(at.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(be),et.translateZ(Gt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),kt[10]===-1)et.projectionMatrix.copy(at.projectionMatrix),et.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Zt=ne+Gt,D=Se+Gt,C=he-be,j=ie+(xt-be),lt=ae*Se/D*Zt,ut=Ce*Se/D*Zt;et.projectionMatrix.makePerspective(C,j,lt,ut,Zt,D),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function yt(et,at){at===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(at.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(o===null)return;let at=et.near,pt=et.far;S.texture!==null&&(S.depthNear>0&&(at=S.depthNear),S.depthFar>0&&(pt=S.depthFar)),A.near=F.near=N.near=at,A.far=F.far=N.far=pt,(I!==A.near||q!==A.far)&&(o.updateRenderState({depthNear:A.near,depthFar:A.far}),I=A.near,q=A.far),N.layers.mask=et.layers.mask|2,F.layers.mask=et.layers.mask|4,A.layers.mask=N.layers.mask|F.layers.mask;const xt=et.parent,kt=A.cameras;yt(A,xt);for(let Kt=0;Kt<kt.length;Kt++)yt(kt[Kt],xt);kt.length===2?X(A,N,F):A.projectionMatrix.copy(N.projectionMatrix),rt(et,A,xt)};function rt(et,at,pt){pt===null?et.matrix.copy(at.matrixWorld):(et.matrix.copy(pt.matrixWorld),et.matrix.invert(),et.matrix.multiply(at.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(at.projectionMatrix),et.projectionMatrixInverse.copy(at.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=zo*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(_===null&&g===null))return u},this.setFoveation=function(et){u=et,_!==null&&(_.fixedFoveation=et),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=et)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(A)};let vt=null;function Xt(et,at){if(m=at.getViewerPose(f||l),M=at,m!==null){const pt=m.views;g!==null&&(t.setRenderTargetFramebuffer(T,g.framebuffer),t.setRenderTarget(T));let xt=!1;pt.length!==A.cameras.length&&(A.cameras.length=0,xt=!0);for(let Kt=0;Kt<pt.length;Kt++){const ne=pt[Kt];let Se=null;if(g!==null)Se=g.getViewport(ne);else{const Ce=d.getViewSubImage(_,ne);Se=Ce.viewport,Kt===0&&(t.setRenderTargetTextures(T,Ce.colorTexture,_.ignoreDepthValues?void 0:Ce.depthStencilTexture),t.setRenderTarget(T))}let ae=P[Kt];ae===void 0&&(ae=new Un,ae.layers.enable(Kt),ae.viewport=new Xe,P[Kt]=ae),ae.matrix.fromArray(ne.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ne.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Se.x,Se.y,Se.width,Se.height),Kt===0&&(A.matrix.copy(ae.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),xt===!0&&A.cameras.push(ae)}const kt=o.enabledFeatures;if(kt&&kt.includes("depth-sensing")){const Kt=d.getDepthInformation(pt[0]);Kt&&Kt.isValid&&Kt.texture&&S.init(t,Kt,o.renderState)}}for(let pt=0;pt<b.length;pt++){const xt=w[pt],kt=b[pt];xt!==null&&kt!==void 0&&kt.update(xt,at,f||l)}vt&&vt(et,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),M=null}const $t=new Xf;$t.setAnimationLoop(Xt),this.setAnimationLoop=function(et){vt=et},this.dispose=function(){}}}const Qi=new Jn,Yx=new Oe;function jx(s,t){function e(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function i(x,v){v.color.getRGB(x.fogColor.value,Gf(s)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function o(x,v,T,b,w){v.isMeshBasicMaterial||v.isMeshLambertMaterial?a(x,v):v.isMeshToonMaterial?(a(x,v),d(x,v)):v.isMeshPhongMaterial?(a(x,v),m(x,v)):v.isMeshStandardMaterial?(a(x,v),_(x,v),v.isMeshPhysicalMaterial&&g(x,v,w)):v.isMeshMatcapMaterial?(a(x,v),M(x,v)):v.isMeshDepthMaterial?a(x,v):v.isMeshDistanceMaterial?(a(x,v),S(x,v)):v.isMeshNormalMaterial?a(x,v):v.isLineBasicMaterial?(l(x,v),v.isLineDashedMaterial&&c(x,v)):v.isPointsMaterial?u(x,v,T,b):v.isSpriteMaterial?f(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function a(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,e(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,e(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===gn&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,e(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===gn&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,e(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,e(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);const T=t.get(v),b=T.envMap,w=T.envMapRotation;b&&(x.envMap.value=b,Qi.copy(w),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),x.envMapRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(Qi)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,x.aoMapTransform))}function l(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,e(v.map,x.mapTransform))}function c(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function u(x,v,T,b){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*T,x.scale.value=b*.5,v.map&&(x.map.value=v.map,e(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function f(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,e(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function m(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function d(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function _(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function g(x,v,T){x.ior.value=v.ior,v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===gn&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=T.texture,x.transmissionSamplerSize.value.set(T.width,T.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,v){v.matcap&&(x.matcap.value=v.matcap)}function S(x,v){const T=t.get(v).light;x.referencePosition.value.setFromMatrixPosition(T.matrixWorld),x.nearDistance.value=T.shadow.camera.near,x.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Kx(s,t,e,i){let o={},a={},l=[];const c=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function u(T,b){const w=b.program;i.uniformBlockBinding(T,w)}function f(T,b){let w=o[T.id];w===void 0&&(M(T),w=m(T),o[T.id]=w,T.addEventListener("dispose",x));const B=b.program;i.updateUBOMapping(T,B);const U=t.render.frame;a[T.id]!==U&&(_(T),a[T.id]=U)}function m(T){const b=d();T.__bindingPointIndex=b;const w=s.createBuffer(),B=T.__size,U=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,B,U),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,w),w}function d(){for(let T=0;T<c;T++)if(l.indexOf(T)===-1)return l.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(T){const b=o[T.id],w=T.uniforms,B=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let U=0,N=w.length;U<N;U++){const F=Array.isArray(w[U])?w[U]:[w[U]];for(let P=0,A=F.length;P<A;P++){const I=F[P];if(g(I,U,P,B)===!0){const q=I.__offset,K=Array.isArray(I.value)?I.value:[I.value];let Z=0;for(let nt=0;nt<K.length;nt++){const tt=K[nt],ct=S(tt);typeof tt=="number"||typeof tt=="boolean"?(I.__data[0]=tt,s.bufferSubData(s.UNIFORM_BUFFER,q+Z,I.__data)):tt.isMatrix3?(I.__data[0]=tt.elements[0],I.__data[1]=tt.elements[1],I.__data[2]=tt.elements[2],I.__data[3]=0,I.__data[4]=tt.elements[3],I.__data[5]=tt.elements[4],I.__data[6]=tt.elements[5],I.__data[7]=0,I.__data[8]=tt.elements[6],I.__data[9]=tt.elements[7],I.__data[10]=tt.elements[8],I.__data[11]=0):(tt.toArray(I.__data,Z),Z+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,q,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(T,b,w,B){const U=T.value,N=b+"_"+w;if(B[N]===void 0)return typeof U=="number"||typeof U=="boolean"?B[N]=U:B[N]=U.clone(),!0;{const F=B[N];if(typeof U=="number"||typeof U=="boolean"){if(F!==U)return B[N]=U,!0}else if(F.equals(U)===!1)return F.copy(U),!0}return!1}function M(T){const b=T.uniforms;let w=0;const B=16;for(let N=0,F=b.length;N<F;N++){const P=Array.isArray(b[N])?b[N]:[b[N]];for(let A=0,I=P.length;A<I;A++){const q=P[A],K=Array.isArray(q.value)?q.value:[q.value];for(let Z=0,nt=K.length;Z<nt;Z++){const tt=K[Z],ct=S(tt),X=w%B,yt=X%ct.boundary,rt=X+yt;w+=yt,rt!==0&&B-rt<ct.storage&&(w+=B-rt),q.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=w,w+=ct.storage}}}const U=w%B;return U>0&&(w+=B-U),T.__size=w,T.__cache={},this}function S(T){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function x(T){const b=T.target;b.removeEventListener("dispose",x);const w=l.indexOf(b.__bindingPointIndex);l.splice(w,1),s.deleteBuffer(o[b.id]),delete o[b.id],delete a[b.id]}function v(){for(const T in o)s.deleteBuffer(o[T]);l=[],o={},a={}}return{bind:u,update:f,dispose:v}}class Jf{constructor(t={}){const{canvas:e=km(),context:i=null,depth:o=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:_=!1}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=l;const M=new Uint32Array(4),S=new Int32Array(4);let x=null,v=null;const T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this.toneMapping=Bi,this.toneMappingExposure=1;const w=this;let B=!1,U=0,N=0,F=null,P=-1,A=null;const I=new Xe,q=new Xe;let K=null;const Z=new se(0);let nt=0,tt=e.width,ct=e.height,X=1,yt=null,rt=null;const vt=new Xe(0,0,tt,ct),Xt=new Xe(0,0,tt,ct);let $t=!1;const et=new wc;let at=!1,pt=!1;const xt=new Oe,kt=new Oe,Kt=new k,ne=new Xe,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function Ce(){return F===null?X:1}let V=i;function Ke(R,G){return e.getContext(R,G)}try{const R={alpha:!0,depth:o,stencil:a,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dc}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",At,!1),V===null){const G="webgl2";if(V=Ke(G,R),V===null)throw Ke(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let he,ie,Gt,be,Zt,D,C,j,lt,ut,st,Ut,wt,Lt,ue,mt,Pt,Wt,jt,Dt,ge,te,Ie,H;function bt(){he=new nv(V),he.init(),te=new Hx(V,he),ie=new Kg(V,he,t,te),Gt=new zx(V,he),ie.reverseDepthBuffer&&_&&Gt.buffers.depth.setReversed(!0),be=new ov(V),Zt=new wx,D=new kx(V,he,Gt,Zt,ie,te,be),C=new $g(w),j=new ev(w),lt=new f_(V),Ie=new Yg(V,lt),ut=new iv(V,lt,be,Ie),st=new av(V,ut,lt,be),jt=new rv(V,ie,D),mt=new Jg(Zt),Ut=new Sx(w,C,j,he,ie,Ie,mt),wt=new jx(w,Zt),Lt=new Tx,ue=new Lx(he),Wt=new qg(w,C,j,Gt,st,g,u),Pt=new Ox(w,st,ie),H=new Kx(V,be,ie,Gt),Dt=new jg(V,he,be),ge=new sv(V,he,be),be.programs=Ut.programs,w.capabilities=ie,w.extensions=he,w.properties=Zt,w.renderLists=Lt,w.shadowMap=Pt,w.state=Gt,w.info=be}bt();const it=new qx(w,V);this.xr=it,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const R=he.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=he.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(tt,ct,!1))},this.getSize=function(R){return R.set(tt,ct)},this.setSize=function(R,G,J=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=R,ct=G,e.width=Math.floor(R*X),e.height=Math.floor(G*X),J===!0&&(e.style.width=R+"px",e.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(tt*X,ct*X).floor()},this.setDrawingBufferSize=function(R,G,J){tt=R,ct=G,X=J,e.width=Math.floor(R*J),e.height=Math.floor(G*J),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(vt)},this.setViewport=function(R,G,J,$){R.isVector4?vt.set(R.x,R.y,R.z,R.w):vt.set(R,G,J,$),Gt.viewport(I.copy(vt).multiplyScalar(X).round())},this.getScissor=function(R){return R.copy(Xt)},this.setScissor=function(R,G,J,$){R.isVector4?Xt.set(R.x,R.y,R.z,R.w):Xt.set(R,G,J,$),Gt.scissor(q.copy(Xt).multiplyScalar(X).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(R){Gt.setScissorTest($t=R)},this.setOpaqueSort=function(R){yt=R},this.setTransparentSort=function(R){rt=R},this.getClearColor=function(R){return R.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(R=!0,G=!0,J=!0){let $=0;if(R){let W=!1;if(F!==null){const gt=F.texture.format;W=gt===Mc||gt===yc||gt===xc}if(W){const gt=F.texture.type,Ct=gt===Ei||gt===rs||gt===Fo||gt===Zs||gt===_c||gt===gc,Ft=Wt.getClearColor(),zt=Wt.getClearAlpha(),ee=Ft.r,re=Ft.g,Ot=Ft.b;Ct?(M[0]=ee,M[1]=re,M[2]=Ot,M[3]=zt,V.clearBufferuiv(V.COLOR,0,M)):(S[0]=ee,S[1]=re,S[2]=Ot,S[3]=zt,V.clearBufferiv(V.COLOR,0,S))}else $|=V.COLOR_BUFFER_BIT}G&&($|=V.DEPTH_BUFFER_BIT),J&&($|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Lt.dispose(),ue.dispose(),Zt.dispose(),C.dispose(),j.dispose(),st.dispose(),Ie.dispose(),H.dispose(),Ut.dispose(),it.dispose(),it.removeEventListener("sessionstart",Yo),it.removeEventListener("sessionend",jo),hi.stop()};function ht(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const R=be.autoReset,G=Pt.enabled,J=Pt.autoUpdate,$=Pt.needsUpdate,W=Pt.type;bt(),be.autoReset=R,Pt.enabled=G,Pt.autoUpdate=J,Pt.needsUpdate=$,Pt.type=W}function At(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){const G=R.target;G.removeEventListener("dispose",oe),ke(G)}function ke(R){en(R),Zt.remove(R)}function en(R){const G=Zt.get(R).programs;G!==void 0&&(G.forEach(function(J){Ut.releaseProgram(J)}),R.isShaderMaterial&&Ut.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,J,$,W,gt){G===null&&(G=Se);const Ct=W.isMesh&&W.matrixWorld.determinant()<0,Ft=Ai(R,G,J,$,W);Gt.setMaterial($,Ct);let zt=J.index,ee=1;if($.wireframe===!0){if(zt=ut.getWireframeAttribute(J),zt===void 0)return;ee=2}const re=J.drawRange,Ot=J.attributes.position;let pe=re.start*ee,Pe=(re.start+re.count)*ee;gt!==null&&(pe=Math.max(pe,gt.start*ee),Pe=Math.min(Pe,(gt.start+gt.count)*ee)),zt!==null?(pe=Math.max(pe,0),Pe=Math.min(Pe,zt.count)):Ot!=null&&(pe=Math.max(pe,0),Pe=Math.min(Pe,Ot.count));const De=Pe-pe;if(De<0||De===1/0)return;Ie.setup(W,$,Ft,J,zt);let Ze,Nt=Dt;if(zt!==null&&(Ze=lt.get(zt),Nt=ge,Nt.setIndex(Ze)),W.isMesh)$.wireframe===!0?(Gt.setLineWidth($.wireframeLinewidth*Ce()),Nt.setMode(V.LINES)):Nt.setMode(V.TRIANGLES);else if(W.isLine){let Mt=$.linewidth;Mt===void 0&&(Mt=1),Gt.setLineWidth(Mt*Ce()),W.isLineSegments?Nt.setMode(V.LINES):W.isLineLoop?Nt.setMode(V.LINE_LOOP):Nt.setMode(V.LINE_STRIP)}else W.isPoints?Nt.setMode(V.POINTS):W.isSprite&&Nt.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Nt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))Nt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Mt=W._multiDrawStarts,Tn=W._multiDrawCounts,_e=W._multiDrawCount,nn=zt?lt.get(zt).bytesPerElement:1,ti=Zt.get($).currentProgram.getUniforms();for(let Yt=0;Yt<_e;Yt++)ti.setValue(V,"_gl_DrawID",Yt),Nt.render(Mt[Yt]/nn,Tn[Yt])}else if(W.isInstancedMesh)Nt.renderInstances(pe,De,W.count);else if(J.isInstancedBufferGeometry){const Mt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Tn=Math.min(J.instanceCount,Mt);Nt.renderInstances(pe,De,Tn)}else Nt.render(pe,De)};function Te(R,G,J){R.transparent===!0&&R.side===ye&&R.forceSinglePass===!1?(R.side=gn,R.needsUpdate=!0,Vi(R,G,J),R.side=ki,R.needsUpdate=!0,Vi(R,G,J),R.side=ye):Vi(R,G,J)}this.compile=function(R,G,J=null){J===null&&(J=R),v=ue.get(J),v.init(G),b.push(v),J.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),R!==J&&R.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights();const $=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const gt=W.material;if(gt)if(Array.isArray(gt))for(let Ct=0;Ct<gt.length;Ct++){const Ft=gt[Ct];Te(Ft,J,W),$.add(Ft)}else Te(gt,J,W),$.add(gt)}),b.pop(),v=null,$},this.compileAsync=function(R,G,J=null){const $=this.compile(R,G,J);return new Promise(W=>{function gt(){if($.forEach(function(Ct){Zt.get(Ct).currentProgram.isReady()&&$.delete(Ct)}),$.size===0){W(R);return}setTimeout(gt,10)}he.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let vn=null;function Hn(R){vn&&vn(R)}function Yo(){hi.stop()}function jo(){hi.start()}const hi=new Xf;hi.setAnimationLoop(Hn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(R){vn=R,it.setAnimationLoop(R),R===null?hi.stop():hi.start()},it.addEventListener("sessionstart",Yo),it.addEventListener("sessionend",jo),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(G),G=it.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,G,F),v=ue.get(R,b.length),v.init(G),b.push(v),kt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),et.setFromProjectionMatrix(kt),pt=this.localClippingEnabled,at=mt.init(this.clippingPlanes,pt),x=Lt.get(R,T.length),x.init(),T.push(x),it.enabled===!0&&it.isPresenting===!0){const gt=w.xr.getDepthSensingMesh();gt!==null&&bn(gt,G,-1/0,w.sortObjects)}bn(R,G,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(yt,rt),ae=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ae&&Wt.addToRenderList(x,R),this.info.render.frame++,at===!0&&mt.beginShadows();const J=v.state.shadowsArray;Pt.render(J,R,G),at===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=x.opaque,W=x.transmissive;if(v.setupLights(),G.isArrayCamera){const gt=G.cameras;if(W.length>0)for(let Ct=0,Ft=gt.length;Ct<Ft;Ct++){const zt=gt[Ct];no($,W,R,zt)}ae&&Wt.render(R);for(let Ct=0,Ft=gt.length;Ct<Ft;Ct++){const zt=gt[Ct];Ht(x,R,zt,zt.viewport)}}else W.length>0&&no($,W,R,G),ae&&Wt.render(R),Ht(x,R,G);F!==null&&(D.updateMultisampleRenderTarget(F),D.updateRenderTargetMipmap(F)),R.isScene===!0&&R.onAfterRender(w,R,G),Ie.resetDefaultState(),P=-1,A=null,b.pop(),b.length>0?(v=b[b.length-1],at===!0&&mt.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,T.pop(),T.length>0?x=T[T.length-1]:x=null};function bn(R,G,J,$){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||et.intersectsSprite(R)){$&&ne.setFromMatrixPosition(R.matrixWorld).applyMatrix4(kt);const Ct=st.update(R),Ft=R.material;Ft.visible&&x.push(R,Ct,Ft,J,ne.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||et.intersectsObject(R))){const Ct=st.update(R),Ft=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ne.copy(R.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),ne.copy(Ct.boundingSphere.center)),ne.applyMatrix4(R.matrixWorld).applyMatrix4(kt)),Array.isArray(Ft)){const zt=Ct.groups;for(let ee=0,re=zt.length;ee<re;ee++){const Ot=zt[ee],pe=Ft[Ot.materialIndex];pe&&pe.visible&&x.push(R,Ct,pe,J,ne.z,Ot)}}else Ft.visible&&x.push(R,Ct,Ft,J,ne.z,null)}}const gt=R.children;for(let Ct=0,Ft=gt.length;Ct<Ft;Ct++)bn(gt[Ct],G,J,$)}function Ht(R,G,J,$){const W=R.opaque,gt=R.transmissive,Ct=R.transparent;v.setupLightsView(J),at===!0&&mt.setGlobalState(w.clippingPlanes,J),$&&Gt.viewport(I.copy($)),W.length>0&&Gi(W,G,J),gt.length>0&&Gi(gt,G,J),Ct.length>0&&Gi(Ct,G,J),Gt.buffers.depth.setTest(!0),Gt.buffers.depth.setMask(!0),Gt.buffers.color.setMask(!0),Gt.setPolygonOffset(!1)}function no(R,G,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[$.id]===void 0&&(v.state.transmissionRenderTarget[$.id]=new jn(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?bi:Ei,minFilter:os,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));const gt=v.state.transmissionRenderTarget[$.id],Ct=$.viewport||I;gt.setSize(Ct.z,Ct.w);const Ft=w.getRenderTarget();w.setRenderTarget(gt),w.getClearColor(Z),nt=w.getClearAlpha(),nt<1&&w.setClearColor(16777215,.5),w.clear(),ae&&Wt.render(J);const zt=w.toneMapping;w.toneMapping=Bi;const ee=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),v.setupLightsView($),at===!0&&mt.setGlobalState(w.clippingPlanes,$),Gi(R,J,$),D.updateMultisampleRenderTarget(gt),D.updateRenderTargetMipmap(gt),he.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Ot=0,pe=G.length;Ot<pe;Ot++){const Pe=G[Ot],De=Pe.object,Ze=Pe.geometry,Nt=Pe.material,Mt=Pe.group;if(Nt.side===ye&&De.layers.test($.layers)){const Tn=Nt.side;Nt.side=gn,Nt.needsUpdate=!0,io(De,J,$,Ze,Nt,Mt),Nt.side=Tn,Nt.needsUpdate=!0,re=!0}}re===!0&&(D.updateMultisampleRenderTarget(gt),D.updateRenderTargetMipmap(gt))}w.setRenderTarget(Ft),w.setClearColor(Z,nt),ee!==void 0&&($.viewport=ee),w.toneMapping=zt}function Gi(R,G,J){const $=G.isScene===!0?G.overrideMaterial:null;for(let W=0,gt=R.length;W<gt;W++){const Ct=R[W],Ft=Ct.object,zt=Ct.geometry,ee=$===null?Ct.material:$,re=Ct.group;Ft.layers.test(J.layers)&&io(Ft,G,J,zt,ee,re)}}function io(R,G,J,$,W,gt){R.onBeforeRender(w,G,J,$,W,gt),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(w,G,J,$,R,gt),W.transparent===!0&&W.side===ye&&W.forceSinglePass===!1?(W.side=gn,W.needsUpdate=!0,w.renderBufferDirect(J,G,$,W,R,gt),W.side=ki,W.needsUpdate=!0,w.renderBufferDirect(J,G,$,W,R,gt),W.side=ye):w.renderBufferDirect(J,G,$,W,R,gt),R.onAfterRender(w,G,J,$,W,gt)}function Vi(R,G,J){G.isScene!==!0&&(G=Se);const $=Zt.get(R),W=v.state.lights,gt=v.state.shadowsArray,Ct=W.state.version,Ft=Ut.getParameters(R,W.state,gt,G,J),zt=Ut.getProgramCacheKey(Ft);let ee=$.programs;$.environment=R.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(R.isMeshStandardMaterial?j:C).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,ee===void 0&&(R.addEventListener("dispose",oe),ee=new Map,$.programs=ee);let re=ee.get(zt);if(re!==void 0){if($.currentProgram===re&&$.lightsStateVersion===Ct)return so(R,Ft),re}else Ft.uniforms=Ut.getUniforms(R),R.onBeforeCompile(Ft,w),re=Ut.acquireProgram(Ft,zt),ee.set(zt,re),$.uniforms=Ft.uniforms;const Ot=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ot.clippingPlanes=mt.uniform),so(R,Ft),$.needsLights=da(R),$.lightsStateVersion=Ct,$.needsLights&&(Ot.ambientLightColor.value=W.state.ambient,Ot.lightProbe.value=W.state.probe,Ot.directionalLights.value=W.state.directional,Ot.directionalLightShadows.value=W.state.directionalShadow,Ot.spotLights.value=W.state.spot,Ot.spotLightShadows.value=W.state.spotShadow,Ot.rectAreaLights.value=W.state.rectArea,Ot.ltc_1.value=W.state.rectAreaLTC1,Ot.ltc_2.value=W.state.rectAreaLTC2,Ot.pointLights.value=W.state.point,Ot.pointLightShadows.value=W.state.pointShadow,Ot.hemisphereLights.value=W.state.hemi,Ot.directionalShadowMap.value=W.state.directionalShadowMap,Ot.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ot.spotShadowMap.value=W.state.spotShadowMap,Ot.spotLightMatrix.value=W.state.spotLightMatrix,Ot.spotLightMap.value=W.state.spotLightMap,Ot.pointShadowMap.value=W.state.pointShadowMap,Ot.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=re,$.uniformsList=null,re}function fs(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=Zr.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function so(R,G){const J=Zt.get(R);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function Ai(R,G,J,$,W){G.isScene!==!0&&(G=Se),D.resetTextureUnits();const gt=G.fog,Ct=$.isMeshStandardMaterial?G.environment:null,Ft=F===null?w.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ks,zt=($.isMeshStandardMaterial?j:C).get($.envMap||Ct),ee=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,re=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ot=!!J.morphAttributes.position,pe=!!J.morphAttributes.normal,Pe=!!J.morphAttributes.color;let De=Bi;$.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(De=w.toneMapping);const Ze=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Nt=Ze!==void 0?Ze.length:0,Mt=Zt.get($),Tn=v.state.lights;if(at===!0&&(pt===!0||R!==A)){const En=R===A&&$.id===P;mt.setState($,R,En)}let _e=!1;$.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==Tn.state.version||Mt.outputColorSpace!==Ft||W.isBatchedMesh&&Mt.batching===!1||!W.isBatchedMesh&&Mt.batching===!0||W.isBatchedMesh&&Mt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Mt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Mt.instancing===!1||!W.isInstancedMesh&&Mt.instancing===!0||W.isSkinnedMesh&&Mt.skinning===!1||!W.isSkinnedMesh&&Mt.skinning===!0||W.isInstancedMesh&&Mt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Mt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Mt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Mt.instancingMorph===!1&&W.morphTexture!==null||Mt.envMap!==zt||$.fog===!0&&Mt.fog!==gt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==mt.numPlanes||Mt.numIntersection!==mt.numIntersection)||Mt.vertexAlphas!==ee||Mt.vertexTangents!==re||Mt.morphTargets!==Ot||Mt.morphNormals!==pe||Mt.morphColors!==Pe||Mt.toneMapping!==De||Mt.morphTargetsCount!==Nt)&&(_e=!0):(_e=!0,Mt.__version=$.version);let nn=Mt.currentProgram;_e===!0&&(nn=Vi($,G,W));let ti=!1,Yt=!1,Ne=!1;const Re=nn.getUniforms(),xn=Mt.uniforms;if(Gt.useProgram(nn.program)&&(ti=!0,Yt=!0,Ne=!0),$.id!==P&&(P=$.id,Yt=!0),ti||A!==R){Gt.buffers.depth.getReversed()?(xt.copy(R.projectionMatrix),Gm(xt),Vm(xt),Re.setValue(V,"projectionMatrix",xt)):Re.setValue(V,"projectionMatrix",R.projectionMatrix),Re.setValue(V,"viewMatrix",R.matrixWorldInverse);const Ln=Re.map.cameraPosition;Ln!==void 0&&Ln.setValue(V,Kt.setFromMatrixPosition(R.matrixWorld)),ie.logarithmicDepthBuffer&&Re.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Re.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),A!==R&&(A=R,Yt=!0,Ne=!0)}if(W.isSkinnedMesh){Re.setOptional(V,W,"bindMatrix"),Re.setOptional(V,W,"bindMatrixInverse");const En=W.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Re.setValue(V,"boneTexture",En.boneTexture,D))}W.isBatchedMesh&&(Re.setOptional(V,W,"batchingTexture"),Re.setValue(V,"batchingTexture",W._matricesTexture,D),Re.setOptional(V,W,"batchingIdTexture"),Re.setValue(V,"batchingIdTexture",W._indirectTexture,D),Re.setOptional(V,W,"batchingColorTexture"),W._colorsTexture!==null&&Re.setValue(V,"batchingColorTexture",W._colorsTexture,D));const sn=J.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&jt.update(W,J,nn),(Yt||Mt.receiveShadow!==W.receiveShadow)&&(Mt.receiveShadow=W.receiveShadow,Re.setValue(V,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(xn.envMap.value=zt,xn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(xn.envMapIntensity.value=G.environmentIntensity),Yt&&(Re.setValue(V,"toneMappingExposure",w.toneMappingExposure),Mt.needsLights&&Ko(xn,Ne),gt&&$.fog===!0&&wt.refreshFogUniforms(xn,gt),wt.refreshMaterialUniforms(xn,$,X,ct,v.state.transmissionRenderTarget[R.id]),Zr.upload(V,fs(Mt),xn,D)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Zr.upload(V,fs(Mt),xn,D),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Re.setValue(V,"center",W.center),Re.setValue(V,"modelViewMatrix",W.modelViewMatrix),Re.setValue(V,"normalMatrix",W.normalMatrix),Re.setValue(V,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const En=$.uniformsGroups;for(let Ln=0,dn=En.length;Ln<dn;Ln++){const Ge=En[Ln];H.update(Ge,nn),H.bind(Ge,nn)}}return nn}function Ko(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function da(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(R,G,J){Zt.get(R.texture).__webglTexture=G,Zt.get(R.depthTexture).__webglTexture=J;const $=Zt.get(R);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=J===void 0,$.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,G){const J=Zt.get(R);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,J=0){F=R,U=G,N=J;let $=!0,W=null,gt=!1,Ct=!1;if(R){const zt=Zt.get(R);if(zt.__useDefaultFramebuffer!==void 0)Gt.bindFramebuffer(V.FRAMEBUFFER,null),$=!1;else if(zt.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(zt.__hasExternalTextures)D.rebindTextures(R,Zt.get(R.texture).__webglTexture,Zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ot=R.depthTexture;if(zt.__boundDepthTexture!==Ot){if(Ot!==null&&Zt.has(Ot)&&(R.width!==Ot.image.width||R.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const ee=R.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Ct=!0);const re=Zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(re[G])?W=re[G][J]:W=re[G],gt=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?W=Zt.get(R).__webglMultisampledFramebuffer:Array.isArray(re)?W=re[J]:W=re,I.copy(R.viewport),q.copy(R.scissor),K=R.scissorTest}else I.copy(vt).multiplyScalar(X).floor(),q.copy(Xt).multiplyScalar(X).floor(),K=$t;if(Gt.bindFramebuffer(V.FRAMEBUFFER,W)&&$&&Gt.drawBuffers(R,W),Gt.viewport(I),Gt.scissor(q),Gt.setScissorTest(K),gt){const zt=Zt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,zt.__webglTexture,J)}else if(Ct){const zt=Zt.get(R.texture),ee=G||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,zt.__webglTexture,J||0,ee)}P=-1},this.readRenderTargetPixels=function(R,G,J,$,W,gt,Ct){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ft=Ft[Ct]),Ft){Gt.bindFramebuffer(V.FRAMEBUFFER,Ft);try{const zt=R.texture,ee=zt.format,re=zt.type;if(!ie.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-$&&J>=0&&J<=R.height-W&&V.readPixels(G,J,$,W,te.convert(ee),te.convert(re),gt)}finally{const zt=F!==null?Zt.get(F).__webglFramebuffer:null;Gt.bindFramebuffer(V.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,G,J,$,W,gt,Ct){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ft=Ft[Ct]),Ft){const zt=R.texture,ee=zt.format,re=zt.type;if(!ie.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=R.width-$&&J>=0&&J<=R.height-W){Gt.bindFramebuffer(V.FRAMEBUFFER,Ft);const Ot=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ot),V.bufferData(V.PIXEL_PACK_BUFFER,gt.byteLength,V.STREAM_READ),V.readPixels(G,J,$,W,te.convert(ee),te.convert(re),0);const pe=F!==null?Zt.get(F).__webglFramebuffer:null;Gt.bindFramebuffer(V.FRAMEBUFFER,pe);const Pe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Hm(V,Pe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ot),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,gt),V.deleteBuffer(Ot),V.deleteSync(Pe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,G=null,J=0){R.isTexture!==!0&&(To("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,R=arguments[1]);const $=Math.pow(2,-J),W=Math.floor(R.image.width*$),gt=Math.floor(R.image.height*$),Ct=G!==null?G.x:0,Ft=G!==null?G.y:0;D.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,Ct,Ft,W,gt),Gt.unbindTexture()},this.copyTextureToTexture=function(R,G,J=null,$=null,W=0){R.isTexture!==!0&&(To("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,R=arguments[1],G=arguments[2],W=arguments[3]||0,J=null);let gt,Ct,Ft,zt,ee,re,Ot,pe,Pe;const De=R.isCompressedTexture?R.mipmaps[W]:R.image;J!==null?(gt=J.max.x-J.min.x,Ct=J.max.y-J.min.y,Ft=J.isBox3?J.max.z-J.min.z:1,zt=J.min.x,ee=J.min.y,re=J.isBox3?J.min.z:0):(gt=De.width,Ct=De.height,Ft=De.depth||1,zt=0,ee=0,re=0),$!==null?(Ot=$.x,pe=$.y,Pe=$.z):(Ot=0,pe=0,Pe=0);const Ze=te.convert(G.format),Nt=te.convert(G.type);let Mt;G.isData3DTexture?(D.setTexture3D(G,0),Mt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(D.setTexture2DArray(G,0),Mt=V.TEXTURE_2D_ARRAY):(D.setTexture2D(G,0),Mt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);const Tn=V.getParameter(V.UNPACK_ROW_LENGTH),_e=V.getParameter(V.UNPACK_IMAGE_HEIGHT),nn=V.getParameter(V.UNPACK_SKIP_PIXELS),ti=V.getParameter(V.UNPACK_SKIP_ROWS),Yt=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,De.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,De.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,zt),V.pixelStorei(V.UNPACK_SKIP_ROWS,ee),V.pixelStorei(V.UNPACK_SKIP_IMAGES,re);const Ne=R.isDataArrayTexture||R.isData3DTexture,Re=G.isDataArrayTexture||G.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const xn=Zt.get(R),sn=Zt.get(G),En=Zt.get(xn.__renderTarget),Ln=Zt.get(sn.__renderTarget);Gt.bindFramebuffer(V.READ_FRAMEBUFFER,En.__webglFramebuffer),Gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ln.__webglFramebuffer);for(let dn=0;dn<Ft;dn++)Ne&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Zt.get(R).__webglTexture,W,re+dn),R.isDepthTexture?(Re&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Zt.get(G).__webglTexture,W,Pe+dn),V.blitFramebuffer(zt,ee,gt,Ct,Ot,pe,gt,Ct,V.DEPTH_BUFFER_BIT,V.NEAREST)):Re?V.copyTexSubImage3D(Mt,W,Ot,pe,Pe+dn,zt,ee,gt,Ct):V.copyTexSubImage2D(Mt,W,Ot,pe,Pe+dn,zt,ee,gt,Ct);Gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Re?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Mt,W,Ot,pe,Pe,gt,Ct,Ft,Ze,Nt,De.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Mt,W,Ot,pe,Pe,gt,Ct,Ft,Ze,De.data):V.texSubImage3D(Mt,W,Ot,pe,Pe,gt,Ct,Ft,Ze,Nt,De):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,W,Ot,pe,gt,Ct,Ze,Nt,De.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,W,Ot,pe,De.width,De.height,Ze,De.data):V.texSubImage2D(V.TEXTURE_2D,W,Ot,pe,gt,Ct,Ze,Nt,De);V.pixelStorei(V.UNPACK_ROW_LENGTH,Tn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_e),V.pixelStorei(V.UNPACK_SKIP_PIXELS,nn),V.pixelStorei(V.UNPACK_SKIP_ROWS,ti),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Yt),W===0&&G.generateMipmaps&&V.generateMipmap(Mt),Gt.unbindTexture()},this.copyTextureToTexture3D=function(R,G,J=null,$=null,W=0){return R.isTexture!==!0&&(To("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,$=arguments[1]||null,R=arguments[2],G=arguments[3],W=arguments[4]||0),To('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,G,J,$,W)},this.initRenderTarget=function(R){Zt.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),Gt.unbindTexture()},this.resetState=function(){U=0,N=0,F=null,Gt.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}class Ec{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new se(t),this.density=e}clone(){return new Ec(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $f extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ac extends fn{constructor(t=null,e=1,i=1,o,a,l,c,u,f=un,m=un,d,_){super(null,l,c,u,f,m,o,a,d,_),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ru extends wn{constructor(t,e,i,o=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Us=new Oe,Lu=new Oe,Ir=[],Iu=new hs,Jx=new Oe,So=new O,wo=new $s;class $x extends O{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ru(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<i;o++)this.setMatrixAt(o,Jx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),Iu.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(Iu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),wo.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,o=this.morphTexture.source.data.data,a=i.length+1,l=t*a+1;for(let c=0;c<i.length;c++)i[c]=o[l+c]}raycast(t,e){const i=this.matrixWorld,o=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(i),t.ray.intersectsSphere(wo)!==!1))for(let a=0;a<o;a++){this.getMatrixAt(a,Us),Lu.multiplyMatrices(i,Us),So.matrixWorld=Lu,So.raycast(t,Ir);for(let l=0,c=Ir.length;l<c;l++){const u=Ir[l];u.instanceId=a,u.object=this,e.push(u)}Ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ru(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,o=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ac(new Float32Array(o*this.count),o,this.count,vc,li));const a=this.morphTexture.source.data.data;let l=0;for(let f=0;f<i.length;f++)l+=i[f];const c=this.geometry.morphTargetsRelative?1:1-l,u=o*t;a[u]=c,a.set(i,u+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ao extends Hi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Du=new Oe,nc=new Ff,Dr=new $s,Ur=new k;class Nr extends $e{constructor(t=new He,e=new Ao){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,o=this.matrixWorld,a=t.params.Points.threshold,l=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(o),Dr.radius+=a,t.ray.intersectsSphere(Dr)===!1)return;Du.copy(o).invert(),nc.copy(t.ray).applyMatrix4(Du);const c=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=c*c,f=i.index,d=i.attributes.position;if(f!==null){const _=Math.max(0,l.start),g=Math.min(f.count,l.start+l.count);for(let M=_,S=g;M<S;M++){const x=f.getX(M);Ur.fromBufferAttribute(d,x),Uu(Ur,x,u,o,t,e,this)}}else{const _=Math.max(0,l.start),g=Math.min(d.count,l.start+l.count);for(let M=_,S=g;M<S;M++)Ur.fromBufferAttribute(d,M),Uu(Ur,M,u,o,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){const c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Uu(s,t,e,i,o,a,l){const c=nc.distanceSqToPoint(s);if(c<e){const u=new k;nc.closestPointToPoint(s,u),u.applyMatrix4(i);const f=o.ray.origin.distanceTo(u);if(f<o.near||f>o.far)return;a.push({distance:f,distanceToRay:Math.sqrt(c),point:u,index:t,face:null,faceIndex:null,barycoord:null,object:l})}}class ra extends fn{constructor(t,e,i,o,a,l,c,u,f){super(t,e,i,o,a,l,c,u,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ci{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,o=this.getPoint(0),a=0;e.push(0);for(let l=1;l<=t;l++)i=this.getPoint(l/t),a+=i.distanceTo(o),e.push(a),o=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let o=0;const a=i.length;let l;e?l=e:l=t*i[a-1];let c=0,u=a-1,f;for(;c<=u;)if(o=Math.floor(c+(u-c)/2),f=i[o]-l,f<0)c=o+1;else if(f>0)u=o-1;else{u=o;break}if(o=u,i[o]===l)return o/(a-1);const m=i[o],_=i[o+1]-m,g=(l-m)/_;return(o+g)/(a-1)}getTangent(t,e){let o=t-1e-4,a=t+1e-4;o<0&&(o=0),a>1&&(a=1);const l=this.getPoint(o),c=this.getPoint(a),u=e||(l.isVector2?new St:new k);return u.copy(c).sub(l).normalize(),u}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new k,o=[],a=[],l=[],c=new k,u=new Oe;for(let g=0;g<=t;g++){const M=g/t;o[g]=this.getTangentAt(M,new k)}a[0]=new k,l[0]=new k;let f=Number.MAX_VALUE;const m=Math.abs(o[0].x),d=Math.abs(o[0].y),_=Math.abs(o[0].z);m<=f&&(f=m,i.set(1,0,0)),d<=f&&(f=d,i.set(0,1,0)),_<=f&&i.set(0,0,1),c.crossVectors(o[0],i).normalize(),a[0].crossVectors(o[0],c),l[0].crossVectors(o[0],a[0]);for(let g=1;g<=t;g++){if(a[g]=a[g-1].clone(),l[g]=l[g-1].clone(),c.crossVectors(o[g-1],o[g]),c.length()>Number.EPSILON){c.normalize();const M=Math.acos(ln(o[g-1].dot(o[g]),-1,1));a[g].applyMatrix4(u.makeRotationAxis(c,M))}l[g].crossVectors(o[g],a[g])}if(e===!0){let g=Math.acos(ln(a[0].dot(a[t]),-1,1));g/=t,o[0].dot(c.crossVectors(a[0],a[t]))>0&&(g=-g);for(let M=1;M<=t;M++)a[M].applyMatrix4(u.makeRotationAxis(o[M],g*M)),l[M].crossVectors(o[M],a[M])}return{tangents:o,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cc extends ci{constructor(t=0,e=0,i=1,o=1,a=0,l=Math.PI*2,c=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=c,this.aRotation=u}getPoint(t,e=new St){const i=e,o=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const l=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=o;for(;a>o;)a-=o;a<Number.EPSILON&&(l?a=0:a=o),this.aClockwise===!0&&!l&&(a===o?a=-o:a=a-o);const c=this.aStartAngle+t*a;let u=this.aX+this.xRadius*Math.cos(c),f=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const m=Math.cos(this.aRotation),d=Math.sin(this.aRotation),_=u-this.aX,g=f-this.aY;u=_*m-g*d+this.aX,f=_*d+g*m+this.aY}return i.set(u,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Qx extends Cc{constructor(t,e,i,o,a,l){super(t,e,i,i,o,a,l),this.isArcCurve=!0,this.type="ArcCurve"}}function Pc(){let s=0,t=0,e=0,i=0;function o(a,l,c,u){s=a,t=c,e=-3*a+3*l-2*c-u,i=2*a-2*l+c+u}return{initCatmullRom:function(a,l,c,u,f){o(l,c,f*(c-a),f*(u-l))},initNonuniformCatmullRom:function(a,l,c,u,f,m,d){let _=(l-a)/f-(c-a)/(f+m)+(c-l)/m,g=(c-l)/m-(u-l)/(m+d)+(u-c)/d;_*=m,g*=m,o(l,c,_,g)},calc:function(a){const l=a*a,c=l*a;return s+t*a+e*l+i*c}}}const Or=new k,hl=new Pc,ul=new Pc,fl=new Pc;class ty extends ci{constructor(t=[],e=!1,i="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=o}getPoint(t,e=new k){const i=e,o=this.points,a=o.length,l=(a-(this.closed?0:1))*t;let c=Math.floor(l),u=l-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1);let f,m;this.closed||c>0?f=o[(c-1)%a]:(Or.subVectors(o[0],o[1]).add(o[0]),f=Or);const d=o[c%a],_=o[(c+1)%a];if(this.closed||c+2<a?m=o[(c+2)%a]:(Or.subVectors(o[a-1],o[a-2]).add(o[a-1]),m=Or),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let M=Math.pow(f.distanceToSquared(d),g),S=Math.pow(d.distanceToSquared(_),g),x=Math.pow(_.distanceToSquared(m),g);S<1e-4&&(S=1),M<1e-4&&(M=S),x<1e-4&&(x=S),hl.initNonuniformCatmullRom(f.x,d.x,_.x,m.x,M,S,x),ul.initNonuniformCatmullRom(f.y,d.y,_.y,m.y,M,S,x),fl.initNonuniformCatmullRom(f.z,d.z,_.z,m.z,M,S,x)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(f.x,d.x,_.x,m.x,this.tension),ul.initCatmullRom(f.y,d.y,_.y,m.y,this.tension),fl.initCatmullRom(f.z,d.z,_.z,m.z,this.tension));return i.set(hl.calc(u),ul.calc(u),fl.calc(u)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(new k().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Nu(s,t,e,i,o){const a=(i-t)*.5,l=(o-e)*.5,c=s*s,u=s*c;return(2*e-2*i+a+l)*u+(-3*e+3*i-2*a-l)*c+a*s+e}function ey(s,t){const e=1-s;return e*e*t}function ny(s,t){return 2*(1-s)*s*t}function iy(s,t){return s*s*t}function Io(s,t,e,i){return ey(s,t)+ny(s,e)+iy(s,i)}function sy(s,t){const e=1-s;return e*e*e*t}function oy(s,t){const e=1-s;return 3*e*e*s*t}function ry(s,t){return 3*(1-s)*s*s*t}function ay(s,t){return s*s*s*t}function Do(s,t,e,i,o){return sy(s,t)+oy(s,e)+ry(s,i)+ay(s,o)}class Qf extends ci{constructor(t=new St,e=new St,i=new St,o=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=o}getPoint(t,e=new St){const i=e,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return i.set(Do(t,o.x,a.x,l.x,c.x),Do(t,o.y,a.y,l.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ly extends ci{constructor(t=new k,e=new k,i=new k,o=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=o}getPoint(t,e=new k){const i=e,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return i.set(Do(t,o.x,a.x,l.x,c.x),Do(t,o.y,a.y,l.y,c.y),Do(t,o.z,a.z,l.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class td extends ci{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cy extends ci{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ed extends ci{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){const i=e,o=this.v0,a=this.v1,l=this.v2;return i.set(Io(t,o.x,a.x,l.x),Io(t,o.y,a.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hy extends ci{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){const i=e,o=this.v0,a=this.v1,l=this.v2;return i.set(Io(t,o.x,a.x,l.x),Io(t,o.y,a.y,l.y),Io(t,o.z,a.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nd extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){const i=e,o=this.points,a=(o.length-1)*t,l=Math.floor(a),c=a-l,u=o[l===0?l:l-1],f=o[l],m=o[l>o.length-2?o.length-1:l+1],d=o[l>o.length-3?o.length-1:l+2];return i.set(Nu(c,u.x,f.x,m.x,d.x),Nu(c,u.y,f.y,m.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(new St().fromArray(o))}return this}}var Ou=Object.freeze({__proto__:null,ArcCurve:Qx,CatmullRomCurve3:ty,CubicBezierCurve:Qf,CubicBezierCurve3:ly,EllipseCurve:Cc,LineCurve:td,LineCurve3:cy,QuadraticBezierCurve:ed,QuadraticBezierCurve3:hy,SplineCurve:nd});class uy extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ou[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),o=this.getCurveLengths();let a=0;for(;a<o.length;){if(o[a]>=i){const l=o[a]-i,c=this.curves[a],u=c.getLength(),f=u===0?0:1-l/u;return c.getPointAt(f,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,o=this.curves.length;i<o;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let o=0,a=this.curves;o<a.length;o++){const l=a[o],c=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,u=l.getPoints(c);for(let f=0;f<u.length;f++){const m=u[f];i&&i.equals(m)||(e.push(m),i=m)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const o=t.curves[e];this.curves.push(new Ou[o.type]().fromJSON(o))}return this}}class ic extends uy{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new td(this.currentPoint.clone(),new St(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,o){const a=new ed(this.currentPoint.clone(),new St(t,e),new St(i,o));return this.curves.push(a),this.currentPoint.set(i,o),this}bezierCurveTo(t,e,i,o,a,l){const c=new Qf(this.currentPoint.clone(),new St(t,e),new St(i,o),new St(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new nd(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+c,e+u,i,o,a,l),this}absarc(t,e,i,o,a,l){return this.absellipse(t,e,i,i,o,a,l),this}ellipse(t,e,i,o,a,l,c,u){const f=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(t+f,e+m,i,o,a,l,c,u),this}absellipse(t,e,i,o,a,l,c,u){const f=new Cc(t,e,i,o,a,l,c,u);if(this.curves.length>0){const d=f.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(f);const m=f.getPoint(1);return this.currentPoint.copy(m),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Rc extends He{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,i=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:o},e=Math.floor(e),o=ln(o,0,Math.PI*2);const a=[],l=[],c=[],u=[],f=[],m=1/e,d=new k,_=new St,g=new k,M=new k,S=new k;let x=0,v=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:x=t[T+1].x-t[T].x,v=t[T+1].y-t[T].y,g.x=v*1,g.y=-x,g.z=v*0,S.copy(g),g.normalize(),u.push(g.x,g.y,g.z);break;case t.length-1:u.push(S.x,S.y,S.z);break;default:x=t[T+1].x-t[T].x,v=t[T+1].y-t[T].y,g.x=v*1,g.y=-x,g.z=v*0,M.copy(g),g.x+=S.x,g.y+=S.y,g.z+=S.z,g.normalize(),u.push(g.x,g.y,g.z),S.copy(M)}for(let T=0;T<=e;T++){const b=i+T*m*o,w=Math.sin(b),B=Math.cos(b);for(let U=0;U<=t.length-1;U++){d.x=t[U].x*w,d.y=t[U].y,d.z=t[U].x*B,l.push(d.x,d.y,d.z),_.x=T/e,_.y=U/(t.length-1),c.push(_.x,_.y);const N=u[3*U+0]*w,F=u[3*U+1],P=u[3*U+0]*B;f.push(N,F,P)}}for(let T=0;T<e;T++)for(let b=0;b<t.length-1;b++){const w=b+T*t.length,B=w,U=w+t.length,N=w+t.length+1,F=w+1;a.push(B,U,F),a.push(N,F,U)}this.setIndex(a),this.setAttribute("position",new de(l,3)),this.setAttribute("uv",new de(c,2)),this.setAttribute("normal",new de(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rc(t.points,t.segments,t.phiStart,t.phiLength)}}class oi extends Rc{constructor(t=1,e=1,i=4,o=8){const a=new ic;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(i),o),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:o}}static fromJSON(t){return new oi(t.radius,t.length,t.capSegments,t.radialSegments)}}class aa extends He{constructor(t=1,e=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:o},e=Math.max(3,e);const a=[],l=[],c=[],u=[],f=new k,m=new St;l.push(0,0,0),c.push(0,0,1),u.push(.5,.5);for(let d=0,_=3;d<=e;d++,_+=3){const g=i+d/e*o;f.x=t*Math.cos(g),f.y=t*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(l[_]/t+1)/2,m.y=(l[_+1]/t+1)/2,u.push(m.x,m.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Le extends He{constructor(t=1,e=1,i=1,o=32,a=1,l=!1,c=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:o,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:u};const f=this;o=Math.floor(o),a=Math.floor(a);const m=[],d=[],_=[],g=[];let M=0;const S=[],x=i/2;let v=0;T(),l===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(m),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2));function T(){const w=new k,B=new k;let U=0;const N=(e-t)/i;for(let F=0;F<=a;F++){const P=[],A=F/a,I=A*(e-t)+t;for(let q=0;q<=o;q++){const K=q/o,Z=K*u+c,nt=Math.sin(Z),tt=Math.cos(Z);B.x=I*nt,B.y=-A*i+x,B.z=I*tt,d.push(B.x,B.y,B.z),w.set(nt,N,tt).normalize(),_.push(w.x,w.y,w.z),g.push(K,1-A),P.push(M++)}S.push(P)}for(let F=0;F<o;F++)for(let P=0;P<a;P++){const A=S[P][F],I=S[P+1][F],q=S[P+1][F+1],K=S[P][F+1];(t>0||P!==0)&&(m.push(A,I,K),U+=3),(e>0||P!==a-1)&&(m.push(I,q,K),U+=3)}f.addGroup(v,U,0),v+=U}function b(w){const B=M,U=new St,N=new k;let F=0;const P=w===!0?t:e,A=w===!0?1:-1;for(let q=1;q<=o;q++)d.push(0,x*A,0),_.push(0,A,0),g.push(.5,.5),M++;const I=M;for(let q=0;q<=o;q++){const Z=q/o*u+c,nt=Math.cos(Z),tt=Math.sin(Z);N.x=P*tt,N.y=x*A,N.z=P*nt,d.push(N.x,N.y,N.z),_.push(0,A,0),U.x=nt*.5+.5,U.y=tt*.5*A+.5,g.push(U.x,U.y),M++}for(let q=0;q<o;q++){const K=B+q,Z=I+q;w===!0?m.push(Z,Z+1,K):m.push(Z+1,Z,K),F+=3}f.addGroup(v,F,w===!0?1:2),v+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rn extends Le{constructor(t=1,e=1,i=32,o=1,a=!1,l=0,c=Math.PI*2){super(0,t,e,i,o,a,l,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c}}static fromJSON(t){return new Rn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Lc extends He{constructor(t=[],e=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:o};const a=[],l=[];c(o),f(i),m(),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(a.slice(),3)),this.setAttribute("uv",new de(l,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function c(T){const b=new k,w=new k,B=new k;for(let U=0;U<e.length;U+=3)g(e[U+0],b),g(e[U+1],w),g(e[U+2],B),u(b,w,B,T)}function u(T,b,w,B){const U=B+1,N=[];for(let F=0;F<=U;F++){N[F]=[];const P=T.clone().lerp(w,F/U),A=b.clone().lerp(w,F/U),I=U-F;for(let q=0;q<=I;q++)q===0&&F===U?N[F][q]=P:N[F][q]=P.clone().lerp(A,q/I)}for(let F=0;F<U;F++)for(let P=0;P<2*(U-F)-1;P++){const A=Math.floor(P/2);P%2===0?(_(N[F][A+1]),_(N[F+1][A]),_(N[F][A])):(_(N[F][A+1]),_(N[F+1][A+1]),_(N[F+1][A]))}}function f(T){const b=new k;for(let w=0;w<a.length;w+=3)b.x=a[w+0],b.y=a[w+1],b.z=a[w+2],b.normalize().multiplyScalar(T),a[w+0]=b.x,a[w+1]=b.y,a[w+2]=b.z}function m(){const T=new k;for(let b=0;b<a.length;b+=3){T.x=a[b+0],T.y=a[b+1],T.z=a[b+2];const w=x(T)/2/Math.PI+.5,B=v(T)/Math.PI+.5;l.push(w,1-B)}M(),d()}function d(){for(let T=0;T<l.length;T+=6){const b=l[T+0],w=l[T+2],B=l[T+4],U=Math.max(b,w,B),N=Math.min(b,w,B);U>.9&&N<.1&&(b<.2&&(l[T+0]+=1),w<.2&&(l[T+2]+=1),B<.2&&(l[T+4]+=1))}}function _(T){a.push(T.x,T.y,T.z)}function g(T,b){const w=T*3;b.x=t[w+0],b.y=t[w+1],b.z=t[w+2]}function M(){const T=new k,b=new k,w=new k,B=new k,U=new St,N=new St,F=new St;for(let P=0,A=0;P<a.length;P+=9,A+=6){T.set(a[P+0],a[P+1],a[P+2]),b.set(a[P+3],a[P+4],a[P+5]),w.set(a[P+6],a[P+7],a[P+8]),U.set(l[A+0],l[A+1]),N.set(l[A+2],l[A+3]),F.set(l[A+4],l[A+5]),B.copy(T).add(b).add(w).divideScalar(3);const I=x(B);S(U,A+0,T,I),S(N,A+2,b,I),S(F,A+4,w,I)}}function S(T,b,w,B){B<0&&T.x===1&&(l[b]=T.x-1),w.x===0&&w.z===0&&(l[b]=B/2/Math.PI+.5)}function x(T){return Math.atan2(T.z,-T.x)}function v(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lc(t.vertices,t.indices,t.radius,t.details)}}class la extends Lc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,o=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-i,0,-o,i,0,o,-i,0,o,i,-o,-i,0,-o,i,0,o,-i,0,o,i,0,-i,0,-o,i,0,-o,-i,0,o,i,0,o],l=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,l,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new la(t.radius,t.detail)}}class id extends ic{constructor(t){super(t),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,o=this.holes.length;i<o;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const o=t.holes[e];this.holes.push(new ic().fromJSON(o))}return this}}const fy={triangulate:function(s,t,e=2){const i=t&&t.length,o=i?t[0]*e:s.length;let a=sd(s,0,o,e,!0);const l=[];if(!a||a.next===a.prev)return l;let c,u,f,m,d,_,g;if(i&&(a=gy(s,t,a,e)),s.length>80*e){c=f=s[0],u=m=s[1];for(let M=e;M<o;M+=e)d=s[M],_=s[M+1],d<c&&(c=d),_<u&&(u=_),d>f&&(f=d),_>m&&(m=_);g=Math.max(f-c,m-u),g=g!==0?32767/g:0}return ko(a,l,e,c,u,g,0),l}};function sd(s,t,e,i,o){let a,l;if(o===Cy(s,t,e,i)>0)for(a=t;a<e;a+=i)l=Fu(a,s[a],s[a+1],l);else for(a=e-i;a>=t;a-=i)l=Fu(a,s[a],s[a+1],l);return l&&ca(l,l.next)&&(Go(l),l=l.next),l}function as(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(ca(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Go(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ko(s,t,e,i,o,a,l){if(!s)return;!l&&a&&Sy(s,i,o,a);let c=s,u,f;for(;s.prev!==s.next;){if(u=s.prev,f=s.next,a?py(s,i,o,a):dy(s)){t.push(u.i/e|0),t.push(s.i/e|0),t.push(f.i/e|0),Go(s),s=f.next,c=f.next;continue}if(s=f,s===c){l?l===1?(s=my(as(s),t,e),ko(s,t,e,i,o,a,2)):l===2&&_y(s,t,e,i,o,a):ko(as(s),t,e,i,o,a,1);break}}}function dy(s){const t=s.prev,e=s,i=s.next;if(Ve(t,e,i)>=0)return!1;const o=t.x,a=e.x,l=i.x,c=t.y,u=e.y,f=i.y,m=o<a?o<l?o:l:a<l?a:l,d=c<u?c<f?c:f:u<f?u:f,_=o>a?o>l?o:l:a>l?a:l,g=c>u?c>f?c:f:u>f?u:f;let M=i.next;for(;M!==t;){if(M.x>=m&&M.x<=_&&M.y>=d&&M.y<=g&&Fs(o,c,a,u,l,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function py(s,t,e,i){const o=s.prev,a=s,l=s.next;if(Ve(o,a,l)>=0)return!1;const c=o.x,u=a.x,f=l.x,m=o.y,d=a.y,_=l.y,g=c<u?c<f?c:f:u<f?u:f,M=m<d?m<_?m:_:d<_?d:_,S=c>u?c>f?c:f:u>f?u:f,x=m>d?m>_?m:_:d>_?d:_,v=sc(g,M,t,e,i),T=sc(S,x,t,e,i);let b=s.prevZ,w=s.nextZ;for(;b&&b.z>=v&&w&&w.z<=T;){if(b.x>=g&&b.x<=S&&b.y>=M&&b.y<=x&&b!==o&&b!==l&&Fs(c,m,u,d,f,_,b.x,b.y)&&Ve(b.prev,b,b.next)>=0||(b=b.prevZ,w.x>=g&&w.x<=S&&w.y>=M&&w.y<=x&&w!==o&&w!==l&&Fs(c,m,u,d,f,_,w.x,w.y)&&Ve(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;b&&b.z>=v;){if(b.x>=g&&b.x<=S&&b.y>=M&&b.y<=x&&b!==o&&b!==l&&Fs(c,m,u,d,f,_,b.x,b.y)&&Ve(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;w&&w.z<=T;){if(w.x>=g&&w.x<=S&&w.y>=M&&w.y<=x&&w!==o&&w!==l&&Fs(c,m,u,d,f,_,w.x,w.y)&&Ve(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function my(s,t,e){let i=s;do{const o=i.prev,a=i.next.next;!ca(o,a)&&od(o,i,i.next,a)&&Ho(o,a)&&Ho(a,o)&&(t.push(o.i/e|0),t.push(i.i/e|0),t.push(a.i/e|0),Go(i),Go(i.next),i=s=a),i=i.next}while(i!==s);return as(i)}function _y(s,t,e,i,o,a){let l=s;do{let c=l.next.next;for(;c!==l.prev;){if(l.i!==c.i&&Ty(l,c)){let u=rd(l,c);l=as(l,l.next),u=as(u,u.next),ko(l,t,e,i,o,a,0),ko(u,t,e,i,o,a,0);return}c=c.next}l=l.next}while(l!==s)}function gy(s,t,e,i){const o=[];let a,l,c,u,f;for(a=0,l=t.length;a<l;a++)c=t[a]*i,u=a<l-1?t[a+1]*i:s.length,f=sd(s,c,u,i,!1),f===f.next&&(f.steiner=!0),o.push(by(f));for(o.sort(vy),a=0;a<o.length;a++)e=xy(o[a],e);return e}function vy(s,t){return s.x-t.x}function xy(s,t){const e=yy(s,t);if(!e)return t;const i=rd(e,s);return as(i,i.next),as(e,e.next)}function yy(s,t){let e=t,i=-1/0,o;const a=s.x,l=s.y;do{if(l<=e.y&&l>=e.next.y&&e.next.y!==e.y){const _=e.x+(l-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(_<=a&&_>i&&(i=_,o=e.x<e.next.x?e:e.next,_===a))return o}e=e.next}while(e!==t);if(!o)return null;const c=o,u=o.x,f=o.y;let m=1/0,d;e=o;do a>=e.x&&e.x>=u&&a!==e.x&&Fs(l<f?a:i,l,u,f,l<f?i:a,l,e.x,e.y)&&(d=Math.abs(l-e.y)/(a-e.x),Ho(e,s)&&(d<m||d===m&&(e.x>o.x||e.x===o.x&&My(o,e)))&&(o=e,m=d)),e=e.next;while(e!==c);return o}function My(s,t){return Ve(s.prev,s,t.prev)<0&&Ve(t.next,s,s.next)<0}function Sy(s,t,e,i){let o=s;do o.z===0&&(o.z=sc(o.x,o.y,t,e,i)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==s);o.prevZ.nextZ=null,o.prevZ=null,wy(o)}function wy(s){let t,e,i,o,a,l,c,u,f=1;do{for(e=s,s=null,a=null,l=0;e;){for(l++,i=e,c=0,t=0;t<f&&(c++,i=i.nextZ,!!i);t++);for(u=f;c>0||u>0&&i;)c!==0&&(u===0||!i||e.z<=i.z)?(o=e,e=e.nextZ,c--):(o=i,i=i.nextZ,u--),a?a.nextZ=o:s=o,o.prevZ=a,a=o;e=i}a.nextZ=null,f*=2}while(l>1);return s}function sc(s,t,e,i,o){return s=(s-e)*o|0,t=(t-i)*o|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function by(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Fs(s,t,e,i,o,a,l,c){return(o-l)*(t-c)>=(s-l)*(a-c)&&(s-l)*(i-c)>=(e-l)*(t-c)&&(e-l)*(a-c)>=(o-l)*(i-c)}function Ty(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Ey(s,t)&&(Ho(s,t)&&Ho(t,s)&&Ay(s,t)&&(Ve(s.prev,s,t.prev)||Ve(s,t.prev,t))||ca(s,t)&&Ve(s.prev,s,s.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ca(s,t){return s.x===t.x&&s.y===t.y}function od(s,t,e,i){const o=zr(Ve(s,t,e)),a=zr(Ve(s,t,i)),l=zr(Ve(e,i,s)),c=zr(Ve(e,i,t));return!!(o!==a&&l!==c||o===0&&Fr(s,e,t)||a===0&&Fr(s,i,t)||l===0&&Fr(e,s,i)||c===0&&Fr(e,t,i))}function Fr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function zr(s){return s>0?1:s<0?-1:0}function Ey(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&od(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ho(s,t){return Ve(s.prev,s,s.next)<0?Ve(s,t,s.next)>=0&&Ve(s,s.prev,t)>=0:Ve(s,t,s.prev)<0||Ve(s,s.next,t)<0}function Ay(s,t){let e=s,i=!1;const o=(s.x+t.x)/2,a=(s.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&o<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function rd(s,t){const e=new oc(s.i,s.x,s.y),i=new oc(t.i,t.x,t.y),o=s.next,a=t.prev;return s.next=t,t.prev=s,e.next=o,o.prev=e,i.next=e,e.prev=i,a.next=i,i.prev=a,i}function Fu(s,t,e,i){const o=new oc(s,t,e);return i?(o.next=i.next,o.prev=i,i.next.prev=o,i.next=o):(o.prev=o,o.next=o),o}function Go(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function oc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cy(s,t,e,i){let o=0;for(let a=t,l=e-i;a<e;a+=i)o+=(s[l]-s[a])*(s[a+1]+s[l+1]),l=a;return o}class Uo{static area(t){const e=t.length;let i=0;for(let o=e-1,a=0;a<e;o=a++)i+=t[o].x*t[a].y-t[a].x*t[o].y;return i*.5}static isClockWise(t){return Uo.area(t)<0}static triangulateShape(t,e){const i=[],o=[],a=[];zu(t),Bu(i,t);let l=t.length;e.forEach(zu);for(let u=0;u<e.length;u++)o.push(l),l+=e[u].length,Bu(i,e[u]);const c=fy.triangulate(i,o);for(let u=0;u<c.length;u+=3)a.push(c.slice(u,u+3));return a}}function zu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Bu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Kr extends He{constructor(t=.5,e=1,i=32,o=1,a=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:o,thetaStart:a,thetaLength:l},i=Math.max(3,i),o=Math.max(1,o);const c=[],u=[],f=[],m=[];let d=t;const _=(e-t)/o,g=new k,M=new St;for(let S=0;S<=o;S++){for(let x=0;x<=i;x++){const v=a+x/i*l;g.x=d*Math.cos(v),g.y=d*Math.sin(v),u.push(g.x,g.y,g.z),f.push(0,0,1),M.x=(g.x/e+1)/2,M.y=(g.y/e+1)/2,m.push(M.x,M.y)}d+=_}for(let S=0;S<o;S++){const x=S*(i+1);for(let v=0;v<i;v++){const T=v+x,b=T,w=T+i+1,B=T+i+2,U=T+1;c.push(b,w,U),c.push(w,B,U)}}this.setIndex(c),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ic extends He{constructor(t=new id([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],o=[],a=[],l=[];let c=0,u=0;if(Array.isArray(t)===!1)f(t);else for(let m=0;m<t.length;m++)f(t[m]),this.addGroup(c,u,m),c+=u,u=0;this.setIndex(i),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2));function f(m){const d=o.length/3,_=m.extractPoints(e);let g=_.shape;const M=_.holes;Uo.isClockWise(g)===!1&&(g=g.reverse());for(let x=0,v=M.length;x<v;x++){const T=M[x];Uo.isClockWise(T)===!0&&(M[x]=T.reverse())}const S=Uo.triangulateShape(g,M);for(let x=0,v=M.length;x<v;x++){const T=M[x];g=g.concat(T)}for(let x=0,v=g.length;x<v;x++){const T=g[x];o.push(T.x,T.y,0),a.push(0,0,1),l.push(T.x,T.y)}for(let x=0,v=S.length;x<v;x++){const T=S[x],b=T[0]+d,w=T[1]+d,B=T[2]+d;i.push(b,w,B),u+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Py(e,t)}static fromJSON(t,e){const i=[];for(let o=0,a=t.shapes.length;o<a;o++){const l=e[t.shapes[o]];i.push(l)}return new Ic(i,t.curveSegments)}}function Py(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){const o=s[e];t.shapes.push(o.uuid)}else t.shapes.push(s.uuid);return t}class Vt extends He{constructor(t=1,e=32,i=16,o=0,a=Math.PI*2,l=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:o,phiLength:a,thetaStart:l,thetaLength:c},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const u=Math.min(l+c,Math.PI);let f=0;const m=[],d=new k,_=new k,g=[],M=[],S=[],x=[];for(let v=0;v<=i;v++){const T=[],b=v/i;let w=0;v===0&&l===0?w=.5/e:v===i&&u===Math.PI&&(w=-.5/e);for(let B=0;B<=e;B++){const U=B/e;d.x=-t*Math.cos(o+U*a)*Math.sin(l+b*c),d.y=t*Math.cos(l+b*c),d.z=t*Math.sin(o+U*a)*Math.sin(l+b*c),M.push(d.x,d.y,d.z),_.copy(d).normalize(),S.push(_.x,_.y,_.z),x.push(U+w,1-b),T.push(f++)}m.push(T)}for(let v=0;v<i;v++)for(let T=0;T<e;T++){const b=m[v][T+1],w=m[v][T],B=m[v+1][T],U=m[v+1][T+1];(v!==0||l>0)&&g.push(b,w,U),(v!==i-1||u<Math.PI)&&g.push(w,B,U)}this.setIndex(g),this.setAttribute("position",new de(M,3)),this.setAttribute("normal",new de(S,3)),this.setAttribute("uv",new de(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _n extends He{constructor(t=1,e=.4,i=12,o=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:o,arc:a},i=Math.floor(i),o=Math.floor(o);const l=[],c=[],u=[],f=[],m=new k,d=new k,_=new k;for(let g=0;g<=i;g++)for(let M=0;M<=o;M++){const S=M/o*a,x=g/i*Math.PI*2;d.x=(t+e*Math.cos(x))*Math.cos(S),d.y=(t+e*Math.cos(x))*Math.sin(S),d.z=e*Math.sin(x),c.push(d.x,d.y,d.z),m.x=t*Math.cos(S),m.y=t*Math.sin(S),_.subVectors(d,m).normalize(),u.push(_.x,_.y,_.z),f.push(M/o),f.push(g/i)}for(let g=1;g<=i;g++)for(let M=1;M<=o;M++){const S=(o+1)*g+M-1,x=(o+1)*(g-1)+M-1,v=(o+1)*(g-1)+M,T=(o+1)*g+M;l.push(S,x,T),l.push(x,v,T)}this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Cn extends Hi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Dc extends Hi{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new se(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class yi extends Hi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const ku={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Ry{constructor(t,e,i){const o=this;let a=!1,l=0,c=0,u;const f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(m){c++,a===!1&&o.onStart!==void 0&&o.onStart(m,l,c),a=!0},this.itemEnd=function(m){l++,o.onProgress!==void 0&&o.onProgress(m,l,c),l===c&&(a=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(m){o.onError!==void 0&&o.onError(m)},this.resolveURL=function(m){return u?u(m):m},this.setURLModifier=function(m){return u=m,this},this.addHandler=function(m,d){return f.push(m,d),this},this.removeHandler=function(m){const d=f.indexOf(m);return d!==-1&&f.splice(d,2),this},this.getHandler=function(m){for(let d=0,_=f.length;d<_;d+=2){const g=f[d],M=f[d+1];if(g.global&&(g.lastIndex=0),g.test(m))return M}return null}}}const Ly=new Ry;class Uc{constructor(t){this.manager=t!==void 0?t:Ly,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(o,a){i.load(t,o,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Uc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Iy extends Uc{constructor(t){super(t)}load(t,e,i,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,l=ku.get(t);if(l!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(l),a.manager.itemEnd(t)},0),l;const c=Bo("img");function u(){m(),ku.add(t,this),e&&e(this),a.manager.itemEnd(t)}function f(d){m(),o&&o(d),a.manager.itemError(t),a.manager.itemEnd(t)}function m(){c.removeEventListener("load",u,!1),c.removeEventListener("error",f,!1)}return c.addEventListener("load",u,!1),c.addEventListener("error",f,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),a.manager.itemStart(t),c.src=t,c}}class Dy extends Uc{constructor(t){super(t)}load(t,e,i,o){const a=new fn,l=new Iy(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(t,function(c){a.image=c,a.needsUpdate=!0,e!==void 0&&e(a)},i,o),a}}class ad extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ld extends ad{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const dl=new Oe,Hu=new k,Gu=new k;class Uy{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wc,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gu),e.updateMatrixWorld(),dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ny extends Uy{constructor(){super(new bc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cd extends ad{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Ny}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Oy{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Vu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Vu(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dc);function Fy(s){return`/goashirts-paach-mintan-pavlo/textures/${s}`}function zs(s,t=1,e=1){return s.colorSpace=je,s.wrapS=Kn,s.wrapT=Kn,s.anisotropy=8,s.repeat.set(t,e),s.needsUpdate=!0,s}function zy(s){const t=s.image,e=document.createElement("canvas");e.width=384,e.height=384;const i=e.getContext("2d");if(!i||!t)return zs(s,4,18);i.drawImage(t,t.width*.14,t.height*.14,t.width*.72,t.height*.72,0,0,384,384);const o=new ra(e);return zs(o,3,16)}function By(){const s=new Dy,t=e=>new Promise((i,o)=>{s.load(Fy(e),i,void 0,o)});return Promise.all([t("asphalt.jpg"),t("fontainhas.jpg"),t("ocean.jpg"),t("laterite.jpg"),t("foliage.jpg"),t("sky.jpg")]).then(([e,i,o,a,l,c])=>(c.colorSpace=je,c.wrapS=ri,c.wrapT=ri,c.anisotropy=4,{asphalt:zy(e),fontainhas:zs(i,1,1),ocean:zs(o,1,1),laterite:zs(a,2,2),foliage:zs(l,2,2),sky:c}))}function $n(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const i=e.getContext("2d");if(!i)throw new Error("canvas");return{el:e,ctx:i}}function Qn(s,t=1,e=1){const i=new ra(s);return i.colorSpace=je,i.anisotropy=4,i.wrapS=Kn,i.wrapT=Kn,i.repeat.set(t,e),i}function kn(s,t,e,i=1024,o=512){const{el:a,ctx:l}=$n(i,o);return l.fillStyle=t,l.fillRect(0,0,i,o),l.strokeStyle=e,l.lineWidth=18,l.strokeRect(16,16,i-32,o-32),l.fillStyle=e,l.textAlign="center",l.textBaseline="middle",s.forEach((c,u)=>{l.font=u===0?"700 92px Poppins, sans-serif":"600 46px Jost, sans-serif",l.fillText(c,i/2,o/2+(u-(s.length-1)/2)*78,i-80)}),Qn(a)}function hd(s){const{el:t,ctx:e}=$n(256,128);return e.fillStyle="#f7f3e4",e.fillRect(0,0,256,128),e.strokeStyle="#121212",e.lineWidth=10,e.strokeRect(6,6,244,116),e.fillStyle="#121212",e.font="700 58px Poppins, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(s,128,70),Qn(t)}function ky(s){const{el:t,ctx:e}=$n(256,128);return e.fillStyle="#111111",e.fillRect(0,0,256,128),e.strokeStyle="#f0c419",e.lineWidth=10,e.strokeRect(6,6,244,116),e.fillStyle="#f0c419",e.font="700 52px Poppins, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(s,128,70),Qn(t)}function ud(s){const{el:t,ctx:e}=$n(1024,1024);e.fillStyle="#121212",e.fillRect(0,0,1024,1024),e.fillStyle="#f6f1e6",e.textAlign="center",e.textBaseline="middle";const i=s.split(" "),o=i.length>2?92:i.join("").length>8?118:148;return e.font=`700 ${o}px Poppins, sans-serif`,i.forEach((a,l)=>{e.fillText(a,512,512+(l-(i.length-1)/2)*(o+18),920)}),Qn(t)}function Hy(s){return kn([s],"#1b7a38","#ffffff",1024,280)}function Wu(){const{el:s,ctx:t}=$n(256,256);t.fillStyle="#e0c48a",t.fillRect(0,0,256,256);for(let e=0;e<1400;e++)t.fillStyle=Math.random()>.5?"#f0d7a4":"#c9a066",t.fillRect(Math.random()*256,Math.random()*256,2,2);t.fillStyle="rgba(168, 92, 52, 0.18)";for(let e=0;e<12;e++)t.fillRect(Math.random()*256,Math.random()*256,28,10);return Qn(s,18,18)}function Xu(){const{el:s,ctx:t}=$n(256,256);t.fillStyle="#3d6d38",t.fillRect(0,0,256,256);for(let e=0;e<700;e++)t.fillStyle=Math.random()>.5?"#4d8444":"#2f5a2c",t.fillRect(Math.random()*256,Math.random()*256,2,3);return Qn(s,16,16)}function Gy(s,t){const{el:e,ctx:i}=$n(512,512);i.fillStyle=s,i.fillRect(0,0,512,512),i.fillStyle="#f7f2e8",i.fillRect(0,0,36,512),i.fillRect(476,0,36,512),i.fillRect(0,0,512,28),i.fillRect(0,248,512,16);const o=(a,l)=>{i.fillStyle="#f4efe4",i.beginPath(),i.moveTo(a,l+78),i.lineTo(a,l+28),i.quadraticCurveTo(a+36,l-8,a+72,l+28),i.lineTo(a+72,l+78),i.closePath(),i.fill(),i.fillStyle=t,i.fillRect(a-10,l+24,12,56),i.fillRect(a+70,l+24,12,56),i.fillStyle="#3d6f88",i.fillRect(a+16,l+34,40,36),i.fillStyle="rgba(255,255,255,0.35)",i.fillRect(a+18,l+36,12,14)};o(78,70),o(250,70),o(78,230),o(250,230),i.fillStyle="#5a3424",i.fillRect(206,390,100,122),i.fillStyle="#d8c7a4",i.fillRect(214,400,84,18),i.fillStyle="#c43b6a";for(let a=0;a<18;a++)i.beginPath(),i.arc(40+a%6*18,470-Math.floor(a/6)*10,7,0,Math.PI*2),i.fill();return Qn(e)}function Zu(){const{el:s,ctx:t}=$n(256,256);t.fillStyle="#8d3d2c",t.fillRect(0,0,256,256),t.strokeStyle="#6e2c20",t.lineWidth=3;for(let e=0;e<256;e+=16){t.beginPath(),t.moveTo(0,e),t.lineTo(256,e),t.stroke();for(let i=e/16%2===0?0:12;i<256;i+=24)t.strokeRect(i,e,24,16)}return Qn(s,2,2)}function Vy(){const{el:s,ctx:t}=$n(128,256),e=t.createLinearGradient(0,0,128,0);e.addColorStop(0,"#1f6b32"),e.addColorStop(.5,"#3d9a45"),e.addColorStop(1,"#1f6b32"),t.fillStyle=e,t.fillRect(0,0,128,256),t.strokeStyle="#d7e7a4",t.lineWidth=3,t.beginPath(),t.moveTo(64,0),t.lineTo(64,256),t.stroke(),t.strokeStyle="rgba(20, 70, 28, 0.45)",t.lineWidth=1.5;for(let i=8;i<256;i+=10)t.beginPath(),t.moveTo(64,i),t.lineTo(8,i+16),t.moveTo(64,i),t.lineTo(120,i+16),t.stroke();return Qn(s)}function Wy(){const{el:s,ctx:t}=$n(128,256),e=t.createLinearGradient(0,0,128,0);e.addColorStop(0,"rgba(180, 220, 235, 0.15)"),e.addColorStop(.5,"rgba(245, 252, 255, 0.95)"),e.addColorStop(1,"rgba(180, 220, 235, 0.15)"),t.fillStyle=e,t.fillRect(0,0,128,256);for(let o=0;o<18;o++){t.strokeStyle=o%2?"rgba(255,255,255,0.85)":"rgba(150, 205, 225, 0.7)",t.lineWidth=2+o%3;const a=8+o*6.5;t.beginPath(),t.moveTo(a,0),t.bezierCurveTo(a+4,80,a-3,160,a+2,256),t.stroke()}const i=Qn(s);return i.wrapT=Kn,i}function qu(s,t){const{el:e,ctx:i}=$n(128,128);i.fillStyle=s,i.fillRect(0,0,128,128),i.fillStyle=t;for(let o=0;o<80;o++)i.fillRect(Math.random()*128,Math.random()*128,3,2);return Qn(e,10,10)}let Co=null;function Xy(s){Co=s}const Nc=(()=>{const s=new Uint8Array([92,78,70,255,168,150,132,255,226,214,196,255,255,255,255,255]),t=new Ac(s,4,1);return t.minFilter=un,t.magFilter=un,t.needsUpdate=!0,t.colorSpace=je,t})();function Bn(s){const t=new O(new aa(s,20),new Bt({color:0,transparent:!0,opacity:.34,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.035,t}function ot(s,t={}){const{metalness:e,roughness:i,...o}=t;return new Dc({color:s,gradientMap:Nc,...o})}function Vo(s=.23,t=.07){const e=new ve,i=new O(new _n(s,t,10,18),ot(1315860,{roughness:.92}));i.rotation.y=Math.PI/2;const o=new O(new Le(s*.38,s*.38,t*1.3,12),ot(14014684,{metalness:.65,roughness:.28}));o.rotation.z=Math.PI/2;const a=new O(new _t(t*.4,s*1.15,.02),ot(11580600,{metalness:.5}));return e.add(i,o,a),e}function rc(s,t,e){const i=new ve,o=ot(13636122,{metalness:.42,roughness:.22}),a=ot(1746598,{metalness:.28,roughness:.28}),l=ot(1513239,{roughness:.62}),c=ot(14212836,{metalness:.78,roughness:.22}),u=ot(1710618,{roughness:.88}),f=new O(new _t(.42,.04,.7),ot(2763306,{roughness:.8}));f.position.set(0,.34,.08);const m=new O(new oi(.055,.46,4,8),o);m.rotation.x=Math.PI/2,m.position.set(0,.42,.02);const d=new O(new oi(.16,.28,4,10),o);d.rotation.x=Math.PI/2,d.position.set(0,.54,-.34);const _=new O(new Vt(.16,12,10),o);_.scale.set(.55,.85,1.55),_.position.set(-.2,.5,-.06);const g=_.clone();g.position.x=.2;const M=new O(new _t(.04,.08,.42),a);M.position.set(.2,.56,-.18);const S=new O(new Le(.22,.26,.5,16,1,!1,0,Math.PI),o);S.rotation.y=Math.PI,S.position.set(0,.58,.42);const x=new O(new _n(.22,.018,8,16,Math.PI),c);x.rotation.y=Math.PI,x.position.set(0,.82,.42);const v=new O(new Vt(.18,14,10),l);v.scale.set(1.05,.38,1.45),v.position.set(0,.78,-.18);const T=new O(new _t(.02,.012,.34),ot(13157044));T.position.set(0,.86,-.18);const b=new O(new _n(.12,.016,8,14,Math.PI),c);b.rotation.x=Math.PI/2,b.position.set(0,.78,-.48);const w=new O(new _n(.26,.034,8,16,Math.PI*1.2),o);w.rotation.y=Math.PI/2,w.position.set(0,.3,-.54);const B=new O(new _n(.25,.03,8,14,Math.PI),o);B.rotation.y=Math.PI/2,B.position.set(0,.28,.58);const U=Vo(.23,.065);U.position.set(0,.24,.58);const N=Vo(.23,.07);N.position.set(0,.24,-.52);const F=new ve,P=new O(new Le(.02,.026,.42,8),c);P.position.set(0,.92,.38),P.rotation.x=-.16;const A=new O(new Le(.016,.016,.82,8),c);A.rotation.z=Math.PI/2,A.position.set(0,1.12,.34);const I=new O(new Le(.028,.028,.14,8),u);I.rotation.z=Math.PI/2,I.position.set(-.38,1.12,.34);const q=I.clone();q.position.x=.38;const K=new O(new _t(.12,.012,.02),c);K.position.set(-.3,1.1,.4);const Z=K.clone();Z.position.x=.3;const nt=new O(new Vt(.048,10,8),c);nt.scale.set(1,.7,.32),nt.position.set(-.44,1.3,.34);const tt=nt.clone();tt.position.x=.44,F.add(P,A,I,q,K,Z,nt,tt);const ct=new O(new Vt(.08,12,10),ot(16774866,{emissive:16769162,emissiveIntensity:1.4,roughness:.2}));ct.scale.set(1,.82,.65),ct.position.set(0,.76,.66);const X=new O(new _t(.16,.05,.03),new Bt({color:16722474}));X.position.set(0,.6,-.66);const yt=new O(new Vt(.028,8,6),new Bt({color:16756736}));yt.position.set(-.16,.58,-.64);const rt=yt.clone();rt.position.x=.16;const vt=new O(new we(.36,.15),new Bt({map:ky(s)}));vt.position.set(0,.48,-.68),vt.rotation.y=Math.PI;const Xt=new ve,$t=ot(13010498,{roughness:.7}),et=ot(16052196,{roughness:.72}),at=ot(2371652,{roughness:.82}),pt=new O(new oi(.16,.3,5,10),et);pt.position.set(0,1.16,-.12),pt.rotation.x=.28;const xt=new O(new Vt(.07,8,6),et);xt.position.set(-.16,1.28,-.08);const kt=xt.clone();kt.position.x=.16;const Kt=new O(new we(.42,.46),new Bt({map:ud(t)}));Kt.position.set(0,1.16,-.3),Kt.rotation.y=Math.PI,Kt.rotation.x=-.28;const ne=new O(new Vt(.13,10,8),at);ne.position.set(0,.9,-.14);const Se=new O(new oi(.055,.2,3,6),at);Se.position.set(-.1,.72,-.02),Se.rotation.x=1.05;const ae=Se.clone();ae.position.x=.1;const Ce=new O(new oi(.042,.18,3,6),$t);Ce.position.set(-.11,.5,.14);const V=Ce.clone();V.position.x=.11;const Ke=new O(new _t(.09,.05,.18),ot(16052714));Ke.position.set(-.11,.38,.2);const he=Ke.clone();he.position.x=.11;const ie=new O(new oi(.038,.3,3,6),$t);ie.position.set(-.22,1.1,.1),ie.rotation.x=1.05,ie.rotation.z=.38;const Gt=ie.clone();Gt.position.x=.22,Gt.rotation.z=-.38;const be=new O(new Vt(.04,8,6),$t);be.position.set(-.36,1.12,.34);const Zt=be.clone();Zt.position.x=.36;const D=new O(new Le(.045,.05,.08,8),$t);D.position.set(0,1.38,-.06);const C=e==="white"?16053492:e==="invite"?13938487:1842204,j=new O(new Vt(.168,16,12),ot(C,{roughness:.22,metalness:.18}));j.scale.set(1,.9,1.08),j.position.set(0,1.52,-.04);const lt=new O(new Vt(.15,14,10,0,Math.PI*2,.2,Math.PI*.38),ot(1714224,{metalness:.5,roughness:.1,transparent:!0,opacity:.82}));lt.rotation.x=1.2,lt.position.set(0,1.5,.04);const ut=new O(new _n(.155,.014,6,16),ot(15778841,{roughness:.35}));ut.rotation.x=Math.PI/2,ut.position.set(0,1.5,-.02);const st=new O(new _n(.12,.008,6,12,Math.PI),ot(2236962));st.rotation.x=.4,st.position.set(0,1.46,-.08);const Ut=new O(new we(.14,.62),new Cn({color:13636122,side:ye,roughness:.65}));Ut.position.set(.06,1.24,-.36);const wt=new O(new we(.12,.18),new Cn({color:15778841,side:ye,roughness:.65}));wt.position.set(.06,.92,-.42),Xt.add(pt,xt,kt,Kt,ne,Se,ae,Ce,V,Ke,he,ie,Gt,be,Zt,D,j,lt,ut,st,Ut,wt),i.userData.scarf=Ut,i.userData.rider=Xt;const Lt=new O(new Le(.03,.038,.34,8),c);Lt.rotation.x=Math.PI/2,Lt.position.set(.18,.3,-.7);const ue=new O(new Le(.045,.045,.16,8),c);ue.rotation.x=Math.PI/2,ue.position.set(.18,.3,-.9);const mt=new O(new Rn(.055,.48,7),new Bt({color:16742936,transparent:!0,opacity:.95}));mt.rotation.x=-Math.PI/2,mt.position.set(.18,.3,-1.12);const Pt=new O(new Rn(.028,.3,7),new Bt({color:8057087,transparent:!0,opacity:.95}));Pt.rotation.x=-Math.PI/2,Pt.position.set(.18,.3,-1.02);const Wt=new O(new Vt(.045,6,5),new Bt({color:16756736,transparent:!0,opacity:.7}));Wt.scale.set(.7,.7,2.4),Wt.position.set(.18,.3,-1.34),mt.visible=!1,Pt.visible=!1,Wt.visible=!1,i.add(f,m,d,_,g,M,S,x,v,T,b,w,B,U,N,F,ct,X,yt,rt,vt,Xt,Lt,ue,mt,Pt,Wt),i.userData.torso=Kt,i.userData.spin=[U,N],i.userData.flame=[mt,Pt,Wt];const jt=new O(new Rn(.55,3.2,12,1,!0),new Bt({color:16773570,transparent:!0,opacity:.12,depthWrite:!1,side:ye}));return jt.rotation.x=Math.PI/2,jt.position.set(0,.55,2.1),i}function Zy(s,t){const i=s.userData.torso.material;i.map=ud(t),i.needsUpdate=!0}const Yu={morjim:{ramp:"MORJIM PWD",barrier:"MORJIM PWD",dest:"ASHWEM"},mapusa:{ramp:"MAPUSA MARKET",barrier:"MAPUSA PWD",dest:"MAPUSA"},baga:{ramp:"BAGA LANE",barrier:"BAGA PWD",dest:"CALANGUTE"},panjim:{ramp:"PANJIM TRAFFIC",barrier:"PANJIM TRAFFIC",dest:"PANJIM"},valpoi:{ramp:"VALPOI GHAT",barrier:"VALPOI PWD",dest:"VALPOI"}};function qy(s){return Yu[s]||Yu.morjim}function Yy(s,t,e="morjim"){const i=qy(e),o=new ve;if(s==="bus"){const a=new O(new _t(1.98,1.35,5.15),ot(16250094,{roughness:.32}));a.position.y=1.12;const l=new O(new Vt(.96,12,8),ot(16054267,{roughness:.32}));l.scale.set(1.02,.7,.52),l.position.set(0,1.05,2.28);const c=new O(new _t(2.02,.28,5.2),ot(1920913));c.position.y=1.28;const u=new O(new _t(2.03,.12,5.2),ot(14904108));u.position.y=1.02,o.add(u);const f=new O(new _t(2,.28,5.18),ot(1457784));f.position.y=.52;const m=new O(new Vt(.98,12,8),ot(16251903));m.scale.set(1.02,.26,2.45),m.position.y=1.78,o.add(f);const d=ot(9352392,{metalness:.35,roughness:.12,transparent:!0,opacity:.88}),_=new O(new we(1.55,.72),d);_.position.set(0,1.46,2.56);const g=_.clone();g.position.z=-2.56,g.rotation.y=Math.PI;for(const w of[-1.4,-.4,.6,1.5]){const B=new O(new we(.72,.46),d);B.position.set(.94,1.32,w),B.rotation.y=Math.PI/2;const U=B.clone();U.position.x=-.94,U.rotation.y=-Math.PI/2,o.add(B,U)}const M=new O(new Vt(.11,8,6),ot(16773828,{emissive:16769162,emissiveIntensity:.9}));M.position.set(-.55,.72,2.52);const S=M.clone();S.position.x=.55;const x=new O(new _t(.22,.12,.04),ot(16722474,{emissive:11145232,emissiveIntensity:.8}));x.position.set(-.6,.85,-2.56);const v=x.clone();v.position.x=.6;for(const[w,B]of[[-.78,1.5],[.78,1.5],[-.78,-1.35],[.78,-1.35],[-.78,-1.7],[.78,-1.7]]){const U=Vo(.32,.1);U.position.set(w,.34,B),o.add(U)}const T=new O(new we(1.35,.32),new Bt({map:hd("KADAMBA")}));T.position.set(0,1.62,-2.55),T.rotation.y=Math.PI;const b=new O(new we(1.25,.26),new Bt({map:kn([i.dest],"#111111","#f0c419",512,128)}));b.position.set(0,1.82,2.55),o.add(a,l,c,m,_,g,M,S,x,v,T,b,Bn(1.6))}else if(s==="cow"){const a=ot(16052194,{roughness:.85}),l=ot(8011298,{roughness:.86}),c=new O(new Vt(.46,12,10),a);c.scale.set(.62,.58,1.95),c.position.y=1.16;const u=new O(new Vt(.28,10,8),ot(15258292));u.scale.set(.9,.45,1.5),u.position.set(0,.82,.02);const f=new O(new Vt(.2,8,6),a);f.position.set(0,1.18,.22);const m=new O(new Vt(.24,10,8),a);m.scale.set(.9,.82,1.2),m.position.set(0,.98,.82);const d=new O(new Le(.12,.16,.28,8),a);d.position.set(0,.92,.62),d.rotation.x=.7,o.add(d);const _=new O(new Vt(.09,6,6),a);_.scale.set(.45,1.15,.35),_.position.set(-.2,1.05,.74);const g=_.clone();g.position.x=.2;const M=new O(new Vt(.12,8,6),ot(15186084));M.position.set(0,.86,1.05);const S=new O(new Rn(.035,.28,6),ot(15259568));S.position.set(-.12,1.22,.74),S.rotation.z=.7;const x=S.clone();x.position.x=.12,x.rotation.z=-.7;const v=new O(new Vt(.22,8,6),l);v.scale.set(1.05,.62,1.45),v.position.set(.24,.98,.04);const T=v.clone();T.position.set(-.2,.94,-.28),T.scale.set(.9,.55,1.15);const b=v.clone();b.position.set(.08,1.02,-.42),b.scale.set(.7,.45,.8);const w=new O(new Le(.028,.02,.62,6),a);w.position.set(0,.78,-.92),w.rotation.x=.35;const B=new O(new Vt(.07,6,6),l);B.position.set(0,.46,-1.02),o.add(b,B);for(const[U,N]of[[-.3,.42],[.3,.42],[-.3,-.5],[.3,-.5]]){const F=new O(new Le(.05,.058,.86,6),ot(12888194));F.position.set(U,.44,N);const P=new O(new Le(.062,.062,.07,6),ot(2763306));P.position.set(U,.04,N),o.add(F,P)}o.add(c,u,f,m,_,g,M,S,x,v,T,w,Bn(.95)),o.scale.setScalar(1.28)}else if(s==="rival"){const a=aM(t);o.add(a,Bn(.7)),o.userData.spin=a.userData.spin}else if(s==="boost"){for(let a=0;a<3;a++){const l=new O(new Rn(.28,.42,3),new Bt({color:a===1?8057087:16761162}));l.rotation.x=-Math.PI/2,l.position.set(0,.08,-.42+a*.38),o.add(l)}o.add(Bn(.55))}else if(s==="ramp"){const a=new O(new _t(1.9,.16,2.8),ot(15778841,{roughness:.45}));a.position.set(0,.42,.1),a.rotation.x=-.34;const l=new O(new _t(1.95,.7,.18),ot(1513239));l.position.set(0,.38,1.35);for(let m=0;m<5;m++){const d=new O(new _t(1.92,.04,.18),ot(m%2?1513239:16769162));d.position.set(0,.52,-.9+m*.48),d.rotation.x=-.34,o.add(d)}for(const m of[-.95,.95]){const d=new O(new _t(.08,.08,2.6),ot(15778841));d.position.set(m,.72,.05),d.rotation.x=-.34,o.add(d)}const c=new O(new we(2.15,.62),new Bt({map:kn([i.ramp,"WORK IN PROGRESS"],"#111111","#ffe08a",768,220),side:ye}));c.position.set(0,1.45,-1.25),c.rotation.y=Math.PI;const u=new O(new _t(.08,1.35,.08),ot(3355443));u.position.set(.85,.68,-1.25);const f=u.clone();f.position.x=-.85,o.add(a,l,c,u,f,Bn(1.2))}else if(s==="taxi"||s==="hatch"||s==="jeep"||s==="delivery"){const a=oM(s);o.add(a,Bn(s==="delivery"?.7:1.15)),o.userData.spin=a.userData.spin}else if(s==="barrier"){const a=ot(15909656,{roughness:.42}),l=ot(1315860,{roughness:.5}),c=ot(2894892,{metalness:.35,roughness:.55});for(const m of[-.7,.7]){const d=new O(new _t(.08,.98,.08),a);d.position.set(m,.5,.2),d.rotation.x=.32;const _=d.clone();_.position.z=-.2,_.rotation.x=-.32;const g=new O(new _t(.34,.1,.58),c);g.position.set(m,.05,0);const M=new O(new _t(.3,.12,.22),ot(12891274,{roughness:.95}));M.position.set(m,.14,.28),o.add(d,_,g,M)}for(const m of[.52,.86]){for(let _=0;_<7;_++){const g=new O(new _t(.2,.15,.07),_%2?l:a);g.position.set(-.6+_*.2,m,0),o.add(g)}const d=new O(new _t(1.48,.035,.08),ot(16774866,{emissive:16770976,emissiveIntensity:.7,roughness:.25}));d.position.set(0,m+.09,.01),o.add(d)}for(const m of[-1.02,1.02]){const d=new O(new Rn(.13,.42,10),ot(15690258,{roughness:.55}));d.position.set(m,.24,.22);const _=new O(new Le(.075,.095,.06,10),ot(16052712));_.position.set(m,.28,.22);const g=new O(new _t(.28,.045,.28),c);g.position.set(m,.025,.22),o.add(d,_,g)}const u=new O(new we(1.35,.32),new Bt({map:kn([i.barrier],"#111111","#ffe08a",512,128),side:ye}));u.position.set(0,1.18,-.02),u.rotation.y=Math.PI;const f=new O(new Vt(.09,8,6),new Bt({color:16756736}));f.position.set(0,1.42,0),o.userData.beacon=f,o.add(u,f,Bn(1.05))}else if(s==="pothole"||s==="puddle"){const a=new O(new Le(.48,.64,.08,16),ot(591879,{roughness:1}));a.position.y=.05;const l=Br(.5,789258,.07),c=Br(.86,15262422,.12),u=new O(new Kr(.92,1.08,24),new Bt({color:16769354,side:ye}));u.rotation.x=-Math.PI/2,u.position.y=.13;const f=Br(.98,6047282,.094),m=Br(.64,2762532,.088);for(let M=0;M<14;M++){const S=new O(new la(.045+M%4*.016,0),ot(M%2?10129796:3814446,{roughness:1})),x=M*.45;S.position.set(Math.cos(x)*(.72+M%3*.06),.118,Math.sin(x)*(.66+M%2*.07)),S.rotation.set(M*.4,M*.7,M*.2),o.add(S)}for(const[M,S,x,v]of[[.32,.38,.7,.86],[-.36,.22,-.9,.7],[.1,-.42,.2,.78]]){const T=new O(new _t(v,.014,.034),ot(1710102,{roughness:1}));T.position.set(M,.114,S),T.rotation.y=x,o.add(T)}const d=new O(new Rn(.14,.46,10),ot(15690258,{roughness:.55}));d.position.set(1.02,.3,-.22);const _=new O(new Le(.08,.1,.06,10),ot(16249834));_.position.set(1.02,.34,-.22);const g=new O(new _t(.3,.045,.3),ot(2236962));g.position.set(1.02,.09,-.22),o.add(f,c,m,a,l,d,_,g,u,Bn(1.05))}else if(s==="coin"){const a=new O(new Vt(.22,12,10),new Bt({color:16769162}));a.position.y=.85;const l=new O(new Kr(.28,.42,20),new Bt({color:16761162,side:ye}));l.rotation.x=-Math.PI/2,l.position.y=.08,o.userData.orb=a,o.add(a,l)}else{const a=new O(new _t(1.7,.1,.46),ot(14726179));a.position.y=.14;for(let l=-3;l<=3;l++){const c=new O(new _t(.16,.11,.47),ot(l%2===0?1710618:14726179));c.position.set(l*.22,.15,0),o.add(c)}o.add(a,Bn(.9))}return o}function jy(){const t=[],e=[],i=[],o=(l,c,u,f,m)=>(t.push(l,c,u),e.push(f,m),t.length/3-1);for(let l=0;l<=8;l++){const c=l/8,u=c*2.15,f=Math.sin(c*Math.PI)*.28-c*c*.95,m=.07+Math.sin(c*Math.PI)*.16;if(o(-m,f,u,0,c),o(m,f,u,1,c),l<8){const d=l*2;i.push(d,d+1,d+2,d+1,d+3,d+2)}}for(let l=1;l<8;l++){const c=l/8,u=c*2.15,f=Math.sin(c*Math.PI)*.28-c*c*.95,m=.28*Math.sin(c*Math.PI);for(const d of[-1,1]){const _=o(d*.04,f,u,.5,c),g=o(d*m,f-.04,u+.16,d<0?0:1,c),M=o(d*.05,f-.02,u+.28,.5,c+.08);i.push(_,g,M)}}const a=new He;return a.setAttribute("position",new de(t,3)),a.setAttribute("uv",new de(e,2)),a.setIndex(i),a.computeVertexNormals(),a}const Ky=jy();function Jy(){const s=new ve,t=ot(9067058,{roughness:.92}),e=ot(7226662,{roughness:.95});let i=0,o=0;for(let c=0;c<9;c++){const u=.13-c*.005,f=new O(new Le(u-.008,u,.42,8),t);o+=.035,i+=.38,f.position.set(o,i,0),f.rotation.z=-.07;const m=new O(new _n(u+.01,.018,5,10),e);m.rotation.x=Math.PI/2,m.position.set(o,i+.16,0),s.add(f,m)}const a=new ve;a.position.set(o,i+.12,0);const l=new Dc({map:Vy(),color:16777215,gradientMap:Nc,side:ye});for(let c=0;c<8;c++){const u=new O(Ky,l);u.rotation.y=c/8*Math.PI*2,u.rotation.x=.72+c%2*.12,u.rotation.z=(c%2===0?1:-1)*.08,a.add(u)}for(let c=0;c<4;c++){const u=new O(new Vt(.085,8,6),ot(7029286,{roughness:.8}));u.position.set(Math.cos(c*1.7)*.14,-.1,Math.sin(c*1.7)*.14),a.add(u)}return s.add(a,Bn(.7)),s.userData.crown=a,s}function $y(){const s=new ve,t=new O(new Le(.16,.24,2.4,7),ot(5913122,{roughness:.9}));t.position.y=1.2;const e=ot(1926192,{roughness:.88}),i=ot(3114048,{roughness:.82}),o=[[0,2.35,0,1.25,!1],[.85,2.15,.25,.9,!0],[-.8,2.2,-.2,.95,!0],[.2,2.95,-.25,.78,!1],[-.25,1.9,.7,.72,!0],[.45,2.55,.55,.6,!1],[-.5,2.7,-.45,.58,!0]];s.add(t);for(const[a,l,c,u,f]of o){const m=new O(new Vt(u,8,6),f?i:e);m.scale.set(1.15,.78,1.05),m.position.set(a,l,c),s.add(m)}return s.add(Bn(1.1)),s}const ju=new Map;function Qy(s,t){const e=`${s}|${t}`,i=ju.get(e);if(i)return i;const o=Gy(s,t);return ju.set(e,o),o}function tM(s,t=!1,e="#2f6b45"){const i=new ve,o=t?5.8:4.5,a=`#${s.toString(16).padStart(6,"0")}`,l=Co?Co.clone():Qy(a,e);Co&&(l.wrapS=Kn,l.wrapT=Kn,l.repeat.set(1,t?1.35:1),l.needsUpdate=!0);const c=new O(new _t(4.4,o,3.8),new Cn({map:l,color:Co?s:16777215,roughness:.78,metalness:.02}));c.position.y=o/2+.12;const u=new O(new _t(4.55,.28,3.95),ot(15985368));u.position.y=.14;const f=new O(new _t(5.5,.18,4.9),new Cn({map:Zu(),roughness:.82}));f.position.y=o+.2;const m=new O(new Rn(3.55,1.55,4),new Dc({map:Zu(),color:16765636,gradientMap:Nc}));m.position.y=o+.9,m.rotation.y=Math.PI/4;for(const x of[-2.15,2.15]){const v=new O(new _t(.16,o,.16),ot(16249834));v.position.set(x,o/2+.12,1.92),i.add(v)}const d=new O(new _t(4.55,.14,3.95),ot(16249834));d.position.y=o+.02;const _=new O(new _t(2.6,.08,.72),ot(16249318));_.position.set(0,2.5,2.1),i.add(d);const g=new ve,M=new O(new _t(2.6,.04,.04),ot(2763306,{metalness:.55}));M.position.set(0,2.92,2.42),g.add(M);for(let x=-4;x<=4;x++){const v=new O(new _t(.03,.4,.03),ot(2763306,{metalness:.5}));v.position.set(x*.3,2.72,2.42),g.add(v)}const S=new O(new Vt(.28,8,6),ot(12860266,{roughness:.8}));return S.scale.set(1.4,.7,.8),S.position.set(-1.6,1.1,1.95),i.add(c,u,f,m,_,g,S),i}function Ku(s){const t=new ve,e=new O(new we(4.4,2.2),new Bt({map:kn(s,"#0d1b2a","#ffe08a"),side:ye}));e.position.set(0,2.7,.12);const i=new O(new _t(4.65,2.45,.12),ot(15778841,{metalness:.2}));i.position.set(0,2.7,0);const o=new O(new we(6.2,3.1),new Bt({color:16769162,transparent:!0,opacity:.12,depthWrite:!1}));o.position.set(0,2.7,.16);const a=new O(new Le(.07,.08,2.6,8),ot(5921370,{metalness:.55}));a.position.set(-1.9,1.3,-.08);const l=a.clone();l.position.x=1.9;const c=new O(new _t(3.9,.06,.06),ot(4868682,{metalness:.5}));return c.position.set(0,1.5,-.08),t.add(i,e,o,a,l,c,Bn(1.4)),t}function eM(s){const t=new ve,e=ot(2896696,{metalness:.45,roughness:.4}),i=new O(new _t(.22,6.4,.22),e);i.position.set(-4.4,3.2,0);const o=i.clone();o.position.x=4.4;const a=new O(new _t(9.1,.16,.2),e);a.position.y=6.3;const l=new O(new we(7.2,1.55),new Bt({map:kn(s,"#0d1b2a","#ffe08a"),side:ye}));l.position.set(0,5.35,.12);const c=new O(new _t(7.45,1.75,.08),ot(15778841));return c.position.set(0,5.35,.02),t.add(i,o,a,c,l),t}function nM(){const s=new ve,t=ot(16250094,{roughness:.7}),e=new O(new _t(2.4,2.2,3.2),t);e.position.y=1.1;const i=new O(new Rn(1.7,1.3,4),t);i.position.y=2.7,i.rotation.y=Math.PI/4;const o=new O(new _t(1.6,.35,.3),t);o.position.set(0,2.15,1.55);const a=new O(new _t(.08,.7,.08),t);a.position.set(0,3.5,0);const l=new O(new _t(.42,.08,.08),t);l.position.set(0,3.62,0);const c=new O(new Vt(.16,8,6),new Bt({color:16769440}));return c.position.set(0,1.3,1.62),s.add(e,i,o,a,l,c),s}function iM(){const s=new ve,t=ot(16250094),e=new O(new _t(.7,.35,.7),t);e.position.y=.18;const i=new O(new _t(.16,1.5,.16),t);i.position.y=1.05;const o=new O(new _t(.7,.12,.12),t);return o.position.y=1.45,s.add(e,i,o),s}function sM(s){const t=new ve,e=new O(new we(2.3,.7),new Bt({map:kn([s],"#1b7a38","#ffffff",768,220),side:ye}));e.position.y=1.35;const i=new O(new Le(.05,.06,1.3,6),ot(14212836,{metalness:.4}));return i.position.y=.65,t.add(e,i),t}function Br(s,t,e){const i=new id,o=16;for(let l=0;l<=o;l++){const c=l/o*Math.PI*2,u=s*(.82+l*13%5*.05),f=Math.cos(c)*u,m=Math.sin(c)*u;l===0?i.moveTo(f,m):i.lineTo(f,m)}const a=new O(new Ic(i),ot(t,{roughness:1}));return a.rotation.x=-Math.PI/2,a.position.y=e,a}function oM(s){const t=new ve,e=[],i=(o,a,l=.28)=>{const c=new O(new Le(l,l,.16,10),ot(1513239,{roughness:.9}));c.rotation.z=Math.PI/2,c.position.set(o,l,a),t.add(c),e.push(c)};if(s==="delivery"){const o=new O(new _t(.42,.28,1.15),ot(15778841,{roughness:.4}));o.position.y=.48;const a=new O(new _t(.5,.42,.42),ot(2059066));a.position.set(0,.78,-.42);const l=new O(new oi(.12,.28,3,6),ot(2902652));l.position.set(0,.95,.02);const c=new O(new Vt(.13,8,6),ot(16053492));c.position.set(0,1.28,.02),i(0,.42,.2),i(0,-.42,.2),t.add(o,a,l,c)}else{const o=s==="taxi"?16250094:s==="jeep"?4147762:s==="hatch"?13777723:12963542,a=s==="taxi"?1513239:s==="jeep"?3817528:2764854,l=new O(new _t(1.52,.4,s==="jeep"?2.55:2.85),ot(o,{roughness:.3,metalness:.22}));l.position.y=.5;const c=new O(new Vt(.72,10,8),ot(o,{roughness:.28,metalness:.25}));c.scale.set(1.02,.28,.78),c.position.set(0,.6,.92);const u=new O(new Vt(.62,10,8),ot(o));u.scale.set(1.15,.28,.55),u.position.set(0,.58,-1.05);const f=new O(new _t(1.32,s==="jeep"?.08:.46,s==="jeep"?1.05:1.28),ot(a,{roughness:.3}));f.position.set(0,s==="jeep"?1.16:.96,s==="jeep"?-.2:-.08);const m=new O(new we(1.16,.36),ot(7315124,{metalness:.45,roughness:.08,transparent:!0,opacity:.78}));m.position.set(0,.94,s==="jeep"?.38:.56),m.rotation.x=-.48;const d=m.clone();d.position.z=-.68,d.rotation.x=.42;const _=new O(new _t(1.5,.12,.12),ot(2763306));_.position.set(0,.32,1.42),t.add(c,u,d,_);const g=new O(new Vt(.09,8,6),ot(16773828,{emissive:16769162,emissiveIntensity:.9}));g.position.set(-.5,.52,1.4);const M=g.clone();M.position.x=.5;const S=new O(new _t(.22,.1,.05),ot(16722474,{emissive:11145232,emissiveIntensity:.8}));S.position.set(-.48,.52,-1.42);const x=S.clone();if(x.position.x=.48,t.add(S,x),s==="taxi"){const T=new O(new _t(.58,.18,.18),new Bt({map:kn(["TAXI"],"#1d4f91","#f0c419",256,96)}));T.position.set(0,1.38,.08);const b=new O(new _t(1.05,.04,.7),ot(15778841,{metalness:.2}));b.position.set(0,1.24,-.15),t.add(T,b)}if(s==="jeep"){const T=new O(new _n(.62,.035,6,12,Math.PI),ot(1710618,{metalness:.4}));T.rotation.y=Math.PI/2,T.position.set(0,1.15,-.15);const b=new O(new _n(.22,.07,8,12),ot(1513239));b.position.set(0,.62,-1.48);const w=new O(new _t(.08,.08,1.5),ot(15778841));w.position.set(.42,1.28,-.1),w.rotation.x=.2,t.add(T,b,w)}for(const[T,b]of[[-.72,.85],[.72,.85],[-.72,-.85],[.72,-.85]]){const w=new O(new _n(.3,.04,6,10,Math.PI),ot(o));w.rotation.y=Math.PI/2,w.position.set(T,.32,b),t.add(w)}for(const[T,b]of[[-.68,.85],[.68,.85],[-.68,-.85],[.68,-.85]]){const w=Vo(.28,.08);w.position.set(T,.28,b),t.add(w),e.push(w)}const v=new O(new we(.42,.14),new Bt({map:hd(s==="taxi"?"GA 03 T":"GA 03")}));v.position.set(0,.4,-1.46),v.rotation.y=Math.PI,t.add(l,f,m,g,M,v)}return t.userData.spin=e,t}function Ju(s,t="goashirts"){const e=new ve,i=ot(3814444,{metalness:.4,roughness:.42}),o=new O(new _t(.22,5.7,.22),i);o.position.set(-4.35,2.85,0);const a=o.clone();a.position.x=4.35;const l=new O(new _t(9,.18,.22),i);l.position.y=5.62;const c=new O(new we(4.4,.7),new Bt({map:kn([s],"#111111","#ffd27a",1024,256),side:ye}));c.position.set(0,5.18,.08);const u=new O(new we(3.2,.32),new Bt({map:kn([t],"#0d1b2a","#ffe08a",768,128),side:ye}));if(u.position.set(0,5.62,.08),e.add(o,a,l,c,u),s.startsWith("FINISH")){for(let f=0;f<8;f++){const m=new O(new we(.42,.28),new Bt({color:f%2?1118481:16250094,side:ye}));m.position.set(-1.6+f*.46,4.7,.1),e.add(m)}e.userData.flags=!0}return e}function rM(){const s=new ve,t=new O(new _t(3.2,.05,4.4),ot(2761752,{emissive:3811856,emissiveIntensity:.2}));t.position.y=.03;const e=new O(new _t(.12,2.4,.12),ot(3814444));e.position.set(-1.3,1.2,-1.6);const i=e.clone();i.position.x=1.3;const o=new O(new _t(3,.1,2.2),ot(5913112,{emissive:16756736,emissiveIntensity:.25}));o.position.set(0,2.4,-1.4);const a=new O(new we(2.2,.46),new Bt({map:kn(["PITSTOP"],"#111111","#ffd27a",1024,256),side:ye}));return a.position.set(0,2.05,-.4),a.rotation.y=Math.PI,s.add(t,e,i,o,a),s}const $u=[2060267,3120708,15778841,16052714,14904108,8080895,1746598];function aM(s){const t=new ve;let e=0;for(let _=0;_<s.length;_++)e=(e+s.charCodeAt(_)*(_+3))%$u.length;const i=$u[e],o=new O(new Vt(.3,12,10),ot(i,{metalness:.35,roughness:.28}));o.scale.set(.9,.72,1.4),o.position.set(0,.5,-.08);const a=new O(new Vt(.24,10,8),ot(i,{metalness:.3,roughness:.3}));a.scale.set(.95,1.1,.72),a.position.set(0,.66,.4);const l=new O(new Vt(.16,8,6),ot(1513239));l.scale.set(1,.4,1.3),l.position.set(0,.74,-.18);const c=new O(new oi(.13,.3,3,6),ot(e%2?1911364:1710618));c.position.set(0,1.08,-.1),c.rotation.x=.25;const u=new O(new Vt(.15,10,8),ot(e%3===0?16053492:2105376));u.position.set(0,1.42,-.04);const f=new O(new Vt(.05,8,6),ot(16722474,{emissive:13898772,emissiveIntensity:1.1}));f.position.set(0,.52,-.52),t.add(l,f);const m=[];for(const _ of[.5,-.46]){const g=Vo(.22,.06);g.position.set(0,.22,_),t.add(g),m.push(g)}const d=new O(new Le(.016,.016,.62,6),ot(14212836,{metalness:.6}));return d.rotation.z=Math.PI/2,d.position.set(0,1.02,.34),t.add(o,a,c,u,d),t.scale.setScalar(1.18),t.userData.spin=m,t}function lM(){const s=new ve,t=[14826299,15778841,3120708,3108827,16052714],e=new O(new Le(.015,.015,8.4,5),ot(3811868));e.rotation.z=Math.PI/2,e.position.y=5.58,s.add(e);for(const i of[-4.15,4.15]){const o=new O(new Le(.05,.06,5.5,6),ot(5916212));o.position.set(i,2.75,0),s.add(o)}for(let i=0;i<9;i++){const o=new O(new Rn(.11,.28,3),ot(t[i%t.length],{roughness:.7}));o.rotation.x=Math.PI,o.position.set(-3.4+i*.85,5.28,0),s.add(o)}return s}function cM(){const s=new ve,t=ot(3111480,{roughness:.8}),e=ot(14826394,{roughness:.55}),i=new O(new Le(.05,.07,.7,6),ot(6963752));i.position.y=.35,s.add(i);for(let o=0;o<7;o++){const a=new O(new Vt(.32+o%2*.1,8,6),o%2?e:t);a.position.set((o-3)*.2,.7+o%3*.14,o%2*.14),s.add(a)}return s}function hM(s="FISH THALI"){const t=new ve,e=new O(new _t(3.4,2.1,2.5),ot(12886122));e.position.y=1.05;for(const f of[-1.5,1.5]){const m=new O(new Le(.07,.08,2.2,6),ot(9069112));m.position.set(f,1.1,1.15),t.add(m)}const i=new O(new Rn(2.6,1.05,4),ot(7049018,{roughness:.9}));i.position.y=2.7,i.rotation.y=Math.PI/4;const o=new O(new _t(3.2,.06,1.1),ot(13777711));o.position.set(0,1.85,1.5),o.rotation.x=.25;const a=new O(new we(1.8,.42),new Bt({map:kn([s],"#1b4d3e","#f6e7b2",512,160)}));a.position.set(0,1.55,1.28);const l=new O(new _t(.08,1.3,.28),ot(3108827));l.position.set(-1.7,.7,1.3),l.rotation.z=.25;const c=new O(new _t(.08,1.2,.26),ot(14826299));c.position.set(-1.45,.65,1.35),c.rotation.z=-.15;const u=new O(new Rn(.7,.28,8),ot(15778841));u.position.set(1.6,1.7,1.2);for(let f=0;f<6;f++){const m=new O(new Vt(.05,6,5),new Bt({color:16769440}));m.position.set(-1.2+f*.48,2.05,1.35),t.add(m)}return t.add(e,i,o,a,l,c,u),t}class uM{constructor(t,e,i){Qt(this,"renderer");Qt(this,"scene",new $f);Qt(this,"camera",new Un(40,1,.1,40));Qt(this,"scooter");Qt(this,"host");this.host=t,this.renderer=new Jf({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),t.appendChild(this.renderer.domElement),this.scene.background=new se(16777215),this.scene.add(new ld(16777215,12303291,1.1));const o=new cd(16777215,1.2);o.position.set(3,6,4),this.scene.add(o),this.scooter=rc("GA 01",e,i),this.scene.add(this.scooter),this.camera.position.set(1.55,1.28,-3.15),this.camera.lookAt(0,.82,0),this.resize()}setLook(t,e){this.scene.remove(this.scooter),this.scooter=rc("GA 01",t,e),this.scene.add(this.scooter),Zy(this.scooter,t)}resize(){const t=this.host.clientWidth||320,e=this.host.clientHeight||240;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}render(t){this.scooter.rotation.y=Math.sin(t*7e-4)*.4,this.renderer.render(this.scene,this.camera)}dispose(){this.renderer.dispose(),this.renderer.domElement.remove()}}function fM(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Po={exports:{}};/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */var dM=Po.exports,Qu;function pM(){return Qu||(Qu=1,function(s,t){(function(e,i){i(t)})(dM,function(e){var i="1.9.4";function o(n){var r,h,p,y;for(h=1,p=arguments.length;h<p;h++){y=arguments[h];for(r in y)n[r]=y[r]}return n}var a=Object.create||function(){function n(){}return function(r){return n.prototype=r,new n}}();function l(n,r){var h=Array.prototype.slice;if(n.bind)return n.bind.apply(n,h.call(arguments,1));var p=h.call(arguments,2);return function(){return n.apply(r,p.length?p.concat(h.call(arguments)):arguments)}}var c=0;function u(n){return"_leaflet_id"in n||(n._leaflet_id=++c),n._leaflet_id}function f(n,r,h){var p,y,E,z;return z=function(){p=!1,y&&(E.apply(h,y),y=!1)},E=function(){p?y=arguments:(n.apply(h,arguments),setTimeout(z,r),p=!0)},E}function m(n,r,h){var p=r[1],y=r[0],E=p-y;return n===p&&h?n:((n-y)%E+E)%E+y}function d(){return!1}function _(n,r){if(r===!1)return n;var h=Math.pow(10,r===void 0?6:r);return Math.round(n*h)/h}function g(n){return n.trim?n.trim():n.replace(/^\s+|\s+$/g,"")}function M(n){return g(n).split(/\s+/)}function S(n,r){Object.prototype.hasOwnProperty.call(n,"options")||(n.options=n.options?a(n.options):{});for(var h in r)n.options[h]=r[h];return n.options}function x(n,r,h){var p=[];for(var y in n)p.push(encodeURIComponent(h?y.toUpperCase():y)+"="+encodeURIComponent(n[y]));return(!r||r.indexOf("?")===-1?"?":"&")+p.join("&")}var v=/\{ *([\w_ -]+) *\}/g;function T(n,r){return n.replace(v,function(h,p){var y=r[p];if(y===void 0)throw new Error("No value provided for variable "+h);return typeof y=="function"&&(y=y(r)),y})}var b=Array.isArray||function(n){return Object.prototype.toString.call(n)==="[object Array]"};function w(n,r){for(var h=0;h<n.length;h++)if(n[h]===r)return h;return-1}var B="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function U(n){return window["webkit"+n]||window["moz"+n]||window["ms"+n]}var N=0;function F(n){var r=+new Date,h=Math.max(0,16-(r-N));return N=r+h,window.setTimeout(n,h)}var P=window.requestAnimationFrame||U("RequestAnimationFrame")||F,A=window.cancelAnimationFrame||U("CancelAnimationFrame")||U("CancelRequestAnimationFrame")||function(n){window.clearTimeout(n)};function I(n,r,h){if(h&&P===F)n.call(r);else return P.call(window,l(n,r))}function q(n){n&&A.call(window,n)}var K={__proto__:null,extend:o,create:a,bind:l,get lastId(){return c},stamp:u,throttle:f,wrapNum:m,falseFn:d,formatNum:_,trim:g,splitWords:M,setOptions:S,getParamString:x,template:T,isArray:b,indexOf:w,emptyImageUrl:B,requestFn:P,cancelFn:A,requestAnimFrame:I,cancelAnimFrame:q};function Z(){}Z.extend=function(n){var r=function(){S(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},h=r.__super__=this.prototype,p=a(h);p.constructor=r,r.prototype=p;for(var y in this)Object.prototype.hasOwnProperty.call(this,y)&&y!=="prototype"&&y!=="__super__"&&(r[y]=this[y]);return n.statics&&o(r,n.statics),n.includes&&(nt(n.includes),o.apply(null,[p].concat(n.includes))),o(p,n),delete p.statics,delete p.includes,p.options&&(p.options=h.options?a(h.options):{},o(p.options,n.options)),p._initHooks=[],p.callInitHooks=function(){if(!this._initHooksCalled){h.callInitHooks&&h.callInitHooks.call(this),this._initHooksCalled=!0;for(var E=0,z=p._initHooks.length;E<z;E++)p._initHooks[E].call(this)}},r},Z.include=function(n){var r=this.prototype.options;return o(this.prototype,n),n.options&&(this.prototype.options=r,this.mergeOptions(n.options)),this},Z.mergeOptions=function(n){return o(this.prototype.options,n),this},Z.addInitHook=function(n){var r=Array.prototype.slice.call(arguments,1),h=typeof n=="function"?n:function(){this[n].apply(this,r)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(h),this};function nt(n){if(!(typeof L>"u"||!L||!L.Mixin)){n=b(n)?n:[n];for(var r=0;r<n.length;r++)n[r]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var tt={on:function(n,r,h){if(typeof n=="object")for(var p in n)this._on(p,n[p],r);else{n=M(n);for(var y=0,E=n.length;y<E;y++)this._on(n[y],r,h)}return this},off:function(n,r,h){if(!arguments.length)delete this._events;else if(typeof n=="object")for(var p in n)this._off(p,n[p],r);else{n=M(n);for(var y=arguments.length===1,E=0,z=n.length;E<z;E++)y?this._off(n[E]):this._off(n[E],r,h)}return this},_on:function(n,r,h,p){if(typeof r!="function"){console.warn("wrong listener type: "+typeof r);return}if(this._listens(n,r,h)===!1){h===this&&(h=void 0);var y={fn:r,ctx:h};p&&(y.once=!0),this._events=this._events||{},this._events[n]=this._events[n]||[],this._events[n].push(y)}},_off:function(n,r,h){var p,y,E;if(this._events&&(p=this._events[n],!!p)){if(arguments.length===1){if(this._firingCount)for(y=0,E=p.length;y<E;y++)p[y].fn=d;delete this._events[n];return}if(typeof r!="function"){console.warn("wrong listener type: "+typeof r);return}var z=this._listens(n,r,h);if(z!==!1){var Y=p[z];this._firingCount&&(Y.fn=d,this._events[n]=p=p.slice()),p.splice(z,1)}}},fire:function(n,r,h){if(!this.listens(n,h))return this;var p=o({},r,{type:n,target:this,sourceTarget:r&&r.sourceTarget||this});if(this._events){var y=this._events[n];if(y){this._firingCount=this._firingCount+1||1;for(var E=0,z=y.length;E<z;E++){var Y=y[E],Q=Y.fn;Y.once&&this.off(n,Q,Y.ctx),Q.call(Y.ctx||this,p)}this._firingCount--}}return h&&this._propagateEvent(p),this},listens:function(n,r,h,p){typeof n!="string"&&console.warn('"string" type argument expected');var y=r;typeof r!="function"&&(p=!!r,y=void 0,h=void 0);var E=this._events&&this._events[n];if(E&&E.length&&this._listens(n,y,h)!==!1)return!0;if(p){for(var z in this._eventParents)if(this._eventParents[z].listens(n,r,h,p))return!0}return!1},_listens:function(n,r,h){if(!this._events)return!1;var p=this._events[n]||[];if(!r)return!!p.length;h===this&&(h=void 0);for(var y=0,E=p.length;y<E;y++)if(p[y].fn===r&&p[y].ctx===h)return y;return!1},once:function(n,r,h){if(typeof n=="object")for(var p in n)this._on(p,n[p],r,!0);else{n=M(n);for(var y=0,E=n.length;y<E;y++)this._on(n[y],r,h,!0)}return this},addEventParent:function(n){return this._eventParents=this._eventParents||{},this._eventParents[u(n)]=n,this},removeEventParent:function(n){return this._eventParents&&delete this._eventParents[u(n)],this},_propagateEvent:function(n){for(var r in this._eventParents)this._eventParents[r].fire(n.type,o({layer:n.target,propagatedFrom:n.target},n),!0)}};tt.addEventListener=tt.on,tt.removeEventListener=tt.clearAllEventListeners=tt.off,tt.addOneTimeEventListener=tt.once,tt.fireEvent=tt.fire,tt.hasEventListeners=tt.listens;var ct=Z.extend(tt);function X(n,r,h){this.x=h?Math.round(n):n,this.y=h?Math.round(r):r}var yt=Math.trunc||function(n){return n>0?Math.floor(n):Math.ceil(n)};X.prototype={clone:function(){return new X(this.x,this.y)},add:function(n){return this.clone()._add(rt(n))},_add:function(n){return this.x+=n.x,this.y+=n.y,this},subtract:function(n){return this.clone()._subtract(rt(n))},_subtract:function(n){return this.x-=n.x,this.y-=n.y,this},divideBy:function(n){return this.clone()._divideBy(n)},_divideBy:function(n){return this.x/=n,this.y/=n,this},multiplyBy:function(n){return this.clone()._multiplyBy(n)},_multiplyBy:function(n){return this.x*=n,this.y*=n,this},scaleBy:function(n){return new X(this.x*n.x,this.y*n.y)},unscaleBy:function(n){return new X(this.x/n.x,this.y/n.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=yt(this.x),this.y=yt(this.y),this},distanceTo:function(n){n=rt(n);var r=n.x-this.x,h=n.y-this.y;return Math.sqrt(r*r+h*h)},equals:function(n){return n=rt(n),n.x===this.x&&n.y===this.y},contains:function(n){return n=rt(n),Math.abs(n.x)<=Math.abs(this.x)&&Math.abs(n.y)<=Math.abs(this.y)},toString:function(){return"Point("+_(this.x)+", "+_(this.y)+")"}};function rt(n,r,h){return n instanceof X?n:b(n)?new X(n[0],n[1]):n==null?n:typeof n=="object"&&"x"in n&&"y"in n?new X(n.x,n.y):new X(n,r,h)}function vt(n,r){if(n)for(var h=r?[n,r]:n,p=0,y=h.length;p<y;p++)this.extend(h[p])}vt.prototype={extend:function(n){var r,h;if(!n)return this;if(n instanceof X||typeof n[0]=="number"||"x"in n)r=h=rt(n);else if(n=Xt(n),r=n.min,h=n.max,!r||!h)return this;return!this.min&&!this.max?(this.min=r.clone(),this.max=h.clone()):(this.min.x=Math.min(r.x,this.min.x),this.max.x=Math.max(h.x,this.max.x),this.min.y=Math.min(r.y,this.min.y),this.max.y=Math.max(h.y,this.max.y)),this},getCenter:function(n){return rt((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,n)},getBottomLeft:function(){return rt(this.min.x,this.max.y)},getTopRight:function(){return rt(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(n){var r,h;return typeof n[0]=="number"||n instanceof X?n=rt(n):n=Xt(n),n instanceof vt?(r=n.min,h=n.max):r=h=n,r.x>=this.min.x&&h.x<=this.max.x&&r.y>=this.min.y&&h.y<=this.max.y},intersects:function(n){n=Xt(n);var r=this.min,h=this.max,p=n.min,y=n.max,E=y.x>=r.x&&p.x<=h.x,z=y.y>=r.y&&p.y<=h.y;return E&&z},overlaps:function(n){n=Xt(n);var r=this.min,h=this.max,p=n.min,y=n.max,E=y.x>r.x&&p.x<h.x,z=y.y>r.y&&p.y<h.y;return E&&z},isValid:function(){return!!(this.min&&this.max)},pad:function(n){var r=this.min,h=this.max,p=Math.abs(r.x-h.x)*n,y=Math.abs(r.y-h.y)*n;return Xt(rt(r.x-p,r.y-y),rt(h.x+p,h.y+y))},equals:function(n){return n?(n=Xt(n),this.min.equals(n.getTopLeft())&&this.max.equals(n.getBottomRight())):!1}};function Xt(n,r){return!n||n instanceof vt?n:new vt(n,r)}function $t(n,r){if(n)for(var h=r?[n,r]:n,p=0,y=h.length;p<y;p++)this.extend(h[p])}$t.prototype={extend:function(n){var r=this._southWest,h=this._northEast,p,y;if(n instanceof at)p=n,y=n;else if(n instanceof $t){if(p=n._southWest,y=n._northEast,!p||!y)return this}else return n?this.extend(pt(n)||et(n)):this;return!r&&!h?(this._southWest=new at(p.lat,p.lng),this._northEast=new at(y.lat,y.lng)):(r.lat=Math.min(p.lat,r.lat),r.lng=Math.min(p.lng,r.lng),h.lat=Math.max(y.lat,h.lat),h.lng=Math.max(y.lng,h.lng)),this},pad:function(n){var r=this._southWest,h=this._northEast,p=Math.abs(r.lat-h.lat)*n,y=Math.abs(r.lng-h.lng)*n;return new $t(new at(r.lat-p,r.lng-y),new at(h.lat+p,h.lng+y))},getCenter:function(){return new at((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new at(this.getNorth(),this.getWest())},getSouthEast:function(){return new at(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(n){typeof n[0]=="number"||n instanceof at||"lat"in n?n=pt(n):n=et(n);var r=this._southWest,h=this._northEast,p,y;return n instanceof $t?(p=n.getSouthWest(),y=n.getNorthEast()):p=y=n,p.lat>=r.lat&&y.lat<=h.lat&&p.lng>=r.lng&&y.lng<=h.lng},intersects:function(n){n=et(n);var r=this._southWest,h=this._northEast,p=n.getSouthWest(),y=n.getNorthEast(),E=y.lat>=r.lat&&p.lat<=h.lat,z=y.lng>=r.lng&&p.lng<=h.lng;return E&&z},overlaps:function(n){n=et(n);var r=this._southWest,h=this._northEast,p=n.getSouthWest(),y=n.getNorthEast(),E=y.lat>r.lat&&p.lat<h.lat,z=y.lng>r.lng&&p.lng<h.lng;return E&&z},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(n,r){return n?(n=et(n),this._southWest.equals(n.getSouthWest(),r)&&this._northEast.equals(n.getNorthEast(),r)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function et(n,r){return n instanceof $t?n:new $t(n,r)}function at(n,r,h){if(isNaN(n)||isNaN(r))throw new Error("Invalid LatLng object: ("+n+", "+r+")");this.lat=+n,this.lng=+r,h!==void 0&&(this.alt=+h)}at.prototype={equals:function(n,r){if(!n)return!1;n=pt(n);var h=Math.max(Math.abs(this.lat-n.lat),Math.abs(this.lng-n.lng));return h<=(r===void 0?1e-9:r)},toString:function(n){return"LatLng("+_(this.lat,n)+", "+_(this.lng,n)+")"},distanceTo:function(n){return kt.distance(this,pt(n))},wrap:function(){return kt.wrapLatLng(this)},toBounds:function(n){var r=180*n/40075017,h=r/Math.cos(Math.PI/180*this.lat);return et([this.lat-r,this.lng-h],[this.lat+r,this.lng+h])},clone:function(){return new at(this.lat,this.lng,this.alt)}};function pt(n,r,h){return n instanceof at?n:b(n)&&typeof n[0]!="object"?n.length===3?new at(n[0],n[1],n[2]):n.length===2?new at(n[0],n[1]):null:n==null?n:typeof n=="object"&&"lat"in n?new at(n.lat,"lng"in n?n.lng:n.lon,n.alt):r===void 0?null:new at(n,r,h)}var xt={latLngToPoint:function(n,r){var h=this.projection.project(n),p=this.scale(r);return this.transformation._transform(h,p)},pointToLatLng:function(n,r){var h=this.scale(r),p=this.transformation.untransform(n,h);return this.projection.unproject(p)},project:function(n){return this.projection.project(n)},unproject:function(n){return this.projection.unproject(n)},scale:function(n){return 256*Math.pow(2,n)},zoom:function(n){return Math.log(n/256)/Math.LN2},getProjectedBounds:function(n){if(this.infinite)return null;var r=this.projection.bounds,h=this.scale(n),p=this.transformation.transform(r.min,h),y=this.transformation.transform(r.max,h);return new vt(p,y)},infinite:!1,wrapLatLng:function(n){var r=this.wrapLng?m(n.lng,this.wrapLng,!0):n.lng,h=this.wrapLat?m(n.lat,this.wrapLat,!0):n.lat,p=n.alt;return new at(h,r,p)},wrapLatLngBounds:function(n){var r=n.getCenter(),h=this.wrapLatLng(r),p=r.lat-h.lat,y=r.lng-h.lng;if(p===0&&y===0)return n;var E=n.getSouthWest(),z=n.getNorthEast(),Y=new at(E.lat-p,E.lng-y),Q=new at(z.lat-p,z.lng-y);return new $t(Y,Q)}},kt=o({},xt,{wrapLng:[-180,180],R:6371e3,distance:function(n,r){var h=Math.PI/180,p=n.lat*h,y=r.lat*h,E=Math.sin((r.lat-n.lat)*h/2),z=Math.sin((r.lng-n.lng)*h/2),Y=E*E+Math.cos(p)*Math.cos(y)*z*z,Q=2*Math.atan2(Math.sqrt(Y),Math.sqrt(1-Y));return this.R*Q}}),Kt=6378137,ne={R:Kt,MAX_LATITUDE:85.0511287798,project:function(n){var r=Math.PI/180,h=this.MAX_LATITUDE,p=Math.max(Math.min(h,n.lat),-h),y=Math.sin(p*r);return new X(this.R*n.lng*r,this.R*Math.log((1+y)/(1-y))/2)},unproject:function(n){var r=180/Math.PI;return new at((2*Math.atan(Math.exp(n.y/this.R))-Math.PI/2)*r,n.x*r/this.R)},bounds:function(){var n=Kt*Math.PI;return new vt([-n,-n],[n,n])}()};function Se(n,r,h,p){if(b(n)){this._a=n[0],this._b=n[1],this._c=n[2],this._d=n[3];return}this._a=n,this._b=r,this._c=h,this._d=p}Se.prototype={transform:function(n,r){return this._transform(n.clone(),r)},_transform:function(n,r){return r=r||1,n.x=r*(this._a*n.x+this._b),n.y=r*(this._c*n.y+this._d),n},untransform:function(n,r){return r=r||1,new X((n.x/r-this._b)/this._a,(n.y/r-this._d)/this._c)}};function ae(n,r,h,p){return new Se(n,r,h,p)}var Ce=o({},kt,{code:"EPSG:3857",projection:ne,transformation:function(){var n=.5/(Math.PI*ne.R);return ae(n,.5,-n,.5)}()}),V=o({},Ce,{code:"EPSG:900913"});function Ke(n){return document.createElementNS("http://www.w3.org/2000/svg",n)}function he(n,r){var h="",p,y,E,z,Y,Q;for(p=0,E=n.length;p<E;p++){for(Y=n[p],y=0,z=Y.length;y<z;y++)Q=Y[y],h+=(y?"L":"M")+Q.x+" "+Q.y;h+=r?Ht.svg?"z":"x":""}return h||"M0 0"}var ie=document.documentElement.style,Gt="ActiveXObject"in window,be=Gt&&!document.addEventListener,Zt="msLaunchUri"in navigator&&!("documentMode"in document),D=bn("webkit"),C=bn("android"),j=bn("android 2")||bn("android 3"),lt=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),ut=C&&bn("Google")&&lt<537&&!("AudioNode"in window),st=!!window.opera,Ut=!Zt&&bn("chrome"),wt=bn("gecko")&&!D&&!st&&!Gt,Lt=!Ut&&bn("safari"),ue=bn("phantom"),mt="OTransition"in ie,Pt=navigator.platform.indexOf("Win")===0,Wt=Gt&&"transition"in ie,jt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!j,Dt="MozPerspective"in ie,ge=!window.L_DISABLE_3D&&(Wt||jt||Dt)&&!mt&&!ue,te=typeof orientation<"u"||bn("mobile"),Ie=te&&D,H=te&&jt,bt=!window.PointerEvent&&window.MSPointerEvent,it=!!(window.PointerEvent||bt),ht="ontouchstart"in window||!!window.TouchEvent,Rt=!window.L_NO_TOUCH&&(ht||it),At=te&&st,oe=te&&wt,ke=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,en=function(){var n=!1;try{var r=Object.defineProperty({},"passive",{get:function(){n=!0}});window.addEventListener("testPassiveEventSupport",d,r),window.removeEventListener("testPassiveEventSupport",d,r)}catch{}return n}(),Te=function(){return!!document.createElement("canvas").getContext}(),vn=!!(document.createElementNS&&Ke("svg").createSVGRect),Hn=!!vn&&function(){var n=document.createElement("div");return n.innerHTML="<svg/>",(n.firstChild&&n.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"}(),Yo=!vn&&function(){try{var n=document.createElement("div");n.innerHTML='<v:shape adj="1"/>';var r=n.firstChild;return r.style.behavior="url(#default#VML)",r&&typeof r.adj=="object"}catch{return!1}}(),jo=navigator.platform.indexOf("Mac")===0,hi=navigator.platform.indexOf("Linux")===0;function bn(n){return navigator.userAgent.toLowerCase().indexOf(n)>=0}var Ht={ie:Gt,ielt9:be,edge:Zt,webkit:D,android:C,android23:j,androidStock:ut,opera:st,chrome:Ut,gecko:wt,safari:Lt,phantom:ue,opera12:mt,win:Pt,ie3d:Wt,webkit3d:jt,gecko3d:Dt,any3d:ge,mobile:te,mobileWebkit:Ie,mobileWebkit3d:H,msPointer:bt,pointer:it,touch:Rt,touchNative:ht,mobileOpera:At,mobileGecko:oe,retina:ke,passiveEvents:en,canvas:Te,svg:vn,vml:Yo,inlineSvg:Hn,mac:jo,linux:hi},no=Ht.msPointer?"MSPointerDown":"pointerdown",Gi=Ht.msPointer?"MSPointerMove":"pointermove",io=Ht.msPointer?"MSPointerUp":"pointerup",Vi=Ht.msPointer?"MSPointerCancel":"pointercancel",fs={touchstart:no,touchmove:Gi,touchend:io,touchcancel:Vi},so={touchstart:Ct,touchmove:gt,touchend:gt,touchcancel:gt},Ai={},Ko=!1;function da(n,r,h){return r==="touchstart"&&W(),so[r]?(h=so[r].bind(this,h),n.addEventListener(fs[r],h,!1),h):(console.warn("wrong event specified:",r),d)}function R(n,r,h){if(!fs[r]){console.warn("wrong event specified:",r);return}n.removeEventListener(fs[r],h,!1)}function G(n){Ai[n.pointerId]=n}function J(n){Ai[n.pointerId]&&(Ai[n.pointerId]=n)}function $(n){delete Ai[n.pointerId]}function W(){Ko||(document.addEventListener(no,G,!0),document.addEventListener(Gi,J,!0),document.addEventListener(io,$,!0),document.addEventListener(Vi,$,!0),Ko=!0)}function gt(n,r){if(r.pointerType!==(r.MSPOINTER_TYPE_MOUSE||"mouse")){r.touches=[];for(var h in Ai)r.touches.push(Ai[h]);r.changedTouches=[r],n(r)}}function Ct(n,r){r.MSPOINTER_TYPE_TOUCH&&r.pointerType===r.MSPOINTER_TYPE_TOUCH&&cn(r),gt(n,r)}function Ft(n){var r={},h,p;for(p in n)h=n[p],r[p]=h&&h.bind?h.bind(n):h;return n=r,r.type="dblclick",r.detail=2,r.isTrusted=!1,r._simulated=!0,r}var zt=200;function ee(n,r){n.addEventListener("dblclick",r);var h=0,p;function y(E){if(E.detail!==1){p=E.detail;return}if(!(E.pointerType==="mouse"||E.sourceCapabilities&&!E.sourceCapabilities.firesTouchEvents)){var z=Xc(E);if(!(z.some(function(Q){return Q instanceof HTMLLabelElement&&Q.attributes.for})&&!z.some(function(Q){return Q instanceof HTMLInputElement||Q instanceof HTMLSelectElement}))){var Y=Date.now();Y-h<=zt?(p++,p===2&&r(Ft(E))):p=1,h=Y}}}return n.addEventListener("click",y),{dblclick:r,simDblclick:y}}function re(n,r){n.removeEventListener("dblclick",r.dblclick),n.removeEventListener("click",r.simDblclick)}var Ot=Ln(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),pe=Ln(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),Pe=pe==="webkitTransition"||pe==="OTransition"?pe+"End":"transitionend";function De(n){return typeof n=="string"?document.getElementById(n):n}function Ze(n,r){var h=n.style[r]||n.currentStyle&&n.currentStyle[r];if((!h||h==="auto")&&document.defaultView){var p=document.defaultView.getComputedStyle(n,null);h=p?p[r]:null}return h==="auto"?null:h}function Nt(n,r,h){var p=document.createElement(n);return p.className=r||"",h&&h.appendChild(p),p}function Mt(n){var r=n.parentNode;r&&r.removeChild(n)}function Tn(n){for(;n.firstChild;)n.removeChild(n.firstChild)}function _e(n){var r=n.parentNode;r&&r.lastChild!==n&&r.appendChild(n)}function nn(n){var r=n.parentNode;r&&r.firstChild!==n&&r.insertBefore(n,r.firstChild)}function ti(n,r){if(n.classList!==void 0)return n.classList.contains(r);var h=xn(n);return h.length>0&&new RegExp("(^|\\s)"+r+"(\\s|$)").test(h)}function Yt(n,r){if(n.classList!==void 0)for(var h=M(r),p=0,y=h.length;p<y;p++)n.classList.add(h[p]);else if(!ti(n,r)){var E=xn(n);Re(n,(E?E+" ":"")+r)}}function Ne(n,r){n.classList!==void 0?n.classList.remove(r):Re(n,g((" "+xn(n)+" ").replace(" "+r+" "," ")))}function Re(n,r){n.className.baseVal===void 0?n.className=r:n.className.baseVal=r}function xn(n){return n.correspondingElement&&(n=n.correspondingElement),n.className.baseVal===void 0?n.className:n.className.baseVal}function sn(n,r){"opacity"in n.style?n.style.opacity=r:"filter"in n.style&&En(n,r)}function En(n,r){var h=!1,p="DXImageTransform.Microsoft.Alpha";try{h=n.filters.item(p)}catch{if(r===1)return}r=Math.round(r*100),h?(h.Enabled=r!==100,h.Opacity=r):n.style.filter+=" progid:"+p+"(opacity="+r+")"}function Ln(n){for(var r=document.documentElement.style,h=0;h<n.length;h++)if(n[h]in r)return n[h];return!1}function dn(n,r,h){var p=r||new X(0,0);n.style[Ot]=(Ht.ie3d?"translate("+p.x+"px,"+p.y+"px)":"translate3d("+p.x+"px,"+p.y+"px,0)")+(h?" scale("+h+")":"")}function Ge(n,r){n._leaflet_pos=r,Ht.any3d?dn(n,r):(n.style.left=r.x+"px",n.style.top=r.y+"px")}function Wi(n){return n._leaflet_pos||new X(0,0)}var oo,ro,pa;if("onselectstart"in document)oo=function(){le(window,"selectstart",cn)},ro=function(){Fe(window,"selectstart",cn)};else{var ao=Ln(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);oo=function(){if(ao){var n=document.documentElement.style;pa=n[ao],n[ao]="none"}},ro=function(){ao&&(document.documentElement.style[ao]=pa,pa=void 0)}}function ma(){le(window,"dragstart",cn)}function _a(){Fe(window,"dragstart",cn)}var Jo,ga;function va(n){for(;n.tabIndex===-1;)n=n.parentNode;n.style&&($o(),Jo=n,ga=n.style.outlineStyle,n.style.outlineStyle="none",le(window,"keydown",$o))}function $o(){Jo&&(Jo.style.outlineStyle=ga,Jo=void 0,ga=void 0,Fe(window,"keydown",$o))}function Vc(n){do n=n.parentNode;while((!n.offsetWidth||!n.offsetHeight)&&n!==document.body);return n}function xa(n){var r=n.getBoundingClientRect();return{x:r.width/n.offsetWidth||1,y:r.height/n.offsetHeight||1,boundingClientRect:r}}var Sd={__proto__:null,TRANSFORM:Ot,TRANSITION:pe,TRANSITION_END:Pe,get:De,getStyle:Ze,create:Nt,remove:Mt,empty:Tn,toFront:_e,toBack:nn,hasClass:ti,addClass:Yt,removeClass:Ne,setClass:Re,getClass:xn,setOpacity:sn,testProp:Ln,setTransform:dn,setPosition:Ge,getPosition:Wi,get disableTextSelection(){return oo},get enableTextSelection(){return ro},disableImageDrag:ma,enableImageDrag:_a,preventOutline:va,restoreOutline:$o,getSizedParentNode:Vc,getScale:xa};function le(n,r,h,p){if(r&&typeof r=="object")for(var y in r)Ma(n,y,r[y],h);else{r=M(r);for(var E=0,z=r.length;E<z;E++)Ma(n,r[E],h,p)}return this}var ei="_leaflet_events";function Fe(n,r,h,p){if(arguments.length===1)Wc(n),delete n[ei];else if(r&&typeof r=="object")for(var y in r)Sa(n,y,r[y],h);else if(r=M(r),arguments.length===2)Wc(n,function(Y){return w(r,Y)!==-1});else for(var E=0,z=r.length;E<z;E++)Sa(n,r[E],h,p);return this}function Wc(n,r){for(var h in n[ei]){var p=h.split(/\d/)[0];(!r||r(p))&&Sa(n,p,null,null,h)}}var ya={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Ma(n,r,h,p){var y=r+u(h)+(p?"_"+u(p):"");if(n[ei]&&n[ei][y])return this;var E=function(Y){return h.call(p||n,Y||window.event)},z=E;!Ht.touchNative&&Ht.pointer&&r.indexOf("touch")===0?E=da(n,r,E):Ht.touch&&r==="dblclick"?E=ee(n,E):"addEventListener"in n?r==="touchstart"||r==="touchmove"||r==="wheel"||r==="mousewheel"?n.addEventListener(ya[r]||r,E,Ht.passiveEvents?{passive:!1}:!1):r==="mouseenter"||r==="mouseleave"?(E=function(Y){Y=Y||window.event,ba(n,Y)&&z(Y)},n.addEventListener(ya[r],E,!1)):n.addEventListener(r,z,!1):n.attachEvent("on"+r,E),n[ei]=n[ei]||{},n[ei][y]=E}function Sa(n,r,h,p,y){y=y||r+u(h)+(p?"_"+u(p):"");var E=n[ei]&&n[ei][y];if(!E)return this;!Ht.touchNative&&Ht.pointer&&r.indexOf("touch")===0?R(n,r,E):Ht.touch&&r==="dblclick"?re(n,E):"removeEventListener"in n?n.removeEventListener(ya[r]||r,E,!1):n.detachEvent("on"+r,E),n[ei][y]=null}function Xi(n){return n.stopPropagation?n.stopPropagation():n.originalEvent?n.originalEvent._stopped=!0:n.cancelBubble=!0,this}function wa(n){return Ma(n,"wheel",Xi),this}function lo(n){return le(n,"mousedown touchstart dblclick contextmenu",Xi),n._leaflet_disable_click=!0,this}function cn(n){return n.preventDefault?n.preventDefault():n.returnValue=!1,this}function Zi(n){return cn(n),Xi(n),this}function Xc(n){if(n.composedPath)return n.composedPath();for(var r=[],h=n.target;h;)r.push(h),h=h.parentNode;return r}function Zc(n,r){if(!r)return new X(n.clientX,n.clientY);var h=xa(r),p=h.boundingClientRect;return new X((n.clientX-p.left)/h.x-r.clientLeft,(n.clientY-p.top)/h.y-r.clientTop)}var wd=Ht.linux&&Ht.chrome?window.devicePixelRatio:Ht.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function qc(n){return Ht.edge?n.wheelDeltaY/2:n.deltaY&&n.deltaMode===0?-n.deltaY/wd:n.deltaY&&n.deltaMode===1?-n.deltaY*20:n.deltaY&&n.deltaMode===2?-n.deltaY*60:n.deltaX||n.deltaZ?0:n.wheelDelta?(n.wheelDeltaY||n.wheelDelta)/2:n.detail&&Math.abs(n.detail)<32765?-n.detail*20:n.detail?n.detail/-32765*60:0}function ba(n,r){var h=r.relatedTarget;if(!h)return!0;try{for(;h&&h!==n;)h=h.parentNode}catch{return!1}return h!==n}var bd={__proto__:null,on:le,off:Fe,stopPropagation:Xi,disableScrollPropagation:wa,disableClickPropagation:lo,preventDefault:cn,stop:Zi,getPropagationPath:Xc,getMousePosition:Zc,getWheelDelta:qc,isExternalTarget:ba,addListener:le,removeListener:Fe},Yc=ct.extend({run:function(n,r,h,p){this.stop(),this._el=n,this._inProgress=!0,this._duration=h||.25,this._easeOutPower=1/Math.max(p||.5,.2),this._startPos=Wi(n),this._offset=r.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=I(this._animate,this),this._step()},_step:function(n){var r=+new Date-this._startTime,h=this._duration*1e3;r<h?this._runFrame(this._easeOut(r/h),n):(this._runFrame(1),this._complete())},_runFrame:function(n,r){var h=this._startPos.add(this._offset.multiplyBy(n));r&&h._round(),Ge(this._el,h),this.fire("step")},_complete:function(){q(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(n){return 1-Math.pow(1-n,this._easeOutPower)}}),xe=ct.extend({options:{crs:Ce,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(n,r){r=S(this,r),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(n),this._initLayout(),this._onResize=l(this._onResize,this),this._initEvents(),r.maxBounds&&this.setMaxBounds(r.maxBounds),r.zoom!==void 0&&(this._zoom=this._limitZoom(r.zoom)),r.center&&r.zoom!==void 0&&this.setView(pt(r.center),r.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=pe&&Ht.any3d&&!Ht.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),le(this._proxy,Pe,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(n,r,h){if(r=r===void 0?this._zoom:this._limitZoom(r),n=this._limitCenter(pt(n),r,this.options.maxBounds),h=h||{},this._stop(),this._loaded&&!h.reset&&h!==!0){h.animate!==void 0&&(h.zoom=o({animate:h.animate},h.zoom),h.pan=o({animate:h.animate,duration:h.duration},h.pan));var p=this._zoom!==r?this._tryAnimatedZoom&&this._tryAnimatedZoom(n,r,h.zoom):this._tryAnimatedPan(n,h.pan);if(p)return clearTimeout(this._sizeTimer),this}return this._resetView(n,r,h.pan&&h.pan.noMoveStart),this},setZoom:function(n,r){return this._loaded?this.setView(this.getCenter(),n,{zoom:r}):(this._zoom=n,this)},zoomIn:function(n,r){return n=n||(Ht.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+n,r)},zoomOut:function(n,r){return n=n||(Ht.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-n,r)},setZoomAround:function(n,r,h){var p=this.getZoomScale(r),y=this.getSize().divideBy(2),E=n instanceof X?n:this.latLngToContainerPoint(n),z=E.subtract(y).multiplyBy(1-1/p),Y=this.containerPointToLatLng(y.add(z));return this.setView(Y,r,{zoom:h})},_getBoundsCenterZoom:function(n,r){r=r||{},n=n.getBounds?n.getBounds():et(n);var h=rt(r.paddingTopLeft||r.padding||[0,0]),p=rt(r.paddingBottomRight||r.padding||[0,0]),y=this.getBoundsZoom(n,!1,h.add(p));if(y=typeof r.maxZoom=="number"?Math.min(r.maxZoom,y):y,y===1/0)return{center:n.getCenter(),zoom:y};var E=p.subtract(h).divideBy(2),z=this.project(n.getSouthWest(),y),Y=this.project(n.getNorthEast(),y),Q=this.unproject(z.add(Y).divideBy(2).add(E),y);return{center:Q,zoom:y}},fitBounds:function(n,r){if(n=et(n),!n.isValid())throw new Error("Bounds are not valid.");var h=this._getBoundsCenterZoom(n,r);return this.setView(h.center,h.zoom,r)},fitWorld:function(n){return this.fitBounds([[-90,-180],[90,180]],n)},panTo:function(n,r){return this.setView(n,this._zoom,{pan:r})},panBy:function(n,r){if(n=rt(n).round(),r=r||{},!n.x&&!n.y)return this.fire("moveend");if(r.animate!==!0&&!this.getSize().contains(n))return this._resetView(this.unproject(this.project(this.getCenter()).add(n)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new Yc,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),r.noMoveStart||this.fire("movestart"),r.animate!==!1){Yt(this._mapPane,"leaflet-pan-anim");var h=this._getMapPanePos().subtract(n).round();this._panAnim.run(this._mapPane,h,r.duration||.25,r.easeLinearity)}else this._rawPanBy(n),this.fire("move").fire("moveend");return this},flyTo:function(n,r,h){if(h=h||{},h.animate===!1||!Ht.any3d)return this.setView(n,r,h);this._stop();var p=this.project(this.getCenter()),y=this.project(n),E=this.getSize(),z=this._zoom;n=pt(n),r=r===void 0?z:r;var Y=Math.max(E.x,E.y),Q=Y*this.getZoomScale(z,r),ft=y.distanceTo(p)||1,It=1.42,Jt=It*It;function me(qe){var hr=qe?-1:1,fp=qe?Q:Y,dp=Q*Q-Y*Y+hr*Jt*Jt*ft*ft,pp=2*fp*Jt*ft,Na=dp/pp,Ch=Math.sqrt(Na*Na+1)-Na,mp=Ch<1e-9?-18:Math.log(Ch);return mp}function yn(qe){return(Math.exp(qe)-Math.exp(-qe))/2}function on(qe){return(Math.exp(qe)+Math.exp(-qe))/2}function Fn(qe){return yn(qe)/on(qe)}var An=me(0);function vs(qe){return Y*(on(An)/on(An+It*qe))}function lp(qe){return Y*(on(An)*Fn(An+It*qe)-yn(An))/Jt}function cp(qe){return 1-Math.pow(1-qe,1.5)}var hp=Date.now(),Eh=(me(1)-An)/It,up=h.duration?1e3*h.duration:1e3*Eh*.8;function Ah(){var qe=(Date.now()-hp)/up,hr=cp(qe)*Eh;qe<=1?(this._flyToFrame=I(Ah,this),this._move(this.unproject(p.add(y.subtract(p).multiplyBy(lp(hr)/ft)),z),this.getScaleZoom(Y/vs(hr),z),{flyTo:!0})):this._move(n,r)._moveEnd(!0)}return this._moveStart(!0,h.noMoveStart),Ah.call(this),this},flyToBounds:function(n,r){var h=this._getBoundsCenterZoom(n,r);return this.flyTo(h.center,h.zoom,r)},setMaxBounds:function(n){return n=et(n),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),n.isValid()?(this.options.maxBounds=n,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(n){var r=this.options.minZoom;return this.options.minZoom=n,this._loaded&&r!==n&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(n):this},setMaxZoom:function(n){var r=this.options.maxZoom;return this.options.maxZoom=n,this._loaded&&r!==n&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(n):this},panInsideBounds:function(n,r){this._enforcingBounds=!0;var h=this.getCenter(),p=this._limitCenter(h,this._zoom,et(n));return h.equals(p)||this.panTo(p,r),this._enforcingBounds=!1,this},panInside:function(n,r){r=r||{};var h=rt(r.paddingTopLeft||r.padding||[0,0]),p=rt(r.paddingBottomRight||r.padding||[0,0]),y=this.project(this.getCenter()),E=this.project(n),z=this.getPixelBounds(),Y=Xt([z.min.add(h),z.max.subtract(p)]),Q=Y.getSize();if(!Y.contains(E)){this._enforcingBounds=!0;var ft=E.subtract(Y.getCenter()),It=Y.extend(E).getSize().subtract(Q);y.x+=ft.x<0?-It.x:It.x,y.y+=ft.y<0?-It.y:It.y,this.panTo(this.unproject(y),r),this._enforcingBounds=!1}return this},invalidateSize:function(n){if(!this._loaded)return this;n=o({animate:!1,pan:!0},n===!0?{animate:!0}:n);var r=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var h=this.getSize(),p=r.divideBy(2).round(),y=h.divideBy(2).round(),E=p.subtract(y);return!E.x&&!E.y?this:(n.animate&&n.pan?this.panBy(E):(n.pan&&this._rawPanBy(E),this.fire("move"),n.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(l(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:r,newSize:h}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(n){if(n=this._locateOptions=o({timeout:1e4,watch:!1},n),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var r=l(this._handleGeolocationResponse,this),h=l(this._handleGeolocationError,this);return n.watch?this._locationWatchId=navigator.geolocation.watchPosition(r,h,n):navigator.geolocation.getCurrentPosition(r,h,n),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(n){if(this._container._leaflet_id){var r=n.code,h=n.message||(r===1?"permission denied":r===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:r,message:"Geolocation error: "+h+"."})}},_handleGeolocationResponse:function(n){if(this._container._leaflet_id){var r=n.coords.latitude,h=n.coords.longitude,p=new at(r,h),y=p.toBounds(n.coords.accuracy*2),E=this._locateOptions;if(E.setView){var z=this.getBoundsZoom(y);this.setView(p,E.maxZoom?Math.min(z,E.maxZoom):z)}var Y={latlng:p,bounds:y,timestamp:n.timestamp};for(var Q in n.coords)typeof n.coords[Q]=="number"&&(Y[Q]=n.coords[Q]);this.fire("locationfound",Y)}},addHandler:function(n,r){if(!r)return this;var h=this[n]=new r(this);return this._handlers.push(h),this.options[n]&&h.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),Mt(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(q(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var n;for(n in this._layers)this._layers[n].remove();for(n in this._panes)Mt(this._panes[n]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(n,r){var h="leaflet-pane"+(n?" leaflet-"+n.replace("Pane","")+"-pane":""),p=Nt("div",h,r||this._mapPane);return n&&(this._panes[n]=p),p},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var n=this.getPixelBounds(),r=this.unproject(n.getBottomLeft()),h=this.unproject(n.getTopRight());return new $t(r,h)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(n,r,h){n=et(n),h=rt(h||[0,0]);var p=this.getZoom()||0,y=this.getMinZoom(),E=this.getMaxZoom(),z=n.getNorthWest(),Y=n.getSouthEast(),Q=this.getSize().subtract(h),ft=Xt(this.project(Y,p),this.project(z,p)).getSize(),It=Ht.any3d?this.options.zoomSnap:1,Jt=Q.x/ft.x,me=Q.y/ft.y,yn=r?Math.max(Jt,me):Math.min(Jt,me);return p=this.getScaleZoom(yn,p),It&&(p=Math.round(p/(It/100))*(It/100),p=r?Math.ceil(p/It)*It:Math.floor(p/It)*It),Math.max(y,Math.min(E,p))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new X(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(n,r){var h=this._getTopLeftPoint(n,r);return new vt(h,h.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(n){return this.options.crs.getProjectedBounds(n===void 0?this.getZoom():n)},getPane:function(n){return typeof n=="string"?this._panes[n]:n},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(n,r){var h=this.options.crs;return r=r===void 0?this._zoom:r,h.scale(n)/h.scale(r)},getScaleZoom:function(n,r){var h=this.options.crs;r=r===void 0?this._zoom:r;var p=h.zoom(n*h.scale(r));return isNaN(p)?1/0:p},project:function(n,r){return r=r===void 0?this._zoom:r,this.options.crs.latLngToPoint(pt(n),r)},unproject:function(n,r){return r=r===void 0?this._zoom:r,this.options.crs.pointToLatLng(rt(n),r)},layerPointToLatLng:function(n){var r=rt(n).add(this.getPixelOrigin());return this.unproject(r)},latLngToLayerPoint:function(n){var r=this.project(pt(n))._round();return r._subtract(this.getPixelOrigin())},wrapLatLng:function(n){return this.options.crs.wrapLatLng(pt(n))},wrapLatLngBounds:function(n){return this.options.crs.wrapLatLngBounds(et(n))},distance:function(n,r){return this.options.crs.distance(pt(n),pt(r))},containerPointToLayerPoint:function(n){return rt(n).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(n){return rt(n).add(this._getMapPanePos())},containerPointToLatLng:function(n){var r=this.containerPointToLayerPoint(rt(n));return this.layerPointToLatLng(r)},latLngToContainerPoint:function(n){return this.layerPointToContainerPoint(this.latLngToLayerPoint(pt(n)))},mouseEventToContainerPoint:function(n){return Zc(n,this._container)},mouseEventToLayerPoint:function(n){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(n))},mouseEventToLatLng:function(n){return this.layerPointToLatLng(this.mouseEventToLayerPoint(n))},_initContainer:function(n){var r=this._container=De(n);if(r){if(r._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");le(r,"scroll",this._onScroll,this),this._containerId=u(r)},_initLayout:function(){var n=this._container;this._fadeAnimated=this.options.fadeAnimation&&Ht.any3d,Yt(n,"leaflet-container"+(Ht.touch?" leaflet-touch":"")+(Ht.retina?" leaflet-retina":"")+(Ht.ielt9?" leaflet-oldie":"")+(Ht.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var r=Ze(n,"position");r!=="absolute"&&r!=="relative"&&r!=="fixed"&&r!=="sticky"&&(n.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var n=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),Ge(this._mapPane,new X(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(Yt(n.markerPane,"leaflet-zoom-hide"),Yt(n.shadowPane,"leaflet-zoom-hide"))},_resetView:function(n,r,h){Ge(this._mapPane,new X(0,0));var p=!this._loaded;this._loaded=!0,r=this._limitZoom(r),this.fire("viewprereset");var y=this._zoom!==r;this._moveStart(y,h)._move(n,r)._moveEnd(y),this.fire("viewreset"),p&&this.fire("load")},_moveStart:function(n,r){return n&&this.fire("zoomstart"),r||this.fire("movestart"),this},_move:function(n,r,h,p){r===void 0&&(r=this._zoom);var y=this._zoom!==r;return this._zoom=r,this._lastCenter=n,this._pixelOrigin=this._getNewPixelOrigin(n),p?h&&h.pinch&&this.fire("zoom",h):((y||h&&h.pinch)&&this.fire("zoom",h),this.fire("move",h)),this},_moveEnd:function(n){return n&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return q(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(n){Ge(this._mapPane,this._getMapPanePos().subtract(n))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(n){this._targets={},this._targets[u(this._container)]=this;var r=n?Fe:le;r(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&r(window,"resize",this._onResize,this),Ht.any3d&&this.options.transform3DLimit&&(n?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){q(this._resizeRequest),this._resizeRequest=I(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var n=this._getMapPanePos();Math.max(Math.abs(n.x),Math.abs(n.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(n,r){for(var h=[],p,y=r==="mouseout"||r==="mouseover",E=n.target||n.srcElement,z=!1;E;){if(p=this._targets[u(E)],p&&(r==="click"||r==="preclick")&&this._draggableMoved(p)){z=!0;break}if(p&&p.listens(r,!0)&&(y&&!ba(E,n)||(h.push(p),y))||E===this._container)break;E=E.parentNode}return!h.length&&!z&&!y&&this.listens(r,!0)&&(h=[this]),h},_isClickDisabled:function(n){for(;n&&n!==this._container;){if(n._leaflet_disable_click)return!0;n=n.parentNode}},_handleDOMEvent:function(n){var r=n.target||n.srcElement;if(!(!this._loaded||r._leaflet_disable_events||n.type==="click"&&this._isClickDisabled(r))){var h=n.type;h==="mousedown"&&va(r),this._fireDOMEvent(n,h)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(n,r,h){if(n.type==="click"){var p=o({},n);p.type="preclick",this._fireDOMEvent(p,p.type,h)}var y=this._findEventTargets(n,r);if(h){for(var E=[],z=0;z<h.length;z++)h[z].listens(r,!0)&&E.push(h[z]);y=E.concat(y)}if(y.length){r==="contextmenu"&&cn(n);var Y=y[0],Q={originalEvent:n};if(n.type!=="keypress"&&n.type!=="keydown"&&n.type!=="keyup"){var ft=Y.getLatLng&&(!Y._radius||Y._radius<=10);Q.containerPoint=ft?this.latLngToContainerPoint(Y.getLatLng()):this.mouseEventToContainerPoint(n),Q.layerPoint=this.containerPointToLayerPoint(Q.containerPoint),Q.latlng=ft?Y.getLatLng():this.layerPointToLatLng(Q.layerPoint)}for(z=0;z<y.length;z++)if(y[z].fire(r,Q,!0),Q.originalEvent._stopped||y[z].options.bubblingMouseEvents===!1&&w(this._mouseEvents,r)!==-1)return}},_draggableMoved:function(n){return n=n.dragging&&n.dragging.enabled()?n:this,n.dragging&&n.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var n=0,r=this._handlers.length;n<r;n++)this._handlers[n].disable()},whenReady:function(n,r){return this._loaded?n.call(r||this,{target:this}):this.on("load",n,r),this},_getMapPanePos:function(){return Wi(this._mapPane)||new X(0,0)},_moved:function(){var n=this._getMapPanePos();return n&&!n.equals([0,0])},_getTopLeftPoint:function(n,r){var h=n&&r!==void 0?this._getNewPixelOrigin(n,r):this.getPixelOrigin();return h.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(n,r){var h=this.getSize()._divideBy(2);return this.project(n,r)._subtract(h)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(n,r,h){var p=this._getNewPixelOrigin(h,r);return this.project(n,r)._subtract(p)},_latLngBoundsToNewLayerBounds:function(n,r,h){var p=this._getNewPixelOrigin(h,r);return Xt([this.project(n.getSouthWest(),r)._subtract(p),this.project(n.getNorthWest(),r)._subtract(p),this.project(n.getSouthEast(),r)._subtract(p),this.project(n.getNorthEast(),r)._subtract(p)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(n){return this.latLngToLayerPoint(n).subtract(this._getCenterLayerPoint())},_limitCenter:function(n,r,h){if(!h)return n;var p=this.project(n,r),y=this.getSize().divideBy(2),E=new vt(p.subtract(y),p.add(y)),z=this._getBoundsOffset(E,h,r);return Math.abs(z.x)<=1&&Math.abs(z.y)<=1?n:this.unproject(p.add(z),r)},_limitOffset:function(n,r){if(!r)return n;var h=this.getPixelBounds(),p=new vt(h.min.add(n),h.max.add(n));return n.add(this._getBoundsOffset(p,r))},_getBoundsOffset:function(n,r,h){var p=Xt(this.project(r.getNorthEast(),h),this.project(r.getSouthWest(),h)),y=p.min.subtract(n.min),E=p.max.subtract(n.max),z=this._rebound(y.x,-E.x),Y=this._rebound(y.y,-E.y);return new X(z,Y)},_rebound:function(n,r){return n+r>0?Math.round(n-r)/2:Math.max(0,Math.ceil(n))-Math.max(0,Math.floor(r))},_limitZoom:function(n){var r=this.getMinZoom(),h=this.getMaxZoom(),p=Ht.any3d?this.options.zoomSnap:1;return p&&(n=Math.round(n/p)*p),Math.max(r,Math.min(h,n))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){Ne(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(n,r){var h=this._getCenterOffset(n)._trunc();return(r&&r.animate)!==!0&&!this.getSize().contains(h)?!1:(this.panBy(h,r),!0)},_createAnimProxy:function(){var n=this._proxy=Nt("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(n),this.on("zoomanim",function(r){var h=Ot,p=this._proxy.style[h];dn(this._proxy,this.project(r.center,r.zoom),this.getZoomScale(r.zoom,1)),p===this._proxy.style[h]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){Mt(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var n=this.getCenter(),r=this.getZoom();dn(this._proxy,this.project(n,r),this.getZoomScale(r,1))},_catchTransitionEnd:function(n){this._animatingZoom&&n.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(n,r,h){if(this._animatingZoom)return!0;if(h=h||{},!this._zoomAnimated||h.animate===!1||this._nothingToAnimate()||Math.abs(r-this._zoom)>this.options.zoomAnimationThreshold)return!1;var p=this.getZoomScale(r),y=this._getCenterOffset(n)._divideBy(1-1/p);return h.animate!==!0&&!this.getSize().contains(y)?!1:(I(function(){this._moveStart(!0,h.noMoveStart||!1)._animateZoom(n,r,!0)},this),!0)},_animateZoom:function(n,r,h,p){this._mapPane&&(h&&(this._animatingZoom=!0,this._animateToCenter=n,this._animateToZoom=r,Yt(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:n,zoom:r,noUpdate:p}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(l(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&Ne(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Td(n,r){return new xe(n,r)}var Gn=Z.extend({options:{position:"topright"},initialize:function(n){S(this,n)},getPosition:function(){return this.options.position},setPosition:function(n){var r=this._map;return r&&r.removeControl(this),this.options.position=n,r&&r.addControl(this),this},getContainer:function(){return this._container},addTo:function(n){this.remove(),this._map=n;var r=this._container=this.onAdd(n),h=this.getPosition(),p=n._controlCorners[h];return Yt(r,"leaflet-control"),h.indexOf("bottom")!==-1?p.insertBefore(r,p.firstChild):p.appendChild(r),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(Mt(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(n){this._map&&n&&n.screenX>0&&n.screenY>0&&this._map.getContainer().focus()}}),co=function(n){return new Gn(n)};xe.include({addControl:function(n){return n.addTo(this),this},removeControl:function(n){return n.remove(),this},_initControlPos:function(){var n=this._controlCorners={},r="leaflet-",h=this._controlContainer=Nt("div",r+"control-container",this._container);function p(y,E){var z=r+y+" "+r+E;n[y+E]=Nt("div",z,h)}p("top","left"),p("top","right"),p("bottom","left"),p("bottom","right")},_clearControlPos:function(){for(var n in this._controlCorners)Mt(this._controlCorners[n]);Mt(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var jc=Gn.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(n,r,h,p){return h<p?-1:p<h?1:0}},initialize:function(n,r,h){S(this,h),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var p in n)this._addLayer(n[p],p);for(p in r)this._addLayer(r[p],p,!0)},onAdd:function(n){this._initLayout(),this._update(),this._map=n,n.on("zoomend",this._checkDisabledLayers,this);for(var r=0;r<this._layers.length;r++)this._layers[r].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(n){return Gn.prototype.addTo.call(this,n),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var n=0;n<this._layers.length;n++)this._layers[n].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(n,r){return this._addLayer(n,r),this._map?this._update():this},addOverlay:function(n,r){return this._addLayer(n,r,!0),this._map?this._update():this},removeLayer:function(n){n.off("add remove",this._onLayerChange,this);var r=this._getLayer(u(n));return r&&this._layers.splice(this._layers.indexOf(r),1),this._map?this._update():this},expand:function(){Yt(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var n=this._map.getSize().y-(this._container.offsetTop+50);return n<this._section.clientHeight?(Yt(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=n+"px"):Ne(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return Ne(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var n="leaflet-control-layers",r=this._container=Nt("div",n),h=this.options.collapsed;r.setAttribute("aria-haspopup",!0),lo(r),wa(r);var p=this._section=Nt("section",n+"-list");h&&(this._map.on("click",this.collapse,this),le(r,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var y=this._layersLink=Nt("a",n+"-toggle",r);y.href="#",y.title="Layers",y.setAttribute("role","button"),le(y,{keydown:function(E){E.keyCode===13&&this._expandSafely()},click:function(E){cn(E),this._expandSafely()}},this),h||this.expand(),this._baseLayersList=Nt("div",n+"-base",p),this._separator=Nt("div",n+"-separator",p),this._overlaysList=Nt("div",n+"-overlays",p),r.appendChild(p)},_getLayer:function(n){for(var r=0;r<this._layers.length;r++)if(this._layers[r]&&u(this._layers[r].layer)===n)return this._layers[r]},_addLayer:function(n,r,h){this._map&&n.on("add remove",this._onLayerChange,this),this._layers.push({layer:n,name:r,overlay:h}),this.options.sortLayers&&this._layers.sort(l(function(p,y){return this.options.sortFunction(p.layer,y.layer,p.name,y.name)},this)),this.options.autoZIndex&&n.setZIndex&&(this._lastZIndex++,n.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Tn(this._baseLayersList),Tn(this._overlaysList),this._layerControlInputs=[];var n,r,h,p,y=0;for(h=0;h<this._layers.length;h++)p=this._layers[h],this._addItem(p),r=r||p.overlay,n=n||!p.overlay,y+=p.overlay?0:1;return this.options.hideSingleBase&&(n=n&&y>1,this._baseLayersList.style.display=n?"":"none"),this._separator.style.display=r&&n?"":"none",this},_onLayerChange:function(n){this._handlingClick||this._update();var r=this._getLayer(u(n.target)),h=r.overlay?n.type==="add"?"overlayadd":"overlayremove":n.type==="add"?"baselayerchange":null;h&&this._map.fire(h,r)},_createRadioElement:function(n,r){var h='<input type="radio" class="leaflet-control-layers-selector" name="'+n+'"'+(r?' checked="checked"':"")+"/>",p=document.createElement("div");return p.innerHTML=h,p.firstChild},_addItem:function(n){var r=document.createElement("label"),h=this._map.hasLayer(n.layer),p;n.overlay?(p=document.createElement("input"),p.type="checkbox",p.className="leaflet-control-layers-selector",p.defaultChecked=h):p=this._createRadioElement("leaflet-base-layers_"+u(this),h),this._layerControlInputs.push(p),p.layerId=u(n.layer),le(p,"click",this._onInputClick,this);var y=document.createElement("span");y.innerHTML=" "+n.name;var E=document.createElement("span");r.appendChild(E),E.appendChild(p),E.appendChild(y);var z=n.overlay?this._overlaysList:this._baseLayersList;return z.appendChild(r),this._checkDisabledLayers(),r},_onInputClick:function(){if(!this._preventClick){var n=this._layerControlInputs,r,h,p=[],y=[];this._handlingClick=!0;for(var E=n.length-1;E>=0;E--)r=n[E],h=this._getLayer(r.layerId).layer,r.checked?p.push(h):r.checked||y.push(h);for(E=0;E<y.length;E++)this._map.hasLayer(y[E])&&this._map.removeLayer(y[E]);for(E=0;E<p.length;E++)this._map.hasLayer(p[E])||this._map.addLayer(p[E]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var n=this._layerControlInputs,r,h,p=this._map.getZoom(),y=n.length-1;y>=0;y--)r=n[y],h=this._getLayer(r.layerId).layer,r.disabled=h.options.minZoom!==void 0&&p<h.options.minZoom||h.options.maxZoom!==void 0&&p>h.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var n=this._section;this._preventClick=!0,le(n,"click",cn),this.expand();var r=this;setTimeout(function(){Fe(n,"click",cn),r._preventClick=!1})}}),Ed=function(n,r,h){return new jc(n,r,h)},Ta=Gn.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(n){var r="leaflet-control-zoom",h=Nt("div",r+" leaflet-bar"),p=this.options;return this._zoomInButton=this._createButton(p.zoomInText,p.zoomInTitle,r+"-in",h,this._zoomIn),this._zoomOutButton=this._createButton(p.zoomOutText,p.zoomOutTitle,r+"-out",h,this._zoomOut),this._updateDisabled(),n.on("zoomend zoomlevelschange",this._updateDisabled,this),h},onRemove:function(n){n.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(n){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(n.shiftKey?3:1))},_zoomOut:function(n){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(n.shiftKey?3:1))},_createButton:function(n,r,h,p,y){var E=Nt("a",h,p);return E.innerHTML=n,E.href="#",E.title=r,E.setAttribute("role","button"),E.setAttribute("aria-label",r),lo(E),le(E,"click",Zi),le(E,"click",y,this),le(E,"click",this._refocusOnMap,this),E},_updateDisabled:function(){var n=this._map,r="leaflet-disabled";Ne(this._zoomInButton,r),Ne(this._zoomOutButton,r),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||n._zoom===n.getMinZoom())&&(Yt(this._zoomOutButton,r),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||n._zoom===n.getMaxZoom())&&(Yt(this._zoomInButton,r),this._zoomInButton.setAttribute("aria-disabled","true"))}});xe.mergeOptions({zoomControl:!0}),xe.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new Ta,this.addControl(this.zoomControl))});var Ad=function(n){return new Ta(n)},Kc=Gn.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(n){var r="leaflet-control-scale",h=Nt("div",r),p=this.options;return this._addScales(p,r+"-line",h),n.on(p.updateWhenIdle?"moveend":"move",this._update,this),n.whenReady(this._update,this),h},onRemove:function(n){n.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(n,r,h){n.metric&&(this._mScale=Nt("div",r,h)),n.imperial&&(this._iScale=Nt("div",r,h))},_update:function(){var n=this._map,r=n.getSize().y/2,h=n.distance(n.containerPointToLatLng([0,r]),n.containerPointToLatLng([this.options.maxWidth,r]));this._updateScales(h)},_updateScales:function(n){this.options.metric&&n&&this._updateMetric(n),this.options.imperial&&n&&this._updateImperial(n)},_updateMetric:function(n){var r=this._getRoundNum(n),h=r<1e3?r+" m":r/1e3+" km";this._updateScale(this._mScale,h,r/n)},_updateImperial:function(n){var r=n*3.2808399,h,p,y;r>5280?(h=r/5280,p=this._getRoundNum(h),this._updateScale(this._iScale,p+" mi",p/h)):(y=this._getRoundNum(r),this._updateScale(this._iScale,y+" ft",y/r))},_updateScale:function(n,r,h){n.style.width=Math.round(this.options.maxWidth*h)+"px",n.innerHTML=r},_getRoundNum:function(n){var r=Math.pow(10,(Math.floor(n)+"").length-1),h=n/r;return h=h>=10?10:h>=5?5:h>=3?3:h>=2?2:1,r*h}}),Cd=function(n){return new Kc(n)},Pd='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Ea=Gn.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(Ht.inlineSvg?Pd+" ":"")+"Leaflet</a>"},initialize:function(n){S(this,n),this._attributions={}},onAdd:function(n){n.attributionControl=this,this._container=Nt("div","leaflet-control-attribution"),lo(this._container);for(var r in n._layers)n._layers[r].getAttribution&&this.addAttribution(n._layers[r].getAttribution());return this._update(),n.on("layeradd",this._addAttribution,this),this._container},onRemove:function(n){n.off("layeradd",this._addAttribution,this)},_addAttribution:function(n){n.layer.getAttribution&&(this.addAttribution(n.layer.getAttribution()),n.layer.once("remove",function(){this.removeAttribution(n.layer.getAttribution())},this))},setPrefix:function(n){return this.options.prefix=n,this._update(),this},addAttribution:function(n){return n?(this._attributions[n]||(this._attributions[n]=0),this._attributions[n]++,this._update(),this):this},removeAttribution:function(n){return n?(this._attributions[n]&&(this._attributions[n]--,this._update()),this):this},_update:function(){if(this._map){var n=[];for(var r in this._attributions)this._attributions[r]&&n.push(r);var h=[];this.options.prefix&&h.push(this.options.prefix),n.length&&h.push(n.join(", ")),this._container.innerHTML=h.join(' <span aria-hidden="true">|</span> ')}}});xe.mergeOptions({attributionControl:!0}),xe.addInitHook(function(){this.options.attributionControl&&new Ea().addTo(this)});var Rd=function(n){return new Ea(n)};Gn.Layers=jc,Gn.Zoom=Ta,Gn.Scale=Kc,Gn.Attribution=Ea,co.layers=Ed,co.zoom=Ad,co.scale=Cd,co.attribution=Rd;var ni=Z.extend({initialize:function(n){this._map=n},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});ni.addTo=function(n,r){return n.addHandler(r,this),this};var Ld={Events:tt},Jc=Ht.touch?"touchstart mousedown":"mousedown",Ci=ct.extend({options:{clickTolerance:3},initialize:function(n,r,h,p){S(this,p),this._element=n,this._dragStartTarget=r||n,this._preventOutline=h},enable:function(){this._enabled||(le(this._dragStartTarget,Jc,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Ci._dragging===this&&this.finishDrag(!0),Fe(this._dragStartTarget,Jc,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(n){if(this._enabled&&(this._moved=!1,!ti(this._element,"leaflet-zoom-anim"))){if(n.touches&&n.touches.length!==1){Ci._dragging===this&&this.finishDrag();return}if(!(Ci._dragging||n.shiftKey||n.which!==1&&n.button!==1&&!n.touches)&&(Ci._dragging=this,this._preventOutline&&va(this._element),ma(),oo(),!this._moving)){this.fire("down");var r=n.touches?n.touches[0]:n,h=Vc(this._element);this._startPoint=new X(r.clientX,r.clientY),this._startPos=Wi(this._element),this._parentScale=xa(h);var p=n.type==="mousedown";le(document,p?"mousemove":"touchmove",this._onMove,this),le(document,p?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(n){if(this._enabled){if(n.touches&&n.touches.length>1){this._moved=!0;return}var r=n.touches&&n.touches.length===1?n.touches[0]:n,h=new X(r.clientX,r.clientY)._subtract(this._startPoint);!h.x&&!h.y||Math.abs(h.x)+Math.abs(h.y)<this.options.clickTolerance||(h.x/=this._parentScale.x,h.y/=this._parentScale.y,cn(n),this._moved||(this.fire("dragstart"),this._moved=!0,Yt(document.body,"leaflet-dragging"),this._lastTarget=n.target||n.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),Yt(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(h),this._moving=!0,this._lastEvent=n,this._updatePosition())}},_updatePosition:function(){var n={originalEvent:this._lastEvent};this.fire("predrag",n),Ge(this._element,this._newPos),this.fire("drag",n)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(n){Ne(document.body,"leaflet-dragging"),this._lastTarget&&(Ne(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),Fe(document,"mousemove touchmove",this._onMove,this),Fe(document,"mouseup touchend touchcancel",this._onUp,this),_a(),ro();var r=this._moved&&this._moving;this._moving=!1,Ci._dragging=!1,r&&this.fire("dragend",{noInertia:n,distance:this._newPos.distanceTo(this._startPos)})}});function $c(n,r,h){var p,y=[1,4,2,8],E,z,Y,Q,ft,It,Jt,me;for(E=0,It=n.length;E<It;E++)n[E]._code=qi(n[E],r);for(Y=0;Y<4;Y++){for(Jt=y[Y],p=[],E=0,It=n.length,z=It-1;E<It;z=E++)Q=n[E],ft=n[z],Q._code&Jt?ft._code&Jt||(me=Qo(ft,Q,Jt,r,h),me._code=qi(me,r),p.push(me)):(ft._code&Jt&&(me=Qo(ft,Q,Jt,r,h),me._code=qi(me,r),p.push(me)),p.push(Q));n=p}return n}function Qc(n,r){var h,p,y,E,z,Y,Q,ft,It;if(!n||n.length===0)throw new Error("latlngs not passed");On(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var Jt=pt([0,0]),me=et(n),yn=me.getNorthWest().distanceTo(me.getSouthWest())*me.getNorthEast().distanceTo(me.getNorthWest());yn<1700&&(Jt=Aa(n));var on=n.length,Fn=[];for(h=0;h<on;h++){var An=pt(n[h]);Fn.push(r.project(pt([An.lat-Jt.lat,An.lng-Jt.lng])))}for(Y=Q=ft=0,h=0,p=on-1;h<on;p=h++)y=Fn[h],E=Fn[p],z=y.y*E.x-E.y*y.x,Q+=(y.x+E.x)*z,ft+=(y.y+E.y)*z,Y+=z*3;Y===0?It=Fn[0]:It=[Q/Y,ft/Y];var vs=r.unproject(rt(It));return pt([vs.lat+Jt.lat,vs.lng+Jt.lng])}function Aa(n){for(var r=0,h=0,p=0,y=0;y<n.length;y++){var E=pt(n[y]);r+=E.lat,h+=E.lng,p++}return pt([r/p,h/p])}var Id={__proto__:null,clipPolygon:$c,polygonCenter:Qc,centroid:Aa};function th(n,r){if(!r||!n.length)return n.slice();var h=r*r;return n=Nd(n,h),n=Ud(n,h),n}function eh(n,r,h){return Math.sqrt(ho(n,r,h,!0))}function Dd(n,r,h){return ho(n,r,h)}function Ud(n,r){var h=n.length,p=typeof Uint8Array<"u"?Uint8Array:Array,y=new p(h);y[0]=y[h-1]=1,Ca(n,y,r,0,h-1);var E,z=[];for(E=0;E<h;E++)y[E]&&z.push(n[E]);return z}function Ca(n,r,h,p,y){var E=0,z,Y,Q;for(Y=p+1;Y<=y-1;Y++)Q=ho(n[Y],n[p],n[y],!0),Q>E&&(z=Y,E=Q);E>h&&(r[z]=1,Ca(n,r,h,p,z),Ca(n,r,h,z,y))}function Nd(n,r){for(var h=[n[0]],p=1,y=0,E=n.length;p<E;p++)Od(n[p],n[y])>r&&(h.push(n[p]),y=p);return y<E-1&&h.push(n[E-1]),h}var nh;function ih(n,r,h,p,y){var E=p?nh:qi(n,h),z=qi(r,h),Y,Q,ft;for(nh=z;;){if(!(E|z))return[n,r];if(E&z)return!1;Y=E||z,Q=Qo(n,r,Y,h,y),ft=qi(Q,h),Y===E?(n=Q,E=ft):(r=Q,z=ft)}}function Qo(n,r,h,p,y){var E=r.x-n.x,z=r.y-n.y,Y=p.min,Q=p.max,ft,It;return h&8?(ft=n.x+E*(Q.y-n.y)/z,It=Q.y):h&4?(ft=n.x+E*(Y.y-n.y)/z,It=Y.y):h&2?(ft=Q.x,It=n.y+z*(Q.x-n.x)/E):h&1&&(ft=Y.x,It=n.y+z*(Y.x-n.x)/E),new X(ft,It,y)}function qi(n,r){var h=0;return n.x<r.min.x?h|=1:n.x>r.max.x&&(h|=2),n.y<r.min.y?h|=4:n.y>r.max.y&&(h|=8),h}function Od(n,r){var h=r.x-n.x,p=r.y-n.y;return h*h+p*p}function ho(n,r,h,p){var y=r.x,E=r.y,z=h.x-y,Y=h.y-E,Q=z*z+Y*Y,ft;return Q>0&&(ft=((n.x-y)*z+(n.y-E)*Y)/Q,ft>1?(y=h.x,E=h.y):ft>0&&(y+=z*ft,E+=Y*ft)),z=n.x-y,Y=n.y-E,p?z*z+Y*Y:new X(y,E)}function On(n){return!b(n[0])||typeof n[0][0]!="object"&&typeof n[0][0]<"u"}function sh(n){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),On(n)}function oh(n,r){var h,p,y,E,z,Y,Q,ft;if(!n||n.length===0)throw new Error("latlngs not passed");On(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var It=pt([0,0]),Jt=et(n),me=Jt.getNorthWest().distanceTo(Jt.getSouthWest())*Jt.getNorthEast().distanceTo(Jt.getNorthWest());me<1700&&(It=Aa(n));var yn=n.length,on=[];for(h=0;h<yn;h++){var Fn=pt(n[h]);on.push(r.project(pt([Fn.lat-It.lat,Fn.lng-It.lng])))}for(h=0,p=0;h<yn-1;h++)p+=on[h].distanceTo(on[h+1])/2;if(p===0)ft=on[0];else for(h=0,E=0;h<yn-1;h++)if(z=on[h],Y=on[h+1],y=z.distanceTo(Y),E+=y,E>p){Q=(E-p)/y,ft=[Y.x-Q*(Y.x-z.x),Y.y-Q*(Y.y-z.y)];break}var An=r.unproject(rt(ft));return pt([An.lat+It.lat,An.lng+It.lng])}var Fd={__proto__:null,simplify:th,pointToSegmentDistance:eh,closestPointOnSegment:Dd,clipSegment:ih,_getEdgeIntersection:Qo,_getBitCode:qi,_sqClosestPointOnSegment:ho,isFlat:On,_flat:sh,polylineCenter:oh},Pa={project:function(n){return new X(n.lng,n.lat)},unproject:function(n){return new at(n.y,n.x)},bounds:new vt([-180,-90],[180,90])},Ra={R:6378137,R_MINOR:6356752314245179e-9,bounds:new vt([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(n){var r=Math.PI/180,h=this.R,p=n.lat*r,y=this.R_MINOR/h,E=Math.sqrt(1-y*y),z=E*Math.sin(p),Y=Math.tan(Math.PI/4-p/2)/Math.pow((1-z)/(1+z),E/2);return p=-h*Math.log(Math.max(Y,1e-10)),new X(n.lng*r*h,p)},unproject:function(n){for(var r=180/Math.PI,h=this.R,p=this.R_MINOR/h,y=Math.sqrt(1-p*p),E=Math.exp(-n.y/h),z=Math.PI/2-2*Math.atan(E),Y=0,Q=.1,ft;Y<15&&Math.abs(Q)>1e-7;Y++)ft=y*Math.sin(z),ft=Math.pow((1-ft)/(1+ft),y/2),Q=Math.PI/2-2*Math.atan(E*ft)-z,z+=Q;return new at(z*r,n.x*r/h)}},zd={__proto__:null,LonLat:Pa,Mercator:Ra,SphericalMercator:ne},Bd=o({},kt,{code:"EPSG:3395",projection:Ra,transformation:function(){var n=.5/(Math.PI*Ra.R);return ae(n,.5,-n,.5)}()}),rh=o({},kt,{code:"EPSG:4326",projection:Pa,transformation:ae(1/180,1,-1/180,.5)}),kd=o({},xt,{projection:Pa,transformation:ae(1,0,-1,0),scale:function(n){return Math.pow(2,n)},zoom:function(n){return Math.log(n)/Math.LN2},distance:function(n,r){var h=r.lng-n.lng,p=r.lat-n.lat;return Math.sqrt(h*h+p*p)},infinite:!0});xt.Earth=kt,xt.EPSG3395=Bd,xt.EPSG3857=Ce,xt.EPSG900913=V,xt.EPSG4326=rh,xt.Simple=kd;var Vn=ct.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(n){return n.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(n){return n&&n.removeLayer(this),this},getPane:function(n){return this._map.getPane(n?this.options[n]||n:this.options.pane)},addInteractiveTarget:function(n){return this._map._targets[u(n)]=this,this},removeInteractiveTarget:function(n){return delete this._map._targets[u(n)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(n){var r=n.target;if(r.hasLayer(this)){if(this._map=r,this._zoomAnimated=r._zoomAnimated,this.getEvents){var h=this.getEvents();r.on(h,this),this.once("remove",function(){r.off(h,this)},this)}this.onAdd(r),this.fire("add"),r.fire("layeradd",{layer:this})}}});xe.include({addLayer:function(n){if(!n._layerAdd)throw new Error("The provided object is not a Layer.");var r=u(n);return this._layers[r]?this:(this._layers[r]=n,n._mapToAdd=this,n.beforeAdd&&n.beforeAdd(this),this.whenReady(n._layerAdd,n),this)},removeLayer:function(n){var r=u(n);return this._layers[r]?(this._loaded&&n.onRemove(this),delete this._layers[r],this._loaded&&(this.fire("layerremove",{layer:n}),n.fire("remove")),n._map=n._mapToAdd=null,this):this},hasLayer:function(n){return u(n)in this._layers},eachLayer:function(n,r){for(var h in this._layers)n.call(r,this._layers[h]);return this},_addLayers:function(n){n=n?b(n)?n:[n]:[];for(var r=0,h=n.length;r<h;r++)this.addLayer(n[r])},_addZoomLimit:function(n){(!isNaN(n.options.maxZoom)||!isNaN(n.options.minZoom))&&(this._zoomBoundLayers[u(n)]=n,this._updateZoomLevels())},_removeZoomLimit:function(n){var r=u(n);this._zoomBoundLayers[r]&&(delete this._zoomBoundLayers[r],this._updateZoomLevels())},_updateZoomLevels:function(){var n=1/0,r=-1/0,h=this._getZoomSpan();for(var p in this._zoomBoundLayers){var y=this._zoomBoundLayers[p].options;n=y.minZoom===void 0?n:Math.min(n,y.minZoom),r=y.maxZoom===void 0?r:Math.max(r,y.maxZoom)}this._layersMaxZoom=r===-1/0?void 0:r,this._layersMinZoom=n===1/0?void 0:n,h!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var ds=Vn.extend({initialize:function(n,r){S(this,r),this._layers={};var h,p;if(n)for(h=0,p=n.length;h<p;h++)this.addLayer(n[h])},addLayer:function(n){var r=this.getLayerId(n);return this._layers[r]=n,this._map&&this._map.addLayer(n),this},removeLayer:function(n){var r=n in this._layers?n:this.getLayerId(n);return this._map&&this._layers[r]&&this._map.removeLayer(this._layers[r]),delete this._layers[r],this},hasLayer:function(n){var r=typeof n=="number"?n:this.getLayerId(n);return r in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(n){var r=Array.prototype.slice.call(arguments,1),h,p;for(h in this._layers)p=this._layers[h],p[n]&&p[n].apply(p,r);return this},onAdd:function(n){this.eachLayer(n.addLayer,n)},onRemove:function(n){this.eachLayer(n.removeLayer,n)},eachLayer:function(n,r){for(var h in this._layers)n.call(r,this._layers[h]);return this},getLayer:function(n){return this._layers[n]},getLayers:function(){var n=[];return this.eachLayer(n.push,n),n},setZIndex:function(n){return this.invoke("setZIndex",n)},getLayerId:function(n){return u(n)}}),Hd=function(n,r){return new ds(n,r)},ui=ds.extend({addLayer:function(n){return this.hasLayer(n)?this:(n.addEventParent(this),ds.prototype.addLayer.call(this,n),this.fire("layeradd",{layer:n}))},removeLayer:function(n){return this.hasLayer(n)?(n in this._layers&&(n=this._layers[n]),n.removeEventParent(this),ds.prototype.removeLayer.call(this,n),this.fire("layerremove",{layer:n})):this},setStyle:function(n){return this.invoke("setStyle",n)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var n=new $t;for(var r in this._layers){var h=this._layers[r];n.extend(h.getBounds?h.getBounds():h.getLatLng())}return n}}),Gd=function(n,r){return new ui(n,r)},ps=Z.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(n){S(this,n)},createIcon:function(n){return this._createIcon("icon",n)},createShadow:function(n){return this._createIcon("shadow",n)},_createIcon:function(n,r){var h=this._getIconUrl(n);if(!h){if(n==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var p=this._createImg(h,r&&r.tagName==="IMG"?r:null);return this._setIconStyles(p,n),(this.options.crossOrigin||this.options.crossOrigin==="")&&(p.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),p},_setIconStyles:function(n,r){var h=this.options,p=h[r+"Size"];typeof p=="number"&&(p=[p,p]);var y=rt(p),E=rt(r==="shadow"&&h.shadowAnchor||h.iconAnchor||y&&y.divideBy(2,!0));n.className="leaflet-marker-"+r+" "+(h.className||""),E&&(n.style.marginLeft=-E.x+"px",n.style.marginTop=-E.y+"px"),y&&(n.style.width=y.x+"px",n.style.height=y.y+"px")},_createImg:function(n,r){return r=r||document.createElement("img"),r.src=n,r},_getIconUrl:function(n){return Ht.retina&&this.options[n+"RetinaUrl"]||this.options[n+"Url"]}});function Vd(n){return new ps(n)}var uo=ps.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(n){return typeof uo.imagePath!="string"&&(uo.imagePath=this._detectIconPath()),(this.options.imagePath||uo.imagePath)+ps.prototype._getIconUrl.call(this,n)},_stripUrl:function(n){var r=function(h,p,y){var E=p.exec(h);return E&&E[y]};return n=r(n,/^url\((['"])?(.+)\1\)$/,2),n&&r(n,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var n=Nt("div","leaflet-default-icon-path",document.body),r=Ze(n,"background-image")||Ze(n,"backgroundImage");if(document.body.removeChild(n),r=this._stripUrl(r),r)return r;var h=document.querySelector('link[href$="leaflet.css"]');return h?h.href.substring(0,h.href.length-11-1):""}}),ah=ni.extend({initialize:function(n){this._marker=n},addHooks:function(){var n=this._marker._icon;this._draggable||(this._draggable=new Ci(n,n,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),Yt(n,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&Ne(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(n){var r=this._marker,h=r._map,p=this._marker.options.autoPanSpeed,y=this._marker.options.autoPanPadding,E=Wi(r._icon),z=h.getPixelBounds(),Y=h.getPixelOrigin(),Q=Xt(z.min._subtract(Y).add(y),z.max._subtract(Y).subtract(y));if(!Q.contains(E)){var ft=rt((Math.max(Q.max.x,E.x)-Q.max.x)/(z.max.x-Q.max.x)-(Math.min(Q.min.x,E.x)-Q.min.x)/(z.min.x-Q.min.x),(Math.max(Q.max.y,E.y)-Q.max.y)/(z.max.y-Q.max.y)-(Math.min(Q.min.y,E.y)-Q.min.y)/(z.min.y-Q.min.y)).multiplyBy(p);h.panBy(ft,{animate:!1}),this._draggable._newPos._add(ft),this._draggable._startPos._add(ft),Ge(r._icon,this._draggable._newPos),this._onDrag(n),this._panRequest=I(this._adjustPan.bind(this,n))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(n){this._marker.options.autoPan&&(q(this._panRequest),this._panRequest=I(this._adjustPan.bind(this,n)))},_onDrag:function(n){var r=this._marker,h=r._shadow,p=Wi(r._icon),y=r._map.layerPointToLatLng(p);h&&Ge(h,p),r._latlng=y,n.latlng=y,n.oldLatLng=this._oldLatLng,r.fire("move",n).fire("drag",n)},_onDragEnd:function(n){q(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",n)}}),tr=Vn.extend({options:{icon:new uo,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(n,r){S(this,r),this._latlng=pt(n)},onAdd:function(n){this._zoomAnimated=this._zoomAnimated&&n.options.markerZoomAnimation,this._zoomAnimated&&n.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(n){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&n.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(n){var r=this._latlng;return this._latlng=pt(n),this.update(),this.fire("move",{oldLatLng:r,latlng:this._latlng})},setZIndexOffset:function(n){return this.options.zIndexOffset=n,this.update()},getIcon:function(){return this.options.icon},setIcon:function(n){return this.options.icon=n,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var n=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(n)}return this},_initIcon:function(){var n=this.options,r="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),h=n.icon.createIcon(this._icon),p=!1;h!==this._icon&&(this._icon&&this._removeIcon(),p=!0,n.title&&(h.title=n.title),h.tagName==="IMG"&&(h.alt=n.alt||"")),Yt(h,r),n.keyboard&&(h.tabIndex="0",h.setAttribute("role","button")),this._icon=h,n.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&le(h,"focus",this._panOnFocus,this);var y=n.icon.createShadow(this._shadow),E=!1;y!==this._shadow&&(this._removeShadow(),E=!0),y&&(Yt(y,r),y.alt=""),this._shadow=y,n.opacity<1&&this._updateOpacity(),p&&this.getPane().appendChild(this._icon),this._initInteraction(),y&&E&&this.getPane(n.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Fe(this._icon,"focus",this._panOnFocus,this),Mt(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&Mt(this._shadow),this._shadow=null},_setPos:function(n){this._icon&&Ge(this._icon,n),this._shadow&&Ge(this._shadow,n),this._zIndex=n.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(n){this._icon&&(this._icon.style.zIndex=this._zIndex+n)},_animateZoom:function(n){var r=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center).round();this._setPos(r)},_initInteraction:function(){if(this.options.interactive&&(Yt(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),ah)){var n=this.options.draggable;this.dragging&&(n=this.dragging.enabled(),this.dragging.disable()),this.dragging=new ah(this),n&&this.dragging.enable()}},setOpacity:function(n){return this.options.opacity=n,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var n=this.options.opacity;this._icon&&sn(this._icon,n),this._shadow&&sn(this._shadow,n)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var n=this._map;if(n){var r=this.options.icon.options,h=r.iconSize?rt(r.iconSize):rt(0,0),p=r.iconAnchor?rt(r.iconAnchor):rt(0,0);n.panInside(this._latlng,{paddingTopLeft:p,paddingBottomRight:h.subtract(p)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function Wd(n,r){return new tr(n,r)}var Pi=Vn.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(n){this._renderer=n.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(n){return S(this,n),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&n&&Object.prototype.hasOwnProperty.call(n,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),er=Pi.extend({options:{fill:!0,radius:10},initialize:function(n,r){S(this,r),this._latlng=pt(n),this._radius=this.options.radius},setLatLng:function(n){var r=this._latlng;return this._latlng=pt(n),this.redraw(),this.fire("move",{oldLatLng:r,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(n){return this.options.radius=this._radius=n,this.redraw()},getRadius:function(){return this._radius},setStyle:function(n){var r=n&&n.radius||this._radius;return Pi.prototype.setStyle.call(this,n),this.setRadius(r),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var n=this._radius,r=this._radiusY||n,h=this._clickTolerance(),p=[n+h,r+h];this._pxBounds=new vt(this._point.subtract(p),this._point.add(p))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(n){return n.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Xd(n,r){return new er(n,r)}var La=er.extend({initialize:function(n,r,h){if(typeof r=="number"&&(r=o({},h,{radius:r})),S(this,r),this._latlng=pt(n),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(n){return this._mRadius=n,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var n=[this._radius,this._radiusY||this._radius];return new $t(this._map.layerPointToLatLng(this._point.subtract(n)),this._map.layerPointToLatLng(this._point.add(n)))},setStyle:Pi.prototype.setStyle,_project:function(){var n=this._latlng.lng,r=this._latlng.lat,h=this._map,p=h.options.crs;if(p.distance===kt.distance){var y=Math.PI/180,E=this._mRadius/kt.R/y,z=h.project([r+E,n]),Y=h.project([r-E,n]),Q=z.add(Y).divideBy(2),ft=h.unproject(Q).lat,It=Math.acos((Math.cos(E*y)-Math.sin(r*y)*Math.sin(ft*y))/(Math.cos(r*y)*Math.cos(ft*y)))/y;(isNaN(It)||It===0)&&(It=E/Math.cos(Math.PI/180*r)),this._point=Q.subtract(h.getPixelOrigin()),this._radius=isNaN(It)?0:Q.x-h.project([ft,n-It]).x,this._radiusY=Q.y-z.y}else{var Jt=p.unproject(p.project(this._latlng).subtract([this._mRadius,0]));this._point=h.latLngToLayerPoint(this._latlng),this._radius=this._point.x-h.latLngToLayerPoint(Jt).x}this._updateBounds()}});function Zd(n,r,h){return new La(n,r,h)}var fi=Pi.extend({options:{smoothFactor:1,noClip:!1},initialize:function(n,r){S(this,r),this._setLatLngs(n)},getLatLngs:function(){return this._latlngs},setLatLngs:function(n){return this._setLatLngs(n),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(n){for(var r=1/0,h=null,p=ho,y,E,z=0,Y=this._parts.length;z<Y;z++)for(var Q=this._parts[z],ft=1,It=Q.length;ft<It;ft++){y=Q[ft-1],E=Q[ft];var Jt=p(n,y,E,!0);Jt<r&&(r=Jt,h=p(n,y,E))}return h&&(h.distance=Math.sqrt(r)),h},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return oh(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(n,r){return r=r||this._defaultShape(),n=pt(n),r.push(n),this._bounds.extend(n),this.redraw()},_setLatLngs:function(n){this._bounds=new $t,this._latlngs=this._convertLatLngs(n)},_defaultShape:function(){return On(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(n){for(var r=[],h=On(n),p=0,y=n.length;p<y;p++)h?(r[p]=pt(n[p]),this._bounds.extend(r[p])):r[p]=this._convertLatLngs(n[p]);return r},_project:function(){var n=new vt;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,n),this._bounds.isValid()&&n.isValid()&&(this._rawPxBounds=n,this._updateBounds())},_updateBounds:function(){var n=this._clickTolerance(),r=new X(n,n);this._rawPxBounds&&(this._pxBounds=new vt([this._rawPxBounds.min.subtract(r),this._rawPxBounds.max.add(r)]))},_projectLatlngs:function(n,r,h){var p=n[0]instanceof at,y=n.length,E,z;if(p){for(z=[],E=0;E<y;E++)z[E]=this._map.latLngToLayerPoint(n[E]),h.extend(z[E]);r.push(z)}else for(E=0;E<y;E++)this._projectLatlngs(n[E],r,h)},_clipPoints:function(){var n=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}var r=this._parts,h,p,y,E,z,Y,Q;for(h=0,y=0,E=this._rings.length;h<E;h++)for(Q=this._rings[h],p=0,z=Q.length;p<z-1;p++)Y=ih(Q[p],Q[p+1],n,p,!0),Y&&(r[y]=r[y]||[],r[y].push(Y[0]),(Y[1]!==Q[p+1]||p===z-2)&&(r[y].push(Y[1]),y++))}},_simplifyPoints:function(){for(var n=this._parts,r=this.options.smoothFactor,h=0,p=n.length;h<p;h++)n[h]=th(n[h],r)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(n,r){var h,p,y,E,z,Y,Q=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(h=0,E=this._parts.length;h<E;h++)for(Y=this._parts[h],p=0,z=Y.length,y=z-1;p<z;y=p++)if(!(!r&&p===0)&&eh(n,Y[y],Y[p])<=Q)return!0;return!1}});function qd(n,r){return new fi(n,r)}fi._flat=sh;var ms=fi.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Qc(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(n){var r=fi.prototype._convertLatLngs.call(this,n),h=r.length;return h>=2&&r[0]instanceof at&&r[0].equals(r[h-1])&&r.pop(),r},_setLatLngs:function(n){fi.prototype._setLatLngs.call(this,n),On(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return On(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var n=this._renderer._bounds,r=this.options.weight,h=new X(r,r);if(n=new vt(n.min.subtract(h),n.max.add(h)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}for(var p=0,y=this._rings.length,E;p<y;p++)E=$c(this._rings[p],n,!0),E.length&&this._parts.push(E)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(n){var r=!1,h,p,y,E,z,Y,Q,ft;if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(E=0,Q=this._parts.length;E<Q;E++)for(h=this._parts[E],z=0,ft=h.length,Y=ft-1;z<ft;Y=z++)p=h[z],y=h[Y],p.y>n.y!=y.y>n.y&&n.x<(y.x-p.x)*(n.y-p.y)/(y.y-p.y)+p.x&&(r=!r);return r||fi.prototype._containsPoint.call(this,n,!0)}});function Yd(n,r){return new ms(n,r)}var di=ui.extend({initialize:function(n,r){S(this,r),this._layers={},n&&this.addData(n)},addData:function(n){var r=b(n)?n:n.features,h,p,y;if(r){for(h=0,p=r.length;h<p;h++)y=r[h],(y.geometries||y.geometry||y.features||y.coordinates)&&this.addData(y);return this}var E=this.options;if(E.filter&&!E.filter(n))return this;var z=nr(n,E);return z?(z.feature=or(n),z.defaultOptions=z.options,this.resetStyle(z),E.onEachFeature&&E.onEachFeature(n,z),this.addLayer(z)):this},resetStyle:function(n){return n===void 0?this.eachLayer(this.resetStyle,this):(n.options=o({},n.defaultOptions),this._setLayerStyle(n,this.options.style),this)},setStyle:function(n){return this.eachLayer(function(r){this._setLayerStyle(r,n)},this)},_setLayerStyle:function(n,r){n.setStyle&&(typeof r=="function"&&(r=r(n.feature)),n.setStyle(r))}});function nr(n,r){var h=n.type==="Feature"?n.geometry:n,p=h?h.coordinates:null,y=[],E=r&&r.pointToLayer,z=r&&r.coordsToLatLng||Ia,Y,Q,ft,It;if(!p&&!h)return null;switch(h.type){case"Point":return Y=z(p),lh(E,n,Y,r);case"MultiPoint":for(ft=0,It=p.length;ft<It;ft++)Y=z(p[ft]),y.push(lh(E,n,Y,r));return new ui(y);case"LineString":case"MultiLineString":return Q=ir(p,h.type==="LineString"?0:1,z),new fi(Q,r);case"Polygon":case"MultiPolygon":return Q=ir(p,h.type==="Polygon"?1:2,z),new ms(Q,r);case"GeometryCollection":for(ft=0,It=h.geometries.length;ft<It;ft++){var Jt=nr({geometry:h.geometries[ft],type:"Feature",properties:n.properties},r);Jt&&y.push(Jt)}return new ui(y);case"FeatureCollection":for(ft=0,It=h.features.length;ft<It;ft++){var me=nr(h.features[ft],r);me&&y.push(me)}return new ui(y);default:throw new Error("Invalid GeoJSON object.")}}function lh(n,r,h,p){return n?n(r,h):new tr(h,p&&p.markersInheritOptions&&p)}function Ia(n){return new at(n[1],n[0],n[2])}function ir(n,r,h){for(var p=[],y=0,E=n.length,z;y<E;y++)z=r?ir(n[y],r-1,h):(h||Ia)(n[y]),p.push(z);return p}function Da(n,r){return n=pt(n),n.alt!==void 0?[_(n.lng,r),_(n.lat,r),_(n.alt,r)]:[_(n.lng,r),_(n.lat,r)]}function sr(n,r,h,p){for(var y=[],E=0,z=n.length;E<z;E++)y.push(r?sr(n[E],On(n[E])?0:r-1,h,p):Da(n[E],p));return!r&&h&&y.length>0&&y.push(y[0].slice()),y}function _s(n,r){return n.feature?o({},n.feature,{geometry:r}):or(r)}function or(n){return n.type==="Feature"||n.type==="FeatureCollection"?n:{type:"Feature",properties:{},geometry:n}}var Ua={toGeoJSON:function(n){return _s(this,{type:"Point",coordinates:Da(this.getLatLng(),n)})}};tr.include(Ua),La.include(Ua),er.include(Ua),fi.include({toGeoJSON:function(n){var r=!On(this._latlngs),h=sr(this._latlngs,r?1:0,!1,n);return _s(this,{type:(r?"Multi":"")+"LineString",coordinates:h})}}),ms.include({toGeoJSON:function(n){var r=!On(this._latlngs),h=r&&!On(this._latlngs[0]),p=sr(this._latlngs,h?2:r?1:0,!0,n);return r||(p=[p]),_s(this,{type:(h?"Multi":"")+"Polygon",coordinates:p})}}),ds.include({toMultiPoint:function(n){var r=[];return this.eachLayer(function(h){r.push(h.toGeoJSON(n).geometry.coordinates)}),_s(this,{type:"MultiPoint",coordinates:r})},toGeoJSON:function(n){var r=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(r==="MultiPoint")return this.toMultiPoint(n);var h=r==="GeometryCollection",p=[];return this.eachLayer(function(y){if(y.toGeoJSON){var E=y.toGeoJSON(n);if(h)p.push(E.geometry);else{var z=or(E);z.type==="FeatureCollection"?p.push.apply(p,z.features):p.push(z)}}}),h?_s(this,{geometries:p,type:"GeometryCollection"}):{type:"FeatureCollection",features:p}}});function ch(n,r){return new di(n,r)}var jd=ch,rr=Vn.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(n,r,h){this._url=n,this._bounds=et(r),S(this,h)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(Yt(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){Mt(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(n){return this.options.opacity=n,this._image&&this._updateOpacity(),this},setStyle:function(n){return n.opacity&&this.setOpacity(n.opacity),this},bringToFront:function(){return this._map&&_e(this._image),this},bringToBack:function(){return this._map&&nn(this._image),this},setUrl:function(n){return this._url=n,this._image&&(this._image.src=n),this},setBounds:function(n){return this._bounds=et(n),this._map&&this._reset(),this},getEvents:function(){var n={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var n=this._url.tagName==="IMG",r=this._image=n?this._url:Nt("img");if(Yt(r,"leaflet-image-layer"),this._zoomAnimated&&Yt(r,"leaflet-zoom-animated"),this.options.className&&Yt(r,this.options.className),r.onselectstart=d,r.onmousemove=d,r.onload=l(this.fire,this,"load"),r.onerror=l(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(r.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),n){this._url=r.src;return}r.src=this._url,r.alt=this.options.alt},_animateZoom:function(n){var r=this._map.getZoomScale(n.zoom),h=this._map._latLngBoundsToNewLayerBounds(this._bounds,n.zoom,n.center).min;dn(this._image,h,r)},_reset:function(){var n=this._image,r=new vt(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),h=r.getSize();Ge(n,r.min),n.style.width=h.x+"px",n.style.height=h.y+"px"},_updateOpacity:function(){sn(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var n=this.options.errorOverlayUrl;n&&this._url!==n&&(this._url=n,this._image.src=n)},getCenter:function(){return this._bounds.getCenter()}}),Kd=function(n,r,h){return new rr(n,r,h)},hh=rr.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var n=this._url.tagName==="VIDEO",r=this._image=n?this._url:Nt("video");if(Yt(r,"leaflet-image-layer"),this._zoomAnimated&&Yt(r,"leaflet-zoom-animated"),this.options.className&&Yt(r,this.options.className),r.onselectstart=d,r.onmousemove=d,r.onloadeddata=l(this.fire,this,"load"),n){for(var h=r.getElementsByTagName("source"),p=[],y=0;y<h.length;y++)p.push(h[y].src);this._url=h.length>0?p:[r.src];return}b(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(r.style,"objectFit")&&(r.style.objectFit="fill"),r.autoplay=!!this.options.autoplay,r.loop=!!this.options.loop,r.muted=!!this.options.muted,r.playsInline=!!this.options.playsInline;for(var E=0;E<this._url.length;E++){var z=Nt("source");z.src=this._url[E],r.appendChild(z)}}});function Jd(n,r,h){return new hh(n,r,h)}var uh=rr.extend({_initImage:function(){var n=this._image=this._url;Yt(n,"leaflet-image-layer"),this._zoomAnimated&&Yt(n,"leaflet-zoom-animated"),this.options.className&&Yt(n,this.options.className),n.onselectstart=d,n.onmousemove=d}});function $d(n,r,h){return new uh(n,r,h)}var ii=Vn.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(n,r){n&&(n instanceof at||b(n))?(this._latlng=pt(n),S(this,r)):(S(this,n),this._source=r),this.options.content&&(this._content=this.options.content)},openOn:function(n){return n=arguments.length?n:this._source._map,n.hasLayer(this)||n.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(n){return this._map?this.close():(arguments.length?this._source=n:n=this._source,this._prepareOpen(),this.openOn(n._map)),this},onAdd:function(n){this._zoomAnimated=n._zoomAnimated,this._container||this._initLayout(),n._fadeAnimated&&sn(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),n._fadeAnimated&&sn(this._container,1),this.bringToFront(),this.options.interactive&&(Yt(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(n){n._fadeAnimated?(sn(this._container,0),this._removeTimeout=setTimeout(l(Mt,void 0,this._container),200)):Mt(this._container),this.options.interactive&&(Ne(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(n){return this._latlng=pt(n),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(n){return this._content=n,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var n={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&_e(this._container),this},bringToBack:function(){return this._map&&nn(this._container),this},_prepareOpen:function(n){var r=this._source;if(!r._map)return!1;if(r instanceof ui){r=null;var h=this._source._layers;for(var p in h)if(h[p]._map){r=h[p];break}if(!r)return!1;this._source=r}if(!n)if(r.getCenter)n=r.getCenter();else if(r.getLatLng)n=r.getLatLng();else if(r.getBounds)n=r.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(n),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var n=this._contentNode,r=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof r=="string")n.innerHTML=r;else{for(;n.hasChildNodes();)n.removeChild(n.firstChild);n.appendChild(r)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var n=this._map.latLngToLayerPoint(this._latlng),r=rt(this.options.offset),h=this._getAnchor();this._zoomAnimated?Ge(this._container,n.add(h)):r=r.add(n).add(h);var p=this._containerBottom=-r.y,y=this._containerLeft=-Math.round(this._containerWidth/2)+r.x;this._container.style.bottom=p+"px",this._container.style.left=y+"px"}},_getAnchor:function(){return[0,0]}});xe.include({_initOverlay:function(n,r,h,p){var y=r;return y instanceof n||(y=new n(p).setContent(r)),h&&y.setLatLng(h),y}}),Vn.include({_initOverlay:function(n,r,h,p){var y=h;return y instanceof n?(S(y,p),y._source=this):(y=r&&!p?r:new n(p,this),y.setContent(h)),y}});var ar=ii.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(n){return n=arguments.length?n:this._source._map,!n.hasLayer(this)&&n._popup&&n._popup.options.autoClose&&n.removeLayer(n._popup),n._popup=this,ii.prototype.openOn.call(this,n)},onAdd:function(n){ii.prototype.onAdd.call(this,n),n.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Pi||this._source.on("preclick",Xi))},onRemove:function(n){ii.prototype.onRemove.call(this,n),n.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Pi||this._source.off("preclick",Xi))},getEvents:function(){var n=ii.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(n.preclick=this.close),this.options.keepInView&&(n.moveend=this._adjustPan),n},_initLayout:function(){var n="leaflet-popup",r=this._container=Nt("div",n+" "+(this.options.className||"")+" leaflet-zoom-animated"),h=this._wrapper=Nt("div",n+"-content-wrapper",r);if(this._contentNode=Nt("div",n+"-content",h),lo(r),wa(this._contentNode),le(r,"contextmenu",Xi),this._tipContainer=Nt("div",n+"-tip-container",r),this._tip=Nt("div",n+"-tip",this._tipContainer),this.options.closeButton){var p=this._closeButton=Nt("a",n+"-close-button",r);p.setAttribute("role","button"),p.setAttribute("aria-label","Close popup"),p.href="#close",p.innerHTML='<span aria-hidden="true">&#215;</span>',le(p,"click",function(y){cn(y),this.close()},this)}},_updateLayout:function(){var n=this._contentNode,r=n.style;r.width="",r.whiteSpace="nowrap";var h=n.offsetWidth;h=Math.min(h,this.options.maxWidth),h=Math.max(h,this.options.minWidth),r.width=h+1+"px",r.whiteSpace="",r.height="";var p=n.offsetHeight,y=this.options.maxHeight,E="leaflet-popup-scrolled";y&&p>y?(r.height=y+"px",Yt(n,E)):Ne(n,E),this._containerWidth=this._container.offsetWidth},_animateZoom:function(n){var r=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center),h=this._getAnchor();Ge(this._container,r.add(h))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var n=this._map,r=parseInt(Ze(this._container,"marginBottom"),10)||0,h=this._container.offsetHeight+r,p=this._containerWidth,y=new X(this._containerLeft,-h-this._containerBottom);y._add(Wi(this._container));var E=n.layerPointToContainerPoint(y),z=rt(this.options.autoPanPadding),Y=rt(this.options.autoPanPaddingTopLeft||z),Q=rt(this.options.autoPanPaddingBottomRight||z),ft=n.getSize(),It=0,Jt=0;E.x+p+Q.x>ft.x&&(It=E.x+p-ft.x+Q.x),E.x-It-Y.x<0&&(It=E.x-Y.x),E.y+h+Q.y>ft.y&&(Jt=E.y+h-ft.y+Q.y),E.y-Jt-Y.y<0&&(Jt=E.y-Y.y),(It||Jt)&&(this.options.keepInView&&(this._autopanning=!0),n.fire("autopanstart").panBy([It,Jt]))}},_getAnchor:function(){return rt(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),Qd=function(n,r){return new ar(n,r)};xe.mergeOptions({closePopupOnClick:!0}),xe.include({openPopup:function(n,r,h){return this._initOverlay(ar,n,r,h).openOn(this),this},closePopup:function(n){return n=arguments.length?n:this._popup,n&&n.close(),this}}),Vn.include({bindPopup:function(n,r){return this._popup=this._initOverlay(ar,this._popup,n,r),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(n){return this._popup&&(this instanceof ui||(this._popup._source=this),this._popup._prepareOpen(n||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(n){return this._popup&&this._popup.setContent(n),this},getPopup:function(){return this._popup},_openPopup:function(n){if(!(!this._popup||!this._map)){Zi(n);var r=n.layer||n.target;if(this._popup._source===r&&!(r instanceof Pi)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(n.latlng);return}this._popup._source=r,this.openPopup(n.latlng)}},_movePopup:function(n){this._popup.setLatLng(n.latlng)},_onKeyPress:function(n){n.originalEvent.keyCode===13&&this._openPopup(n)}});var lr=ii.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(n){ii.prototype.onAdd.call(this,n),this.setOpacity(this.options.opacity),n.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(n){ii.prototype.onRemove.call(this,n),n.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var n=ii.prototype.getEvents.call(this);return this.options.permanent||(n.preclick=this.close),n},_initLayout:function(){var n="leaflet-tooltip",r=n+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=Nt("div",r),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+u(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(n){var r,h,p=this._map,y=this._container,E=p.latLngToContainerPoint(p.getCenter()),z=p.layerPointToContainerPoint(n),Y=this.options.direction,Q=y.offsetWidth,ft=y.offsetHeight,It=rt(this.options.offset),Jt=this._getAnchor();Y==="top"?(r=Q/2,h=ft):Y==="bottom"?(r=Q/2,h=0):Y==="center"?(r=Q/2,h=ft/2):Y==="right"?(r=0,h=ft/2):Y==="left"?(r=Q,h=ft/2):z.x<E.x?(Y="right",r=0,h=ft/2):(Y="left",r=Q+(It.x+Jt.x)*2,h=ft/2),n=n.subtract(rt(r,h,!0)).add(It).add(Jt),Ne(y,"leaflet-tooltip-right"),Ne(y,"leaflet-tooltip-left"),Ne(y,"leaflet-tooltip-top"),Ne(y,"leaflet-tooltip-bottom"),Yt(y,"leaflet-tooltip-"+Y),Ge(y,n)},_updatePosition:function(){var n=this._map.latLngToLayerPoint(this._latlng);this._setPosition(n)},setOpacity:function(n){this.options.opacity=n,this._container&&sn(this._container,n)},_animateZoom:function(n){var r=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center);this._setPosition(r)},_getAnchor:function(){return rt(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),tp=function(n,r){return new lr(n,r)};xe.include({openTooltip:function(n,r,h){return this._initOverlay(lr,n,r,h).openOn(this),this},closeTooltip:function(n){return n.close(),this}}),Vn.include({bindTooltip:function(n,r){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(lr,this._tooltip,n,r),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(n){if(!(!n&&this._tooltipHandlersAdded)){var r=n?"off":"on",h={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?h.add=this._openTooltip:(h.mouseover=this._openTooltip,h.mouseout=this.closeTooltip,h.click=this._openTooltip,this._map?this._addFocusListeners():h.add=this._addFocusListeners),this._tooltip.options.sticky&&(h.mousemove=this._moveTooltip),this[r](h),this._tooltipHandlersAdded=!n}},openTooltip:function(n){return this._tooltip&&(this instanceof ui||(this._tooltip._source=this),this._tooltip._prepareOpen(n)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(n){return this._tooltip&&this._tooltip.setContent(n),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(n){var r=typeof n.getElement=="function"&&n.getElement();r&&(le(r,"focus",function(){this._tooltip._source=n,this.openTooltip()},this),le(r,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(n){var r=typeof n.getElement=="function"&&n.getElement();r&&r.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(n){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var r=this;this._map.once("moveend",function(){r._openOnceFlag=!1,r._openTooltip(n)});return}this._tooltip._source=n.layer||n.target,this.openTooltip(this._tooltip.options.sticky?n.latlng:void 0)}},_moveTooltip:function(n){var r=n.latlng,h,p;this._tooltip.options.sticky&&n.originalEvent&&(h=this._map.mouseEventToContainerPoint(n.originalEvent),p=this._map.containerPointToLayerPoint(h),r=this._map.layerPointToLatLng(p)),this._tooltip.setLatLng(r)}});var fh=ps.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(n){var r=n&&n.tagName==="DIV"?n:document.createElement("div"),h=this.options;if(h.html instanceof Element?(Tn(r),r.appendChild(h.html)):r.innerHTML=h.html!==!1?h.html:"",h.bgPos){var p=rt(h.bgPos);r.style.backgroundPosition=-p.x+"px "+-p.y+"px"}return this._setIconStyles(r,"icon"),r},createShadow:function(){return null}});function ep(n){return new fh(n)}ps.Default=uo;var fo=Vn.extend({options:{tileSize:256,opacity:1,updateWhenIdle:Ht.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(n){S(this,n)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(n){n._addZoomLimit(this)},onRemove:function(n){this._removeAllTiles(),Mt(this._container),n._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(_e(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(nn(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(n){return this.options.opacity=n,this._updateOpacity(),this},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var n=this._clampZoom(this._map.getZoom());n!==this._tileZoom&&(this._tileZoom=n,this._updateLevels()),this._update()}return this},getEvents:function(){var n={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=f(this._onMoveEnd,this.options.updateInterval,this)),n.move=this._onMove),this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},createTile:function(){return document.createElement("div")},getTileSize:function(){var n=this.options.tileSize;return n instanceof X?n:new X(n,n)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(n){for(var r=this.getPane().children,h=-n(-1/0,1/0),p=0,y=r.length,E;p<y;p++)E=r[p].style.zIndex,r[p]!==this._container&&E&&(h=n(h,+E));isFinite(h)&&(this.options.zIndex=h+n(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!Ht.ielt9){sn(this._container,this.options.opacity);var n=+new Date,r=!1,h=!1;for(var p in this._tiles){var y=this._tiles[p];if(!(!y.current||!y.loaded)){var E=Math.min(1,(n-y.loaded)/200);sn(y.el,E),E<1?r=!0:(y.active?h=!0:this._onOpaqueTile(y),y.active=!0)}}h&&!this._noPrune&&this._pruneTiles(),r&&(q(this._fadeFrame),this._fadeFrame=I(this._updateOpacity,this))}},_onOpaqueTile:d,_initContainer:function(){this._container||(this._container=Nt("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var n=this._tileZoom,r=this.options.maxZoom;if(n!==void 0){for(var h in this._levels)h=Number(h),this._levels[h].el.children.length||h===n?(this._levels[h].el.style.zIndex=r-Math.abs(n-h),this._onUpdateLevel(h)):(Mt(this._levels[h].el),this._removeTilesAtZoom(h),this._onRemoveLevel(h),delete this._levels[h]);var p=this._levels[n],y=this._map;return p||(p=this._levels[n]={},p.el=Nt("div","leaflet-tile-container leaflet-zoom-animated",this._container),p.el.style.zIndex=r,p.origin=y.project(y.unproject(y.getPixelOrigin()),n).round(),p.zoom=n,this._setZoomTransform(p,y.getCenter(),y.getZoom()),d(p.el.offsetWidth),this._onCreateLevel(p)),this._level=p,p}},_onUpdateLevel:d,_onRemoveLevel:d,_onCreateLevel:d,_pruneTiles:function(){if(this._map){var n,r,h=this._map.getZoom();if(h>this.options.maxZoom||h<this.options.minZoom){this._removeAllTiles();return}for(n in this._tiles)r=this._tiles[n],r.retain=r.current;for(n in this._tiles)if(r=this._tiles[n],r.current&&!r.active){var p=r.coords;this._retainParent(p.x,p.y,p.z,p.z-5)||this._retainChildren(p.x,p.y,p.z,p.z+2)}for(n in this._tiles)this._tiles[n].retain||this._removeTile(n)}},_removeTilesAtZoom:function(n){for(var r in this._tiles)this._tiles[r].coords.z===n&&this._removeTile(r)},_removeAllTiles:function(){for(var n in this._tiles)this._removeTile(n)},_invalidateAll:function(){for(var n in this._levels)Mt(this._levels[n].el),this._onRemoveLevel(Number(n)),delete this._levels[n];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(n,r,h,p){var y=Math.floor(n/2),E=Math.floor(r/2),z=h-1,Y=new X(+y,+E);Y.z=+z;var Q=this._tileCoordsToKey(Y),ft=this._tiles[Q];return ft&&ft.active?(ft.retain=!0,!0):(ft&&ft.loaded&&(ft.retain=!0),z>p?this._retainParent(y,E,z,p):!1)},_retainChildren:function(n,r,h,p){for(var y=2*n;y<2*n+2;y++)for(var E=2*r;E<2*r+2;E++){var z=new X(y,E);z.z=h+1;var Y=this._tileCoordsToKey(z),Q=this._tiles[Y];if(Q&&Q.active){Q.retain=!0;continue}else Q&&Q.loaded&&(Q.retain=!0);h+1<p&&this._retainChildren(y,E,h+1,p)}},_resetView:function(n){var r=n&&(n.pinch||n.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),r,r)},_animateZoom:function(n){this._setView(n.center,n.zoom,!0,n.noUpdate)},_clampZoom:function(n){var r=this.options;return r.minNativeZoom!==void 0&&n<r.minNativeZoom?r.minNativeZoom:r.maxNativeZoom!==void 0&&r.maxNativeZoom<n?r.maxNativeZoom:n},_setView:function(n,r,h,p){var y=Math.round(r);this.options.maxZoom!==void 0&&y>this.options.maxZoom||this.options.minZoom!==void 0&&y<this.options.minZoom?y=void 0:y=this._clampZoom(y);var E=this.options.updateWhenZooming&&y!==this._tileZoom;(!p||E)&&(this._tileZoom=y,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),y!==void 0&&this._update(n),h||this._pruneTiles(),this._noPrune=!!h),this._setZoomTransforms(n,r)},_setZoomTransforms:function(n,r){for(var h in this._levels)this._setZoomTransform(this._levels[h],n,r)},_setZoomTransform:function(n,r,h){var p=this._map.getZoomScale(h,n.zoom),y=n.origin.multiplyBy(p).subtract(this._map._getNewPixelOrigin(r,h)).round();Ht.any3d?dn(n.el,y,p):Ge(n.el,y)},_resetGrid:function(){var n=this._map,r=n.options.crs,h=this._tileSize=this.getTileSize(),p=this._tileZoom,y=this._map.getPixelWorldBounds(this._tileZoom);y&&(this._globalTileRange=this._pxBoundsToTileRange(y)),this._wrapX=r.wrapLng&&!this.options.noWrap&&[Math.floor(n.project([0,r.wrapLng[0]],p).x/h.x),Math.ceil(n.project([0,r.wrapLng[1]],p).x/h.y)],this._wrapY=r.wrapLat&&!this.options.noWrap&&[Math.floor(n.project([r.wrapLat[0],0],p).y/h.x),Math.ceil(n.project([r.wrapLat[1],0],p).y/h.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(n){var r=this._map,h=r._animatingZoom?Math.max(r._animateToZoom,r.getZoom()):r.getZoom(),p=r.getZoomScale(h,this._tileZoom),y=r.project(n,this._tileZoom).floor(),E=r.getSize().divideBy(p*2);return new vt(y.subtract(E),y.add(E))},_update:function(n){var r=this._map;if(r){var h=this._clampZoom(r.getZoom());if(n===void 0&&(n=r.getCenter()),this._tileZoom!==void 0){var p=this._getTiledPixelBounds(n),y=this._pxBoundsToTileRange(p),E=y.getCenter(),z=[],Y=this.options.keepBuffer,Q=new vt(y.getBottomLeft().subtract([Y,-Y]),y.getTopRight().add([Y,-Y]));if(!(isFinite(y.min.x)&&isFinite(y.min.y)&&isFinite(y.max.x)&&isFinite(y.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var ft in this._tiles){var It=this._tiles[ft].coords;(It.z!==this._tileZoom||!Q.contains(new X(It.x,It.y)))&&(this._tiles[ft].current=!1)}if(Math.abs(h-this._tileZoom)>1){this._setView(n,h);return}for(var Jt=y.min.y;Jt<=y.max.y;Jt++)for(var me=y.min.x;me<=y.max.x;me++){var yn=new X(me,Jt);if(yn.z=this._tileZoom,!!this._isValidTile(yn)){var on=this._tiles[this._tileCoordsToKey(yn)];on?on.current=!0:z.push(yn)}}if(z.sort(function(An,vs){return An.distanceTo(E)-vs.distanceTo(E)}),z.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var Fn=document.createDocumentFragment();for(me=0;me<z.length;me++)this._addTile(z[me],Fn);this._level.el.appendChild(Fn)}}}},_isValidTile:function(n){var r=this._map.options.crs;if(!r.infinite){var h=this._globalTileRange;if(!r.wrapLng&&(n.x<h.min.x||n.x>h.max.x)||!r.wrapLat&&(n.y<h.min.y||n.y>h.max.y))return!1}if(!this.options.bounds)return!0;var p=this._tileCoordsToBounds(n);return et(this.options.bounds).overlaps(p)},_keyToBounds:function(n){return this._tileCoordsToBounds(this._keyToTileCoords(n))},_tileCoordsToNwSe:function(n){var r=this._map,h=this.getTileSize(),p=n.scaleBy(h),y=p.add(h),E=r.unproject(p,n.z),z=r.unproject(y,n.z);return[E,z]},_tileCoordsToBounds:function(n){var r=this._tileCoordsToNwSe(n),h=new $t(r[0],r[1]);return this.options.noWrap||(h=this._map.wrapLatLngBounds(h)),h},_tileCoordsToKey:function(n){return n.x+":"+n.y+":"+n.z},_keyToTileCoords:function(n){var r=n.split(":"),h=new X(+r[0],+r[1]);return h.z=+r[2],h},_removeTile:function(n){var r=this._tiles[n];r&&(Mt(r.el),delete this._tiles[n],this.fire("tileunload",{tile:r.el,coords:this._keyToTileCoords(n)}))},_initTile:function(n){Yt(n,"leaflet-tile");var r=this.getTileSize();n.style.width=r.x+"px",n.style.height=r.y+"px",n.onselectstart=d,n.onmousemove=d,Ht.ielt9&&this.options.opacity<1&&sn(n,this.options.opacity)},_addTile:function(n,r){var h=this._getTilePos(n),p=this._tileCoordsToKey(n),y=this.createTile(this._wrapCoords(n),l(this._tileReady,this,n));this._initTile(y),this.createTile.length<2&&I(l(this._tileReady,this,n,null,y)),Ge(y,h),this._tiles[p]={el:y,coords:n,current:!0},r.appendChild(y),this.fire("tileloadstart",{tile:y,coords:n})},_tileReady:function(n,r,h){r&&this.fire("tileerror",{error:r,tile:h,coords:n});var p=this._tileCoordsToKey(n);h=this._tiles[p],h&&(h.loaded=+new Date,this._map._fadeAnimated?(sn(h.el,0),q(this._fadeFrame),this._fadeFrame=I(this._updateOpacity,this)):(h.active=!0,this._pruneTiles()),r||(Yt(h.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:h.el,coords:n})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),Ht.ielt9||!this._map._fadeAnimated?I(this._pruneTiles,this):setTimeout(l(this._pruneTiles,this),250)))},_getTilePos:function(n){return n.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(n){var r=new X(this._wrapX?m(n.x,this._wrapX):n.x,this._wrapY?m(n.y,this._wrapY):n.y);return r.z=n.z,r},_pxBoundsToTileRange:function(n){var r=this.getTileSize();return new vt(n.min.unscaleBy(r).floor(),n.max.unscaleBy(r).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var n in this._tiles)if(!this._tiles[n].loaded)return!1;return!0}});function np(n){return new fo(n)}var gs=fo.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(n,r){this._url=n,r=S(this,r),r.detectRetina&&Ht.retina&&r.maxZoom>0?(r.tileSize=Math.floor(r.tileSize/2),r.zoomReverse?(r.zoomOffset--,r.minZoom=Math.min(r.maxZoom,r.minZoom+1)):(r.zoomOffset++,r.maxZoom=Math.max(r.minZoom,r.maxZoom-1)),r.minZoom=Math.max(0,r.minZoom)):r.zoomReverse?r.minZoom=Math.min(r.maxZoom,r.minZoom):r.maxZoom=Math.max(r.minZoom,r.maxZoom),typeof r.subdomains=="string"&&(r.subdomains=r.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(n,r){return this._url===n&&r===void 0&&(r=!0),this._url=n,r||this.redraw(),this},createTile:function(n,r){var h=document.createElement("img");return le(h,"load",l(this._tileOnLoad,this,r,h)),le(h,"error",l(this._tileOnError,this,r,h)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(h.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(h.referrerPolicy=this.options.referrerPolicy),h.alt="",h.src=this.getTileUrl(n),h},getTileUrl:function(n){var r={r:Ht.retina?"@2x":"",s:this._getSubdomain(n),x:n.x,y:n.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var h=this._globalTileRange.max.y-n.y;this.options.tms&&(r.y=h),r["-y"]=h}return T(this._url,o(r,this.options))},_tileOnLoad:function(n,r){Ht.ielt9?setTimeout(l(n,this,null,r),0):n(null,r)},_tileOnError:function(n,r,h){var p=this.options.errorTileUrl;p&&r.getAttribute("src")!==p&&(r.src=p),n(h,r)},_onTileRemove:function(n){n.tile.onload=null},_getZoomForUrl:function(){var n=this._tileZoom,r=this.options.maxZoom,h=this.options.zoomReverse,p=this.options.zoomOffset;return h&&(n=r-n),n+p},_getSubdomain:function(n){var r=Math.abs(n.x+n.y)%this.options.subdomains.length;return this.options.subdomains[r]},_abortLoading:function(){var n,r;for(n in this._tiles)if(this._tiles[n].coords.z!==this._tileZoom&&(r=this._tiles[n].el,r.onload=d,r.onerror=d,!r.complete)){r.src=B;var h=this._tiles[n].coords;Mt(r),delete this._tiles[n],this.fire("tileabort",{tile:r,coords:h})}},_removeTile:function(n){var r=this._tiles[n];if(r)return r.el.setAttribute("src",B),fo.prototype._removeTile.call(this,n)},_tileReady:function(n,r,h){if(!(!this._map||h&&h.getAttribute("src")===B))return fo.prototype._tileReady.call(this,n,r,h)}});function dh(n,r){return new gs(n,r)}var ph=gs.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(n,r){this._url=n;var h=o({},this.defaultWmsParams);for(var p in r)p in this.options||(h[p]=r[p]);r=S(this,r);var y=r.detectRetina&&Ht.retina?2:1,E=this.getTileSize();h.width=E.x*y,h.height=E.y*y,this.wmsParams=h},onAdd:function(n){this._crs=this.options.crs||n.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var r=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[r]=this._crs.code,gs.prototype.onAdd.call(this,n)},getTileUrl:function(n){var r=this._tileCoordsToNwSe(n),h=this._crs,p=Xt(h.project(r[0]),h.project(r[1])),y=p.min,E=p.max,z=(this._wmsVersion>=1.3&&this._crs===rh?[y.y,y.x,E.y,E.x]:[y.x,y.y,E.x,E.y]).join(","),Y=gs.prototype.getTileUrl.call(this,n);return Y+x(this.wmsParams,Y,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+z},setParams:function(n,r){return o(this.wmsParams,n),r||this.redraw(),this}});function ip(n,r){return new ph(n,r)}gs.WMS=ph,dh.wms=ip;var pi=Vn.extend({options:{padding:.1},initialize:function(n){S(this,n),u(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),Yt(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var n={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(n.zoomanim=this._onAnimZoom),n},_onAnimZoom:function(n){this._updateTransform(n.center,n.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(n,r){var h=this._map.getZoomScale(r,this._zoom),p=this._map.getSize().multiplyBy(.5+this.options.padding),y=this._map.project(this._center,r),E=p.multiplyBy(-h).add(y).subtract(this._map._getNewPixelOrigin(n,r));Ht.any3d?dn(this._container,E,h):Ge(this._container,E)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var n in this._layers)this._layers[n]._reset()},_onZoomEnd:function(){for(var n in this._layers)this._layers[n]._project()},_updatePaths:function(){for(var n in this._layers)this._layers[n]._update()},_update:function(){var n=this.options.padding,r=this._map.getSize(),h=this._map.containerPointToLayerPoint(r.multiplyBy(-n)).round();this._bounds=new vt(h,h.add(r.multiplyBy(1+n*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),mh=pi.extend({options:{tolerance:0},getEvents:function(){var n=pi.prototype.getEvents.call(this);return n.viewprereset=this._onViewPreReset,n},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){pi.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var n=this._container=document.createElement("canvas");le(n,"mousemove",this._onMouseMove,this),le(n,"click dblclick mousedown mouseup contextmenu",this._onClick,this),le(n,"mouseout",this._handleMouseOut,this),n._leaflet_disable_events=!0,this._ctx=n.getContext("2d")},_destroyContainer:function(){q(this._redrawRequest),delete this._ctx,Mt(this._container),Fe(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var n;this._redrawBounds=null;for(var r in this._layers)n=this._layers[r],n._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){pi.prototype._update.call(this);var n=this._bounds,r=this._container,h=n.getSize(),p=Ht.retina?2:1;Ge(r,n.min),r.width=p*h.x,r.height=p*h.y,r.style.width=h.x+"px",r.style.height=h.y+"px",Ht.retina&&this._ctx.scale(2,2),this._ctx.translate(-n.min.x,-n.min.y),this.fire("update")}},_reset:function(){pi.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(n){this._updateDashArray(n),this._layers[u(n)]=n;var r=n._order={layer:n,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=r),this._drawLast=r,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(n){this._requestRedraw(n)},_removePath:function(n){var r=n._order,h=r.next,p=r.prev;h?h.prev=p:this._drawLast=p,p?p.next=h:this._drawFirst=h,delete n._order,delete this._layers[u(n)],this._requestRedraw(n)},_updatePath:function(n){this._extendRedrawBounds(n),n._project(),n._update(),this._requestRedraw(n)},_updateStyle:function(n){this._updateDashArray(n),this._requestRedraw(n)},_updateDashArray:function(n){if(typeof n.options.dashArray=="string"){var r=n.options.dashArray.split(/[, ]+/),h=[],p,y;for(y=0;y<r.length;y++){if(p=Number(r[y]),isNaN(p))return;h.push(p)}n.options._dashArray=h}else n.options._dashArray=n.options.dashArray},_requestRedraw:function(n){this._map&&(this._extendRedrawBounds(n),this._redrawRequest=this._redrawRequest||I(this._redraw,this))},_extendRedrawBounds:function(n){if(n._pxBounds){var r=(n.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new vt,this._redrawBounds.extend(n._pxBounds.min.subtract([r,r])),this._redrawBounds.extend(n._pxBounds.max.add([r,r]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var n=this._redrawBounds;if(n){var r=n.getSize();this._ctx.clearRect(n.min.x,n.min.y,r.x,r.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var n,r=this._redrawBounds;if(this._ctx.save(),r){var h=r.getSize();this._ctx.beginPath(),this._ctx.rect(r.min.x,r.min.y,h.x,h.y),this._ctx.clip()}this._drawing=!0;for(var p=this._drawFirst;p;p=p.next)n=p.layer,(!r||n._pxBounds&&n._pxBounds.intersects(r))&&n._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(n,r){if(this._drawing){var h,p,y,E,z=n._parts,Y=z.length,Q=this._ctx;if(Y){for(Q.beginPath(),h=0;h<Y;h++){for(p=0,y=z[h].length;p<y;p++)E=z[h][p],Q[p?"lineTo":"moveTo"](E.x,E.y);r&&Q.closePath()}this._fillStroke(Q,n)}}},_updateCircle:function(n){if(!(!this._drawing||n._empty())){var r=n._point,h=this._ctx,p=Math.max(Math.round(n._radius),1),y=(Math.max(Math.round(n._radiusY),1)||p)/p;y!==1&&(h.save(),h.scale(1,y)),h.beginPath(),h.arc(r.x,r.y/y,p,0,Math.PI*2,!1),y!==1&&h.restore(),this._fillStroke(h,n)}},_fillStroke:function(n,r){var h=r.options;h.fill&&(n.globalAlpha=h.fillOpacity,n.fillStyle=h.fillColor||h.color,n.fill(h.fillRule||"evenodd")),h.stroke&&h.weight!==0&&(n.setLineDash&&n.setLineDash(r.options&&r.options._dashArray||[]),n.globalAlpha=h.opacity,n.lineWidth=h.weight,n.strokeStyle=h.color,n.lineCap=h.lineCap,n.lineJoin=h.lineJoin,n.stroke())},_onClick:function(n){for(var r=this._map.mouseEventToLayerPoint(n),h,p,y=this._drawFirst;y;y=y.next)h=y.layer,h.options.interactive&&h._containsPoint(r)&&(!(n.type==="click"||n.type==="preclick")||!this._map._draggableMoved(h))&&(p=h);this._fireEvent(p?[p]:!1,n)},_onMouseMove:function(n){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var r=this._map.mouseEventToLayerPoint(n);this._handleMouseHover(n,r)}},_handleMouseOut:function(n){var r=this._hoveredLayer;r&&(Ne(this._container,"leaflet-interactive"),this._fireEvent([r],n,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(n,r){if(!this._mouseHoverThrottled){for(var h,p,y=this._drawFirst;y;y=y.next)h=y.layer,h.options.interactive&&h._containsPoint(r)&&(p=h);p!==this._hoveredLayer&&(this._handleMouseOut(n),p&&(Yt(this._container,"leaflet-interactive"),this._fireEvent([p],n,"mouseover"),this._hoveredLayer=p)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,n),this._mouseHoverThrottled=!0,setTimeout(l(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(n,r,h){this._map._fireDOMEvent(r,h||r.type,n)},_bringToFront:function(n){var r=n._order;if(r){var h=r.next,p=r.prev;if(h)h.prev=p;else return;p?p.next=h:h&&(this._drawFirst=h),r.prev=this._drawLast,this._drawLast.next=r,r.next=null,this._drawLast=r,this._requestRedraw(n)}},_bringToBack:function(n){var r=n._order;if(r){var h=r.next,p=r.prev;if(p)p.next=h;else return;h?h.prev=p:p&&(this._drawLast=p),r.prev=null,r.next=this._drawFirst,this._drawFirst.prev=r,this._drawFirst=r,this._requestRedraw(n)}}});function _h(n){return Ht.canvas?new mh(n):null}var po=function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(n){return document.createElement("<lvml:"+n+' class="lvml">')}}catch{}return function(n){return document.createElement("<"+n+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}}(),sp={_initContainer:function(){this._container=Nt("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(pi.prototype._update.call(this),this.fire("update"))},_initPath:function(n){var r=n._container=po("shape");Yt(r,"leaflet-vml-shape "+(this.options.className||"")),r.coordsize="1 1",n._path=po("path"),r.appendChild(n._path),this._updateStyle(n),this._layers[u(n)]=n},_addPath:function(n){var r=n._container;this._container.appendChild(r),n.options.interactive&&n.addInteractiveTarget(r)},_removePath:function(n){var r=n._container;Mt(r),n.removeInteractiveTarget(r),delete this._layers[u(n)]},_updateStyle:function(n){var r=n._stroke,h=n._fill,p=n.options,y=n._container;y.stroked=!!p.stroke,y.filled=!!p.fill,p.stroke?(r||(r=n._stroke=po("stroke")),y.appendChild(r),r.weight=p.weight+"px",r.color=p.color,r.opacity=p.opacity,p.dashArray?r.dashStyle=b(p.dashArray)?p.dashArray.join(" "):p.dashArray.replace(/( *, *)/g," "):r.dashStyle="",r.endcap=p.lineCap.replace("butt","flat"),r.joinstyle=p.lineJoin):r&&(y.removeChild(r),n._stroke=null),p.fill?(h||(h=n._fill=po("fill")),y.appendChild(h),h.color=p.fillColor||p.color,h.opacity=p.fillOpacity):h&&(y.removeChild(h),n._fill=null)},_updateCircle:function(n){var r=n._point.round(),h=Math.round(n._radius),p=Math.round(n._radiusY||h);this._setPath(n,n._empty()?"M0 0":"AL "+r.x+","+r.y+" "+h+","+p+" 0,"+65535*360)},_setPath:function(n,r){n._path.v=r},_bringToFront:function(n){_e(n._container)},_bringToBack:function(n){nn(n._container)}},cr=Ht.vml?po:Ke,mo=pi.extend({_initContainer:function(){this._container=cr("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=cr("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){Mt(this._container),Fe(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){pi.prototype._update.call(this);var n=this._bounds,r=n.getSize(),h=this._container;(!this._svgSize||!this._svgSize.equals(r))&&(this._svgSize=r,h.setAttribute("width",r.x),h.setAttribute("height",r.y)),Ge(h,n.min),h.setAttribute("viewBox",[n.min.x,n.min.y,r.x,r.y].join(" ")),this.fire("update")}},_initPath:function(n){var r=n._path=cr("path");n.options.className&&Yt(r,n.options.className),n.options.interactive&&Yt(r,"leaflet-interactive"),this._updateStyle(n),this._layers[u(n)]=n},_addPath:function(n){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(n._path),n.addInteractiveTarget(n._path)},_removePath:function(n){Mt(n._path),n.removeInteractiveTarget(n._path),delete this._layers[u(n)]},_updatePath:function(n){n._project(),n._update()},_updateStyle:function(n){var r=n._path,h=n.options;r&&(h.stroke?(r.setAttribute("stroke",h.color),r.setAttribute("stroke-opacity",h.opacity),r.setAttribute("stroke-width",h.weight),r.setAttribute("stroke-linecap",h.lineCap),r.setAttribute("stroke-linejoin",h.lineJoin),h.dashArray?r.setAttribute("stroke-dasharray",h.dashArray):r.removeAttribute("stroke-dasharray"),h.dashOffset?r.setAttribute("stroke-dashoffset",h.dashOffset):r.removeAttribute("stroke-dashoffset")):r.setAttribute("stroke","none"),h.fill?(r.setAttribute("fill",h.fillColor||h.color),r.setAttribute("fill-opacity",h.fillOpacity),r.setAttribute("fill-rule",h.fillRule||"evenodd")):r.setAttribute("fill","none"))},_updatePoly:function(n,r){this._setPath(n,he(n._parts,r))},_updateCircle:function(n){var r=n._point,h=Math.max(Math.round(n._radius),1),p=Math.max(Math.round(n._radiusY),1)||h,y="a"+h+","+p+" 0 1,0 ",E=n._empty()?"M0 0":"M"+(r.x-h)+","+r.y+y+h*2+",0 "+y+-h*2+",0 ";this._setPath(n,E)},_setPath:function(n,r){n._path.setAttribute("d",r)},_bringToFront:function(n){_e(n._path)},_bringToBack:function(n){nn(n._path)}});Ht.vml&&mo.include(sp);function gh(n){return Ht.svg||Ht.vml?new mo(n):null}xe.include({getRenderer:function(n){var r=n.options.renderer||this._getPaneRenderer(n.options.pane)||this.options.renderer||this._renderer;return r||(r=this._renderer=this._createRenderer()),this.hasLayer(r)||this.addLayer(r),r},_getPaneRenderer:function(n){if(n==="overlayPane"||n===void 0)return!1;var r=this._paneRenderers[n];return r===void 0&&(r=this._createRenderer({pane:n}),this._paneRenderers[n]=r),r},_createRenderer:function(n){return this.options.preferCanvas&&_h(n)||gh(n)}});var vh=ms.extend({initialize:function(n,r){ms.prototype.initialize.call(this,this._boundsToLatLngs(n),r)},setBounds:function(n){return this.setLatLngs(this._boundsToLatLngs(n))},_boundsToLatLngs:function(n){return n=et(n),[n.getSouthWest(),n.getNorthWest(),n.getNorthEast(),n.getSouthEast()]}});function op(n,r){return new vh(n,r)}mo.create=cr,mo.pointsToPath=he,di.geometryToLayer=nr,di.coordsToLatLng=Ia,di.coordsToLatLngs=ir,di.latLngToCoords=Da,di.latLngsToCoords=sr,di.getFeature=_s,di.asFeature=or,xe.mergeOptions({boxZoom:!0});var xh=ni.extend({initialize:function(n){this._map=n,this._container=n._container,this._pane=n._panes.overlayPane,this._resetStateTimeout=0,n.on("unload",this._destroy,this)},addHooks:function(){le(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){Fe(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){Mt(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(n){if(!n.shiftKey||n.which!==1&&n.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),oo(),ma(),this._startPoint=this._map.mouseEventToContainerPoint(n),le(document,{contextmenu:Zi,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(n){this._moved||(this._moved=!0,this._box=Nt("div","leaflet-zoom-box",this._container),Yt(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(n);var r=new vt(this._point,this._startPoint),h=r.getSize();Ge(this._box,r.min),this._box.style.width=h.x+"px",this._box.style.height=h.y+"px"},_finish:function(){this._moved&&(Mt(this._box),Ne(this._container,"leaflet-crosshair")),ro(),_a(),Fe(document,{contextmenu:Zi,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(n){if(!(n.which!==1&&n.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(l(this._resetState,this),0);var r=new $t(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(r).fire("boxzoomend",{boxZoomBounds:r})}},_onKeyDown:function(n){n.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});xe.addInitHook("addHandler","boxZoom",xh),xe.mergeOptions({doubleClickZoom:!0});var yh=ni.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(n){var r=this._map,h=r.getZoom(),p=r.options.zoomDelta,y=n.originalEvent.shiftKey?h-p:h+p;r.options.doubleClickZoom==="center"?r.setZoom(y):r.setZoomAround(n.containerPoint,y)}});xe.addInitHook("addHandler","doubleClickZoom",yh),xe.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var Mh=ni.extend({addHooks:function(){if(!this._draggable){var n=this._map;this._draggable=new Ci(n._mapPane,n._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),n.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),n.on("zoomend",this._onZoomEnd,this),n.whenReady(this._onZoomEnd,this))}Yt(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){Ne(this._map._container,"leaflet-grab"),Ne(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var n=this._map;if(n._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var r=et(this._map.options.maxBounds);this._offsetLimit=Xt(this._map.latLngToContainerPoint(r.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(r.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;n.fire("movestart").fire("dragstart"),n.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(n){if(this._map.options.inertia){var r=this._lastTime=+new Date,h=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(h),this._times.push(r),this._prunePositions(r)}this._map.fire("move",n).fire("drag",n)},_prunePositions:function(n){for(;this._positions.length>1&&n-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var n=this._map.getSize().divideBy(2),r=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=r.subtract(n).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(n,r){return n-(n-r)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var n=this._draggable._newPos.subtract(this._draggable._startPos),r=this._offsetLimit;n.x<r.min.x&&(n.x=this._viscousLimit(n.x,r.min.x)),n.y<r.min.y&&(n.y=this._viscousLimit(n.y,r.min.y)),n.x>r.max.x&&(n.x=this._viscousLimit(n.x,r.max.x)),n.y>r.max.y&&(n.y=this._viscousLimit(n.y,r.max.y)),this._draggable._newPos=this._draggable._startPos.add(n)}},_onPreDragWrap:function(){var n=this._worldWidth,r=Math.round(n/2),h=this._initialWorldOffset,p=this._draggable._newPos.x,y=(p-r+h)%n+r-h,E=(p+r+h)%n-r-h,z=Math.abs(y+h)<Math.abs(E+h)?y:E;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=z},_onDragEnd:function(n){var r=this._map,h=r.options,p=!h.inertia||n.noInertia||this._times.length<2;if(r.fire("dragend",n),p)r.fire("moveend");else{this._prunePositions(+new Date);var y=this._lastPos.subtract(this._positions[0]),E=(this._lastTime-this._times[0])/1e3,z=h.easeLinearity,Y=y.multiplyBy(z/E),Q=Y.distanceTo([0,0]),ft=Math.min(h.inertiaMaxSpeed,Q),It=Y.multiplyBy(ft/Q),Jt=ft/(h.inertiaDeceleration*z),me=It.multiplyBy(-Jt/2).round();!me.x&&!me.y?r.fire("moveend"):(me=r._limitOffset(me,r.options.maxBounds),I(function(){r.panBy(me,{duration:Jt,easeLinearity:z,noMoveStart:!0,animate:!0})}))}}});xe.addInitHook("addHandler","dragging",Mh),xe.mergeOptions({keyboard:!0,keyboardPanDelta:80});var Sh=ni.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(n){this._map=n,this._setPanDelta(n.options.keyboardPanDelta),this._setZoomDelta(n.options.zoomDelta)},addHooks:function(){var n=this._map._container;n.tabIndex<=0&&(n.tabIndex="0"),le(n,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),Fe(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var n=document.body,r=document.documentElement,h=n.scrollTop||r.scrollTop,p=n.scrollLeft||r.scrollLeft;this._map._container.focus(),window.scrollTo(p,h)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(n){var r=this._panKeys={},h=this.keyCodes,p,y;for(p=0,y=h.left.length;p<y;p++)r[h.left[p]]=[-1*n,0];for(p=0,y=h.right.length;p<y;p++)r[h.right[p]]=[n,0];for(p=0,y=h.down.length;p<y;p++)r[h.down[p]]=[0,n];for(p=0,y=h.up.length;p<y;p++)r[h.up[p]]=[0,-1*n]},_setZoomDelta:function(n){var r=this._zoomKeys={},h=this.keyCodes,p,y;for(p=0,y=h.zoomIn.length;p<y;p++)r[h.zoomIn[p]]=n;for(p=0,y=h.zoomOut.length;p<y;p++)r[h.zoomOut[p]]=-n},_addHooks:function(){le(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){Fe(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(n){if(!(n.altKey||n.ctrlKey||n.metaKey)){var r=n.keyCode,h=this._map,p;if(r in this._panKeys){if(!h._panAnim||!h._panAnim._inProgress)if(p=this._panKeys[r],n.shiftKey&&(p=rt(p).multiplyBy(3)),h.options.maxBounds&&(p=h._limitOffset(rt(p),h.options.maxBounds)),h.options.worldCopyJump){var y=h.wrapLatLng(h.unproject(h.project(h.getCenter()).add(p)));h.panTo(y)}else h.panBy(p)}else if(r in this._zoomKeys)h.setZoom(h.getZoom()+(n.shiftKey?3:1)*this._zoomKeys[r]);else if(r===27&&h._popup&&h._popup.options.closeOnEscapeKey)h.closePopup();else return;Zi(n)}}});xe.addInitHook("addHandler","keyboard",Sh),xe.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var wh=ni.extend({addHooks:function(){le(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){Fe(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(n){var r=qc(n),h=this._map.options.wheelDebounceTime;this._delta+=r,this._lastMousePos=this._map.mouseEventToContainerPoint(n),this._startTime||(this._startTime=+new Date);var p=Math.max(h-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(l(this._performZoom,this),p),Zi(n)},_performZoom:function(){var n=this._map,r=n.getZoom(),h=this._map.options.zoomSnap||0;n._stop();var p=this._delta/(this._map.options.wheelPxPerZoomLevel*4),y=4*Math.log(2/(1+Math.exp(-Math.abs(p))))/Math.LN2,E=h?Math.ceil(y/h)*h:y,z=n._limitZoom(r+(this._delta>0?E:-E))-r;this._delta=0,this._startTime=null,z&&(n.options.scrollWheelZoom==="center"?n.setZoom(r+z):n.setZoomAround(this._lastMousePos,r+z))}});xe.addInitHook("addHandler","scrollWheelZoom",wh);var rp=600;xe.mergeOptions({tapHold:Ht.touchNative&&Ht.safari&&Ht.mobile,tapTolerance:15});var bh=ni.extend({addHooks:function(){le(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){Fe(this._map._container,"touchstart",this._onDown,this)},_onDown:function(n){if(clearTimeout(this._holdTimeout),n.touches.length===1){var r=n.touches[0];this._startPos=this._newPos=new X(r.clientX,r.clientY),this._holdTimeout=setTimeout(l(function(){this._cancel(),this._isTapValid()&&(le(document,"touchend",cn),le(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",r))},this),rp),le(document,"touchend touchcancel contextmenu",this._cancel,this),le(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function n(){Fe(document,"touchend",cn),Fe(document,"touchend touchcancel",n)},_cancel:function(){clearTimeout(this._holdTimeout),Fe(document,"touchend touchcancel contextmenu",this._cancel,this),Fe(document,"touchmove",this._onMove,this)},_onMove:function(n){var r=n.touches[0];this._newPos=new X(r.clientX,r.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(n,r){var h=new MouseEvent(n,{bubbles:!0,cancelable:!0,view:window,screenX:r.screenX,screenY:r.screenY,clientX:r.clientX,clientY:r.clientY});h._simulated=!0,r.target.dispatchEvent(h)}});xe.addInitHook("addHandler","tapHold",bh),xe.mergeOptions({touchZoom:Ht.touch,bounceAtZoomLimits:!0});var Th=ni.extend({addHooks:function(){Yt(this._map._container,"leaflet-touch-zoom"),le(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){Ne(this._map._container,"leaflet-touch-zoom"),Fe(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(n){var r=this._map;if(!(!n.touches||n.touches.length!==2||r._animatingZoom||this._zooming)){var h=r.mouseEventToContainerPoint(n.touches[0]),p=r.mouseEventToContainerPoint(n.touches[1]);this._centerPoint=r.getSize()._divideBy(2),this._startLatLng=r.containerPointToLatLng(this._centerPoint),r.options.touchZoom!=="center"&&(this._pinchStartLatLng=r.containerPointToLatLng(h.add(p)._divideBy(2))),this._startDist=h.distanceTo(p),this._startZoom=r.getZoom(),this._moved=!1,this._zooming=!0,r._stop(),le(document,"touchmove",this._onTouchMove,this),le(document,"touchend touchcancel",this._onTouchEnd,this),cn(n)}},_onTouchMove:function(n){if(!(!n.touches||n.touches.length!==2||!this._zooming)){var r=this._map,h=r.mouseEventToContainerPoint(n.touches[0]),p=r.mouseEventToContainerPoint(n.touches[1]),y=h.distanceTo(p)/this._startDist;if(this._zoom=r.getScaleZoom(y,this._startZoom),!r.options.bounceAtZoomLimits&&(this._zoom<r.getMinZoom()&&y<1||this._zoom>r.getMaxZoom()&&y>1)&&(this._zoom=r._limitZoom(this._zoom)),r.options.touchZoom==="center"){if(this._center=this._startLatLng,y===1)return}else{var E=h._add(p)._divideBy(2)._subtract(this._centerPoint);if(y===1&&E.x===0&&E.y===0)return;this._center=r.unproject(r.project(this._pinchStartLatLng,this._zoom).subtract(E),this._zoom)}this._moved||(r._moveStart(!0,!1),this._moved=!0),q(this._animRequest);var z=l(r._move,r,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=I(z,this,!0),cn(n)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,q(this._animRequest),Fe(document,"touchmove",this._onTouchMove,this),Fe(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});xe.addInitHook("addHandler","touchZoom",Th),xe.BoxZoom=xh,xe.DoubleClickZoom=yh,xe.Drag=Mh,xe.Keyboard=Sh,xe.ScrollWheelZoom=wh,xe.TapHold=bh,xe.TouchZoom=Th,e.Bounds=vt,e.Browser=Ht,e.CRS=xt,e.Canvas=mh,e.Circle=La,e.CircleMarker=er,e.Class=Z,e.Control=Gn,e.DivIcon=fh,e.DivOverlay=ii,e.DomEvent=bd,e.DomUtil=Sd,e.Draggable=Ci,e.Evented=ct,e.FeatureGroup=ui,e.GeoJSON=di,e.GridLayer=fo,e.Handler=ni,e.Icon=ps,e.ImageOverlay=rr,e.LatLng=at,e.LatLngBounds=$t,e.Layer=Vn,e.LayerGroup=ds,e.LineUtil=Fd,e.Map=xe,e.Marker=tr,e.Mixin=Ld,e.Path=Pi,e.Point=X,e.PolyUtil=Id,e.Polygon=ms,e.Polyline=fi,e.Popup=ar,e.PosAnimation=Yc,e.Projection=zd,e.Rectangle=vh,e.Renderer=pi,e.SVG=mo,e.SVGOverlay=uh,e.TileLayer=gs,e.Tooltip=lr,e.Transformation=Se,e.Util=K,e.VideoOverlay=hh,e.bind=l,e.bounds=Xt,e.canvas=_h,e.circle=Zd,e.circleMarker=Xd,e.control=co,e.divIcon=ep,e.extend=o,e.featureGroup=Gd,e.geoJSON=ch,e.geoJson=jd,e.gridLayer=np,e.icon=Vd,e.imageOverlay=Kd,e.latLng=pt,e.latLngBounds=et,e.layerGroup=Hd,e.map=Td,e.marker=Wd,e.point=rt,e.polygon=Yd,e.polyline=qd,e.popup=Qd,e.rectangle=op,e.setOptions=S,e.stamp=u,e.svg=gh,e.svgOverlay=$d,e.tileLayer=dh,e.tooltip=tp,e.transformation=ae,e.version=i,e.videoOverlay=Jd;var ap=window.L;e.noConflict=function(){return window.L=ap,this},window.L=e})}(Po,Po.exports)),Po.exports}var mM=pM();const ts=fM(mM),_M=[[73.67,15.79],[73.78,15.81],[73.92,15.79],[74.08,15.77],[74.22,15.74],[74.32,15.68],[74.35,15.56],[74.35,15.42],[74.34,15.3],[74.3,15.16],[74.24,15.04],[74.12,14.95],[74,14.96],[73.92,15.04],[73.88,15.14],[73.84,15.24],[73.8,15.34],[73.77,15.42],[73.75,15.48],[73.73,15.54],[73.71,15.6],[73.69,15.66],[73.67,15.72],[73.67,15.79]],gM=[[73.8,15.5],[73.84,15.51],[73.9,15.5],[73.96,15.49],[74.04,15.48],[74.12,15.46]],vM=[[73.8,15.4],[73.86,15.39],[73.94,15.38],[74.02,15.36],[74.1,15.34],[74.16,15.32]];function pl(s,t,e,i,o=18){const f=o+(s-73.64)/.7399999999999949*(e-o*2),m=o+(15.84-t)/(15.84-14.92)*(i-o*2);return{x:f,y:m}}function tf(s,t){const e=s.getContext("2d");if(!e)return;const i=s.width,o=s.height;e.fillStyle="#d7e4ea",e.fillRect(0,0,i,o),e.beginPath(),_M.forEach(([a,l],c)=>{const u=pl(a,l,i,o,22);c===0?e.moveTo(u.x,u.y):e.lineTo(u.x,u.y)}),e.closePath(),e.fillStyle="#f4f1e8",e.fill(),e.strokeStyle="#121212",e.stroke();for(const a of[gM,vM])e.beginPath(),a.forEach(([l,c],u)=>{const f=pl(l,c,i,o,22);u===0?e.moveTo(f.x,f.y):e.lineTo(f.x,f.y)}),e.strokeStyle="#7aa0b5",e.stroke();for(const a of zi){const l=pl(a.lon,a.lat,i,o,22);e.beginPath(),e.arc(l.x,l.y,a.id===t?6:4,0,Math.PI*2),e.fillStyle=a.playable?"#121212":"#9a9a9a",e.fill()}}let We=null;function xM(s,t){return`<span class="pin pin-${t}">${String(s.n).padStart(2,"0")}</span>`}function yM(s,t,e,i,o){We==null||We.remove(),We=null,s.innerHTML="",t.classList.add("hidden"),s.classList.remove("hidden");try{We=ts.map(s,{zoomControl:!0,attributionControl:!0}).setView([15.38,74.02],10);const a=ts.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:"&copy; OpenStreetMap"});let l=0;a.on("tileerror",()=>{l+=1,l>6&&(We==null||We.remove(),We=null,s.classList.add("hidden"),t.classList.remove("hidden"),tf(t,e))}),a.addTo(We);const c=zi.map(f=>[f.lat,f.lon]);ts.polyline(c,{color:"#ff5a1f",weight:4,opacity:.9}).addTo(We),ts.polyline(c,{color:"#ffd27a",weight:1.5,opacity:.9}).addTo(We);for(const f of zi){const m=i(f),d=f.id===e?"active":m==="Play"?"open":m==="Preview"?"locked":"soon",_=ts.marker([f.lat,f.lon],{icon:ts.divIcon({className:"pin-wrap",html:xM(f,d),iconSize:[28,28],iconAnchor:[14,14]})}).addTo(We),g=f.playable?`<button type="button" class="map-go" data-circuit="${f.id}">${m==="Play"?"Ride":"Preview"}</button>`:"<em>Coming soon</em>";_.bindPopup(`<strong>${String(f.n).padStart(2,"0")} ${f.name}</strong><br>${f.lat.toFixed(4)}°N, ${f.lon.toFixed(4)}°E<br>${f.difficulty} · ${m}<br>${g}`),_.on("popupopen",()=>{const M=s.querySelector(`.map-go[data-circuit="${f.id}"]`);M==null||M.addEventListener("click",()=>o(f.id))})}const u=ts.latLngBounds(zi.map(f=>[f.lat,f.lon]));window.setTimeout(()=>{We==null||We.invalidateSize(),We==null||We.fitBounds(u,{padding:[18,18]})},80)}catch{s.classList.add("hidden"),t.classList.remove("hidden"),tf(t,e)}}function MM(){window.setTimeout(()=>We==null?void 0:We.invalidateSize(),40)}const fd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class qo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const SM=new bc(-1,1,1,-1,0,1);class wM extends He{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}}const bM=new wM;class dd{constructor(t){this._mesh=new O(bM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,SM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class TM extends qo{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Pn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=jr.clone(t.uniforms),this.material=new Pn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new dd(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ef extends qo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const o=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let l,c;this.inverse?(l=0,c=1):(l=1,c=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),a.buffers.stencil.setFunc(o.ALWAYS,l,4294967295),a.buffers.stencil.setClear(c),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(o.EQUAL,1,4294967295),a.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),a.buffers.stencil.setLocked(!0)}}class EM extends qo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class AM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new St);this._width=i.width,this._height=i.height,e=new jn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new TM(fd),this.copyPass.material.blending=wi,this.clock=new Oy}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let o=0,a=this.passes.length;o<a;o++){const l=this.passes[o];if(l.enabled!==!1){if(l.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),l.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),l.needsSwap){if(i){const c=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),u.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}ef!==void 0&&(l instanceof ef?i=!0:l instanceof EM&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new St);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class CM extends qo{constructor(t,e,i=null,o=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new se}render(t,e,i){const o=t.autoClear;t.autoClear=!1;let a,l;this.overrideMaterial!==null&&(l=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=l),t.autoClear=o}}const PM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new se(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class js extends qo{constructor(t,e,i,o){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=o,this.resolution=t!==void 0?new St(t.x,t.y):new St(256,256),this.clearColor=new se(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);this.renderTargetBright=new jn(a,l,{type:bi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const _=new jn(a,l,{type:bi});_.texture.name="UnrealBloomPass.h"+d,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);const g=new jn(a,l,{type:bi});g.texture.name="UnrealBloomPass.v"+d,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),a=Math.round(a/2),l=Math.round(l/2)}const c=PM;this.highPassUniforms=jr.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pn({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];const u=[3,5,7,9,11];a=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(u[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new St(1/a,1/l),a=Math.round(a/2),l=Math.round(l/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const m=fd;this.copyUniforms=jr.clone(m.uniforms),this.blendMaterial=new Pn({uniforms:this.copyUniforms,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,blending:_l,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new se,this.oldClearAlpha=1,this.basic=new Bt,this.fsQuad=new dd(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),o=Math.round(e/2);this.renderTargetBright.setSize(i,o);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,o),this.renderTargetsVertical[a].setSize(i,o),this.separableBlurMaterials[a].uniforms.invSize.value=new St(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2)}render(t,e,i,o,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const l=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let c=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[u].uniforms.direction.value=js.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[u]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=js.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[u]),t.clear(),this.fsQuad.render(t),c=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=l}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Pn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new St(.5,.5)},direction:{value:new St(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Pn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}js.BlurDirectionX=new St(1,0);js.BlurDirectionY=new St(0,1);const ac=2.42,lc=2.92,nf=4.6,sf=1.15,Oc=22,RM=3200;(()=>{const s=new Uint8Array([92,78,70,255,168,150,132,255,226,214,196,255,255,255,255,255]),t=new Ac(s,4,1);return t.minFilter=un,t.magFilter=un,t.needsUpdate=!0,t.colorSpace=je,t})();function of(s,t){return vp(s,Math.max(0,Math.min(1,t)))}function Ae(s,t){const e=s.length/1e3,i=t/e,o=Math.max(0,Math.min(1,i)),a=of(s,o),l=of(s,Math.min(1,o+.004)),c=l.x-a.x,u=l.z-a.z||.001,f=Math.hypot(c,u)||1,m=c/f,d=u/f;let _=a.x,g=a.z;return i<0?(_+=m*t,g+=d*t):i>1&&(_+=m*(t-e),g+=d*(t-e)),{x:_,y:a.y,z:g,tx:m,tz:d,rx:-d,rz:m}}function qt(s,t,e=0){return new k(s.x+s.rx*t,s.y+e,s.z+s.rz*t)}function Oi(s,t,e,i,o,a=0){const l=s.length/1e3,c=-42,u=l+Oc,f=Math.ceil((u-c)/1),m=[],d=[],_=[];for(let S=0;S<=f;S++){const x=c+(u-c)*S/f,v=Ae(s,x),T=qt(v,t,i),b=qt(v,e,i);if(m.push(T.x,T.y,T.z,b.x,b.y,b.z),a>0?d.push(t/a,x/a,e/a,x/a):d.push(0,x/8,1,x/8),S<f){const w=S*2;_.push(w,w+1,w+2,w+1,w+3,w+2)}}const g=new He;g.setAttribute("position",new de(m,3)),g.setAttribute("uv",new de(d,2)),g.setIndex(_),g.computeVertexNormals();const M=new O(g,o);return M.receiveShadow=!0,M}function bo(s,t,e={}){return new Cn({color:s,map:t,roughness:.86,metalness:.04,side:ye,...e})}function rf(s,t){const e=s.length/1e3,i=-42,o=e+Oc,a=Math.ceil((o-i)/.9),l=[],c=[],u=[],f=t*(ac-.08),m=t*lc,d=s.kerb==="laterite";for(let g=0;g<=a;g++){const M=i+(o-i)*g/a,S=Ae(s,M),x=qt(S,f,.05),v=qt(S,m,.05),T=qt(S,f,.22),b=qt(S,m,.22);l.push(x.x,x.y,x.z,v.x,v.y,v.z,T.x,T.y,T.z,b.x,b.y,b.z);const B=Math.floor(M/1.15)%2===0?[.82,.22,.18]:d?[.78,.42,.28]:[.96,.94,.9];for(let U=0;U<4;U++)c.push(B[0],B[1],B[2]);if(g<a){const U=g*4,N=U+4;u.push(U+2,N+2,U+3,U+3,N+2,N+3),u.push(U,U+2,N,N,U+2,N+2),u.push(U+1,N+1,U+3,U+3,N+1,N+3)}}const _=new He;return _.setAttribute("position",new de(l,3)),_.setAttribute("color",new de(c,3)),_.setIndex(u),_.computeVertexNormals(),new O(_,new Cn({vertexColors:!0,roughness:.62,side:ye}))}function af(s,t){const e=s.length/1e3,i=[];for(let l=-42;l<e+Oc;l+=6)for(let c=0;c<4;c++)i.push({meters:l+c*.55});const o=new $x(new _t(.12,.02,.5),new Bt({color:16250090}),i.length),a=new $e;return i.forEach((l,c)=>{const u=Ae(s,l.meters);a.position.copy(qt(u,t,.12)),a.rotation.set(0,Math.atan2(u.tx,u.tz),0),a.updateMatrix(),o.setMatrixAt(c,a.matrix)}),o.instanceMatrix.needsUpdate=!0,o}function LM(s){const t=document.createElement("canvas");t.width=1024,t.height=512;const e=t.getContext("2d");if(e){const o=e.createLinearGradient(0,0,0,512);if(o.addColorStop(0,s.id==="baga"?s.sky[0]:"#ef6a32"),o.addColorStop(.38,s.id==="baga"?s.sky[1]:"#f4a24e"),o.addColorStop(.62,s.id==="baga"?s.sky[2]:"#f8d48a"),o.addColorStop(1,s.id==="baga"?"#2a1838":"#7eb8cc"),e.fillStyle=o,e.fillRect(0,0,1024,512),s.id!=="baga"){const a=e.createRadialGradient(740,250,8,740,250,120);a.addColorStop(0,"rgba(255, 248, 214, 1)"),a.addColorStop(.22,"rgba(255, 196, 90, 0.95)"),a.addColorStop(1,"rgba(255, 150, 60, 0)"),e.fillStyle=a,e.fillRect(600,120,280,260),e.fillStyle="rgba(255,255,255,0.78)";const l=(c,u,f)=>{e.beginPath(),e.ellipse(c,u,70*f,22*f,0,0,Math.PI*2),e.ellipse(c+36*f,u+6,42*f,16*f,0,0,Math.PI*2),e.ellipse(c-34*f,u+8,38*f,14*f,0,0,Math.PI*2),e.fill()};l(160,150,1.1),l(430,120,.9),l(860,170,1),l(620,190,.7),e.fillStyle="rgba(78, 92, 108, 0.72)",e.beginPath(),e.moveTo(0,318),e.lineTo(90,268),e.lineTo(180,300),e.lineTo(280,248),e.lineTo(390,292),e.lineTo(520,236),e.lineTo(640,286),e.lineTo(760,250),e.lineTo(900,300),e.lineTo(1024,270),e.lineTo(1024,512),e.lineTo(0,512),e.fill(),e.fillStyle="rgba(46, 78, 92, 0.55)",e.fillRect(0,340,1024,40)}s.id==="baga"&&(e.fillStyle="rgba(255, 120, 180, 0.18)",e.fillRect(0,280,1024,80))}const i=new ra(t);return i.colorSpace=je,new O(new Vt(420,20,12),new Bt({map:i,side:gn,fog:!1}))}const lf={beach:[15783842,15189130,16183268],market:[15188602,14256490,15983300,8298680],strip:[2892856,3811912,1909808],fontainhas:[15774761,2777814,14042418,16249834,15239482],ghat:[7175522,9075298]};class IM{constructor(t,e,i,o,a=null){Qt(this,"renderer");Qt(this,"scene",new $f);Qt(this,"camera",new Un(56,1,.1,720));Qt(this,"scooter");Qt(this,"circuit");Qt(this,"obstacles",new Map);Qt(this,"palms",[]);Qt(this,"water",null);Qt(this,"falls",null);Qt(this,"canvas");Qt(this,"lastLane",0);Qt(this,"scenery",[]);Qt(this,"shake",0);Qt(this,"horizon",new ve);Qt(this,"sparks",[]);Qt(this,"painted");Qt(this,"sun",new cd(16769200,2.1));Qt(this,"composer",null);Qt(this,"bloom",null);Qt(this,"motes",null);Qt(this,"petals",null);Qt(this,"spray",null);Qt(this,"bursts",[]);Qt(this,"wasAir",!1);Qt(this,"landBounce",0);Qt(this,"lastPlace",8);Qt(this,"skyDome",null);Qt(this,"finishGantry",null);Qt(this,"groundShadow",null);Qt(this,"draftRing",null);Qt(this,"confetti",null);Qt(this,"celebrate",0);this.canvas=t,this.circuit=e,this.painted=a,this.renderer=new Jf({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Mf,this.renderer.outputColorSpace=je,this.renderer.toneMapping=Sf,this.renderer.toneMappingExposure=1.05,this.scooter=rc(e.rto.replace("-"," "),i,o),this.build(),this.setupBloom(),this.resize()}build(){var m,d,_,g,M;const t=this.circuit;this.scene.fog=new Ec(t.id==="baga"?3810376:15251592,.0042),this.scene.background=new se(t.id==="baga"?2758712:15769696),this.scene.add(this.painted?this.paintedSky():LM(t)),this.scene.add(new ld(16769732,6965816,.85)),this.sun.color.set(t.id==="baga"?16763040:16765600),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.camera.near=2,this.sun.shadow.camera.far=80,this.sun.shadow.camera.left=-28,this.sun.shadow.camera.right=28,this.sun.shadow.camera.top=28,this.sun.shadow.camera.bottom=-28,this.sun.shadow.bias=-8e-4,this.scene.add(this.sun),this.scene.add(this.sun.target);const e=((m=this.painted)==null?void 0:m.laterite)||(t.id==="valpoi"?Xu():t.id==="morjim"?Wu():qu(t.ground,"#00000022")),i=new O(new we(900,900),bo(16777215,e));if(i.rotation.x=-Math.PI/2,i.position.y=t.id==="valpoi"?-10:-.08,i.receiveShadow=!0,this.scene.add(i),this.scene.add(Oi(t,-42,42,-.22,bo(16777215,((d=this.painted)==null?void 0:d.foliage)||e))),t.sea||t.id==="panjim"||t.id==="morjim"){this.water=((_=this.painted)==null?void 0:_.ocean)||null;const S=new Bt({map:this.water||void 0,color:16777215,side:ye}),x=t.id==="panjim"?-48:-78,v=t.id==="panjim"?-13.2:-5.6;this.scene.add(Oi(t,x,v,.02,S,7)),this.scene.add(Oi(t,v-.45,v-.05,.05,new Bt({color:16250090,side:ye})))}const o=(g=this.painted)==null?void 0:g.asphalt,a=Oi(t,-ac,ac,.08,bo(16777215,o,{roughness:.72,metalness:.08}));this.scene.add(a),this.scene.add(af(t,-1.15)),this.scene.add(af(t,1.15)),this.scene.add(rf(t,-1)),this.scene.add(rf(t,1));const l=((M=this.painted)==null?void 0:M.laterite)||(t.id==="morjim"?Wu():t.id==="valpoi"?Xu():qu("#d9d0c2","#c8bba8"));if(this.scene.add(Oi(t,-nf,-lc,.16,bo(16777215,l))),this.scene.add(Oi(t,lc,nf,.16,bo(16777215,l))),!this.painted&&(t.id==="morjim"||t.id==="panjim")){const S=Ae(t,86),x=qt(S,6,30),v=new O(new Vt(9,16,12),new Bt({color:16765562,transparent:!0,opacity:.28,fog:!1,depthWrite:!1})),T=new O(new Vt(5.4,18,14),new Bt({color:16774084,fog:!1}));v.position.copy(x),T.position.copy(x),this.scene.add(v,T)}this.painted||this.hills(),this.painted||this.buildHorizon(),this.buildSparks(),this.buildMotes(),this.buildPetals(),this.buildSpray(),this.buildBursts(),this.dress(),this.setPieces(),this.scooter.traverse(S=>{S instanceof O&&(S.castShadow=!1)}),this.scene.add(this.scooter),this.draftRing=new O(new _n(.7,.035,8,20),new Bt({color:16769162,transparent:!0,opacity:.85})),this.draftRing.rotation.x=Math.PI/2,this.draftRing.visible=!1,this.scene.add(this.draftRing);const c=80,u=new Float32Array(c*3),f=new He;f.setAttribute("position",new wn(u,3)),this.confetti=new Nr(f,new Ao({color:16769162,size:.16,transparent:!0,opacity:.95})),this.confetti.visible=!1,this.scene.add(this.confetti)}hills(){const t=this.circuit,e=t.id==="valpoi"?2776116:t.id==="baga"?2760760:8362660;for(let i=0;i<10;i++){const o=new O(new Vt(22+i%3*8,12,8),new yi({color:e})),a=Ae(t,30+i*48),l=i%2===0?-1:1;if(o.position.copy(qt(a,l*(t.id==="valpoi"?42:78),t.id==="valpoi"?10:1.5)),o.scale.set(1.3,t.id==="valpoi"?.85:.32,1.1),this.scene.add(o),t.id==="valpoi"){const c=new O(new Vt(14,8,6),new yi({color:4027200}));c.position.copy(qt(a,l*28,6)),c.scale.set(1.6,.55,1),this.scene.add(c)}}}dress(){const t=this.circuit,e=lf[t.houses]||lf.beach,i=t.length/1e3;let o=0;for(let d=16;d<i-6;d+=t.id==="valpoi"?16:14){const _=Ae(t,d),g=o%2===0?-1:1;if(t.id==="valpoi"){const M=$y();M.scale.setScalar(1.15+o%3*.12),M.position.copy(qt(_,g*16.5)),this.scene.add(M)}else if(t.palms||t.id==="morjim"){const M=Jy();M.scale.setScalar(1.45);const S=t.sea?o%3===0?1:-1:g;if(M.position.copy(qt(_,S*(t.sea?6.6:6.1))),M.traverse(x=>{x instanceof O&&(x.castShadow=!0)}),this.scene.add(M),this.palms.push(M),this.scenery.push({node:M,z:d}),o%2===0){const x=cM();x.position.copy(qt(_,S*5.4)),this.scene.add(x),this.scenery.push({node:x,z:d})}}if(t.houses!=="ghat"){const M=[16773596,16769234,15200511,16775406,16771272][o%5],S=tM(this.painted?M:e[o%e.length],t.houses==="fontainhas",t.houses==="fontainhas"?"#3d4f9a":t.houses==="strip"?"#1a1a1a":"#2f6b45");o+=1;const x=t.sea?1:g,v=t.id==="panjim"&&x<0?-9.6:x*(t.id==="panjim"?9.2:10.2),T=qt(_,t.id==="panjim"?v:x*10.2);S.position.copy(T),S.lookAt(_.x,T.y,_.z),S.traverse(b=>{b instanceof O&&(b.castShadow=!0,b.receiveShadow=!0)}),this.scene.add(S),this.scenery.push({node:S,z:d})}else o+=1}const a=[["goashirts.com","GOA, LIKE NOWHERE ELSE"],["PAACH MINTAN PAVLO","goashirts"],["Cafe Tato","PANJIM"],["Healthkey Lab","GOA"],["Crown Medical","GOA"],["PATRAO","goashirts"]];for(let d=22;d<i-10;d+=22){const _=Ae(t,d),g=lM();g.position.copy(qt(_,0,0)),g.rotation.y=Math.atan2(_.tx,_.tz)+Math.PI,this.scene.add(g),this.scenery.push({node:g,z:d})}a.forEach((d,_)=>{const g=36+_*Math.max(48,i/7),M=Ae(t,g),S=Ku(d),x=_%2===0?1:-1,v=t.sea?1:x,T=qt(M,v*4.6);S.position.copy(T),S.rotation.y=Math.atan2(M.tx,M.tz)+Math.PI,S.rotateY(v*(Math.PI/15)),this.scene.add(S),this.scenery.push({node:S,z:g})});for(let d=28;d<i-40;d+=520){const _=Ae(t,d),g=a[Math.floor(d/520)%a.length],M=eM(g);M.position.copy(qt(_,0,0)),M.rotation.y=Math.atan2(_.tx,_.tz)+Math.PI,this.scene.add(M),this.scenery.push({node:M,z:d})}(t.id==="panjim"?["← FONTAINHAS","PANJIM 14 KM ↑","SUSEGAD ZONE"]:t.id==="morjim"?["← MORJIM BEACH","ASHWEM 2 KM ↑","PAACH MINTAN PAVLO"]:[`← ${t.id.toUpperCase()}`,"GOA GRAND PRIX","SUSEGAD ZONE"]).forEach((d,_)=>{const g=64+_*180,M=Ae(t,g),S=sM(d),x=qt(M,t.sea?5.1:-5.1);S.position.copy(x),S.rotation.y=Math.atan2(M.tx,M.tz)+Math.PI,this.scene.add(S),this.scenery.push({node:S,z:g})});for(let d=90;d<i-30;d+=210){const _=Ae(t,d),g=d%420<210?nM():iM(),M=t.sea||d%420<210?1:-1,S=qt(_,M*8.4);g.position.copy(S),g.rotation.y=Math.atan2(_.tx,_.tz)+Math.PI,this.scene.add(g),this.scenery.push({node:g,z:d})}t.signs.forEach((d,_)=>{const g=Ae(t,50+_*70),M=new O(new we(2.5,.62),new Bt({map:Hy(d),side:ye})),S=qt(g,-5.4,1.7);M.position.copy(S),M.lookAt(g.x,S.y,g.z),this.scene.add(M)}),t.id==="morjim"&&this.beachShacks(),t.id==="mapusa"&&this.mapusaMarket(),t.id==="panjim"&&this.panjimLandmarks(),t.id==="valpoi"&&this.valpoiFalls(),t.id==="baga"&&this.bagaNeon();for(const d of[36,t.length/2e3,t.length/1e3-8]){const _=Ae(t,d),g=Ju(d<40?"CHECKPOINT":d>t.length/1e3-20?"FINISH":"PITSTOP","goashirts");g.position.copy(qt(_,0,0)),g.rotation.y=Math.atan2(_.tx,_.tz)+Math.PI,this.scene.add(g);const M=rM();M.position.copy(qt(_,7.6,0)),M.rotation.y=Math.atan2(_.tx,_.tz),this.scene.add(M)}const c=i+10,u=Ae(t,Math.min(i-1,c)),f=Ju("FINISH — GOA GRAND PRIX","goashirts"),m=qt(u,0,0);m.x+=u.tx*12,m.z+=u.tz*12,f.position.copy(m),f.rotation.y=Math.atan2(u.tx,u.tz)+Math.PI,this.scene.add(f),this.finishGantry=f}beachShacks(){const t=this.circuit.length/1e3,e=["FISH THALI","CHILLED BEER","MORJIM SHACK","SUSEGAD"];for(let i=24;i<t;i+=36){const o=Ae(this.circuit,i),a=hM(e[Math.floor(i/36)%e.length]);a.position.copy(qt(o,this.circuit.sea?-6.3:8.2)),a.scale.setScalar(1.15),a.rotation.y=Math.atan2(o.tx,o.tz)+Math.PI,this.scene.add(a),this.scenery.push({node:a,z:i})}}mapusaMarket(){const t=[13777711,14726179,3111482,3104666];for(let u=0;u<10;u++){const f=Ae(this.circuit,30+u*28),m=new ve,d=new O(new _t(2.6,.08,2.2),new yi({color:t[u%t.length]}));d.position.y=2.1;const _=new O(new _t(2.6,.5,.08),new yi({color:t[(u+1)%t.length]}));_.position.set(0,1.85,1.05),m.add(d,_),m.position.copy(qt(f,u%2===0?7.4:-7.4)),this.scene.add(m)}const e=Ae(this.circuit,this.circuit.length/1e3*.72),i=new ve,o=new yi({color:16250094}),a=new O(new _t(.45,3.6,.45),o);a.position.set(-1.6,1.8,0);const l=a.clone();l.position.x=1.6;const c=new O(new _n(1.6,.22,8,16,Math.PI),o);c.position.y=3.5,i.add(a,l,c),i.position.copy(qt(e,10)),this.scene.add(i)}panjimLandmarks(){var x,v;const t=Ae(this.circuit,96);this.water=this.water||((x=this.painted)==null?void 0:x.ocean)||null;const e=Oi(this.circuit,-48,-13.2,.02,new Bt({map:((v=this.painted)==null?void 0:v.ocean)||this.water||void 0,color:16777215,side:ye}),7);this.scene.add(Oi(this.circuit,-13.5,-12.9,.07,new Bt({color:16250090,side:ye}))),this.scene.add(e);const i=new yi({color:16052714});for(let T=18;T<this.circuit.length/1e3-8;T+=3.2){const b=Ae(this.circuit,T),w=new O(new _t(.12,.95,.12),i);if(w.position.copy(qt(b,-12.7,.62)),this.scene.add(w),Math.round(T)%10<4){const B=new O(new _t(.08,.08,3.1),i);B.position.copy(qt(b,-12.7,1.05)),B.rotation.y=Math.atan2(b.tx,b.tz),this.scene.add(B)}}const o=qt(Ae(this.circuit,90),16,0),a=new ve,l=new yi({color:16250094}),c=new O(new _t(6.2,5.2,8),l);c.position.y=2.6;const u=new O(new _t(2,9.4,2),l);u.position.set(0,4.7,3.1);const f=new O(new Vt(1.15,10,8),l);f.position.set(0,9.6,3.1);const m=new O(new _t(.12,1.1,.12),l);m.position.set(0,10.7,3.1);const d=new O(new _t(.7,.12,.12),l);d.position.set(0,10.85,3.1),a.add(c,u,f,m,d),a.position.copy(o),this.scene.add(a);const _=new ve,g=new Bt({color:16251903,fog:!1}),M=new O(new _t(42,.7,3.2),g);M.position.y=7.2;const S=new O(new _t(1.1,18,1.2),g);S.position.y=12,_.add(M,S);for(const T of[-1,1])for(let b=1;b<=4;b++){const w=new O(new _t(.06,.06,8+b*1.4),g);w.position.set(T*(3+b*3.2),12.4-b*1.1,0),w.rotation.z=T*(.72-b*.08),_.add(w)}_.scale.setScalar(.72),_.position.copy(qt(t,-11,3.4)),_.rotation.y=Math.atan2(t.tx,t.tz)+Math.PI/2,this.scene.add(_)}buildHorizon(){const t=this.circuit,e=t.id==="baga"?3811400:t.id==="valpoi"?3107388:7177364;for(let i=0;i<7;i++){const o=new O(new Vt(16+i%3*5,10,8),new Bt({color:e,fog:!1}));o.scale.set(1.6,.42,.7),o.position.set(-48+i*16,4.5,118),this.horizon.add(o)}if(t.id!=="baga"){const i=new O(new Vt(7.5,16,12),new Bt({color:16773570,fog:!1}));i.position.set(28,22,130);const o=new O(new Vt(13,12,10),new Bt({color:16761962,transparent:!0,opacity:.28,fog:!1,depthWrite:!1}));o.position.copy(i.position),this.horizon.add(o,i);for(const[a,l,c,u]of[[-30,18,120,1.2],[8,24,126,1],[46,16,118,.9]]){const f=new ve;for(const[m,d,_]of[[0,0,1],[4,.4,.7],[-3.6,.2,.65]]){const g=new O(new Vt(4.2*_,8,6),new Bt({color:16774890,fog:!1}));g.scale.set(1.5,.55,.8),g.position.set(m,d,0),f.add(g)}f.position.set(a,l,c),f.scale.setScalar(u),this.horizon.add(f)}}if(t.id==="panjim"||t.id==="morjim"){const i=new O(new we(90,16),new Bt({color:t.id==="panjim"?3065024:4114644,fog:!1}));i.rotation.x=-Math.PI/2,i.position.set(0,.4,108),this.horizon.add(i)}if(t.id==="panjim"){const i=new ve,o=new Bt({color:12891290,fog:!1}),a=new O(new _t(16,4.2,3),o);a.position.y=2.1;const l=new O(new Le(1.6,1.8,7,8),o);l.position.set(-5,3.5,0),i.add(a,l),i.position.set(-22,1.2,112),this.horizon.add(i)}this.scene.add(this.horizon)}paintedSky(){const t=this.painted.sky.image,e=document.createElement("canvas");e.width=Math.max(2,t.width*2),e.height=Math.max(2,t.height);const i=e.getContext("2d");i&&(i.drawImage(t,0,0),i.save(),i.translate(e.width,0),i.scale(-1,1),i.drawImage(t,0,0),i.restore());const o=new ra(e);o.colorSpace=je,o.wrapS=Kn,o.wrapT=ri,o.anisotropy=4;const a=new Vt(380,48,24),l=a.getAttribute("position"),c=a.getAttribute("uv");for(let f=0;f<l.count;f++){const m=l.getY(f)/380,d=m>=0?.27+Math.min(1,m/.62)*.73:.27+m*.22;c.setY(f,d)}c.needsUpdate=!0;const u=new O(a,new Bt({map:o,side:gn,fog:!1,depthWrite:!1,toneMapped:!1}));return u.rotation.y=Math.PI,this.skyDome=u,u}setupBloom(){try{const t=new AM(this.renderer);t.addPass(new CM(this.scene,this.camera));const e=new js(new St(window.innerWidth,window.innerHeight),.26,.38,.9);t.addPass(e),this.composer=t,this.bloom=e}catch{this.composer=null,this.bloom=null}}buildMotes(){const e=new Float32Array(240);for(let o=0;o<80;o++)e[o*3]=(Math.random()-.5)*16,e[o*3+1]=.4+Math.random()*4,e[o*3+2]=Math.random()*28;const i=new He;i.setAttribute("position",new wn(e,3)),this.motes=new Nr(i,new Ao({color:16765562,size:.08,transparent:!0,opacity:.7,depthWrite:!1})),this.scene.add(this.motes)}buildPetals(){const e=new Float32Array(144);for(let o=0;o<48;o++)e[o*3]=(Math.random()-.5)*14,e[o*3+1]=.6+Math.random()*4.2,e[o*3+2]=Math.random()*26;const i=new He;i.setAttribute("position",new wn(e,3)),this.petals=new Nr(i,new Ao({color:16732058,size:.14,transparent:!0,opacity:.85,depthWrite:!1})),this.scene.add(this.petals)}buildSpray(){const e=new Float32Array(108);for(let o=0;o<36;o++)e[o*3]=-6.2-Math.random()*3.4,e[o*3+1]=.15+Math.random()*1.1,e[o*3+2]=Math.random()*24;const i=new He;i.setAttribute("position",new wn(e,3)),this.spray=new Nr(i,new Ao({color:16055295,size:.12,transparent:!0,opacity:.7,depthWrite:!1})),this.spray.visible=this.circuit.sea===!0||this.circuit.id==="panjim"||this.circuit.id==="morjim",this.scene.add(this.spray)}buildBursts(){for(let t=0;t<10;t++){const e=new O(new Vt(.16,8,6),new Bt({color:16769162,transparent:!0,opacity:.9}));e.visible=!1,this.bursts.push({mesh:e,life:0}),this.scene.add(e)}}burst(t){const e=t==="boost"?8057087:16769162;let i=this.bursts.find(o=>o.life<=0)||this.bursts[0];i.life=1,i.mesh.visible=!0,i.mesh.position.copy(this.scooter.position),i.mesh.position.y+=.8,i.mesh.material.color.set(e),i.mesh.scale.setScalar(.4)}setPieces(){var B,U;const t=this.circuit,e=(B=this.painted)==null?void 0:B.laterite,i=(U=this.painted)==null?void 0:U.foliage,o=new Cn({map:e,color:16777215,roughness:.9}),a=new Cn({map:i,color:16777215,roughness:.84,side:ye}),l=t.length/1e3,c=Math.min(240,l*.18),u=Ae(t,c),f=new ve,m=new O(new _t(2.4,7.2,8.4),o);m.position.set(-5.1,3.6,0);const d=m.clone();d.position.x=5.1;const _=new O(new _t(12.6,1.6,8.6),o);_.position.y=6.6;const g=new O(new _n(3.3,.55,8,18,Math.PI),o);g.position.y=5.5,g.position.z=3.6;const M=new O(new we(8.4,1.4),a);M.position.set(0,5.7,4.1);const S=g.clone();S.position.z=-3.6,f.add(m,d,_,g,S,M);for(const N of[-3.4,3.4]){const F=new O(new Vt(.16,8,6),new Cn({color:16769440,emissive:16756736,emissiveIntensity:1.6}));F.position.set(N,4.6,1.4),f.add(F)}f.traverse(N=>{N instanceof O&&(N.castShadow=!0,N.receiveShadow=!0)}),f.position.copy(qt(u,0,0)),f.rotation.y=Math.atan2(u.tx,u.tz),this.scene.add(f);const x=l*.38;for(let N=x;N<x+160;N+=18){const F=Ae(t,N);for(const P of[-1,1]){const A=new O(new _t(1.1,1.3,4.2),a);A.position.copy(qt(F,P*5.5,.7)),A.rotation.y=Math.atan2(F.tx,F.tz),A.castShadow=!0,this.scene.add(A);const I=new O(new Vt(.12,8,6),new Cn({color:16773570,emissive:16761962,emissiveIntensity:1.4}));I.position.copy(qt(F,P*5.2,3.3)),this.scene.add(I)}}const v=l*.62,T=Ae(t,v),b=new ve,w=new O(new _t(8.2,.28,28),new Cn({color:14278114,roughness:.55}));w.position.y=-.05,b.add(w);for(const N of[-8,8])for(const F of[-1,1]){const P=new O(new _t(.42,12,.42),new Cn({color:16054267,emissive:8964351,emissiveIntensity:.55}));P.position.set(F*3.7,6,N),b.add(P);const A=new O(new _t(.05,.05,9),new Bt({color:16251903}));A.position.set(F*2.4,7.4,N),A.rotation.z=F*.62,b.add(A)}for(const N of[-1,1]){const F=new O(new _t(.12,.7,28),new Cn({color:16250090,roughness:.4}));F.position.set(N*3.9,.4,0),b.add(F)}b.position.copy(qt(T,0,0)),b.rotation.y=Math.atan2(T.tx,T.tz),this.scene.add(b);for(let N=40;N<l;N+=36){const F=Ae(t,N),P=new O(new _t(6,5+N%3,10),o),A=t.sea||t.id==="panjim"||N%72<36?1:-1;P.position.copy(qt(F,A*16,1.6)),P.rotation.y=Math.atan2(F.tx,F.tz),P.castShadow=!0,P.receiveShadow=!0,this.scene.add(P);const I=new O(new we(7,3.2),a);I.position.copy(qt(F,A*13.2,4.4)),I.lookAt(F.x,I.position.y,F.z),this.scene.add(I)}}buildSparks(){const t=new Bt({color:16765562,transparent:!0,opacity:.9}),e=new Bt({color:15258288,transparent:!0,opacity:.45});for(let i=0;i<16;i++){const o=new O(new Vt(i%3===0?.028:.016,5,4),i%3===0?e:t);o.visible=!1,this.sparks.push(o),this.scene.add(o)}}valpoiFalls(){const t=new yi({color:6122066}),e=new yi({color:3107384});this.falls=Wy();for(let i=0;i<7;i++){const o=Ae(this.circuit,18+i*48),a=i%2===0?-1:1,l=new ve;for(let d=0;d<5;d++){const _=new O(new la(1.7+d%3*.3,0),d%2?t:e);_.position.set((d-2)*1.05,1.2+d%3*2.1,0),_.scale.set(1.1,1.35,.8),_.rotation.set(d*.4,d*.7,d*.2),l.add(_)}const c=new O(new Vt(2.6,8,6),e);c.scale.set(1.4,.38,.75),c.position.y=9.2,l.add(c),l.position.copy(qt(o,a*12.4,0)),l.lookAt(o.x,l.position.y,o.z);const u=new O(new we(3.6,11.2),new Bt({map:this.falls,color:16777215,transparent:!0,opacity:.96,side:ye}));u.position.copy(qt(o,a*9.1,5.6)),u.lookAt(o.x,u.position.y,o.z);const f=new O(new we(1.3,10.8),new Bt({color:12183540,transparent:!0,opacity:.85,side:ye}));f.position.copy(qt(o,a*8.95,5.4)),f.lookAt(o.x,f.position.y,o.z);const m=new O(new aa(2.2,14),new Bt({color:8308958}));m.rotation.x=-Math.PI/2,m.position.copy(qt(o,a*8.6,.14)),this.scene.add(l,u,f,m)}}bagaNeon(){const t=["PITSTOP","BAGA","TITOS"];for(let i=0;i<8;i++){const o=Ae(this.circuit,22+i*36),a=new O(new _t(2.6,.45,.16),new Cn({color:i%2?16732120:5231359,emissive:i%2?16732120:5231359,emissiveIntensity:1.6}));if(a.position.copy(qt(o,i%2===0?8.2:-8.2,3.1)),a.lookAt(o.x,a.position.y,o.z),this.scene.add(a),i<t.length){const l=Ku([t[i],"OPEN LATE"]);l.position.copy(qt(o,-7.4)),l.lookAt(o.x,1.2,o.z),this.scene.add(l)}}const e=this.circuit.length/1e3;for(let i=12;i<e;i+=4.5){const o=Ae(this.circuit,i),a=Math.sin(i/4.5*.7)*.18;for(const l of[-1,1]){const c=new O(new Vt(.11,8,6),new Bt({color:16769440}));c.position.copy(qt(o,l*5.5,3.35+a)),this.scene.add(c)}}}sync(t,e,i,o,a=0,l=0,c={}){const u=Ae(this.circuit,t/1e3),f=e/1e3*sf,m=i/RM;this.horizon.position.copy(qt(u,0,0)),this.horizon.rotation.y=Math.atan2(u.tx,u.tz),this.skyDome&&this.skyDome.position.copy(qt(u,0,0));const d=m>.02;this.wasAir&&!d&&(this.landBounce=.16),this.wasAir=d,this.landBounce*=.82,this.scooter.position.copy(qt(u,f,.04+m+this.landBounce)),this.groundShadow&&(this.groundShadow.visible=!1),this.draftRing&&(this.draftRing.visible=!!c.drafting,this.draftRing.position.copy(qt(u,f,.7)),this.draftRing.position.x+=u.tx*2.4,this.draftRing.position.z+=u.tz*2.4),this.scooter.visible=!(c.invuln&&c.invuln%6<3),this.sun.position.copy(qt(u,-14,26)),this.sun.target.position.copy(qt(u,0,0)),this.sun.target.updateMatrixWorld(),this.motes&&(this.motes.position.copy(qt(u,0,0)),this.motes.rotation.y=Math.atan2(u.tx,u.tz)),this.petals&&(this.petals.position.copy(qt(u,0,0)),this.petals.rotation.y=Math.atan2(u.tx,u.tz)),this.spray&&(this.spray.position.copy(qt(u,0,0)),this.spray.rotation.y=Math.atan2(u.tx,u.tz));for(const Z of this.bursts)Z.life<=0||(Z.life-=.045,Z.mesh.scale.setScalar(.4+(1-Math.max(0,Z.life))*2.4),Z.mesh.material.opacity=Math.max(0,Z.life),Z.life<=0&&(Z.mesh.visible=!1));const _=this.scooter.userData.scarf;_&&(_.rotation.x=Math.sin(performance.now()*.012)*.35-Math.min(.5,a*6e-4)),this.scooter.rotation.y=Math.atan2(u.tx,u.tz);const g=this.scooter.userData.rider,S=ys.clamp((e-this.lastLane)*.012,-.32,.32)+e/1e3*.1;this.scooter.rotation.z=ys.lerp(this.scooter.rotation.z,S,.38),g.rotation.z=ys.lerp(g.rotation.z,S*.55,.32);const x=l>40||m>.08?-.16:0;this.scooter.rotation.x=ys.lerp(this.scooter.rotation.x,x,.2),g.rotation.x=ys.lerp(g.rotation.x,c.tuck?.42:0,.25),this.lastLane=e;const v=this.camera.aspect<.8,T=qt(u,f*.18,(v?2.35:2.5)+m*.04);T.x-=u.tx*(v?5.9:5.5),T.z-=u.tz*(v?5.9:5.5),this.camera.position.lengthSq()<.01?this.camera.position.copy(T):this.camera.position.lerp(T,.32);const b=qt(u,f*.1,1.12+m*.02);b.x+=u.tx*11,b.z+=u.tz*11,this.camera.lookAt(b);const w=Ae(this.circuit,t/1e3+16),B=Math.atan2(w.tx,w.tz)-Math.atan2(u.tx,u.tz),U=Math.atan2(Math.sin(B),Math.cos(B));this.camera.rotateZ(ys.clamp(-U*.45,-.08,.08));const N=v?60:54,F=Math.min(1,Math.max(0,(a-430)/200))+(l>0?.35:0);this.camera.fov=N+F*8,this.camera.updateProjectionMatrix(),l>70&&(this.shake=.08),this.shake>.002&&(this.camera.position.x+=(Math.random()-.5)*this.shake,this.camera.position.y+=(Math.random()-.5)*this.shake*.6,this.shake*=.82);const P=this.scooter.userData.flame;if(P){const Z=l>0||a>540||!!c.patrao;for(const nt of P)nt.visible=Z,nt.scale.setScalar(l>0?1.35:1)}const A=l>0||a>575;this.sparks.forEach((Z,nt)=>{if(Z.visible=A,!A)return;const tt=.85+nt%6*.22,ct=(nt%5-2)*.07;Z.position.copy(qt(u,f+ct,.06+nt%3*.03)),Z.position.x-=u.tx*tt,Z.position.z-=u.tz*tt});const I=this.scooter.userData.spin;if(I)for(const Z of I)Z.rotation.x+=.25+a*4e-4;const q=t/1e3;for(const Z of this.scenery)Z.node.visible=Z.z>q-28&&Z.z<q+92;const K=new Set;for(const Z of o){if(Z.z<t-8e3||Z.z>t+7e4)continue;K.add(Z.id);let nt=this.obstacles.get(Z.id);nt||(nt=Yy(Z.kind,`${this.circuit.rto} ${Z.id}`,this.circuit.id),nt.traverse(vt=>{vt instanceof O&&(vt.castShadow=!0)}),this.obstacles.set(Z.id,nt),this.scene.add(nt));const tt=Ae(this.circuit,Z.z/1e3);nt.position.copy(qt(tt,Z.lane*sf,Z.kind==="pothole"?.02:.04)),nt.rotation.y=Math.atan2(tt.tx,tt.tz);const ct=Z.z+((Z.depth??2200)>>1);nt.visible=ct>t-400&&Z.z>t-2200;const X=nt.userData.spin;if(X)for(const vt of X)vt.rotation.x+=.18;const yt=nt.userData.beacon;yt&&(yt.visible=Math.floor(performance.now()/180)%2===0);const rt=nt.userData.orb;rt&&(rt.rotation.y+=.08),Z.kind==="boost"&&(nt.position.y+=Math.sin(performance.now()*.008)*.01)}for(const[Z,nt]of this.obstacles)K.has(Z)||(this.scene.remove(nt),this.obstacles.delete(Z))}resize(){var i,o;const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/Math.max(1,e),this.camera.fov=this.camera.aspect<.8?60:54,this.camera.updateProjectionMatrix(),(i=this.composer)==null||i.setSize(t,e),(o=this.bloom)==null||o.setSize(t,e)}screenState(){const t=this.renderer.domElement.clientWidth||window.innerWidth,e=this.renderer.domElement.clientHeight||window.innerHeight,i=this.scooter.position.clone().project(this.camera),o=this.scooter.position.clone();o.y+=1.7,o.project(this.camera);const a=this.scooter.position.clone();a.y-=.05,a.project(this.camera);const l=c=>({x:(c.x*.5+.5)*t,y:(-c.y*.5+.5)*e});return{body:l(i),helmet:l(o),feet:l(a),width:t,height:e}}render(t=0){var i,o;if(this.water&&(this.water.offset.x=t*8e-5%1,this.water.offset.y=t*5e-5%1),(i=this.painted)!=null&&i.ocean&&this.painted.ocean!==this.water&&(this.painted.ocean.offset.x=t*8e-5%1,this.painted.ocean.offset.y=t*5e-5%1),this.falls&&(this.falls.offset.y=t*35e-5%1),this.petals){const a=this.petals.geometry.getAttribute("position");for(let l=0;l<a.count;l++){let c=a.getY(l)-.012,u=a.getX(l)+Math.sin(t*.002+l)*.01;c<.2&&(c=4.4),a.setY(l,c),a.setX(l,u)}a.needsUpdate=!0}if((o=this.spray)!=null&&o.visible){const a=this.spray.geometry.getAttribute("position");for(let l=0;l<a.count;l++){let c=a.getY(l)+.01;c>1.4&&(c=.12),a.setY(l,c)}a.needsUpdate=!0}const e=Math.sin(t*.0014)*.05;for(const a of this.palms){const l=a.userData.crown;l&&(l.rotation.z=e)}if(this.celebrate>0&&this.confetti){this.confetti.visible=!0;const a=this.confetti.geometry.getAttribute("position");for(let l=0;l<a.count;l++)a.setXYZ(l,(Math.random()-.5)*6,1+Math.random()*3,(Math.random()-.5)*4);a.needsUpdate=!0,this.confetti.position.copy(this.scooter.position),this.celebrate-=.016}else this.confetti&&(this.confetti.visible=!1);this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}dispose(){var t;(t=this.composer)==null||t.dispose(),this.renderer.dispose(),this.obstacles.clear(),this.palms=[]}}class DM{constructor(){Qt(this,"ctx",null);Qt(this,"master",null);Qt(this,"engine",null);Qt(this,"engineGain",null);Qt(this,"engineFilter",null);Qt(this,"grooveTimer",0);Qt(this,"step",0);Qt(this,"muted",localStorage.getItem("ggp-mute")==="1");Qt(this,"unlocked",!1)}unlock(){var e;if(this.unlocked){(e=this.ctx)==null||e.resume();return}const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.22,this.master.connect(this.ctx.destination),this.engine=this.ctx.createOscillator(),this.engine.type="sawtooth",this.engine.frequency.value=72,this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=420,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=1e-4,this.engine.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.master),this.engine.start(),this.unlocked=!0,this.ctx.resume())}setMuted(t){this.muted=t,localStorage.setItem("ggp-mute",t?"1":"0"),this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.22,this.ctx.currentTime,.03)}tick(t,e,i){if(!this.ctx||!this.engine||!this.engineGain||!this.engineFilter)return;const o=this.ctx.currentTime,a=68+t*.72;if(this.engine.frequency.setTargetAtTime(a,o,.08),this.engineFilter.frequency.setTargetAtTime(280+t*4.2,o,.1),this.engineGain.gain.setTargetAtTime(e&&!this.muted?.045:1e-4,o,.08),!e||this.muted)return;this.grooveTimer+=i;const l=60/104;this.grooveTimer>=l&&(this.grooveTimer-=l,this.drum(this.step%4===0?92:180,this.step%2===0?.05:.028),this.step%4===2&&this.tone(392,.08,.025,"triangle"),this.step%8===6&&this.tone(523,.1,.02,"sine"),this.step+=1)}cue(t){!this.ctx||this.muted||(t==="lane"?this.noise(.08,900,.05):t==="jump"||t==="ramp"?this.noise(.16,500,.07):t==="boost"?(this.noise(.22,1400,.08),this.tone(660,.16,.05,"sawtooth")):t==="pickup"||t==="near"?(this.tone(784,.09,.05,"sine"),this.tone(1174,.12,.035,"triangle")):t==="bump"?this.tone(140,.12,.06,"square"):t==="cutmar"||t==="turbo"?(this.noise(.18,1200,.07),this.tone(520,.12,.05,"sawtooth")):t==="honk"?(this.tone(740,.09,.06,"square"),this.tone(980,.11,.05,"square")):t==="patrao"||t==="finish"||t==="sprint"?(this.tone(523,.12,.05,"triangle"),this.tone(784,.16,.045,"sine"),this.tone(1046,.2,.04,"triangle")):(t==="smash"||t==="clear"||t==="coin")&&(this.tone(880,.1,.05,"sine"),this.tone(1320,.12,.03,"triangle")))}tone(t,e,i,o){if(!this.ctx||!this.master)return;const a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type=o,a.frequency.value=t,l.gain.value=i,l.gain.exponentialRampToValueAtTime(1e-4,this.ctx.currentTime+e),a.connect(l),l.connect(this.master),a.start(),a.stop(this.ctx.currentTime+e)}drum(t,e){if(!this.ctx||!this.master)return;const i=this.ctx.createOscillator(),o=this.ctx.createGain();i.type="sine",i.frequency.value=t,i.frequency.exponentialRampToValueAtTime(48,this.ctx.currentTime+.12),o.gain.value=e,o.gain.exponentialRampToValueAtTime(1e-4,this.ctx.currentTime+.14),i.connect(o),o.connect(this.master),i.start(),i.stop(this.ctx.currentTime+.15)}noise(t,e,i){if(!this.ctx||!this.master)return;const o=Math.floor(this.ctx.sampleRate*t),a=this.ctx.createBuffer(1,o,this.ctx.sampleRate),l=a.getChannelData(0);for(let m=0;m<o;m++)l[m]=(Math.random()*2-1)*(1-m/o);const c=this.ctx.createBufferSource();c.buffer=a;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=e;const f=this.ctx.createGain();f.gain.value=i,c.connect(u),u.connect(f),f.connect(this.master),c.start()}}const UM=/(^|\.)github\.io$/.test(location.hostname)?"https://goashirts-paach-mintan-pavlo.onrender.com":"";function to(s,t={},e=8e3){const i=new AbortController,o=setTimeout(()=>i.abort(),e);return fetch(UM+s,{...t,signal:i.signal}).finally(()=>clearTimeout(o))}const Fc=document.querySelector("#view"),eo=document.querySelector("#attract"),NM=document.querySelector("#hud"),zc=document.querySelector("#pitstop"),ha=document.querySelector("#result"),Bc=document.querySelector("#garage"),kc=document.querySelector("#map"),pd=document.querySelector("#board"),us=localStorage.getItem("ggp-player")||crypto.randomUUID();localStorage.setItem("ggp-player",us);const dt={circuitId:new URLSearchParams(location.search).get("circuit")||"morjim",mode:"attract",tee:localStorage.getItem("ggp-tee")||"patrao",helmet:localStorage.getItem("ggp-helmet")||"black",invite:localStorage.getItem("ggp-invite")==="1",cleared:JSON.parse(localStorage.getItem("ggp-cleared")||"[]"),token:"",seed:1,events:[],lastBits:0,pitChoice:null,pending:null};let Ee=null,qr=null;const an=new DM;let cf=0,hf=8,Je=null,Et=ta(dt.circuitId,1),ua=ea(),ml=0,uf=performance.now(),md=0;const ze={left:!1,right:!1,jump:!1,honk:!1,tuck:!1};let Nn=null;const Wo=[];let Bs=0,cc=0,_d=0,No=0;function Jr(s){var t;return((t=_f.find(e=>e.id===s))==null?void 0:t.name)||"PATRAO"}function ff(s){if(!s.playable)return!1;if(s.n===1)return!0;const t=mf().find(e=>e.n===s.n-1);return!!t&&dt.cleared.includes(t.id)}function OM(s){return`${s.lat.toFixed(4)}°N, ${s.lon.toFixed(4)}°E`}function FM(s){const t=Number(localStorage.getItem(`ggp-best-${s}`)||0);return t>0?String(t):"—"}function gd(){const s=ls(dt.circuitId);document.querySelector("#attract-name").textContent=s.name,document.querySelector("#attract-gps").textContent=OM(s),document.querySelector("#attract-best").textContent=`Personal best ${FM(s.id)}`,document.querySelector("#hud-circuit").textContent=s.name,eo.classList.remove("hidden"),ha.classList.add("hidden"),zc.classList.add("hidden")}function $r(s){dt.circuitId=s,Ee==null||Ee.dispose(),Ee=new IM(Fc,ls(s),Jr(dt.tee),dt.helmet,qr),Et=ta(s,dt.seed||1),ua=ea(),dt.mode="attract",dt.events=[],dt.lastBits=0,dt.pitChoice=null,gd(),Ee.sync(Et.z,Et.laneMilli,Et.jumpY,Et.obstacles,Et.speed,Et.boost)}function hc(){var l,c;document.querySelector("#hud-hearts").textContent="♥ ".repeat(Et.hearts).trim()||"—",document.querySelector("#hud-score").textContent=String(Et.score);const s=Math.min(100,Math.round(Et.z/Et.length*100));document.querySelector("#hud-progress").textContent=`${s}%`,document.querySelector("#hud-kmh").textContent=String(Rp(Et.speed)),document.querySelector("#hud-place").textContent=`${Et.place}/8`;const t=document.querySelector("#hud-heat");t&&(t.textContent=Et.patrao>0?"PATRAO MODE":Et.z/Et.length>=.75?"FINAL SPRINT!":`HEAT x${Et.heat||1}`);const e=document.querySelector("#horn-btn");e==null||e.classList.toggle("cool",Et.honkCd>0),(l=document.querySelector("#patrao-tint"))==null||l.classList.toggle("hidden",!(Et.patrao>0));const i=document.querySelector("#speedlines"),o=Et.z/Et.length>=.75,a=Et.boost>0||Et.speed>540||o||Et.patrao>0;i.classList.toggle("on",a&&(dt.mode==="run"||dt.mode==="finish")),i.classList.toggle("sprint",o||Et.patrao>0),performance.now()>_d&&((c=document.querySelector("#callout"))==null||c.classList.add("hidden"))}function uc(s){const t=document.querySelector("#callout");t&&(t.textContent=s,t.classList.remove("hidden"),_d=performance.now()+2400)}async function fa(){const s=ls(dt.circuitId);if(s.playable){try{const t=await to("/api/ggp/runs/start",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:us,circuitId:s.id})});if(t.ok){const e=await t.json();dt.token=e.token,dt.seed=e.seed}else dt.token="",dt.seed=Date.now()/1e3|0}catch{dt.token="",dt.seed=1}Et=ta(s.id,dt.seed),ua=ea(),dt.mode="run",dt.events=[],dt.lastBits=0,dt.pitChoice=null,eo.classList.add("hidden"),ha.classList.add("hidden"),hc()}}function zM(){const s=fc(dt.circuitId);dt.mode="pitstop",md=performance.now(),document.querySelector("#pit-q").textContent=s.q,document.querySelector("#pit-timer").textContent="6";const t=document.querySelector("#pit-options");t.innerHTML="",s.options.forEach((e,i)=>{const o=document.createElement("button");o.type="button",o.textContent=e,o.addEventListener("click",()=>Hc(i)),t.appendChild(o)}),zc.classList.remove("hidden")}function Hc(s){dt.mode==="pitstop"&&(s!==null&&(dt.pitChoice=s,Fp(Et,s)),zc.classList.add("hidden"),dt.mode="run")}function BM(){Et.state==="pavlo"&&!dt.cleared.includes(dt.circuitId)&&(dt.cleared.push(dt.circuitId),localStorage.setItem("ggp-cleared",JSON.stringify(dt.cleared)));const s=Number(localStorage.getItem(`ggp-best-${dt.circuitId}`)||0);Et.score>s&&localStorage.setItem(`ggp-best-${dt.circuitId}`,String(Et.score))}function kM(){const s=xf(Et);dt.pending=s,dt.mode="finish",cc=performance.now()+2e3,Ee&&(Ee.celebrate=2),an.cue(s.finishState==="PAVLO"?"finish":"bump");const t=Et.place===1?"1ST PLACE!":`${Et.place} PLACE`;uc(s.finishState==="PAVLO"?`FINISH! · ${t}`:"FALYA")}async function HM(){const s=dt.pending||xf(Et);dt.pending=s,BM(),dt.mode="result",document.querySelector("#result-kicker").textContent=s.finishState==="PAVLO"?"Circuit clear":"Falya",document.querySelector("#result-title").textContent=s.finishState==="PAVLO"?"Pavlo":"Ride again",document.querySelector("#result-score").textContent=`${s.score} · ${(s.finishMs/1e3).toFixed(1)}s · ${Et.hearts} hearts`;const t=document.querySelector("#result-sponsor");s.pitstopCorrect?(t.textContent=`Pitstop bonus · ${fc(dt.circuitId).sponsor}`,t.classList.remove("hidden")):t.classList.add("hidden"),ha.classList.remove("hidden"),eo.classList.add("hidden"),dt.token&&await vd()}async function vd(){if(!dt.pending||!dt.token)return;const s=localStorage.getItem("ggp-username")||"";try{await to("/api/ggp/runs/submit",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({token:dt.token,playerId:us,username:s,events:dt.events,pitstopChoice:dt.pitChoice,...dt.pending,circuitId:dt.circuitId})})}catch{}}function Gc(s){const t=mf(),e=t.findIndex(o=>o.id===dt.circuitId),i=t[(e+s+t.length)%t.length];$r(i.id)}function GM(){if(dt.mode==="attract")return ua(Et);if(Bs>0)Bs-=1,Bs===0&&(ze.left=!1,ze.right=!1,ze.jump=!1,ze.honk=!1);else if(Wo.length&&dt.mode==="run"){const s=Wo.shift();ze.left=s==="left",ze.right=s==="right",ze.jump=s==="jump",Bs=2}return Nn&&!Nn.moved&&dt.mode==="run"&&performance.now()-Nn.t>180&&(ze.tuck=!0),{left:ze.left,right:ze.right,jump:ze.jump,honk:ze.honk,tuck:ze.tuck}}function xd(s){var e;const t=Math.min(.05,(s-uf)/1e3);if(uf=s,Je&&!Bc.classList.contains("hidden"))Je.render(s);else if(Ee&&(dt.mode==="attract"||dt.mode==="run")){for(ml+=t;ml>=1/60;){const i=GM();if(dt.mode==="run"){const o=zp(i);o!==dt.lastBits&&(dt.events.push({f:Et.frame,v:o}),dt.lastBits=o)}if(Op(Et,i),dt.mode==="run"){Et.targetLane!==cf&&an.cue("lane"),cf=Et.targetLane,Et.place<hf&&(an.cue("pickup"),Ee==null||Ee.burst("pickup")),hf=Et.place;for(const o of Et.fx)o.k==="jump"?an.cue("jump"):o.k==="boost"?(an.cue("boost"),Ee==null||Ee.burst("boost")):o.k==="ramp"?an.cue("ramp"):o.k==="near"?(an.cue("near"),Ee==null||Ee.burst("pickup"),uc("NEAR MISS! +50")):o.k==="bump"||o.k==="crash"?an.cue("bump"):(o.k==="cutmar"||o.k==="turbo"||o.k==="honk"||o.k==="patrao"||o.k==="smash"||o.k==="sprint"||o.k==="clear"||o.k==="coin")&&(an.cue(o.k),o.k!=="honk"&&uc(o.text||o.k.toUpperCase()))}if(Et.fx.some(o=>o.k==="pitstop")&&dt.mode==="run"&&zM(),Et.fx=[],ml-=1/60,Et.state!=="run")break}Ee.sync(Et.z,Et.laneMilli,Et.jumpY,Et.obstacles,Et.speed,Et.boost,{tuck:Et.tucking,patrao:Et.patrao>0,drafting:Et.drafting,invuln:Et.invuln}),Ee.render(s),an.tick(Number(((e=document.querySelector("#hud-kmh"))==null?void 0:e.textContent)||0),dt.mode==="run"&&Et.state==="run",t),dt.mode==="run"&&hc(),Et.state!=="run"&&dt.mode==="run"&&kM(),Et.state!=="run"&&dt.mode==="attract"&&(Et=ta(dt.circuitId,dt.seed||1),ua=ea())}else if(Ee&&dt.mode==="finish"){const i=Math.min(1,Math.max(0,1-(cc-s)/2e3));Ee.sync(Math.min(Et.length+18e3,Et.z+i*16e3),Et.laneMilli,0,Et.obstacles,Math.max(80,Et.speed*(1-i)),0,{patrao:!1,drafting:!1,invuln:0}),Ee.render(s),hc(),s>=cc&&HM()}else Ee&&(dt.mode==="pitstop"&&Ee.sync(Et.z,Et.laneMilli,Et.jumpY,Et.obstacles,Et.speed,Et.boost),Ee.render(s));if(dt.mode==="pitstop"){const i=Math.max(0,6-(s-md)/1e3);document.querySelector("#pit-timer").textContent=String(Math.ceil(i)),i<=0&&Hc(null)}requestAnimationFrame(xd)}function VM(s,t){if(!Nn)return;const e=s-Nn.x,i=t-Nn.y,o=performance.now()-Nn.t,a=ze.tuck;if(Nn=null,ze.tuck=!1,!(a||o>180)&&!(Math.hypot(e,i)<28)){if(dt.mode==="attract"){Math.abs(i)>Math.abs(e)?Gc(i<0?1:-1):fa();return}dt.mode==="run"&&(Math.abs(e)>Math.abs(i)?Wo.push(e<0?"left":"right"):i<0&&Wo.push("jump"))}}function Qr(){const s=document.querySelector("#tee-row"),t=document.querySelector("#helmet-row"),e=document.querySelector("#vehicle-row");s.innerHTML="",_f.forEach(i=>{const o=document.createElement("button");o.type="button",o.textContent=i.name,o.className=dt.tee===i.id?"on":"",o.addEventListener("click",()=>{dt.tee=i.id,localStorage.setItem("ggp-tee",i.id),Je==null||Je.setLook(Jr(dt.tee),dt.helmet),Qr()}),s.appendChild(o)}),t.innerHTML="",xp.forEach(i=>{const o=document.createElement("button");o.type="button";const a=i.locked&&!dt.invite;o.textContent=a?`${i.name} · invite`:i.name,o.disabled=a,o.className=dt.helmet===i.id?"on":"",o.addEventListener("click",()=>{dt.helmet=i.id,localStorage.setItem("ggp-helmet",i.id),Je==null||Je.setLook(Jr(dt.tee),dt.helmet),Qr()}),t.appendChild(o)}),e.innerHTML="",yp.forEach(i=>{const o=document.createElement("button");o.type="button",o.textContent=i.locked?`${i.name} · upcoming`:i.name,o.disabled=i.locked,o.className=i.locked?"":"on",e.appendChild(o)}),document.querySelector("#invite-code").textContent=localStorage.getItem("ggp-code")||"GOA-····"}function WM(){dt.mode="panel",Bc.classList.remove("hidden"),eo.classList.add("hidden");const s=document.querySelector("#garage-stage");Je==null||Je.dispose(),Je=new uM(s,Jr(dt.tee),dt.helmet),Qr()}function Xo(){Bc.classList.add("hidden"),kc.classList.add("hidden"),pd.classList.add("hidden"),Je==null||Je.dispose(),Je=null,dt.pending&&ha.classList.contains("hidden")===!1?dt.mode="result":Et.state==="run"&&eo.classList.contains("hidden")?dt.mode="run":(dt.mode="attract",gd())}function yd(){const s=document.querySelector("#leaflet-map"),t=document.querySelector("#map-canvas");yM(s,t,dt.circuitId,i=>i.playable?ff(i)?"Play":"Preview":"Coming soon",i=>{Xo(),$r(i)}),MM();const e=document.querySelector("#map-list");e.innerHTML="",zi.forEach(i=>{const o=document.createElement("li");if(i.playable){const a=document.createElement("button");a.type="button";const l=ff(i)?"Play":"Preview";a.textContent=`${String(i.n).padStart(2,"0")} ${i.name} · ${i.difficulty} · ${l}`,a.addEventListener("click",()=>{Xo(),$r(i.id)}),o.appendChild(a)}else o.textContent=`${String(i.n).padStart(2,"0")} ${i.name} · ${i.lat.toFixed(3)}°N ${i.lon.toFixed(3)}°E · ${i.difficulty} · Coming soon`;e.appendChild(o)})}async function Md(s){var i;const t=document.querySelector("#board-list"),e=document.querySelector("#board-you");t.innerHTML="",e.textContent="Loading";try{const o=new URLSearchParams({scope:s,circuitId:dt.circuitId,playerId:us}),l=await(await to(`/api/ggp/leaderboard?${o}`)).json();(i=l.entries)!=null&&i.length?e.textContent=l.you?`You are #${l.you.rank}`:"":e.textContent="The board is open. Finish a circuit and claim a name.";for(const c of l.entries||[]){const u=document.createElement("li");u.textContent=`${c.rank}. ${c.nickname} · ${c.score}`,t.appendChild(u)}}catch{e.textContent="Board unavailable offline."}}document.querySelector("#play-btn").addEventListener("click",()=>fa());document.querySelector("#prev-circuit").addEventListener("click",()=>Gc(-1));document.querySelector("#next-circuit").addEventListener("click",()=>Gc(1));document.querySelector("#open-map").addEventListener("click",()=>{kc.classList.remove("hidden"),eo.classList.add("hidden"),dt.mode="panel",yd()});document.querySelector("#pit-skip").addEventListener("click",()=>Hc(null));document.querySelector("#again-btn").addEventListener("click",()=>fa());document.querySelector("#result-garage").addEventListener("click",WM);document.querySelector("#result-map").addEventListener("click",()=>{kc.classList.remove("hidden"),yd()});document.querySelector("#result-board").addEventListener("click",()=>{pd.classList.remove("hidden"),Md("season")});document.querySelector("#garage-close").addEventListener("click",Xo);document.querySelector("#map-close").addEventListener("click",Xo);document.querySelector("#board-close").addEventListener("click",Xo);document.querySelectorAll(".board-tabs button").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll(".board-tabs button").forEach(t=>t.classList.remove("on")),s.classList.add("on"),Md(s.dataset.scope==="circuit"?"circuit":"season")})});document.querySelector("#claim-form").addEventListener("submit",async s=>{s.preventDefault();const t=document.querySelector("#claim-user").value.trim(),e=document.querySelector("#claim-email").value.trim(),i=document.querySelector("#claim-opt").checked,o=document.querySelector("#claim-msg");try{const a=await to("/api/ggp/players/claim",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:us,username:t,email:e,optIn:i})}),l=await a.json();if(!a.ok){o.textContent=l.error==="taken"?"That name is taken.":"Use 3–16 letters, numbers, or _.";return}localStorage.setItem("ggp-username",l.username),o.textContent=`Riding as ${l.username}`,await vd()}catch{o.textContent="Saved on this phone. Board syncs when the server is back."}});document.querySelector("#invite-form").addEventListener("submit",async s=>{s.preventDefault();const t=document.querySelector("#invite-input").value.trim().toUpperCase(),e=document.querySelector("#invite-msg");try{const i=await to("/api/ggp/invite/redeem",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:us,code:t})}),o=await i.json();if(!i.ok){e.textContent="That invite code did not unlock a skin.";return}dt.invite=!0,localStorage.setItem("ggp-invite","1"),e.textContent=o.message||"Invite helmet unlocked. Cosmetic only.",Qr()}catch{e.textContent="Invite check needs the server."}});window.addEventListener("keydown",s=>{(s.key==="ArrowLeft"||s.key==="a"||s.key==="A")&&(ze.left=!0),(s.key==="ArrowRight"||s.key==="d"||s.key==="D")&&(ze.right=!0),(s.key==="ArrowUp"||s.key==="w"||s.key==="W")&&(ze.jump=!0,s.preventDefault()),(s.key===" "||s.key==="ArrowDown"||s.key==="s"||s.key==="S")&&(No=performance.now(),window.setTimeout(()=>{No&&performance.now()-No>=180&&(ze.tuck=!0)},180),s.preventDefault()),(s.key==="h"||s.key==="H")&&(ze.honk=!0,Bs=2),dt.mode==="attract"&&(s.key==="Enter"||s.key==="ArrowLeft"||s.key==="ArrowRight")&&fa()});window.addEventListener("keyup",s=>{(s.key==="ArrowLeft"||s.key==="a"||s.key==="A")&&(ze.left=!1),(s.key==="ArrowRight"||s.key==="d"||s.key==="D")&&(ze.right=!1),(s.key==="ArrowUp"||s.key==="w"||s.key==="W")&&(ze.jump=!1),(s.key===" "||s.key==="ArrowDown"||s.key==="s"||s.key==="S")&&(!ze.tuck&&performance.now()-No<180&&Wo.push("jump"),ze.tuck=!1,No=0)});Fc.addEventListener("pointerdown",s=>{an.unlock(),Nn={x:s.clientX,y:s.clientY,t:performance.now(),moved:!1}});Fc.addEventListener("pointermove",s=>{Nn&&Math.hypot(s.clientX-Nn.x,s.clientY-Nn.y)>18&&(Nn.moved=!0)});var df;(df=document.querySelector("#horn-btn"))==null||df.addEventListener("pointerdown",s=>{s.stopPropagation(),an.unlock(),!(dt.mode!=="run"||Et.honkCd>0)&&(ze.honk=!0,Bs=2)});var pf;(pf=document.querySelector("#play-btn"))==null||pf.addEventListener("pointerdown",()=>an.unlock());const kr=document.querySelector("#mute-btn");kr&&(kr.textContent=an.muted?"×":"♪",kr.addEventListener("click",s=>{s.stopPropagation(),an.unlock(),an.setMuted(!an.muted),kr.textContent=an.muted?"×":"♪"}));window.addEventListener("pointerup",s=>VM(s.clientX,s.clientY));window.addEventListener("resize",()=>{Ee==null||Ee.resize(),Je==null||Je.resize()});async function XM(){try{const t=await to("/api/ggp/session",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({playerId:us})});if(t.ok){const e=await t.json();e.inviteCode&&localStorage.setItem("ggp-code",e.inviteCode),e.inviteUnlocked&&(dt.invite=!0,localStorage.setItem("ggp-invite","1")),Array.isArray(e.cleared)&&(dt.cleared=e.cleared,localStorage.setItem("ggp-cleared",JSON.stringify(dt.cleared)))}}catch{}try{qr=await By(),Xy(qr.fontainhas)}catch{qr=null}const s=ls(dt.circuitId);$r(s.playable?s.id:"morjim"),requestAnimationFrame(xd)}new URLSearchParams(location.search).get("qa")==="1"&&(window.__ggp=()=>Et,window.__ggpView=()=>(Ee==null?void 0:Ee.screenState())??null);XM();NM.classList.remove("hidden");new URLSearchParams(location.search).get("embed")==="1"&&document.body.classList.add("embed");
