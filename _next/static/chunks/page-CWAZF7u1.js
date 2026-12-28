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
###########`.split(`,`),_=[1,4,4,2,7,2,9,3,9,6,2,4,2,4,4,5,6,5,5,8,7,4,5,7,10,6,6,6,4,8,6,10,2,6,5,4,6,17,3,5,8,2,8,3,3,4,2,3,4,9];function v(e){let t=l(g[e]);return{turn:{state:t,steps:0,pushes:0},history:[],dead:m(t),checkpoint:null}}function y(e,t){if(t===e.turn)return e;let n=t.pushes>e.turn.pushes&&t.state.boxes.some(t=>e.dead.has(c(t)));return{...e,turn:t,history:[e.turn,...e.history].slice(0,100),checkpoint:e.checkpoint??(n?e.turn:null)}}function b(e,t=!1){let n=t?e.checkpoint:e.history[0];if(!n)return e;let r=e.history.indexOf(n);return{...e,turn:n,history:r<0?[]:e.history.slice(r+1),checkpoint:n.state.boxes.some(t=>e.dead.has(c(t)))?e.checkpoint:null}}function ee(e,t){if(!e.boxes.some(e=>c(e)===c(t)))return[];let n=[];for(let[r,i]of[[0,-1],[0,1],[-1,0],[1,0]]){let a={x:t.x-r,y:t.y-i};if(!p(e.player,a,e.walls,e.boxes,e))continue;let o=f({...e,player:a},r,i)?.step.boxAfter;o&&n.push({stand:a,box:t,destination:o,direction:{x:r,y:i}})}return n}function x(e,t=6e4){let n=e;for(let r of h(e,t)??[]){let e=f(n,r.x,r.y);if(!e)return null;let{boxBefore:t,boxAfter:i}=e.step;if(t&&i)return{stand:n.player,box:t,destination:i,direction:r};n=e.nextState}return null}function te(e,t){let n=[];for(let r of e.boxes){let i=r.x-e.player.x,a=r.y-e.player.y;if(Math.abs(i)+Math.abs(a)!==1)continue;let o=f(e,i,a)?.step.boxAfter;o&&t.has(c(o))&&n.push(o)}return n}function ne(e){let t={};try{let n=JSON.parse(e??`{}`);n&&typeof n==`object`&&!Array.isArray(n)&&_.forEach((e,r)=>{let i=n[r+1];Number.isSafeInteger(i)&&i>=e&&(t[r+1]=i)})}catch{}return t}var S=n();function re(){return(0,S.jsx)(`svg`,{className:`wh-defs`,width:`0`,height:`0`,"aria-hidden":`true`,focusable:`false`,children:(0,S.jsxs)(`defs`,{children:[(0,S.jsx)(w,{}),(0,S.jsxs)(`linearGradient`,{id:`wh-plank`,x2:`0`,y2:`1`,children:[(0,S.jsx)(`stop`,{stopColor:`#ffc85d`}),(0,S.jsx)(`stop`,{offset:`1`,stopColor:`#b74e22`})]}),(0,S.jsxs)(`linearGradient`,{id:`wh-beam`,x2:`.18`,y2:`1`,children:[(0,S.jsx)(`stop`,{stopColor:`#fff0ad`}),(0,S.jsx)(`stop`,{offset:`.58`,stopColor:`#ffc164`}),(0,S.jsx)(`stop`,{offset:`1`,stopColor:`#e6953f`})]}),(0,S.jsxs)(`linearGradient`,{id:`wh-steel`,x2:`.25`,y2:`1`,children:[(0,S.jsx)(`stop`,{stopColor:`#6498ac`}),(0,S.jsx)(`stop`,{offset:`.42`,stopColor:`#42748d`}),(0,S.jsx)(`stop`,{offset:`1`,stopColor:`#24465c`})]}),(0,S.jsxs)(`linearGradient`,{id:`wh-helmet`,x2:`.4`,y2:`1`,children:[(0,S.jsx)(`stop`,{stopColor:`#fff68c`}),(0,S.jsx)(`stop`,{offset:`.6`,stopColor:`#ffbe22`}),(0,S.jsx)(`stop`,{offset:`1`,stopColor:`#f07817`})]}),(0,S.jsxs)(`linearGradient`,{id:`wh-deck`,x2:`.3`,y2:`1`,children:[(0,S.jsx)(`stop`,{stopColor:`#fff1c1`}),(0,S.jsx)(`stop`,{offset:`1`,stopColor:`#e5be86`})]}),(0,S.jsxs)(`symbol`,{id:`wh-floor`,viewBox:`0 0 80 80`,children:[(0,S.jsx)(`rect`,{width:`80`,height:`80`,fill:`url(#wh-deck)`}),(0,S.jsx)(`path`,{d:`M0 1h80M0 27h80M0 54h80M0 79h80`,fill:`none`,stroke:`#9c6b3e`,strokeOpacity:`.38`,strokeWidth:`1.4`}),(0,S.jsx)(`path`,{d:`M0 3h80M0 29h80M0 56h80`,fill:`none`,stroke:`#fff9cf`,strokeWidth:`1.6`}),(0,S.jsx)(`path`,{d:`M15 13q14 2 31-1t25 0M8 18h29M24 38q21-4 39 0M6 43q22-1 27 1t36 0M17 68h35m6 0h15`,fill:`none`,stroke:`#b47b37`,strokeOpacity:`.28`}),[5,72].map(e=>(0,S.jsxs)(`g`,{children:[(0,S.jsx)(`path`,{d:`M${e} 0v80`,stroke:`#926c43`,strokeOpacity:`.45`,strokeWidth:`2`}),(0,S.jsx)(`path`,{d:`M${e+2} 0v80`,stroke:`#fff9d4`,strokeWidth:`2`}),(0,S.jsx)(`path`,{d:`M${e} 6v3m0 60v3`,stroke:`#8e643e`,strokeWidth:`3`})]},e))]}),(0,S.jsxs)(`symbol`,{id:`wh-wall`,viewBox:`0 0 80 80`,children:[(0,S.jsx)(`path`,{fill:`#142933`,d:`M1 8 7 1H73L79 8V74L74 79H6L1 74Z`}),(0,S.jsx)(`path`,{fill:`#28404c`,d:`M3 52H77V72L72 77H8L3 72Z`}),(0,S.jsx)(`path`,{fill:`#264858`,d:`M4 64H76V70H4Z`}),(0,S.jsx)(`path`,{fill:`url(#wh-steel)`,stroke:`#263d48`,strokeWidth:`2`,d:`M2 9 9 2H71L78 9V58L71 65H9L2 58Z`}),(0,S.jsx)(`path`,{fill:`none`,stroke:`#badbd9`,strokeWidth:`2`,d:`M4 56V10L10 4H70L76 10`}),(0,S.jsx)(`path`,{d:`M6 56 11 61H69L75 55M13 71H66`,fill:`none`,stroke:`#182f38`,strokeWidth:`2`}),(0,S.jsx)(`path`,{d:`M19 14H61L66 19V46L61 52H19L14 47V19Z`,fill:`#233c49`,opacity:`.46`}),(0,S.jsx)(`path`,{d:`M20 17H60L64 21V46L60 50H20L16 46V21Z`,fill:`url(#wh-steel)`}),(0,S.jsx)(`path`,{d:`M24 25H56M24 32H56M24 39H56`,stroke:`#16374c`,strokeWidth:`4`,opacity:`.72`,strokeLinecap:`round`}),(0,S.jsx)(`path`,{d:`M12 63h56M66 7H42`,stroke:`#92caca`,strokeWidth:`1.4`,opacity:`.65`}),(0,S.jsx)(`path`,{d:`M10 45V17M68 20v17M20 10l3-3m2 3 3-3`,stroke:`#c0d7cd`,opacity:`.55`}),(0,S.jsx)(`path`,{d:`M25 27H55M25 34H55M25 41H55`,stroke:`#9fbdb6`,opacity:`.4`}),[10,70].map(e=>[11,55].map(t=>(0,S.jsxs)(`g`,{children:[(0,S.jsx)(`circle`,{cx:e,cy:t,r:`3.3`,fill:`#253a42`}),(0,S.jsx)(`circle`,{cx:e,cy:t-1,r:`2.1`,fill:`#f1d7a4`})]},e+`-`+t)))]}),(0,S.jsxs)(`symbol`,{id:`wh-mooring`,viewBox:`0 0 80 80`,children:[(0,S.jsx)(`path`,{d:`M40 12 60 20v15q0 14-20 20-20-6-20-20V20Z`,fill:`#204859`,stroke:`#82b6bd`,strokeWidth:`1.5`}),(0,S.jsxs)(`g`,{stroke:`#ffdb8c`,strokeWidth:`3.5`,strokeLinecap:`round`,fill:`none`,children:[(0,S.jsx)(`circle`,{cx:`40`,cy:`24`,r:`3.5`}),(0,S.jsx)(`path`,{d:`M40 28v18m-8-14h16m-19 6q10 16 22 0`})]}),(0,S.jsx)(`path`,{d:`m26 42 1-8 7 4Zm28 0-1-8-7 4Z`,fill:`#ffdb8c`}),(0,S.jsx)(`path`,{d:`M7 71h66`,stroke:`#f6b13d`,strokeWidth:`5`,strokeDasharray:`8 7`})]}),(0,S.jsxs)(`symbol`,{id:`wh-crate`,viewBox:`0 0 80 80`,children:[(0,S.jsx)(`path`,{d:`M5 9 10 3H70L75 9V71L70 77H10L5 71Z`,fill:`#743a20`,stroke:`#4d2c21`,strokeWidth:`3`}),(0,S.jsx)(`path`,{d:`M9 60H71V71H9Z`,fill:`#a85121`}),(0,S.jsx)(`path`,{d:`M16 66V74M62 66V74M38 67V74`,stroke:`#773a22`,strokeWidth:`3`}),(0,S.jsx)(`rect`,{x:`6`,y:`4`,width:`68`,height:`62`,rx:`5`,stroke:`#703a1f`,strokeWidth:`2`,fill:`url(#wh-plank)`}),(0,S.jsx)(`path`,{d:`M15 15H65V57H15Z`,stroke:`#975223`,strokeWidth:`4`,fill:`#da8437`}),(0,S.jsx)(`path`,{d:`M15 27H65M15 42H65M15 55H65`,stroke:`#884424`,strokeWidth:`3`}),(0,S.jsx)(`path`,{d:`M17 29H63M17 44H63M17 57H63`,stroke:`#f5ad50`,strokeWidth:`2`}),(0,S.jsx)(`path`,{d:`M16 20q11 4 29-1l19 2m-38 2h17M18 36q8-3 21-1t24 1M20 50q16 3 32-3l12 2M29 53h13`,fill:`none`,stroke:`#a54c20`,strokeWidth:`1.5`}),(0,S.jsx)(`path`,{d:`M15 17 65 59M65 17 15 59`,stroke:`#65301d`,strokeWidth:`14`}),(0,S.jsx)(`path`,{d:`M15 15 65 57M65 15 15 57`,stroke:`#733c22`,strokeWidth:`13`}),(0,S.jsx)(`path`,{d:`M15 14 65 56M65 14 15 56`,stroke:`url(#wh-beam)`,strokeWidth:`9`}),(0,S.jsx)(`path`,{d:`M63 13 15 53`,stroke:`#ffe8a0`,strokeWidth:`2`}),(0,S.jsx)(`path`,{d:`M8 8H72M8 61H72M11 9V61M69 9V61`,stroke:`url(#wh-beam)`,strokeWidth:`7`}),(0,S.jsx)(`path`,{d:`M8 5H72M8 58H72M8 10V56M66 10V56`,stroke:`#ffeda7`,strokeWidth:`1.8`}),(0,S.jsx)(`path`,{d:`M21 11h16m12-2h10M9 26v17M22 61h16m4 1h13M58 19 43 32M33 41 18 54`,stroke:`#99471c`,strokeWidth:`1.2`,opacity:`.68`}),(0,S.jsx)(`path`,{d:`m31 34 10-8 9 9-10 9Z`,fill:`#ab5828`,stroke:`#fbb851`,strokeWidth:`1.8`}),(0,S.jsx)(`circle`,{cx:`40`,cy:`35`,r:`3.7`,fill:`#613b2a`}),(0,S.jsx)(`circle`,{cx:`40`,cy:`34`,r:`2.4`,fill:`#ffe495`}),[7,60].map(e=>[5,51].map(t=>(0,S.jsxs)(`g`,{transform:`translate(`+e+` `+t+`)`,children:[(0,S.jsx)(`rect`,{width:`13`,height:`13`,rx:`2`,fill:`#403039`}),(0,S.jsx)(`path`,{d:`M2 10V1H12V7L7 11Z`,fill:`#6b5450`}),(0,S.jsx)(`path`,{d:`M1 12V1H12`,stroke:`#ffe1a8`,strokeWidth:`2`,fill:`none`}),(0,S.jsx)(`circle`,{cx:`7`,cy:`7`,r:`2`,fill:`#ffcf72`})]},e+`-`+t)))]}),(0,S.jsxs)(`symbol`,{id:`wh-goal`,viewBox:`0 0 80 80`,children:[(0,S.jsx)(`path`,{d:`M8 26V9H26M54 9H72V26M72 54V71H54M26 71H8V54`,fill:`none`,stroke:`#98381d`,strokeWidth:`6`}),(0,S.jsx)(`path`,{d:`M10 26V11H26M54 11H70V26M70 54V69H54M26 69H10V54`,fill:`none`,stroke:`#fffbcc`,strokeWidth:`2`}),(0,S.jsx)(`circle`,{cx:`40`,cy:`40`,r:`22`,fill:`#fff0c6`,stroke:`#c34422`,strokeWidth:`5`}),(0,S.jsx)(`path`,{d:`M40 18a22 22 0 1 1-.1 0`,stroke:`#ffcd7b`,fill:`none`,strokeWidth:`2`,strokeDasharray:`7 10.28`}),(0,S.jsx)(`path`,{d:`M28 40 40 28 52 40 40 52Z`,fill:`#cb4625`}),(0,S.jsx)(`circle`,{cx:`40`,cy:`40`,r:`4`,fill:`#fff3c6`})]}),(0,S.jsxs)(`symbol`,{id:`wh-tick`,viewBox:`0 0 80 80`,children:[(0,S.jsx)(`path`,{d:`m20 46-3 28 13-7 8 9 5-26 6 26 6-9 12 6-6-29Z`,fill:`#086553`,stroke:`#053e3d`,strokeWidth:`2`}),(0,S.jsx)(`circle`,{cx:`40`,cy:`36`,r:`26`,fill:`#ffdd85`,stroke:`#063e39`,strokeWidth:`3`}),(0,S.jsx)(`circle`,{cx:`40`,cy:`36`,r:`22`,fill:`#117358`,stroke:`#fffcde`,strokeWidth:`2.5`}),(0,S.jsx)(`path`,{d:`M28 36 37 45 53 28`,fill:`none`,stroke:`#fff8c0`,strokeWidth:`7`,strokeLinecap:`round`,strokeLinejoin:`round`})]}),(0,S.jsxs)(`symbol`,{id:`wh-worker`,viewBox:`0 0 80 80`,children:[(0,S.jsx)(`ellipse`,{cx:`40`,cy:`72`,rx:`31`,ry:`6`,opacity:`.27`,fill:`#48281e`}),(0,S.jsxs)(`g`,{stroke:`#302530`,strokeWidth:`3`,strokeLinejoin:`round`,children:[(0,S.jsx)(`path`,{d:`M23 62h14v12H17q-4-7 6-12Zm34 0H43v12h20q4-7-6-12Z`,fill:`#793823`}),(0,S.jsx)(`path`,{fill:`#116482`,d:`M15 58q-5-9 9-16h32q15 6 10 16l-9 2v6H23v-6Z`}),(0,S.jsx)(`path`,{d:`M26 45v17m28-17v17`,stroke:`#f6c247`,strokeWidth:`6`}),(0,S.jsx)(`path`,{d:`M22 45 39 56 58 45l13 5-3-12-14 4Z`,fill:`#e14a32`}),(0,S.jsx)(`path`,{d:`M10 55q-1-6 5-6l7 3q5 10-6 11-6 0-6-8Zm60 0q1-6-5-6l-7 3q-5 10 6 11 6 0 6-8Z`,fill:`#fff5ce`}),(0,S.jsx)(`path`,{d:`M14 34Q8 13 39 11q32 0 27 23l-5 8-43 1Z`,fill:`#4c2b22`}),(0,S.jsx)(`path`,{d:`M18 34q-7-6-8 3 0 8 8 7 4 7 22 7t22-7q8 1 8-7-1-9-8-3l-2-9H20Z`,fill:`#ffd59c`}),(0,S.jsx)(`path`,{d:`M12 26Q13 5 40 4 67 5 68 26`,fill:`url(#wh-helmet)`}),(0,S.jsx)(`path`,{d:`M34 23V5Q40 0 46 5V23`,fill:`#ffd546`}),(0,S.jsx)(`path`,{d:`M9 23q31-5 62 0 5 4 0 8l-31-2-31 2q-5-4 0-8Z`,fill:`#f2a12a`})]}),(0,S.jsx)(`path`,{d:`M17 20q3-8 12-9M12 25q29-4 56 0`,fill:`none`,stroke:`#fff6ba`,strokeWidth:`3`,strokeLinecap:`round`}),(0,S.jsx)(`circle`,{cx:`40`,cy:`16`,r:`7`,fill:`#174658`,stroke:`#ffe59c`,strokeWidth:`2`}),(0,S.jsx)(`path`,{d:`M40 11v9m-4-4q4 7 8 0m-7-2h6`,stroke:`#ffe6a8`,strokeWidth:`1.6`,fill:`none`}),(0,S.jsx)(`path`,{d:`M29 35v4m22-4v4`,stroke:`#342834`,strokeWidth:`6`,strokeLinecap:`round`}),(0,S.jsx)(`circle`,{cx:`28`,cy:`34`,r:`1.3`,fill:`#fff`}),(0,S.jsx)(`circle`,{cx:`50`,cy:`34`,r:`1.3`,fill:`#fff`}),(0,S.jsx)(`path`,{d:`M35 42q5 6 10 0`,stroke:`#8b382b`,strokeWidth:`2.6`,fill:`none`,strokeLinecap:`round`}),(0,S.jsx)(`path`,{d:`M21 42h4m30 0h4`,stroke:`#ff9971`,strokeWidth:`4`,strokeLinecap:`round`}),(0,S.jsx)(`rect`,{x:`34`,y:`56`,width:`12`,height:`6`,rx:`1.5`,fill:`#0a394a`,stroke:`#e9bd65`,strokeWidth:`1.5`})]})]})})}function C({name:e}){return(0,S.jsx)(`svg`,{className:`wh-tile wh-`+e,viewBox:`0 0 80 80`,"aria-hidden":`true`,focusable:`false`,children:(0,S.jsx)(`use`,{href:`#wh-`+e})})}function w(){return(0,S.jsxs)(`g`,{id:`wh-port`,children:[(0,S.jsxs)(`defs`,{children:[(0,S.jsxs)(`linearGradient`,{id:`wh-clear`,x2:`0`,y2:`1`,children:[(0,S.jsx)(`stop`,{stopColor:`#266795`}),(0,S.jsx)(`stop`,{offset:`.53`,stopColor:`#6ec6ce`}),(0,S.jsx)(`stop`,{offset:`1`,stopColor:`#ffeab2`})]}),(0,S.jsxs)(`linearGradient`,{id:`wh-sea`,x2:`.1`,y2:`1`,children:[(0,S.jsx)(`stop`,{stopColor:`#48c9ca`}),(0,S.jsx)(`stop`,{offset:`.4`,stopColor:`#108d9c`}),(0,S.jsx)(`stop`,{offset:`1`,stopColor:`#104660`})]}),(0,S.jsxs)(`linearGradient`,{id:`wh-tower`,x2:`1`,y2:`.04`,children:[(0,S.jsx)(`stop`,{stopColor:`#c5bca7`}),(0,S.jsx)(`stop`,{offset:`.48`,stopColor:`#fff1c6`}),(0,S.jsx)(`stop`,{offset:`1`,stopColor:`#fffdea`})]}),(0,S.jsxs)(`pattern`,{id:`wh-quay-wood`,width:`330`,height:`55`,patternUnits:`userSpaceOnUse`,children:[(0,S.jsx)(`rect`,{width:`330`,height:`55`,fill:`#99603e`}),(0,S.jsx)(`path`,{d:`M0 5h330v42H0Z`,fill:`#ba8051`}),(0,S.jsx)(`path`,{d:`M0 5h330M15 18q22-6 78-1t91-3m34 5h94M54 42l209-2`,fill:`none`,stroke:`#d99c61`,strokeWidth:`3`}),(0,S.jsx)(`path`,{d:`M0 50h330M0 30q132-8 198 0t141-3M8 5v43`,fill:`none`,stroke:`#683c32`,strokeWidth:`3`}),(0,S.jsxs)(`g`,{fill:`#593831`,children:[(0,S.jsx)(`circle`,{cx:`17`,cy:`14`,r:`3`}),(0,S.jsx)(`circle`,{cx:`17`,cy:`40`,r:`3`}),(0,S.jsx)(`circle`,{cx:`325`,cy:`14`,r:`3`})]})]}),(0,S.jsxs)(`g`,{id:`wh-cloud`,children:[(0,S.jsx)(`path`,{d:`M0 63q9-21 49-19 11-39 52-27 47-51 86 4 34-13 53 17 54 0 73 20Z`,fill:`#fff7db`}),(0,S.jsx)(`path`,{d:`M0 63q60-12 87-7 47-22 74-5 33-19 63-5l89 12ZM49 78l82-4 71 4Z`,fill:`#d0e8dd`})]}),(0,S.jsxs)(`g`,{id:`wh-gull`,children:[(0,S.jsx)(`path`,{d:`M-17 2q12-11 20 0 12-20 30-10Q13-8 5 8-3 1-17 2Z`,fill:`#14384c`}),(0,S.jsx)(`path`,{d:`M-17 0Q-7-11 2 1 16-18 33-10 16-11 4 5-6-2-17 0Z`,fill:`#fffbe6`})]}),(0,S.jsxs)(`g`,{id:`wh-gantry`,stroke:`#163a49`,strokeLinejoin:`round`,children:[(0,S.jsx)(`path`,{d:`M0 366 46 73h31l52 293h-25L58 113 25 366Z`,fill:`#d36339`,strokeWidth:`6`}),(0,S.jsx)(`path`,{d:`M28 349 92 304 38 259 80 210 49 169 70 142`,stroke:`#9d4829`,strokeWidth:`7`,fill:`none`}),(0,S.jsx)(`path`,{d:`M-12 96 42 28l197 5-1 18L63 63 0 107Z`,fill:`#efa13a`,strokeWidth:`4`}),(0,S.jsx)(`path`,{d:`m48 55 14-22 17 19 16-18 16 16 19-14 14 13 18-13 14 11 18-12 13 11 15-10 11 10`,strokeWidth:`4`,fill:`none`}),(0,S.jsx)(`path`,{d:`M36 30 60-12 227 33M60-12l114 47M210 52v88m9-88v88`,fill:`none`,strokeWidth:`3`}),(0,S.jsx)(`path`,{d:`M205 136h19l-4 14h-12Zm10 13v6q14 14-7 13l-3-6`,fill:`#294856`,strokeWidth:`4`}),(0,S.jsx)(`rect`,{x:`20`,y:`63`,width:`80`,height:`54`,rx:`5`,fill:`#ec9143`,strokeWidth:`5`}),(0,S.jsx)(`path`,{fill:`#215069`,strokeWidth:`3`,d:`M29 73h19v19H29Zm28 0h34v19H57Z`}),(0,S.jsx)(`path`,{d:`m65 89 10-13m0 13 10-13m-51 9 7-9`,stroke:`#b9ebee`,strokeWidth:`3`}),(0,S.jsx)(`path`,{d:`M28 100h65m-60 6h36`,fill:`none`,strokeWidth:`3`})]}),(0,S.jsxs)(`g`,{id:`wh-tug`,stroke:`#143248`,strokeWidth:`4`,strokeLinejoin:`round`,children:[(0,S.jsx)(`path`,{d:`M15 32h93l9 35H17Z`,fill:`#fff6ce`}),(0,S.jsx)(`path`,{d:`M38 38V8h51v31ZM34 8h61`,fill:`#e6a04b`}),(0,S.jsx)(`path`,{d:`M50 8v-32l33 8-33 7Z`,fill:`#e85136`}),(0,S.jsx)(`path`,{d:`M47 16h10v12H47Zm20 0h12v12H67Z`,fill:`#153a51`}),(0,S.jsx)(`path`,{d:`M-8 50h80l69-11-21 41H16Z`,fill:`#c45135`}),(0,S.jsx)(`path`,{d:`M0 56h76l56-9M9 69h110`,stroke:`#ffddb0`,strokeWidth:`4`}),[26,60,96].map(e=>(0,S.jsx)(`circle`,{cx:e,cy:`57`,r:`9`,fill:`#415d61`,strokeWidth:`6`},e)),(0,S.jsx)(`path`,{d:`M-24 79h161m-146 9h91`,stroke:`#c6fff2`,strokeWidth:`4`})]})]}),(0,S.jsx)(`path`,{fill:`url(#wh-clear)`,d:`M0 0h1600v568H0Z`}),(0,S.jsx)(`use`,{href:`#wh-cloud`,transform:`translate(-99 175) scale(.96)`}),(0,S.jsx)(`use`,{href:`#wh-cloud`,transform:`translate(898 104) scale(1.2)`}),(0,S.jsx)(`use`,{href:`#wh-cloud`,transform:`translate(1346 255) scale(.94)`}),(0,S.jsx)(`use`,{href:`#wh-cloud`,transform:`translate(292 213) scale(1.8)`}),(0,S.jsx)(`use`,{href:`#wh-gull`,transform:`translate(72 189) rotate(-12)`}),(0,S.jsx)(`use`,{href:`#wh-gull`,transform:`translate(116 169) scale(.72)`}),(0,S.jsx)(`use`,{href:`#wh-gull`,transform:`translate(1149 181) rotate(8)`}),(0,S.jsx)(`use`,{href:`#wh-gull`,transform:`translate(1210 149) scale(1.18)`}),(0,S.jsx)(`use`,{href:`#wh-gull`,transform:`translate(1265 164) scale(.64)`}),(0,S.jsx)(`path`,{fill:`#5a9aa1`,d:`M0 472 84 408 261 494 462 392 638 460 759 412 912 468 1190 357 1321 475 1600 369V570H0Z`}),(0,S.jsx)(`path`,{fill:`#437587`,d:`M0 514 171 461 473 493 652 434 793 521 1023 440 1350 527 1600 450V570H0Z`}),(0,S.jsx)(`path`,{d:`M0 534h1600v316H0Z`,fill:`url(#wh-sea)`}),Array.from({length:101},(e,t)=>(0,S.jsx)(`path`,{d:`M${t*373%1600} ${541+t*137%270}h${13+t*37%90}`,stroke:t%3?`#b0f9e3`:`#ffeca5`,strokeWidth:2+t%3,strokeLinecap:`round`,opacity:.31+t%4*.1},t)),(0,S.jsx)(`use`,{href:`#wh-gantry`,transform:`translate(7 251) scale(.85)`}),(0,S.jsx)(`path`,{d:`M0 553h271v22H0Zm0 35h184v8H0Z`,fill:`#3f474b`}),(0,S.jsxs)(`g`,{transform:`translate(1518 521)`,stroke:`#17384b`,strokeLinejoin:`round`,children:[(0,S.jsx)(`path`,{d:`M-53 0-30-192h60L53 0Z`,fill:`url(#wh-tower)`,strokeWidth:`5`}),(0,S.jsx)(`path`,{d:`M-49-39h98l-6-46h-86Zm11-91h76l-5-43h-66Z`,fill:`#e34a37`}),(0,S.jsx)(`path`,{d:`M-10-152h20v15h-20Zm0 128a10 10 0 0 1 20 0V0h-20Zm3-101H7v18H-7Z`,fill:`#184257`}),(0,S.jsx)(`path`,{d:`M-11-190-35-3h-16l22-187Z`,fill:`#3f3733`,opacity:`.17`,stroke:`none`}),(0,S.jsx)(`path`,{d:`M-45-207h90v17h-90Zm18-42h54v42h-54Z`,fill:`#f6a33d`,strokeWidth:`5`}),(0,S.jsx)(`path`,{d:`M-33-250 0-275l33 25Zm33-23v-33l34 7-34 7`,fill:`#e34a37`,strokeWidth:`4`}),(0,S.jsx)(`path`,{d:`M-11-248v40m22-40v40m-55 0v-17h16m71 17v-17H27`,fill:`none`,strokeWidth:`4`}),(0,S.jsx)(`path`,{d:`m-8-243 13 4-11 20Z`,stroke:`none`,fill:`#fff5b5`})]}),(0,S.jsx)(`path`,{d:`M1388 538l46-22 35 2 28-15 22 8 23-9 58 12v52l-100-18Z`,fill:`#234e57`}),(0,S.jsx)(`path`,{d:`m1464 526 39-12 20 6 11-8 38-3-15 11-33 6Z`,fill:`#64968a`}),(0,S.jsx)(`use`,{href:`#wh-tug`,transform:`translate(14 616) scale(.89)`}),(0,S.jsx)(`use`,{href:`#wh-tug`,transform:`translate(1582 578) scale(-.76 .76)`}),(0,S.jsx)(`path`,{d:`M0 776h1600v224H0Z`,fill:`url(#wh-quay-wood)`}),(0,S.jsx)(`path`,{d:`M0 776h1600`,stroke:`#5a3c33`,strokeWidth:`14`}),(0,S.jsx)(`path`,{d:`M0 768h1600`,stroke:`#ffce81`,strokeWidth:`6`}),[51,1549].map(e=>(0,S.jsxs)(`g`,{transform:`translate(${e} 734)`,children:[(0,S.jsx)(`rect`,{x:`-29`,y:`0`,width:`58`,height:`152`,rx:`7`,fill:`#76402b`,stroke:`#422e28`,strokeWidth:`4`}),(0,S.jsx)(`path`,{d:`M-20 5v117M-8 55v83M19 31v110`,stroke:`#a76341`,strokeWidth:`5`}),(0,S.jsx)(`ellipse`,{rx:`30`,ry:`11`,fill:`#f3ae66`,stroke:`#663d2c`,strokeWidth:`4`}),(0,S.jsx)(`ellipse`,{rx:`18`,ry:`6`,fill:`none`,stroke:`#ac643e`,strokeWidth:`3`}),(0,S.jsx)(`path`,{d:`M-30 29h60m-60 12h60m-60 12h60`,stroke:`#fbce80`,strokeWidth:`10`,strokeLinecap:`round`})]},e)),(0,S.jsx)(`path`,{d:`M50 776q115 195 396 122 362 170 661 3t442-125`,fill:`none`,stroke:`#68412f`,strokeWidth:`18`}),(0,S.jsx)(`path`,{d:`M50 772q115 195 396 122 362 170 661 3t442-125`,fill:`none`,stroke:`#ffd88a`,strokeWidth:`12`}),(0,S.jsx)(`path`,{d:`M50 772q115 195 396 122 362 170 661 3t442-125`,fill:`none`,stroke:`#be874d`,strokeDasharray:`3 10`,strokeWidth:`12`}),(0,S.jsxs)(`g`,{transform:`translate(1472 871) rotate(-16)`,fill:`none`,children:[(0,S.jsx)(`circle`,{r:`78`,stroke:`#573e37`,strokeWidth:`44`}),(0,S.jsx)(`circle`,{r:`78`,stroke:`#fff3ca`,strokeWidth:`37`}),(0,S.jsx)(`circle`,{r:`78`,stroke:`#df4635`,strokeWidth:`37`,strokeDasharray:`60 62.52`}),(0,S.jsx)(`circle`,{r:`88`,stroke:`#fff`,strokeOpacity:`.47`,strokeWidth:`5`}),(0,S.jsx)(`circle`,{r:`102`,stroke:`#744931`,strokeWidth:`6`})]})]})}function ie(){return(0,S.jsxs)(`svg`,{className:`wh-quay`,viewBox:`0 0 1600 1000`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:[(0,S.jsx)(`use`,{href:`#wh-port`}),(0,S.jsx)(`path`,{d:`M0 0h1600v82Q850 160 0 82Z`,fill:`#082b42`,opacity:`.94`}),(0,S.jsx)(`path`,{d:`M0 82Q850 160 1600 82`,fill:`none`,stroke:`#eebd74`,strokeWidth:`4`}),Array.from({length:16},(e,t)=>{let n=40+t*100;return(0,S.jsx)(`path`,{transform:`translate(${n} ${83+38*(1-((n-800)/800)**2)})`,d:`M-16 0h32L0 30Z`,fill:[`#e6563b`,`#ffda7d`,`#eaf5e1`,`#227085`][t%4],stroke:`#1c4156`,strokeWidth:`2`},t)})]})}function ae(){return(0,S.jsxs)(`svg`,{className:`wh-harbor`,"aria-hidden":`true`,focusable:`false`,viewBox:`0 0 800 560`,preserveAspectRatio:`none`,children:[(0,S.jsx)(`use`,{className:`wh-inner-bay`,href:`#wh-port`,transform:`scale(.5 .56)`}),(0,S.jsxs)(`g`,{className:`wh-workshop`,children:[(0,S.jsx)(`path`,{fill:`url(#wh-clear)`,d:`M0 0h800v290H0Z`}),(0,S.jsx)(`use`,{href:`#wh-cloud`,transform:`translate(166 42) scale(.8)`}),(0,S.jsx)(`use`,{href:`#wh-cloud`,transform:`translate(519 87) scale(.64)`}),(0,S.jsx)(`use`,{href:`#wh-gull`,transform:`translate(429 68) scale(.72)`}),(0,S.jsx)(`use`,{href:`#wh-gull`,transform:`translate(472 47) scale(.51)`}),(0,S.jsx)(`path`,{fill:`#558697`,d:`m0 185 139-52 105 57 77-42 288 71 191-53v132H0Z`}),(0,S.jsx)(`path`,{fill:`url(#wh-sea)`,d:`M0 269h800v291H0Z`}),(0,S.jsx)(`use`,{href:`#wh-gantry`,transform:`translate(635 105) scale(-.52 .52)`}),(0,S.jsx)(`path`,{d:`M0 287h800v273H0Z`,fill:`url(#wh-quay-wood)`}),(0,S.jsx)(`path`,{d:`M0 0h800v32H0ZM0 25h59v425H0Zm741 0h59v450h-59Z`,fill:`#193849`}),(0,S.jsx)(`path`,{d:`M0 20h800M0 133 102 31m698 108L688 31M28 34v392m746-394v401`,stroke:`#426475`,strokeWidth:`18`}),(0,S.jsx)(`path`,{d:`M5 5h790M0 34h800M12 43v376m777-376v372`,stroke:`#15283a`,strokeWidth:`6`}),(0,S.jsx)(`path`,{d:`M0 37h800M27 128v69m747-69v69`,stroke:`#ffb455`,strokeWidth:`5`,strokeDasharray:`18 9`}),[98,702].map(e=>(0,S.jsxs)(`g`,{transform:`translate(${e} 26)`,children:[(0,S.jsx)(`path`,{d:`M0 0v55`,stroke:`#113049`,strokeWidth:`5`}),(0,S.jsx)(`circle`,{cy:`66`,r:`13`,fill:`#fff2a6`}),(0,S.jsx)(`path`,{d:`M-27 66q0-7 15-12V44h24v10q15 6 15 12Z`,fill:`#ba542e`,stroke:`#183644`,strokeWidth:`4`})]},e)),(0,S.jsx)(`path`,{d:`M0 410h800v150H0Z`,fill:`#183545`}),(0,S.jsx)(`path`,{d:`M0 411h800M0 491h800M0 535h800`,stroke:`#365262`,strokeWidth:`4`}),(0,S.jsx)(`path`,{d:`M0 468h800M0 478h800M0 540h800M0 550h800`,stroke:`#829598`,strokeWidth:`3`}),(0,S.jsx)(`path`,{d:`M0 459h800M0 531h800`,stroke:`#0b2131`,strokeWidth:`6`,strokeDasharray:`8 21`}),(0,S.jsx)(`path`,{d:`M0 441h800`,stroke:`#dda446`,strokeWidth:`9`,strokeDasharray:`24 12`}),(0,S.jsx)(`path`,{d:`M38 461V214m724 0v247`,stroke:`#183b4e`,strokeWidth:`14`}),(0,S.jsx)(`path`,{d:`M38 461V214m724 0v247`,stroke:`#f2ac49`,strokeWidth:`12`,strokeDasharray:`16 12`})]})]})}var oe=`realm-sokoban-progress-v1`,se=`realm-sokoban-best-pushes-v1`,T=g.length,E=[{label:`左`,symbol:`←`,x:-1,y:0,keys:[`arrowleft`,`a`]},{label:`上`,symbol:`↑`,x:0,y:-1,keys:[`arrowup`,`w`]},{label:`下`,symbol:`↓`,x:0,y:1,keys:[`arrowdown`,`s`]},{label:`右`,symbol:`→`,x:1,y:0,keys:[`arrowright`,`d`]}],D=e=>String.fromCharCode(65+e.x)+(e.y+1),ce=`暫時找不到路線，試著撤銷或重設。`,le=e=>d(e.state.boxes,e.state.goals);function O(){let[e,t]=(0,s.useState)(0),[n,l]=(0,s.useState)(()=>v(0)),[d,f]=(0,s.useState)(``),[m,w]=(0,s.useState)(null),[O,k]=(0,s.useState)(null),[A,ue]=(0,s.useState)(1),[j,de]=(0,s.useState)({}),[M,N]=(0,s.useState)(!1),P=(0,s.useRef)(null),fe=(0,s.useRef)(null),pe=(0,s.useRef)(null),F=(0,s.useRef)(null),{state:I,steps:me,pushes:L}=n.turn,R=le(n.turn),z=e+1,B=_[e],V=j[z],H=O?ee(I,O):[],U=new Set(I.boxes.map(c)),W=!!n.checkpoint;i({open:M,dialogRef:P,initialFocus:`[aria-current='step']`,onEscape:()=>N(!1),returnFocus:fe}),i({open:R,dialogRef:pe,initialFocus:`button.primary`,returnFocus:`.sokoban-cell[tabindex='0']`}),(0,s.useEffect)(()=>{try{let e=ne(localStorage.getItem(se));queueMicrotask(()=>de(e));let t=JSON.parse(localStorage.getItem(oe)??`{}`);Number.isInteger(t?.unlocked)&&queueMicrotask(()=>ue(Math.max(1,Math.min(T,t.unlocked))))}catch{}},[]),(0,s.useEffect)(()=>{F.current?.contains(document.activeElement)&&F.current.querySelector(`.player`)?.focus({preventScroll:!0})},[I.player]);let G=()=>{k(null),w(null),f(``)},K=e=>{t(e),l(v(e)),N(!1),G()},he=e=>{if(e===n.turn)return;let t=y(n,e);if(l(t),f(``),e.pushes!==L)if(k(null),w(null),le(e)){let t=Math.min(T,z+1);if(t>A){ue(t);try{localStorage.setItem(oe,JSON.stringify({unlocked:t}))}catch{}}if(!V||e.pushes<V){let t={...j,[z]:e.pushes};de(t);try{localStorage.setItem(se,JSON.stringify(t))}catch{}}a()}else{let n=e.state.boxes.find((e,t)=>e!==I.boxes[t]),r=n&&I.goals.some(e=>c(e)===c(n));o(t.checkpoint?110:r?660:185,r?.24:.11,`triangle`,.075)}},q=(e,t)=>{!R&&!M&&he(u(n.turn,e,t))},J=(e=!1)=>{if(M)return;let t=b(n,e);t!==n&&(l(t),G(),e&&f(`已回到誤推前，試著換一邊推。`))};(0,s.useEffect)(()=>{let e=e=>{if(M||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented||e.target instanceof HTMLElement&&e.target.closest(`input,textarea,select,[contenteditable=true]`))return;let t=e.key.toLowerCase(),n=E.find(e=>e.keys.includes(t));n&&!R&&(e.preventDefault(),q(n.x,n.y)),(t===`z`||t===`u`)&&(e.preventDefault(),J())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)});let ge=e=>{if(R||M)return;let t=e.x-I.player.x,r=e.y-I.player.y;if(U.has(c(e))){Math.abs(t)+Math.abs(r)===1?q(t,r):W||(G(),(!O||c(O)!==c(e))&&k(e));return}let i=p(I.player,e,I.walls,I.boxes,I);if(!i||i.length<2)return;let a=n.turn;for(let e=1;e<i.length;e++)a=u(a,i[e].x-i[e-1].x,i[e].y-i[e-1].y);he(a)},_e=()=>{if(m){G();return}k(null);let e=x(I);w(e),f(e?``:ce)},ve=()=>{if(W){f(`死鎖警示 · 先回到誤推前，再換一個方向推。`);return}k(null);let e=h(I,6e4)?.[0];if(!e){f(ce);return}q(e.x,e.y),f(`已示範一步，可按 Z 撤銷。`)},ye=new Set(I.walls.map(c)),be=new Set(I.goals.map(c)),Y=c(I.player),xe=I.boxes.filter(e=>be.has(c(e))).length,X=new Set(te(I,n.dead).map(c)),Z=H.find(e=>c(e.stand)===Y),Q=Z&&n.dead.has(c(Z.destination)),Se=Z?Q?`小心！推到 `+D(Z.destination)+` 會卡在死格。`:`已就位，點 `+D(Z.box)+` 箱推到 `+D(Z.destination)+`。`:O&&(H.length?D(O)+` 箱 · 點箭頭走位，再點箱推。`+(H.some(e=>n.dead.has(c(e.destination)))?`紅色驚嘆號會推入死格。`:``):D(O)+` 箱暫時推不動，試著先移開其他箱子。`),Ce=new Set(m?p(I.player,m.stand,I.walls,I.boxes,I)?.slice(1).map(c):[]),$=E.find(e=>m&&e.x===m.direction.x&&e.y===m.direction.y),we=m&&$?Y===c(m.stand)?`站位正確，向`+$.label+`推箱子。`:`走到藍圈 `+D(m.stand)+`，再向`+$.label+`推。`:``,Te=W?d||`死鎖警示 · 紅叉箱推不回目標，可回到誤推前。`:Se||we||d||(X.size?`紅叉是死格，往這裡推會卡住箱子。`:L>B?`仍可過關。想挑戰最少推數，可撤銷再試。`:`點地板走位，點遠箱看站位，點身旁的箱子推動。`);return(0,S.jsxs)(`main`,{className:`sokoban-shell game-edition table-puzzle-edition sokoban-edition`,"data-ui-revision":`2026-12-27.4`,children:[(0,S.jsx)(re,{}),(0,S.jsx)(ie,{}),(0,S.jsxs)(`header`,{className:`sokoban-header`,children:[(0,S.jsx)(`a`,{href:r(`/`),className:`sokoban-home`,children:`← 大廳`}),(0,S.jsxs)(`div`,{className:`sokoban-brand`,children:[(0,S.jsx)(C,{name:`crate`}),(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`small`,{children:`港灣貨棧 · 五十關挑戰`}),(0,S.jsx)(`h1`,{children:`推箱子 3D`})]})]}),(0,S.jsxs)(`div`,{className:`wh-nav`,children:[(0,S.jsxs)(`button`,{type:`button`,className:`sokoban-home`,ref:fe,onClick:()=>N(!0),children:[`選關`,(0,S.jsxs)(`span`,{children:[` (`,z,`/`,T,`)`]})]}),(0,S.jsx)(`button`,{type:`button`,className:`sokoban-home`,onClick:()=>K(e),children:`重設`})]})]}),(0,S.jsxs)(`div`,{className:`puzzle-workbench`,children:[(0,S.jsxs)(`section`,{className:`puzzle-board-area`,"aria-label":`搬運工房`,children:[(0,S.jsxs)(`div`,{className:`wh-level`,children:[(0,S.jsxs)(`h2`,{children:[`第 `,String(z).padStart(2,`0`),` 關`]}),(0,S.jsxs)(`span`,{children:[`木箱到位 `,(0,S.jsxs)(`strong`,{children:[xe,` / `,U.size]})]})]}),(0,S.jsxs)(`div`,{className:`sokoban-viewport`,children:[(0,S.jsx)(ae,{}),(0,S.jsx)(`div`,{className:`wh-fit`,children:(0,S.jsx)(`div`,{ref:F,className:`sokoban-grid`,role:`grid`,"aria-label":`推箱子第 `+z+` 關盤面`,style:{"--columns":I.width,"--rows":I.height},children:Array.from({length:I.height},(e,t)=>(0,S.jsx)(`div`,{role:`row`,style:{display:`contents`},children:Array.from({length:I.width},(e,r)=>{let i={x:r,y:t},a=c(i),o=ye.has(a),s=be.has(a),l=U.has(a),u=Y===a,d=l&&n.dead.has(a),f=X.has(a),p=m&&a===c(m.stand),h=m&&a===c(m.box),g=m&&a===c(m.destination),_=O&&a===c(O),v=!Z&&H.find(e=>c(e.stand)===a),y=v&&n.dead.has(c(v.destination)),b=v&&E.find(e=>e.x===v.direction.x&&e.y===v.direction.y),ee=_&&Z?`，點此推至`+D(Z.destination)+(Q?`，會進入死格`:``):_?`，已選取，再點取消`:v&&b?`，點此走位，向`+b.label+`推至`+D(v.destination)+(y?`，會進入死格`:``):``,x=o?`牆`:l?s?`箱子已在目標`:`箱子`:u?s?`玩家在目標`:`玩家`:s?`目標`:`地板`,te=d?`，卡在死格`:f?`，危險落點`:p?`，建議站位`:h?`，向`+$?.label+`推`:g?`，建議落點`:``;return(0,S.jsxs)(`button`,{type:`button`,className:[`sokoban-cell`,o?`wall`:`floor`,s&&`goal`,l&&`box`,u&&`player`,_&&`wh-picked`,l&&s&&`on-goal`,(d||f)&&`wh-danger`,p&&`wh-stand`,g&&`wh-landing`].filter(Boolean).join(` `),onClick:()=>ge(i),role:`gridcell`,tabIndex:u?0:-1,"aria-label":D(i)+`，`+x+te+ee,children:[o?(0,S.jsx)(C,{name:`wall`}):(0,S.jsx)(C,{name:`floor`}),o&&(r===0||r===I.width-1)&&(t===0||t===I.height-1)&&(0,S.jsx)(C,{name:`mooring`}),s&&!l&&(0,S.jsx)(C,{name:`goal`}),l&&(0,S.jsx)(C,{name:`crate`}),l&&s&&(0,S.jsx)(C,{name:`tick`}),u&&(0,S.jsx)(C,{name:`worker`}),v&&(0,S.jsxs)(`svg`,{"aria-hidden":`true`,className:`wh-position`,"data-risk":y,viewBox:`0 0 48 48`,children:[(0,S.jsx)(`circle`,{cx:`24`,cy:`24`,r:`21`,stroke:`#512f1b`,strokeWidth:`2`}),(0,S.jsx)(`circle`,{cx:`24`,cy:`24`,r:`19`,stroke:`#ffedaf`,strokeWidth:`2`,fill:`none`}),(0,S.jsx)(`path`,{d:`M12 20H25V13L38 24L25 35V28H12Z`,fill:`#fff9db`,transform:`rotate(${Math.atan2(v.direction.y,v.direction.x)*180/Math.PI} 24 24)`}),y&&(0,S.jsxs)(`g`,{children:[(0,S.jsx)(`circle`,{cx:`39`,cy:`9`,r:`9`,fill:`#ffe799`,stroke:`#692115`}),(0,S.jsx)(`path`,{d:`M39 4v6m0 2v2`,stroke:`#801909`,strokeWidth:`3`})]})]}),Ce.has(a)&&(0,S.jsx)(`i`,{className:`wh-dot`,"aria-hidden":`true`}),h&&(0,S.jsx)(`b`,{className:`wh-arrow`,"aria-hidden":`true`,children:$?.symbol}),(d||f)&&(0,S.jsx)(`b`,{className:`wh-cross`,"aria-hidden":`true`,children:`×`})]},a)})},t))})})]}),(0,S.jsxs)(`div`,{className:`wh-legend`,children:[(0,S.jsxs)(`span`,{children:[(0,S.jsx)(C,{name:`goal`}),`卸貨點`]}),(0,S.jsxs)(`span`,{children:[(0,S.jsx)(C,{name:`tick`}),`已到位`]}),(0,S.jsxs)(`span`,{children:[(0,S.jsx)(`i`,{"aria-hidden":`true`,children:`×`}),`死格`]})]})]}),(0,S.jsxs)(`aside`,{className:`puzzle-toolbox`,"aria-label":`搬運操作`,children:[(0,S.jsxs)(`div`,{className:`wh-ticket`,children:[(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`h2`,{children:`最少推數挑戰`}),(0,S.jsx)(`p`,{children:`只計推箱，不計走路。`})]}),(0,S.jsxs)(`div`,{className:`wh-seal`,children:[(0,S.jsx)(`strong`,{children:B}),` 推`]})]}),(0,S.jsxs)(`div`,{className:`sokoban-stats-bar`,children:[(0,S.jsxs)(`span`,{children:[`已推`,(0,S.jsx)(`strong`,{children:L})]}),(0,S.jsxs)(`span`,{children:[`步數`,(0,S.jsx)(`strong`,{children:me})]}),(0,S.jsxs)(`span`,{children:[`最佳推數`,(0,S.jsx)(`strong`,{children:V??`—`})]})]}),(0,S.jsx)(`div`,{className:`wh-notice`,"data-warning":W||!!Q||X.size>0&&!m&&!O,children:(0,S.jsx)(`p`,{role:`status`,children:Te})}),(0,S.jsxs)(`div`,{className:`wh-actions`,children:[(0,S.jsxs)(`button`,{type:`button`,onClick:()=>J(),disabled:!n.history.length,children:[`撤銷 (`,n.history.length,`)`]}),(0,S.jsx)(`button`,{type:`button`,onClick:ve,disabled:R,children:`提示一步`}),W?(0,S.jsx)(`button`,{type:`button`,className:`wh-rescue`,onClick:()=>J(!0),children:`回到誤推前`}):(0,S.jsx)(`button`,{type:`button`,className:`wh-guide`,"aria-pressed":!!m,onClick:_e,disabled:R,children:m?`收起預覽`:`預覽一推`})]}),(0,S.jsx)(`div`,{className:`sokoban-controls`,role:`group`,"aria-label":`方向控制`,children:E.map(e=>(0,S.jsx)(`button`,{type:`button`,className:`dpad-btn`,onClick:()=>q(e.x,e.y),"aria-label":`向`+e.label+`移動`,children:e.symbol},e.label))}),(0,S.jsx)(`p`,{className:`wh-keys`,children:`方向鍵或 WASD 移動 · Z 或 U 撤銷`})]})]}),R&&(0,S.jsx)(`div`,{className:`reversi-overlay`,children:(0,S.jsxs)(`div`,{className:`reversi-dialog`,ref:pe,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`sokoban-victory-title`,tabIndex:-1,children:[(0,S.jsxs)(`div`,{className:`wh-stamp`,children:[(0,S.jsx)(C,{name:`crate`}),(0,S.jsx)(C,{name:`tick`})]}),(0,S.jsxs)(`h2`,{id:`sokoban-victory-title`,children:[`第 `,z,` 關通關！`]}),(0,S.jsxs)(`p`,{children:[`所有木箱已到位。本局 `,(0,S.jsxs)(`strong`,{children:[L,` 推`]}),`，共 `,me,` 步。`]}),(0,S.jsxs)(`p`,{className:`wh-result`,children:[L===B?`達成最少推數！`:`再少推 `+(L-B)+` 次就能達成挑戰。`,` 最佳 `,V,` 推`]}),(0,S.jsxs)(`div`,{className:`dialog-actions`,children:[(0,S.jsx)(`a`,{href:r(`/`),className:`reversi-home`,children:`返回大廳`}),(0,S.jsx)(`button`,{type:`button`,onClick:()=>K(e),children:`重試本關`}),(0,S.jsx)(`button`,{type:`button`,className:`primary`,onClick:()=>K(z<T?e+1:0),children:z<T?`進入下一關 →`:`從頭重溫`})]})]})}),M&&(0,S.jsx)(`div`,{className:`reversi-overlay`,children:(0,S.jsxs)(`div`,{className:`reversi-dialog wh-select`,ref:P,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`sokoban-selector-title`,tabIndex:-1,children:[(0,S.jsx)(`h2`,{id:`sokoban-selector-title`,children:`選擇推箱子關卡`}),(0,S.jsxs)(`p`,{children:[`已解鎖 `,A,` / `,T,` · 金星代表達成最少推數`]}),(0,S.jsx)(`div`,{className:`wh-levels`,children:g.map((t,n)=>{let r=j[n+1]===_[n],i=`最少 `+_[n]+` 推`+(j[n+1]?`，最佳 `+j[n+1]+` 推`:``);return(0,S.jsxs)(`button`,{type:`button`,disabled:n>=A,"aria-current":n===e?`step`:void 0,"aria-describedby":`wh-best-`+n,title:i,onClick:()=>K(n),children:[n+1,r&&(0,S.jsx)(`i`,{"aria-hidden":`true`,children:`★`}),(0,S.jsx)(`span`,{id:`wh-best-`+n,hidden:!0,children:i})]},n)})}),(0,S.jsx)(`div`,{className:`dialog-actions`,children:(0,S.jsx)(`button`,{type:`button`,className:`primary`,onClick:()=>N(!1),children:`關閉`})})]})})]})}export{O as default};