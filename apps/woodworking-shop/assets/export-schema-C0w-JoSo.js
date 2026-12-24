import{i as e}from"./browser-compat-B802d3Au.js";async function t(t){let n=e(t),r=await crypto.subtle.digest(`SHA-256`,n);return Array.from(new Uint8Array(r)).map(e=>e.toString(16).padStart(2,`0`)).join(``)}async function n(e){let n=await t(e);return e.replace(/\n0\nEOF$/,`
999
; SHA-256: ${n}
0
EOF`)}async function r(e){return`${e}
; SHA-256: ${await t(e)}`}var i=`dxf-ac1015-v2`,a=`gcode-v1`;export{r as i,a as n,n as r,i as t};