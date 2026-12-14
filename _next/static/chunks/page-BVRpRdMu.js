import{r as e}from"./rolldown-runtime-D0yXDDFE.js";import{a as t,o as n}from"./framework-Dm2LD62T.js";import{t as r}from"./sitePath-yR_Sue8-.js";import{t as i}from"./useModalFocus-qG2ah_Q9.js";import{d as a,u as o}from"./audioSynth-DFJnw7zh.js";var s=e(t(),1),c=e=>`${e.x},${e.y}`;function l(e){let t=e.replace(/^(?:[ \t]*\r?\n)+|(?:\r?\n[ \t]*)+$/g,``).split(/\r?\n/),n=t.length,r=0;for(let e of t)e.length>r&&(r=e.length);let i={x:0,y:0},a=[],o=[],s=[];for(let e=0;e<n;e++){let n=t[e];for(let t=0;t<r;t++){let r=n[t]??`#`,c={x:t,y:e};r===`#`?s.push(c):r===`@`?i=c:r===`+`?(i=c,o.push(c)):r===`$`?a.push(c):r===`*`?(a.push(c),o.push(c)):r===`.`&&o.push(c)}}let c=new Set,l=[],u=(e,i)=>{let a=`${e},${i}`;e>=0&&e<r&&i>=0&&i<n&&t[i][e]===` `&&!c.has(a)&&(c.add(a),l.push({x:e,y:i}))};for(let e=0;e<r;e++)u(e,0),u(e,n-1);for(let e=0;e<n;e++)u(0,e),u(r-1,e);for(let e=0;e<l.length;e++){let{x:t,y:n}=l[e];u(t-1,n),u(t+1,n),u(t,n-1),u(t,n+1)}return s.push(...l),{player:i,boxes:a,goals:o,walls:s,width:r,height:n}}function u(e,t,n){let r=f(e.state,t,n);return r?{state:r.nextState,steps:e.steps+1,pushes:e.pushes+ +(r.step.pushedBoxIndex>=0)}:e}function d(e,t){let n=new Set(t.map(c));return e.length>0&&e.length===t.length&&new Set(e.map(c)).size===e.length&&e.every(e=>n.has(c(e)))}function f(e,t,n){if(!Number.isInteger(t)||!Number.isInteger(n)||Math.abs(t)+Math.abs(n)!==1)return null;let r=t=>t.x>=0&&t.x<e.width&&t.y>=0&&t.y<e.height,i=new Set(e.walls.map(c)),a=new Map(e.boxes.map((e,t)=>[c(e),t])),o={x:e.player.x+t,y:e.player.y+n},s=c(o);if(!r(o)||i.has(s))return null;if(a.has(s)){let l=a.get(s),u={x:o.x+t,y:o.y+n},d=c(u);if(!r(u)||i.has(d)||a.has(d))return null;let f=[...e.boxes];f[l]=u;let p={playerBefore:e.player,playerAfter:o,pushedBoxIndex:l,boxBefore:e.boxes[l],boxAfter:u};return{nextState:{...e,player:o,boxes:f},step:p}}let l={playerBefore:e.player,playerAfter:o,pushedBoxIndex:-1};return{nextState:{...e,player:o},step:l}}function p(e,t,n,r,i){let a=[e,...n,...r],o=i?.width??Math.max(...a.map(e=>e.x))+1,s=i?.height??Math.max(...a.map(e=>e.y))+1,l=e=>Number.isInteger(e.x)&&Number.isInteger(e.y)&&e.x>=0&&e.x<o&&e.y>=0&&e.y<s;if(!l(e)||!l(t))return null;let u=new Set([...n.map(c),...r.map(c)]),d=c(t);if(u.has(d))return null;let f=c(e),p=[{point:e,path:[e]}],m=new Set([f]);for(let e=0;e<p.length;e++){let{point:n,path:r}=p[e];if(n.x===t.x&&n.y===t.y)return r;for(let[e,t]of[[0,-1],[0,1],[-1,0],[1,0]]){let i={x:n.x+e,y:n.y+t},a=c(i);l(i)&&!m.has(a)&&!u.has(a)&&(m.add(a),p.push({point:i,path:[...r,i]}))}}return null}function m(e){let t=new Set(e.walls.map(c)),n=n=>n.x>=0&&n.x<e.width&&n.y>=0&&n.y<e.height&&!t.has(c(n)),r=[...e.goals],i=new Set(r.map(c));for(let e=0;e<r.length;e++)for(let[t,a]of[[0,1],[0,-1],[1,0],[-1,0]]){let o={x:r[e].x+t,y:r[e].y+a},s={x:o.x+t,y:o.y+a};n(o)&&n(s)&&!i.has(c(o))&&(i.add(c(o)),r.push(o))}let a=new Set;for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++)n({x:r,y:t})&&!i.has(`${r},${t}`)&&a.add(`${r},${t}`);return a}function h(e,t=15e3){let n=m(e),r=new Set(e.walls.map(c)),i=[[0,1],[0,-1],[1,0],[-1,0]],a=[{state:e,moves:[]}],o=new Set;for(let e=0;e<a.length&&e<t;e++){let{state:t,moves:s}=a[e];if(d(t.boxes,t.goals))return s;let l=new Set(t.boxes.map(c)),u=e=>e.x>=0&&e.x<t.width&&e.y>=0&&e.y<t.height&&!r.has(c(e))&&!l.has(c(e)),f=new Map([[c(t.player),[]]]),p=[t.player];for(let e=0;e<p.length;e++){let t=p[e];for(let[e,n]of i){let r={x:t.x+e,y:t.y+n};u(r)&&!f.has(c(r))&&(f.set(c(r),[...f.get(c(t)),{x:e,y:n}]),p.push(r))}}let m=[...l].sort().join(`;`)+`|`+[...f.keys()].sort()[0];if(!o.has(m)){o.add(m);for(let[e,r]of t.boxes.entries())for(let[o,l]of i){let i={x:r.x-o,y:r.y-l},d={x:r.x+o,y:r.y+l},p=f.get(c(i));if(!p||!u(d)||n.has(c(d)))continue;let m=t.boxes.map((t,n)=>n===e?d:t);a.push({state:{...t,player:r,boxes:m},moves:[...s,...p,{x:o,y:l}]})}}}return null}var g=`
#####
#@$.#
#####,
######
#@   #
# $$ #
#  ..#
######,
  ###
  #.#
  #$#
### ###
#. $@ #
###$###
  #.#
  ###,
#####
#@  #
# $$#
# ..#
#####,
  #####
  #   #
  #$  #
### $.#
#@  $.#
#    .#
#     #
#######,
######
#    #
# $$ #
# .. #
#  @ #
######,
########
#  #   #
# $ $  #
#  # ..#
#  @   #
########,
#######
#     #
# $$$ #
# ... #
#  @  #
#######,
#########
#   #   #
# $ $ $ #
#...#   #
#   @   #
#########,
  #####
###   #
#   $ #
# # # #
# . . #
#@ $  #
#     #
#######,
  ###
  #.#
###$###
#  @  #
###$###
  #.#
  ###,
#######
#  .  #
#  $  #
#  $  #
#  .  #
#  @  #
#######,
#########
# . # . #
# $ # $ #
#   @   #
#########,
  #####
 ##   ##
## $ $ ##
# .   . #
##  @  ##
 #######,
######
# .. #
# $$ #
#    #
# $$ #
# .. #
# @  #
######,
#########
# .     #
# $ $ $ #
# . # . #
#   @   #
#########,
#######
#@ $ .#
# ### #
# $ . #
# ### #
# $ . #
#######,
#######
# ... #
#  $  #
# $ $ #
#  @  #
#######,
#########
#..#   .#
#$$# $  #
#  #    #
#  @    #
#########,
#########
#   .   #
#  $#$  #
# . @ . #
#  $#$  #
#   .   #
#########,
#########
#       #
#@$     #
# ## ## #
# #...# #
# #$$ # #
#       #
#########,
###########
# .. #    #
# $$ # $$ #
#    # .. #
#    @    #
###########,
#########
#   .   #
#  $ $  #
# . @   #
#   $   #
#   .   #
#########,
#########
#       #
#@ $ $ .#
### ### #
# . $ . #
#       #
#########,
#########
# . . . #
# #   # #
# $ $ $ #
#   @   #
#########,
  #####
 ## . ##
## . . ##
#  $ $$ #
#   @   #
 ##   ##
  #####,
   ###
  ##.##
 ## . ##
##  $  ##
#  $ .$ #
#   @   #
 #######,
#########
#@  # ..#
# $ # $$#
# $     #
#.. #   #
#########,
#########
# . # . #
# $ # $ #
#   #   #
# $ # $ #
# . # . #
#   @   #
#########,
  #####
 ## . ##
## $ $ ##
# . @ . #
## $ $ ##
 ## . ##
  #####,
#######
# ... #
# $#$ #
#  $  #
#  @  #
#######,
#########
# . . . #
# #   # #
# $ $ $ #
#       #
#   @   #
#########,
#######
#  .  #
 # $ #
  #@#
 # $ #
#  .  #
#######,
########
#@ $ . #
## ### #
#  $ . #
# #### #
#  $ . #
########,
#########
#  ...  #
#  $$$  #
# # # # #
#   @   #
#########,
#########
# .. .. #
# $$ $$ #
#   @   #
#########,
#########
#       #
# $ . $ #
# . @ . #
# $ . $ #
#       #
#########,
#########
#       #
#@$ $ $ #
#       #
# ## ## #
# . . . #
#       #
#########,
#########
#...#   #
#$$$#   #
#   #   #
#   @   #
#########,
###########
#  .....  #
#  $$$$$  #
#    @    #
###########,
#########
#  ...  #
## #   ##
#  $$$  #
#   @   #
#########,
#########
# . # . #
# $ @ $ #
#   #   #
#########,
  #####
 ## . ##
## $ $ ##
# . @ . #
## $ $ ##
 ## . ##
  #####,
#######
# ... #
# $$$ #
#  @  #
#######,
#########
#  ...  #
#  $$$  #
#   @   #
#########,
###########
#  ....   #
#  $$$$   #
#    @    #
###########,
#########
# . # . #
# $ # $ #
#   @   #
#########,
#############
# . # . # . #
# $ # $ # $ #
#     @     #
#############,
#########
# .. .. #
# $$ $$ #
#   @   #
#########,
###########
#  .....  #
#  $$$$$  #
# # # # # #
#    @    #
###########`.split(`,`),_=[1,4,4,2,7,2,9,3,9,6,2,4,2,4,4,5,6,5,5,8,7,4,5,7,10,6,6,6,4,8,6,10,2,6,5,4,6,17,3,5,8,2,8,3,3,4,2,3,4,9];function v(e){let t=l(g[e]);return{turn:{state:t,steps:0,pushes:0},history:[],dead:m(t),checkpoint:null}}function ee(e,t){if(t===e.turn)return e;let n=t.pushes>e.turn.pushes&&t.state.boxes.some(t=>e.dead.has(c(t)));return{...e,turn:t,history:[e.turn,...e.history].slice(0,100),checkpoint:e.checkpoint??(n?e.turn:null)}}function te(e,t=!1){let n=t?e.checkpoint:e.history[0];if(!n)return e;let r=e.history.indexOf(n);return{...e,turn:n,history:r<0?[]:e.history.slice(r+1),checkpoint:n.state.boxes.some(t=>e.dead.has(c(t)))?e.checkpoint:null}}function ne(e,t=6e4){let n=e;for(let r of h(e,t)??[]){let e=f(n,r.x,r.y);if(!e)return null;let{boxBefore:t,boxAfter:i}=e.step;if(t&&i)return{stand:n.player,box:t,destination:i,direction:r};n=e.nextState}return null}function re(e,t){let n=[];for(let r of e.boxes){let i=r.x-e.player.x,a=r.y-e.player.y;if(Math.abs(i)+Math.abs(a)!==1)continue;let o=f(e,i,a)?.step.boxAfter;o&&t.has(c(o))&&n.push(o)}return n}function ie(e){let t={};try{let n=JSON.parse(e??`{}`);n&&typeof n==`object`&&!Array.isArray(n)&&_.forEach((e,r)=>{let i=n[r+1];Number.isSafeInteger(i)&&i>=e&&(t[r+1]=i)})}catch{}return t}var y=n();function ae(){return(0,y.jsx)(`svg`,{className:`wh-defs`,width:`0`,height:`0`,"aria-hidden":`true`,focusable:`false`,children:(0,y.jsxs)(`defs`,{children:[(0,y.jsxs)(`linearGradient`,{id:`wh-plank`,x2:`0`,y2:`1`,children:[(0,y.jsx)(`stop`,{stopColor:`#ffce78`}),(0,y.jsx)(`stop`,{offset:`1`,stopColor:`#bd6029`})]}),(0,y.jsxs)(`linearGradient`,{id:`wh-beam`,x2:`.18`,y2:`1`,children:[(0,y.jsx)(`stop`,{stopColor:`#fff0ad`}),(0,y.jsx)(`stop`,{offset:`.58`,stopColor:`#ffc164`}),(0,y.jsx)(`stop`,{offset:`1`,stopColor:`#e6953f`})]}),(0,y.jsxs)(`linearGradient`,{id:`wh-steel`,x2:`.25`,y2:`1`,children:[(0,y.jsx)(`stop`,{stopColor:`#709095`}),(0,y.jsx)(`stop`,{offset:`.42`,stopColor:`#58757c`}),(0,y.jsx)(`stop`,{offset:`1`,stopColor:`#38545e`})]}),(0,y.jsxs)(`linearGradient`,{id:`wh-helmet`,x2:`.4`,y2:`1`,children:[(0,y.jsx)(`stop`,{stopColor:`#fff68c`}),(0,y.jsx)(`stop`,{offset:`.6`,stopColor:`#ffbe22`}),(0,y.jsx)(`stop`,{offset:`1`,stopColor:`#f07817`})]}),(0,y.jsxs)(`symbol`,{id:`wh-wall`,viewBox:`0 0 80 80`,children:[(0,y.jsx)(`path`,{fill:`#142933`,d:`M1 8 7 1H73L79 8V74L74 79H6L1 74Z`}),(0,y.jsx)(`path`,{fill:`#28404c`,d:`M3 52H77V72L72 77H8L3 72Z`}),(0,y.jsx)(`path`,{fill:`#45606a`,d:`M4 64H76V70H4Z`}),(0,y.jsx)(`path`,{fill:`url(#wh-steel)`,stroke:`#263d48`,strokeWidth:`2`,d:`M2 9 9 2H71L78 9V58L71 65H9L2 58Z`}),(0,y.jsx)(`path`,{fill:`none`,stroke:`#a1bdba`,strokeWidth:`2`,d:`M4 56V10L10 4H70L76 10`}),(0,y.jsx)(`path`,{d:`M6 56 11 61H69L75 55M13 71H66`,fill:`none`,stroke:`#182f38`,strokeWidth:`2`}),(0,y.jsx)(`path`,{d:`M19 14H61L66 19V46L61 52H19L14 47V19Z`,fill:`#233c49`,opacity:`.46`}),(0,y.jsx)(`path`,{d:`M20 17H60L64 21V46L60 50H20L16 46V21Z`,fill:`url(#wh-steel)`}),(0,y.jsx)(`path`,{d:`M24 25H56M24 32H56M24 39H56`,stroke:`#263e47`,strokeWidth:`3`,opacity:`.58`,strokeLinecap:`round`}),(0,y.jsx)(`path`,{d:`M25 27H55M25 34H55M25 41H55`,stroke:`#9fbdb6`,opacity:`.4`}),[10,70].map(e=>[11,55].map(t=>(0,y.jsxs)(`g`,{children:[(0,y.jsx)(`circle`,{cx:e,cy:t,r:`3.3`,fill:`#253a42`}),(0,y.jsx)(`circle`,{cx:e,cy:t-1,r:`2.1`,fill:`#abc0b3`})]},e+`-`+t)))]}),(0,y.jsxs)(`symbol`,{id:`wh-crate`,viewBox:`0 0 80 80`,children:[(0,y.jsx)(`path`,{d:`M5 9 10 3H70L75 9V71L70 77H10L5 71Z`,fill:`#743a20`,stroke:`#4d2c21`,strokeWidth:`3`}),(0,y.jsx)(`path`,{d:`M9 60H71V71H9Z`,fill:`#a85121`}),(0,y.jsx)(`path`,{d:`M16 66V74M62 66V74M38 67V74`,stroke:`#773a22`,strokeWidth:`3`}),(0,y.jsx)(`rect`,{x:`6`,y:`4`,width:`68`,height:`62`,rx:`5`,stroke:`#703a1f`,strokeWidth:`2`,fill:`url(#wh-plank)`}),(0,y.jsx)(`path`,{d:`M15 15H65V57H15Z`,stroke:`#975223`,strokeWidth:`4`,fill:`#da8437`}),(0,y.jsx)(`path`,{d:`M15 27H65M15 42H65M15 55H65`,stroke:`#884424`,strokeWidth:`3`}),(0,y.jsx)(`path`,{d:`M17 29H63M17 44H63M17 57H63`,stroke:`#f5ad50`,strokeWidth:`2`}),(0,y.jsx)(`path`,{d:`M15 15 65 57M65 15 15 57`,stroke:`#733c22`,strokeWidth:`13`}),(0,y.jsx)(`path`,{d:`M15 14 65 56M65 14 15 56`,stroke:`url(#wh-beam)`,strokeWidth:`9`}),(0,y.jsx)(`path`,{d:`M63 13 15 53`,stroke:`#ffe8a0`,strokeWidth:`2`}),(0,y.jsx)(`path`,{d:`M8 8H72M8 61H72M11 9V61M69 9V61`,stroke:`url(#wh-beam)`,strokeWidth:`7`}),(0,y.jsx)(`path`,{d:`M8 5H72M8 58H72M8 10V56M66 10V56`,stroke:`#ffeda7`,strokeWidth:`1.8`}),[7,60].map(e=>[5,51].map(t=>(0,y.jsxs)(`g`,{transform:`translate(`+e+` `+t+`)`,children:[(0,y.jsx)(`rect`,{width:`13`,height:`13`,rx:`2`,fill:`#66432c`}),(0,y.jsx)(`path`,{d:`M1 12V1H12`,stroke:`#f0cf85`,strokeWidth:`2`,fill:`none`}),(0,y.jsx)(`circle`,{cx:`7`,cy:`7`,r:`2`,fill:`#ffcf72`})]},e+`-`+t)))]}),(0,y.jsxs)(`symbol`,{id:`wh-goal`,viewBox:`0 0 80 80`,children:[(0,y.jsx)(`path`,{d:`M8 26V9H26M54 9H72V26M72 54V71H54M26 71H8V54`,fill:`none`,stroke:`#98381d`,strokeWidth:`6`}),(0,y.jsx)(`path`,{d:`M10 26V11H26M54 11H70V26M70 54V69H54M26 69H10V54`,fill:`none`,stroke:`#fffbcc`,strokeWidth:`2`}),(0,y.jsx)(`circle`,{cx:`40`,cy:`40`,r:`22`,fill:`#fff0c6`,stroke:`#c34422`,strokeWidth:`5`}),(0,y.jsx)(`path`,{d:`M28 40 40 28 52 40 40 52Z`,fill:`#cb4625`}),(0,y.jsx)(`circle`,{cx:`40`,cy:`40`,r:`4`,fill:`#fff3c6`})]}),(0,y.jsxs)(`symbol`,{id:`wh-tick`,viewBox:`0 0 80 80`,children:[(0,y.jsx)(`circle`,{cx:`40`,cy:`36`,r:`23`,fill:`#11624f`,stroke:`#fffcde`,strokeWidth:`4`}),(0,y.jsx)(`path`,{d:`M28 36 37 45 53 28`,fill:`none`,stroke:`#fff8c0`,strokeWidth:`7`,strokeLinecap:`round`,strokeLinejoin:`round`})]}),(0,y.jsxs)(`symbol`,{id:`wh-worker`,viewBox:`0 0 80 80`,children:[(0,y.jsx)(`ellipse`,{cx:`40`,cy:`70`,rx:`30`,ry:`7`,opacity:`.24`,fill:`#492f29`}),(0,y.jsxs)(`g`,{stroke:`#342c2a`,strokeWidth:`3`,strokeLinejoin:`round`,children:[(0,y.jsx)(`rect`,{x:`20`,y:`60`,width:`18`,height:`14`,rx:`6`,fill:`#825036`}),(0,y.jsx)(`rect`,{x:`43`,y:`60`,width:`18`,height:`14`,rx:`6`,fill:`#825036`}),(0,y.jsx)(`path`,{d:`M15 58Q11 48 26 41H55Q71 48 65 58L55 57 54 65H26L25 56Z`,fill:`#168a9a`}),(0,y.jsx)(`path`,{d:`M29 47V62M51 47V62`,stroke:`#fff0a2`,strokeWidth:`5`}),(0,y.jsx)(`circle`,{cx:`18`,cy:`56`,r:`7`,fill:`#ffc071`}),(0,y.jsx)(`circle`,{cx:`62`,cy:`56`,r:`7`,fill:`#ffba66`}),(0,y.jsx)(`rect`,{x:`14`,y:`13`,width:`52`,height:`37`,rx:`17`,fill:`#51352a`}),(0,y.jsx)(`rect`,{x:`19`,y:`21`,width:`42`,height:`29`,rx:`12`,fill:`#ffd49d`}),(0,y.jsx)(`path`,{d:`M11 26Q12 5 40 4Q67 5 69 26`,fill:`url(#wh-helmet)`}),(0,y.jsx)(`path`,{d:`M33 22 35 4Q40 1 45 4L47 22`,fill:`#ffdd4d`}),(0,y.jsx)(`rect`,{x:`7`,y:`22`,width:`66`,height:`9`,rx:`4.5`,fill:`#ffb620`})]}),(0,y.jsx)(`path`,{d:`M16 22Q20 13 27 12M11 25H67`,fill:`none`,stroke:`#fff3a3`,strokeWidth:`3`,strokeLinecap:`round`}),(0,y.jsx)(`path`,{d:`M30 36V39M50 36V39`,stroke:`#392628`,strokeWidth:`5`,strokeLinecap:`round`}),(0,y.jsx)(`path`,{d:`M35 42Q40 47 45 42`,stroke:`#8c472c`,strokeWidth:`2.5`,fill:`none`,strokeLinecap:`round`}),(0,y.jsx)(`path`,{d:`M34 56H46V61H34Z`,fill:`#06495c`})]})]})})}function b({name:e}){return(0,y.jsx)(`svg`,{className:`wh-tile wh-`+e,viewBox:`0 0 80 80`,"aria-hidden":`true`,focusable:`false`,children:(0,y.jsx)(`use`,{href:`#wh-`+e})})}function oe(){return(0,y.jsxs)(`svg`,{className:`wh-harbor`,"aria-hidden":`true`,focusable:`false`,viewBox:`0 0 800 560`,preserveAspectRatio:`xMidYMid slice`,children:[(0,y.jsxs)(`defs`,{children:[(0,y.jsxs)(`linearGradient`,{id:`wh-dusk`,x2:`0`,y2:`1`,children:[(0,y.jsx)(`stop`,{stopColor:`#153849`}),(0,y.jsx)(`stop`,{offset:`.36`,stopColor:`#578e92`}),(0,y.jsx)(`stop`,{offset:`.59`,stopColor:`#ffc077`}),(0,y.jsx)(`stop`,{offset:`.6`,stopColor:`#46757d`}),(0,y.jsx)(`stop`,{offset:`1`,stopColor:`#14333b`})]}),(0,y.jsxs)(`g`,{id:`wh-crane`,stroke:`#152f39`,strokeLinejoin:`round`,children:[(0,y.jsx)(`path`,{d:`M20 450 81 116H106L139 472H111L83 195 47 454Z`,fill:`#1a3941`,strokeWidth:`5`}),(0,y.jsx)(`path`,{d:`M0 156 250 43 259 54 12 176ZM0 183 83 107 183 81 87 66 13 173M84 116 96 53 251 45M62 215 107 259 51 302 117 359 37 405`,fill:`none`,strokeWidth:`5`}),(0,y.jsx)(`path`,{d:`M0 166 253 49M239 52V144M244 52V144`,strokeWidth:`2`}),(0,y.jsx)(`path`,{d:`M233 141H250L247 152H237Z`,fill:`#193340`}),(0,y.jsx)(`path`,{d:`M242 151v7c12 9-5 17-8 5`,strokeWidth:`4`,fill:`none`}),(0,y.jsx)(`rect`,{x:`51`,y:`125`,width:`76`,height:`48`,rx:`4`,fill:`#193743`}),(0,y.jsx)(`path`,{d:`M65 136H83V151H65ZM90 136H112V151H90Z`,fill:`#ffcf82`})]})]}),(0,y.jsx)(`rect`,{width:`800`,height:`560`,fill:`url(#wh-dusk)`}),(0,y.jsx)(`circle`,{cx:`610`,cy:`221`,r:`77`,fill:`#ffe7a2`,opacity:`.64`}),(0,y.jsx)(`path`,{d:`M0 217H173L104 222H0M463 140H725L530 145H445M365 115H569L391 119M585 251H800V258H564Z`,fill:`#ffe5a6`,opacity:`.44`}),(0,y.jsx)(`path`,{d:`M0 252 67 266 163 200 237 254 317 221 422 297 590 245 624 260 755 183 800 216V357H0Z`,fill:`#39626a`}),(0,y.jsx)(`path`,{d:`M0 271Q143 251 221 308L480 324 659 277 729 258 800 217V339H0Z`,fill:`#244956`}),(0,y.jsx)(`path`,{d:`M0 323H800V339H0ZM50 354H280V361H50ZM530 375H750V378H530ZM615 349H740V353H615Z`,fill:`#eab477`,opacity:`.5`}),(0,y.jsx)(`g`,{fill:`none`,stroke:`#173c49`,strokeWidth:`3.5`,strokeLinecap:`round`,children:(0,y.jsx)(`path`,{d:`M506 90q12-4 20 6 4-11 16-12M561 101q8-3 14 4 3-8 10-9M456 154q7-4 12 1 4-6 12-6`})}),(0,y.jsx)(`use`,{href:`#wh-crane`,transform:`translate(785 112) scale(-.72 .72)`}),(0,y.jsx)(`use`,{href:`#wh-crane`,transform:`translate(3 15) scale(.91)`}),(0,y.jsx)(`path`,{d:`M0 326 100 321V415L740 425V351H800V560H0Z`,fill:`#142e37`}),(0,y.jsx)(`path`,{d:`M0 405H800V416H0Z`,fill:`#e1a966`}),Array.from({length:9},(e,t)=>(0,y.jsx)(`path`,{d:`M`+t*100+` 413l`+(t-4)*48+` 150`,stroke:`#77a39d`,opacity:`.22`,strokeWidth:`4`},t)),(0,y.jsx)(`path`,{d:`M0 434H800M0 466H800M0 513H800`,stroke:`#77a39d`,opacity:`.22`,strokeWidth:`4`})]})}var x=`realm-sokoban-progress-v1`,S=`realm-sokoban-best-pushes-v1`,C=g.length,w=[{label:`左`,symbol:`←`,x:-1,y:0,keys:[`arrowleft`,`a`]},{label:`上`,symbol:`↑`,x:0,y:-1,keys:[`arrowup`,`w`]},{label:`下`,symbol:`↓`,x:0,y:1,keys:[`arrowdown`,`s`]},{label:`右`,symbol:`→`,x:1,y:0,keys:[`arrowright`,`d`]}],T=e=>String.fromCharCode(65+e.x)+(e.y+1),E=`暫時找不到路線，試著撤銷或重設。`,D=e=>d(e.state.boxes,e.state.goals);function O(){let[e,t]=(0,s.useState)(0),[n,l]=(0,s.useState)(()=>v(0)),[d,f]=(0,s.useState)(``),[m,O]=(0,s.useState)(null),[k,A]=(0,s.useState)(1),[j,M]=(0,s.useState)({}),[N,P]=(0,s.useState)(!1),F=(0,s.useRef)(null),se=(0,s.useRef)(null),I=(0,s.useRef)(null),L=(0,s.useRef)(null),{state:R,steps:z,pushes:B}=n.turn,V=D(n.turn),H=e+1,U=_[e],W=j[H],G=!!n.checkpoint;i({open:N,dialogRef:F,initialFocus:`[aria-current='step']`,onEscape:()=>P(!1),returnFocus:se}),i({open:V,dialogRef:I,initialFocus:`button.primary`,returnFocus:`.sokoban-cell[tabindex='0']`}),(0,s.useEffect)(()=>{try{let e=ie(localStorage.getItem(S));queueMicrotask(()=>M(e));let t=JSON.parse(localStorage.getItem(x)??`{}`);Number.isInteger(t?.unlocked)&&queueMicrotask(()=>A(Math.max(1,Math.min(C,t.unlocked))))}catch{}},[]),(0,s.useEffect)(()=>{L.current?.contains(document.activeElement)&&L.current.querySelector(`.player`)?.focus({preventScroll:!0})},[R.player]);let K=()=>{O(null),f(``)},q=e=>{t(e),l(v(e)),P(!1),K()},J=e=>{if(e===n.turn)return;let t=ee(n,e);if(l(t),f(``),e.pushes!==B)if(O(null),D(e)){let t=Math.min(C,H+1);if(t>k){A(t);try{localStorage.setItem(x,JSON.stringify({unlocked:t}))}catch{}}if(!W||e.pushes<W){let t={...j,[H]:e.pushes};M(t);try{localStorage.setItem(S,JSON.stringify(t))}catch{}}a()}else{let n=e.state.boxes.find((e,t)=>e!==R.boxes[t]),r=n&&R.goals.some(e=>c(e)===c(n));o(t.checkpoint?110:r?660:185,r?.24:.11,`triangle`,.075)}},Y=(e,t)=>{!V&&!N&&J(u(n.turn,e,t))},X=(e=!1)=>{if(N)return;let t=te(n,e);t!==n&&(l(t),K(),e&&f(`已回到誤推前，試著換一邊推。`))};(0,s.useEffect)(()=>{let e=e=>{if(N||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented||e.target instanceof HTMLElement&&e.target.closest(`input,textarea,select,[contenteditable=true]`))return;let t=e.key.toLowerCase(),n=w.find(e=>e.keys.includes(t));n&&!V&&(e.preventDefault(),Y(n.x,n.y)),(t===`z`||t===`u`)&&(e.preventDefault(),X())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)});let ce=e=>{if(V||N)return;let t=e.x-R.player.x,r=e.y-R.player.y;if(Math.abs(t)+Math.abs(r)===1&&R.boxes.some(t=>c(t)===c(e))){Y(t,r);return}let i=p(R.player,e,R.walls,R.boxes,R);if(!i||i.length<2)return;let a=n.turn;for(let e=1;e<i.length;e++)a=u(a,i[e].x-i[e-1].x,i[e].y-i[e-1].y);J(a)},le=()=>{if(m){K();return}let e=ne(R);O(e),f(e?``:E)},ue=()=>{if(G){f(`死鎖警示 · 先回到誤推前，再換一個方向推。`);return}let e=h(R,6e4)?.[0];if(!e){f(E);return}Y(e.x,e.y),f(`已示範一步，可按 Z 撤銷。`)},de=new Set(R.walls.map(c)),fe=new Set(R.goals.map(c)),Z=new Set(R.boxes.map(c)),pe=c(R.player),me=R.boxes.filter(e=>fe.has(c(e))).length,Q=new Set(re(R,n.dead).map(c)),he=new Set(m?p(R.player,m.stand,R.walls,R.boxes,R)?.slice(1).map(c):[]),$=w.find(e=>m&&e.x===m.direction.x&&e.y===m.direction.y),ge=m&&$?pe===c(m.stand)?`站位正確，向`+$.label+`推箱子。`:`走到藍圈 `+T(m.stand)+`，再向`+$.label+`推。`:``,_e=G?d||`死鎖警示 · 紅叉箱推不回目標，可回到誤推前。`:ge||d||(Q.size?`紅叉是死格，往這裡推會卡住箱子。`:B>U?`仍可過關。想挑戰最少推數，可撤銷再試。`:`點地板自動走位，點身旁的箱子推動。`);return(0,y.jsxs)(`main`,{className:`sokoban-shell game-edition table-puzzle-edition sokoban-edition`,"data-ui-revision":`2026-12-14.2`,children:[(0,y.jsx)(ae,{}),(0,y.jsxs)(`header`,{className:`sokoban-header`,children:[(0,y.jsx)(`a`,{href:r(`/`),className:`sokoban-home`,children:`← 大廳`}),(0,y.jsxs)(`div`,{className:`sokoban-brand`,children:[(0,y.jsx)(b,{name:`crate`}),(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`small`,{children:`港灣貨棧 · 五十關挑戰`}),(0,y.jsx)(`h1`,{children:`推箱子 3D`})]})]}),(0,y.jsxs)(`div`,{className:`wh-nav`,children:[(0,y.jsxs)(`button`,{type:`button`,className:`sokoban-home`,ref:se,onClick:()=>P(!0),children:[`選關`,(0,y.jsxs)(`span`,{children:[` (`,H,`/`,C,`)`]})]}),(0,y.jsx)(`button`,{type:`button`,className:`sokoban-home`,onClick:()=>q(e),children:`重設`})]})]}),(0,y.jsxs)(`div`,{className:`puzzle-workbench`,children:[(0,y.jsxs)(`section`,{className:`puzzle-board-area`,"aria-label":`搬運工房`,children:[(0,y.jsxs)(`div`,{className:`wh-level`,children:[(0,y.jsxs)(`h2`,{children:[`第 `,String(H).padStart(2,`0`),` 關`]}),(0,y.jsxs)(`span`,{children:[`木箱到位 `,(0,y.jsxs)(`strong`,{children:[me,` / `,Z.size]})]})]}),(0,y.jsxs)(`div`,{className:`sokoban-viewport`,children:[(0,y.jsx)(oe,{}),(0,y.jsx)(`div`,{className:`wh-fit`,children:(0,y.jsx)(`div`,{ref:L,className:`sokoban-grid`,role:`grid`,"aria-label":`推箱子第 `+H+` 關盤面`,style:{"--columns":R.width,"--rows":R.height},children:Array.from({length:R.height},(e,t)=>(0,y.jsx)(`div`,{role:`row`,style:{display:`contents`},children:Array.from({length:R.width},(e,r)=>{let i={x:r,y:t},a=c(i),o=de.has(a),s=fe.has(a),l=Z.has(a),u=pe===a,d=l&&n.dead.has(a),f=Q.has(a),p=m&&a===c(m.stand),h=m&&a===c(m.box),g=m&&a===c(m.destination),_=o?`牆`:l?s?`箱子已在目標`:`箱子`:u?s?`玩家在目標`:`玩家`:s?`目標`:`地板`,v=d?`，卡在死格`:f?`，危險落點`:p?`，建議站位`:h?`，向`+$?.label+`推`:g?`，建議落點`:``;return(0,y.jsxs)(`button`,{type:`button`,className:[`sokoban-cell`,o?`wall`:`floor`,s&&`goal`,l&&`box`,u&&`player`,l&&s&&`on-goal`,(d||f)&&`wh-danger`,p&&`wh-stand`,g&&`wh-landing`].filter(Boolean).join(` `),onClick:()=>ce(i),role:`gridcell`,tabIndex:u?0:-1,"aria-label":T(i)+`，`+_+v,children:[o&&(0,y.jsx)(b,{name:`wall`}),s&&!l&&(0,y.jsx)(b,{name:`goal`}),l&&(0,y.jsx)(b,{name:`crate`}),l&&s&&(0,y.jsx)(b,{name:`tick`}),u&&(0,y.jsx)(b,{name:`worker`}),he.has(a)&&(0,y.jsx)(`i`,{className:`wh-dot`,"aria-hidden":`true`}),h&&(0,y.jsx)(`b`,{className:`wh-arrow`,"aria-hidden":`true`,children:$?.symbol}),(d||f)&&(0,y.jsx)(`b`,{className:`wh-cross`,"aria-hidden":`true`,children:`×`})]},a)})},t))})})]}),(0,y.jsxs)(`div`,{className:`wh-legend`,children:[(0,y.jsxs)(`span`,{children:[(0,y.jsx)(b,{name:`goal`}),`卸貨點`]}),(0,y.jsxs)(`span`,{children:[(0,y.jsx)(b,{name:`tick`}),`已到位`]}),(0,y.jsxs)(`span`,{children:[(0,y.jsx)(`i`,{"aria-hidden":`true`,children:`×`}),`死格`]})]})]}),(0,y.jsxs)(`aside`,{className:`puzzle-toolbox`,"aria-label":`搬運操作`,children:[(0,y.jsxs)(`div`,{className:`wh-ticket`,children:[(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`h2`,{children:`最少推數挑戰`}),(0,y.jsx)(`p`,{children:`只計推箱，不計走路。`})]}),(0,y.jsxs)(`div`,{className:`wh-seal`,children:[(0,y.jsx)(`strong`,{children:U}),` 推`]})]}),(0,y.jsxs)(`div`,{className:`sokoban-stats-bar`,children:[(0,y.jsxs)(`span`,{children:[`已推`,(0,y.jsx)(`strong`,{children:B})]}),(0,y.jsxs)(`span`,{children:[`步數`,(0,y.jsx)(`strong`,{children:z})]}),(0,y.jsxs)(`span`,{children:[`最佳推數`,(0,y.jsx)(`strong`,{children:W??`—`})]})]}),(0,y.jsx)(`div`,{className:`wh-notice`,"data-warning":G||Q.size>0&&!m,children:(0,y.jsx)(`p`,{role:`status`,children:_e})}),(0,y.jsxs)(`div`,{className:`wh-actions`,children:[(0,y.jsxs)(`button`,{type:`button`,onClick:()=>X(),disabled:!n.history.length,children:[`撤銷 (`,n.history.length,`)`]}),(0,y.jsx)(`button`,{type:`button`,onClick:ue,disabled:V,children:`提示一步`}),G?(0,y.jsx)(`button`,{type:`button`,className:`wh-rescue`,onClick:()=>X(!0),children:`回到誤推前`}):(0,y.jsx)(`button`,{type:`button`,className:`wh-guide`,"aria-pressed":!!m,onClick:le,disabled:V,children:m?`收起預覽`:`預覽一推`})]}),(0,y.jsx)(`div`,{className:`sokoban-controls`,role:`group`,"aria-label":`方向控制`,children:w.map(e=>(0,y.jsx)(`button`,{type:`button`,className:`dpad-btn`,onClick:()=>Y(e.x,e.y),"aria-label":`向`+e.label+`移動`,children:e.symbol},e.label))}),(0,y.jsx)(`p`,{className:`wh-keys`,children:`方向鍵或 WASD 移動 · Z 或 U 撤銷`})]})]}),V&&(0,y.jsx)(`div`,{className:`reversi-overlay`,children:(0,y.jsxs)(`div`,{className:`reversi-dialog`,ref:I,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`sokoban-victory-title`,tabIndex:-1,children:[(0,y.jsxs)(`div`,{className:`wh-stamp`,children:[(0,y.jsx)(b,{name:`crate`}),(0,y.jsx)(b,{name:`tick`})]}),(0,y.jsxs)(`h2`,{id:`sokoban-victory-title`,children:[`第 `,H,` 關通關！`]}),(0,y.jsxs)(`p`,{children:[`所有木箱已到位。本局 `,(0,y.jsxs)(`strong`,{children:[B,` 推`]}),`，共 `,z,` 步。`]}),(0,y.jsxs)(`p`,{className:`wh-result`,children:[B===U?`達成最少推數！`:`再少推 `+(B-U)+` 次就能達成挑戰。`,` 最佳 `,W,` 推`]}),(0,y.jsxs)(`div`,{className:`dialog-actions`,children:[(0,y.jsx)(`a`,{href:r(`/`),className:`reversi-home`,children:`返回大廳`}),(0,y.jsx)(`button`,{type:`button`,onClick:()=>q(e),children:`重試本關`}),(0,y.jsx)(`button`,{type:`button`,className:`primary`,onClick:()=>q(H<C?e+1:0),children:H<C?`進入下一關 →`:`從頭重溫`})]})]})}),N&&(0,y.jsx)(`div`,{className:`reversi-overlay`,children:(0,y.jsxs)(`div`,{className:`reversi-dialog wh-select`,ref:F,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`sokoban-selector-title`,tabIndex:-1,children:[(0,y.jsx)(`h2`,{id:`sokoban-selector-title`,children:`選擇推箱子關卡`}),(0,y.jsxs)(`p`,{children:[`已解鎖 `,k,` / `,C,` · 金星代表達成最少推數`]}),(0,y.jsx)(`div`,{className:`wh-levels`,children:g.map((t,n)=>{let r=j[n+1]===_[n],i=`最少 `+_[n]+` 推`+(j[n+1]?`，最佳 `+j[n+1]+` 推`:``);return(0,y.jsxs)(`button`,{type:`button`,disabled:n>=k,"aria-current":n===e?`step`:void 0,"aria-describedby":`wh-best-`+n,title:i,onClick:()=>q(n),children:[n+1,r&&(0,y.jsx)(`i`,{"aria-hidden":`true`,children:`★`}),(0,y.jsx)(`span`,{id:`wh-best-`+n,hidden:!0,children:i})]},n)})}),(0,y.jsx)(`div`,{className:`dialog-actions`,children:(0,y.jsx)(`button`,{type:`button`,className:`primary`,onClick:()=>P(!1),children:`關閉`})})]})})]})}export{O as default};